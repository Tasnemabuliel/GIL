'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import LessonsSection, { Lesson } from '@/components/LessonsSection'
import ProfileSection from '@/components/ProfileSection'
import styles from './page.module.css'

const initialLessons: Lesson[] = [
  {
    id: 1,
    title: 'שיעור 1 – טכניקה',
    description:
      'תלמדו את הבסיס הנכון של התנועה, שליטה בגוף והבנה של הטכניקה הראשונית.',
  },
  {
    id: 2,
    title: 'שיעור 2 – סיומות',
    description:
      'בשיעור הזה מתמקדים בסיומת נכונה, דיוק בתנועה ואיך לבצע את החלק האחרון בצורה נקייה.',
  },
  {
    id: 3,
    title: 'שיעור 3 – דיוק בתנועה',
    description:
      'שיעור שמטרתו לשפר את הדיוק, להפחית טעויות ולחזק שליטה בכל חלק של הביצוע.',
  },
  {
    id: 4,
    title: 'שיעור 4 – שליטה וקצב',
    description:
      'בשיעור הזה עובדים על שליטה בתנועה יחד עם קצב נכון, כדי להפוך את הביצוע לזורם ומדויק יותר.',
  },
  {
    id: 5,
    title: 'שיעור 5 – חיבור בין שלבים',
    description:
      'כאן מחברים בין מה שנלמד עד עכשיו ומתחילים לראות תהליך שלם ולא רק חלקים בודדים.',
  },
  {
    id: 6,
    title: 'שיעור 6 – ביצוע מלא',
    description:
      'השיעור האחרון שבו מבצעים את כל התהליך בצורה מלאה, עם חיבור בין טכניקה, קצב, שליטה וסיומת.',
  },
]

export default function Home() {
  const [unlockedLessons, setUnlockedLessons] = useState<number[]>([1])
  const [completedLessons, setCompletedLessons] = useState<number[]>([])

  const handleLessonComplete = (lessonId: number) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons((prev) => [...prev, lessonId])
    }
  }

  const handleUnlockNext = (lessonId: number) => {
    if (!unlockedLessons.includes(lessonId) && lessonId <= initialLessons.length) {
      setUnlockedLessons((prev) => [...prev, lessonId])
    }
  }

  return (
    <main className={styles.main}>
      <Navbar />
      <Hero />
      <LessonsSection
        lessons={initialLessons}
        unlockedLessons={unlockedLessons}
        completedLessons={completedLessons}
        onLessonComplete={handleLessonComplete}
        onUnlockNext={handleUnlockNext}
      />
      <ProfileSection
        completedLessons={completedLessons.length}
        totalLessons={initialLessons.length}
      />
    </main>
  )
}
