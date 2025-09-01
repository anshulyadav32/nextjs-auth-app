
import Image from "next/image";
import styles from "./home.module.css";

export default function Home() {
  return (
  <div className={styles.container}>
      <Image src="/next.svg" alt="Next.js logo" width={120} height={30} className={styles.image} />
      <h1>Welcome to <span className={styles.brand}>DigitalXpert</span></h1>
      <p className={styles.desc}>Your authentication portal built with Next.js</p>
      <nav>
  <ul className={styles.navList}>
        <li><a href="/login" className={styles.navItem}>Login</a></li>
        <li><a href="/dashboard" className={styles.navItem}>Dashboard</a></li>
        <li><a href="/profile" className={styles.navItem}>Profile</a></li>
        <li><a href="/update" className={styles.navItem}>Update Profile</a></li>
        </ul>
      </nav>
    </div>
  );
}
