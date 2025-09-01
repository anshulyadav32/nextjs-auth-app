"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import styles from "./login.module.css";

// If you have a themeStyles import, add it here, otherwise define a dummy object to avoid errors
import themeStyles from "./theme.module.css"; // Adjust the path as needed

const LoginPage = () => {
  const googleIcon = (
    <svg className={styles.socialIcon} viewBox="0 0 24 24"><g><path fill="#4285F4" d="M21.805 10.023h-9.765v3.977h5.617c-.242 1.242-1.484 3.648-5.617 3.648-3.375 0-6.125-2.789-6.125-6.148s2.75-6.148 6.125-6.148c1.922 0 3.211.82 3.953 1.523l2.703-2.633c-1.703-1.57-3.906-2.523-6.656-2.523-5.523 0-10 4.477-10 10s4.477 10 10 10c5.781 0 9.594-4.055 9.594-9.773 0-.656-.07-1.156-.156-1.523z"/><path fill="#34A853" d="M3.17 7.548l3.289 2.414c.898-1.523 2.367-2.523 4.047-2.523 1.164 0 2.211.398 3.039 1.055l2.828-2.75c-1.523-1.414-3.477-2.242-5.867-2.242-3.617 0-6.68 2.477-7.789 5.82z"/><path fill="#FBBC05" d="M12.5 22c2.484 0 4.57-.82 6.094-2.227l-2.82-2.305c-.789.523-1.797.828-3.273.828-2.523 0-4.664-1.703-5.43-4.008l-3.32 2.57c1.523 3.18 4.797 5.142 8.749 5.142z"/><path fill="#EA4335" d="M21.805 10.023h-9.765v3.977h5.617c-.242 1.242-1.484 3.648-5.617 3.648-3.375 0-6.125-2.789-6.125-6.148s2.75-6.148 6.125-6.148c1.922 0 3.211.82 3.953 1.523l2.703-2.633c-1.703-1.57-3.906-2.523-6.656-2.523-5.523 0-10 4.477-10 10s4.477 10 10 10c5.781 0 9.594-4.055 9.594-9.773 0-.656-.07-1.156-.156-1.523z" opacity=".1"/></g></svg>
  );
  const githubIcon = (
    <svg className={styles.socialIcon} viewBox="0 0 24 24"><path fill="#fff" d="M12 2C6.477 2 2 6.484 2 12.021c0 4.426 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.337 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.744 0 .267.18.577.688.48C19.138 20.203 22 16.447 22 12.021 22 6.484 17.523 2 12 2z"/></svg>
  );
  const microsoftIcon = (
    <svg className={styles.socialIcon} viewBox="0 0 24 24"><g><rect fill="#f35325" x="1" y="1" width="10" height="10"/><rect fill="#81bc06" x="13" y="1" width="10" height="10"/><rect fill="#05a6f0" x="1" y="13" width="10" height="10"/><rect fill="#ffba08" x="13" y="13" width="10" height="10"/></g></svg>
  );
  const appleIcon = (
    <svg className={styles.socialIcon} viewBox="0 0 24 24"><g><path fill="#fff" d="M16.365 1.43c0 1.14-.93 2.07-2.07 2.07-1.14 0-2.07-.93-2.07-2.07 0-1.14.93-2.07 2.07-2.07 1.14 0 2.07.93 2.07 2.07z"/><path fill="#fff" d="M21.6 15.5c-.06-3.36 2.74-4.97 2.86-5.05-1.56-2.28-3.98-2.6-4.84-2.64-2.06-.21-4.02 1.2-5.07 1.2-1.05 0-2.67-1.17-4.4-1.14-2.26.03-4.36 1.32-5.52 3.36-2.36 4.09-.6 10.13 1.68 13.45 1.12 1.62 2.44 3.44 4.18 3.38 1.68-.07 2.31-1.09 4.34-1.09 2.03 0 2.59 1.09 4.36 1.06 1.81-.03 2.95-1.65 4.06-3.28 1.29-1.89 1.82-3.72 1.84-3.81-.04-.02-3.53-1.36-3.59-5.41z"/></g></svg>
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [dark, setDark] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await signIn("credentials", {
      redirect: true,
      username,
      password,
      callbackUrl: "/dashboard"
    });
    if (res?.error) setError("Invalid credentials");
  };

  const sunIcon = (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" stroke="#FFA500" strokeWidth="2"/><path stroke="#FFA500" strokeWidth="2" strokeLinecap="round" d="M12 1v2m0 18v2m11-11h-2M3 12H1m16.95 7.07-1.41-1.41M6.34 6.34 4.93 4.93m12.02 0-1.41 1.41M6.34 17.66l-1.41 1.41"/></svg>
  );
  const moonIcon = (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" stroke="#222" strokeWidth="2"/></svg>
  );
  const backIcon = (
    <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke="#0070f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
  );

  return (
    <div className={styles.loginContainer + (dark ? ' ' + themeStyles.dark : '')}>
      <button className={themeStyles.backBtn} onClick={() => window.history.back()} type="button">{backIcon} Back</button>
      <button className={themeStyles.themeToggle} onClick={() => setDark(d => !d)} type="button" aria-label="Toggle dark mode">
        {dark ? sunIcon : moonIcon}
      </button>
      <div className={styles.loginTitle}>Sign in to DigitalXpert</div>
      <form className={styles.loginForm} onSubmit={handleSubmit}>
        {error && <div className={styles.loginError}>{error}</div>}
        <input
          className={styles.loginInput}
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          placeholder="Username"
          autoComplete="username"
        />
        <input
          className={styles.loginInput}
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          placeholder="Password"
          autoComplete="current-password"
        />
        <button className={styles.loginBtn} type="submit">Sign In</button>
      </form>
      <div style={{ margin: '24px 0 8px', fontWeight: 500, color: '#888' }}>or sign in with</div>
      <button className={`${styles.socialBtn} ${styles.google}`} onClick={() => signIn('google', { callbackUrl: '/dashboard' })} type="button">{googleIcon}Sign in with Google</button>
      <button className={`${styles.socialBtn} ${styles.github}`} onClick={() => signIn('github', { callbackUrl: '/dashboard' })} type="button">{githubIcon}Sign in with GitHub</button>
      <button className={`${styles.socialBtn} ${styles.microsoft}`} onClick={() => signIn('microsoft', { callbackUrl: '/dashboard' })} type="button">{microsoftIcon}Sign in with Microsoft</button>
      <button className={`${styles.socialBtn} ${styles.apple}`} onClick={() => signIn('apple', { callbackUrl: '/dashboard' })} type="button">{appleIcon}Sign in with Apple</button>
    </div>
  );
};

export default LoginPage;
