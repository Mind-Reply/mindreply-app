"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient, publishableKey, supabaseUrl } from "../../lib/supabase-browser";
import styles from "./wallet.module.css";

type Wallet = {
  wallet_id: string;
  available_balance: number | string;
  locked_balance: number | string;
  pending_withdrawal: number | string;
  currency: string;
};

type LedgerEntry = {
  entry_id: string;
  amount: number | string;
  type: string;
  status: string;
  created_at: string;
};

const money = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
});

export default function WalletPage() {
  const [supabase, setSupabase] = useState<ReturnType<typeof getSupabaseBrowserClient> | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [amount, setAmount] = useState("25");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const idempotencyKey = useRef<string | null>(null);

  useEffect(() => {
    setSupabase(getSupabaseBrowserClient());
  }, []);

  const refreshWallet = useCallback(async (currentUser: User) => {
    if (!supabase) return;
    const { data: account, error: accountError } = await supabase
      .from("wallet_accounts")
      .select("wallet_id,available_balance,locked_balance,pending_withdrawal,currency")
      .eq("account_owner", currentUser.id)
      .eq("currency", "EUR")
      .maybeSingle();

    if (accountError) throw accountError;
    setWallet(account ?? null);

    if (account) {
      const { data: rows, error: ledgerError } = await supabase
        .from("ledger_entries")
        .select("entry_id,amount,type,status,created_at")
        .eq("wallet_id", account.wallet_id)
        .order("created_at", { ascending: false })
        .limit(12);
      if (ledgerError) throw ledgerError;
      setEntries(rows ?? []);
    } else {
      setEntries([]);
    }
  }, [supabase]);

  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!alive) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        try {
          await refreshWallet(data.session.user);
          const returnState = new URLSearchParams(window.location.search).get("wallet_topup");
          if (returnState === "success") {
            setMessage("Payment return received. Wallet balance refreshes after Stripe confirms the payment.");
          } else if (returnState === "cancelled") {
            setMessage("Checkout was cancelled. No wallet funds were added.");
          }
        } catch (e) {
          setError(e instanceof Error ? e.message : "Could not load wallet");
        }
      }
      if (alive) setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (!nextSession) {
        setWallet(null);
        setEntries([]);
        setLoading(false);
      } else {
        window.setTimeout(() => {
          refreshWallet(nextSession.user).catch((e) => {
            setError(e instanceof Error ? e.message : "Could not load wallet");
          });
        }, 0);
      }
    });

    return () => {
      alive = false;
      listener.subscription.unsubscribe();
    };
  }, [supabase, refreshWallet]);

  async function sendMagicLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const { error: authError } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          shouldCreateUser: true,
          emailRedirectTo: `${window.location.origin}/wallet`,
        },
      });
      if (authError) throw authError;
      setMagicLinkSent(true);
      setMessage("Sign-in link sent. Open the email on this device to continue.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not send sign-in link");
    } finally {
      setBusy(false);
    }
  }

  async function startCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session?.access_token || !user) return;
    const value = Number(amount);
    if (!Number.isFinite(value) || Math.abs(value * 100 - Math.round(value * 100)) > 1e-8 || value < 5 || value > 1000) {
      setError("Choose an amount from €5.00 to €1,000.00.");
      return;
    }

    setBusy(true);
    setError("");
    setMessage("");
    if (!idempotencyKey.current) idempotencyKey.current = crypto.randomUUID();

    try {
      const response = await fetch(`${supabaseUrl}/functions/v1/create-wallet-topup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: publishableKey,
          Authorization: `Bearer ${session.access_token}`,
          "Idempotency-Key": idempotencyKey.current,
        },
        body: JSON.stringify({ amount_eur: value }),
      });
      const result = await response.json();
      if (!response.ok || !result.checkout_url) {
        throw new Error(result.error || "Checkout could not be started");
      }
      window.location.assign(result.checkout_url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout could not be started");
      setBusy(false);
    }
  }

  async function signOut() {
    if (!supabase) return;
    setBusy(true);
    await supabase.auth.signOut();
    setBusy(false);
  }

  if (loading || !supabase) {
    return <main className={styles.page}><div className={styles.loading}>Opening your wallet…</div></main>;
  }

  if (!user) {
    return (
      <main className={styles.page}>
        <div className={styles.topline}><a href="/" className={styles.brand}>MINDREPLY</a><span>SECURE WALLET</span></div>
        <section className={styles.authCard}>
          <div className={styles.eyebrow}>CUSTOMER ACCOUNT</div>
          <h1>Your wallet.<br />Your control.</h1>
          <p>Sign in securely with an email link to view your EUR balance and add funds.</p>
          <form onSubmit={sendMagicLink} className={styles.form}>
            <label htmlFor="wallet-email">Email address</label>
            <input id="wallet-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            <button type="submit" disabled={busy}>{busy ? "Sending link…" : "Email me a sign-in link"}</button>
          </form>
          {magicLinkSent && <div className={styles.notice}>Check your inbox and open the secure link on this device.</div>}
          {message && <div className={styles.notice}>{message}</div>}
          {error && <div className={styles.error}>{error}</div>}
          <a className={styles.back} href="/">← Back to MindReply</a>
        </section>
        <footer className={styles.footer}>Secure account access · Payments processed by Stripe</footer>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.topline}><a href="/" className={styles.brand}>MINDREPLY</a><div className={styles.account}><span>{user.email}</span><button onClick={signOut} disabled={busy}>Sign out</button></div></div>
      <section className={styles.header}>
        <div className={styles.eyebrow}>CUSTOMER WALLET / EUR</div>
        <h1>Funds, clearly accounted for.</h1>
        <p>Top-ups are credited only after Stripe confirms a successful payment.</p>
      </section>
      <section className={styles.grid}>
        <article className={styles.balanceCard}>
          <div className={styles.cardLabel}>AVAILABLE BALANCE</div>
          <div className={styles.balance}>{money.format(Number(wallet?.available_balance ?? 0))}</div>
          <div className={styles.balanceMeta}>{wallet ? "Ledger-backed EUR wallet" : "Your wallet will be created when you start your first top-up."}</div>
          <div className={styles.subBalances}>
            <div><span>Locked</span><strong>{money.format(Number(wallet?.locked_balance ?? 0))}</strong></div>
            <div><span>Pending withdrawal</span><strong>{money.format(Number(wallet?.pending_withdrawal ?? 0))}</strong></div>
          </div>
          <button className={styles.refresh} onClick={() => refreshWallet(user).then(() => setMessage("Wallet refreshed from the ledger.")).catch((e) => setError(e.message))}>Refresh balance ↻</button>
        </article>
        <article className={styles.topupCard}>
          <div className={styles.cardLabel}>ADD FUNDS</div>
          <h2>Choose your top-up.</h2>
          <p>Secure, hosted Stripe Checkout. No card details are stored by MindReply.</p>
          <form onSubmit={startCheckout} className={styles.form}>
            <label htmlFor="topup-amount">Amount in EUR</label>
            <div className={styles.amountInput}><span>€</span><input id="topup-amount" inputMode="decimal" type="number" min="5" max="1000" step="0.01" value={amount} onChange={(e) => { setAmount(e.target.value); idempotencyKey.current = null; }} required /></div>
            <div className={styles.limits}>Minimum €5.00 · Maximum €1,000.00</div>
            <button type="submit" disabled={busy}>{busy ? "Preparing secure checkout…" : `Continue to checkout · ${Number(amount || 0).toLocaleString("en-IE", { style: "currency", currency: "EUR" })}`}</button>
          </form>
        </article>
      </section>
      {message && <div className={styles.notice}>{message}</div>}
      {error && <div className={styles.error}>{error}</div>}
      <section className={styles.activity}>
        <div className={styles.activityHead}><div><div className={styles.eyebrow}>ACCOUNT HISTORY</div><h2>Recent ledger activity</h2></div><span>{entries.length} entries</span></div>
        {entries.length === 0 ? <div className={styles.empty}>No wallet entries yet. Your confirmed top-ups will appear here.</div> : (
          <div className={styles.entries}>
            {entries.map((entry) => (
              <div className={styles.entry} key={entry.entry_id}>
                <div><strong>{entry.type.replaceAll("_", " ")}</strong><span>{new Date(entry.created_at).toLocaleString()}</span></div>
                <div className={styles.entryAmount}>{Number(entry.amount) >= 0 ? "+" : ""}{money.format(Number(entry.amount))}<small>{entry.status}</small></div>
              </div>
            ))}
          </div>
        )}
      </section>
      <footer className={styles.footer}>Wallet records are append-only · Stripe confirmation required before credit</footer>
    </main>
  );
}
