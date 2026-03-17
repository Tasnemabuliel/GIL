'use client'

import Image from 'next/image'
import styles from './ProfileSection.module.css'

interface ProfileSectionProps {
  completedLessons: number
  totalLessons: number
}

export default function ProfileSection({
  completedLessons,
  totalLessons,
}: ProfileSectionProps) {
  const progress = (completedLessons / totalLessons) * 100

  // חישוב הליגה לפי התקדמות
  const getLeague = () => {
    if (completedLessons === 0) return 1
    if (completedLessons === 1) return 2
    if (completedLessons === 2) return 3
    if (completedLessons === 3) return 4
    if (completedLessons === 4) return 5
    return 6 // 5 או 6 שיעורים הושלמו
  }

  const currentLeague = getLeague()

  const getBorderClass = () => {
    if (currentLeague === 1) return styles.league1Border
    if (currentLeague === 2) return styles.league2Border
    if (currentLeague === 3) return styles.league3Border
    if (currentLeague === 4) return styles.league4Border
    if (currentLeague === 5) return styles.league5Border
    return styles.league6Border
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.profileCard}>
          <div className={styles.profileImageContainer}>
            <div className={`${styles.profileImageWrapper} ${getBorderClass()}`}>
              <div className={styles.profileImage}>
                <Image
                  src="/images/profile.jpg"
                  alt="תמונת פרופיל"
                  width={120}
                  height={120}
                  className={styles.image}
                />
              </div>
            </div>
          </div>
          <h2 className={styles.title}>הפרופיל שלי</h2>
          <div className={styles.leagueBadge}>
            <span className={styles.leagueText}>ליגה {currentLeague}</span>
          </div>
          <p className={styles.leagueInfo}>
            הליגה הנוכחית: ליגה {currentLeague}
          </p>
          <p className={styles.progressText}>
            השלמת {completedLessons} מתוך {totalLessons} שיעורים
          </p>
          <div className={styles.progressBarContainer}>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
