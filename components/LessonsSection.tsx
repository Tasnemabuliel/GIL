'use client'

import { useState } from 'react'
import LessonModal from './LessonModal'
import PasswordModal from './PasswordModal'
import styles from './LessonsSection.module.css'

export interface Lesson {
  id: number
  title: string
  description: string
  videoUrl?: string
}

interface LessonsSectionProps {
  lessons: Lesson[]
  unlockedLessons: number[]
  completedLessons: number[]
  onLessonComplete: (lessonId: number) => void
  onUnlockNext: (lessonId: number) => void
}

export default function LessonsSection({
  lessons,
  unlockedLessons,
  completedLessons,
  onLessonComplete,
  onUnlockNext,
}: LessonsSectionProps) {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [pendingLesson, setPendingLesson] = useState<Lesson | null>(null)

  const handleLessonClick = (lesson: Lesson) => {
    if (!unlockedLessons.includes(lesson.id)) {
      return
    }

    // שיעור 1 פתוח ללא סיסמה
    if (lesson.id === 1) {
      setSelectedLesson(lesson)
      return
    }

    // משיעור 2 והלאה - צריך סיסמה
    setPendingLesson(lesson)
    setShowPasswordModal(true)
  }

  const handlePasswordSuccess = () => {
    setShowPasswordModal(false)
    if (pendingLesson) {
      setSelectedLesson(pendingLesson)
      setPendingLesson(null)
    }
  }

  const handlePasswordClose = () => {
    setShowPasswordModal(false)
    setPendingLesson(null)
  }

  const handleCloseModal = () => {
    setSelectedLesson(null)
  }

  const handleLessonComplete = (lessonId: number) => {
    onLessonComplete(lessonId)
    if (lessonId < lessons.length) {
      onUnlockNext(lessonId + 1)
    }
  }

  return (
    <section id="lessons" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>השיעורים שלנו</h2>
        <div className={styles.grid}>
          {lessons.map((lesson) => {
            const isUnlocked = unlockedLessons.includes(lesson.id)
            const isCompleted = completedLessons.includes(lesson.id)

            return (
              <div
                key={lesson.id}
                className={`${styles.card} ${
                  isUnlocked ? styles.unlocked : styles.locked
                } ${isCompleted ? styles.completed : ''}`}
                onClick={() => handleLessonClick(lesson)}
              >
                <div className={styles.cardContent}>
                  {!isUnlocked && (
                    <div className={styles.lockIcon}>
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect
                          x="3"
                          y="11"
                          width="18"
                          height="11"
                          rx="2"
                          ry="2"
                        />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </div>
                  )}
                  {isUnlocked && (
                    <div className={styles.videoPlaceholder}>
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                  )}
                  <h3 className={styles.lessonTitle}>{lesson.title}</h3>
                  <p className={styles.lessonDescription}>{lesson.description}</p>
                  {isUnlocked ? (
                    <div className={styles.status}>
                      {isCompleted ? (
                        <span className={styles.completedBadge}>✓ הושלם</span>
                      ) : (
                        <span className={styles.openBadge}>לצפייה בשיעור</span>
                      )}
                    </div>
                  ) : (
                    <div className={styles.status}>
                      <span className={styles.lockedBadge}>ייפתח בהמשך</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {showPasswordModal && (
        <PasswordModal
          onClose={handlePasswordClose}
          onSuccess={handlePasswordSuccess}
        />
      )}

      {selectedLesson && (
        <LessonModal
          lesson={selectedLesson}
          isCompleted={completedLessons.includes(selectedLesson.id)}
          isLastLesson={selectedLesson.id === lessons.length}
          onClose={handleCloseModal}
          onComplete={handleLessonComplete}
        />
      )}
    </section>
  )
}
