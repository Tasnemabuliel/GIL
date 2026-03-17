'use client'

import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>GILIMESIKA</div>
        <div className={styles.links}>
          <a href="#lessons" className={styles.link}>
            קורס
          </a>
          <button className={styles.loginButton}>כניסה</button>
        </div>
      </div>
    </nav>
  )
}
