'use client'

import { useState } from 'react'
import styles from './PasswordModal.module.css'

interface PasswordModalProps {
  onClose: () => void
  onSuccess: () => void
}

export default function PasswordModal({ onClose, onSuccess }: PasswordModalProps) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === '1234') {
      setError('')
      onSuccess()
    } else {
      setError('הסיסמה שגויה')
    }
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          ×
        </button>
        <h2 className={styles.title}>יש להזין סיסמה כדי לצפות בשיעור</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
            }}
            placeholder="הקלד/י סיסמה"
            className={styles.input}
            autoFocus
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.submitButton}>
            אישור
          </button>
        </form>
      </div>
    </div>
  )
}
