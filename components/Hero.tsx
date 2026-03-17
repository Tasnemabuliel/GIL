'use client'

import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>
          ברוכים הבאים למערכת הקורס של GILIMESIKA
        </h1>
        <p className={styles.description}>
          כאן תוכלו לראות איך נראית חוויית הלמידה במערכת: שיעורים מסודרים,
          התקדמות שלב אחרי שלב, ומשוב אישי לאחר כל שיעור.
        </p>
        <a href="#lessons" className={styles.button}>
          התחל
        </a>
      </div>
    </section>
  )
}
