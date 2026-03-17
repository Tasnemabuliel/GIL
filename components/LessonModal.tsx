'use client'

import { useState } from 'react'
import { Lesson } from './LessonsSection'
import styles from './LessonModal.module.css'

interface LessonModalProps {
  lesson: Lesson
  isCompleted: boolean
  isLastLesson: boolean
  onClose: () => void
  onComplete: (lessonId: number) => void
}

interface LessonAnswers {
  clarity: string
  feeling: string
  practice: string
}

export default function LessonModal({
  lesson,
  isCompleted,
  isLastLesson,
  onClose,
  onComplete,
}: LessonModalProps) {
  const [answers, setAnswers] = useState<LessonAnswers>({
    clarity: '',
    feeling: '',
    practice: '',
  })
  const [isFinished, setIsFinished] = useState(isCompleted)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleAnswerChange = (question: keyof LessonAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [question]: value }))
  }

  const handleFinish = () => {
    if (answers.clarity && answers.feeling && answers.practice) {
      setShowSuccess(true)
      setIsFinished(true)
    }
  }

  const handleNextLesson = () => {
    onComplete(lesson.id)
    onClose()
  }

  const allAnswersFilled =
    answers.clarity && answers.feeling && answers.practice

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          ×
        </button>

        {!showSuccess ? (
          <>
            <h2 className={styles.title}>{lesson.title}</h2>

            <div className={styles.videoContainer}>
              <video
                className={styles.video}
                controls
                preload="metadata"
                playsInline
                controlsList="nodownload"
              >
                <source src="/video/demo.mp4" type="video/mp4" />
                <p>הדפדפן שלך לא תומך בתצוגת וידאו.</p>
              </video>
            </div>

            <p className={styles.description}>{lesson.description}</p>

            <div className={styles.questionsSection}>
              <h3 className={styles.questionsTitle}>כמה שאלות על השיעור</h3>

              <div className={styles.question}>
                <label className={styles.questionLabel}>
                  האם השיעור היה ברור לך?
                </label>
                <div className={styles.options}>
                  {['כן', 'חלקית', 'עדיין לא כל כך'].map((option) => (
                    <button
                      key={option}
                      className={`${styles.option} ${
                        answers.clarity === option ? styles.selected : ''
                      }`}
                      onClick={() => handleAnswerChange('clarity', option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.question}>
                <label className={styles.questionLabel}>
                  איך הרגשת במהלך השיעור?
                </label>
                <div className={styles.options}>
                  {[
                    'היה לי קל',
                    'היה לי כיף',
                    'היה לי קצת מאתגר',
                    'היה לי קשה',
                  ].map((option) => (
                    <button
                      key={option}
                      className={`${styles.option} ${
                        answers.feeling === option ? styles.selected : ''
                      }`}
                      onClick={() => handleAnswerChange('feeling', option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.question}>
                <label className={styles.questionLabel}>
                  האם תרצה/י לחזור שוב על התרגול?
                </label>
                <div className={styles.options}>
                  {['כן', 'אולי', 'לא כרגע'].map((option) => (
                    <button
                      key={option}
                      className={`${styles.option} ${
                        answers.practice === option ? styles.selected : ''
                      }`}
                      onClick={() => handleAnswerChange('practice', option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              className={`${styles.finishButton} ${
                !allAnswersFilled ? styles.disabled : ''
              }`}
              onClick={handleFinish}
              disabled={!allAnswersFilled}
            >
              סיימתי את השיעור
            </button>
          </>
        ) : (
          <div className={styles.successContent}>
            <div className={styles.successIcon}>✓</div>
            <h2 className={styles.successTitle}>
              כל הכבוד! השיעור הושלם בהצלחה
            </h2>
            {isLastLesson ? (
              <div className={styles.finalMessage}>
                <p className={styles.finalText}>
                  סיימת את כל התהליך בהצלחה!
                </p>
                <button className={styles.closeSuccessButton} onClick={onClose}>
                  סגור
                </button>
              </div>
            ) : (
              <button className={styles.nextButton} onClick={handleNextLesson}>
                מעבר לשיעור הבא
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
