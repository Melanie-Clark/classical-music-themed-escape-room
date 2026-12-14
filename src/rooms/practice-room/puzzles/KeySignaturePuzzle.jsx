import { useRef, useState } from 'react'
import styles from './KeySignaturePuzzle.module.css'

const CORRECT_CODE = '3250'

function KeySignaturePuzzle({ onSolved = () => {} }) {
  const [digits, setDigits] = useState(['', '', '', ''])
  const [isShaking, setIsShaking] = useState(false)
  const inputRefs = useRef([])

  const handleChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1)

    const updatedDigits = [...digits]
    updatedDigits[index] = digit
    setDigits(updatedDigits)

    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()

      const currentDigit = Number(digits[index] || 0)
      const change = event.key === 'ArrowUp' ? 1 : -1
      const nextDigit = (currentDigit + change + 10) % 10

      const updatedDigits = [...digits]
      updatedDigits[index] = String(nextDigit)
      setDigits(updatedDigits)
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }

    if (event.key === 'ArrowRight' && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }

    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const enteredCode = digits.join('')

    if (enteredCode === CORRECT_CODE) {
      onSolved()
      return
    }

    setIsShaking(true)
    setDigits(['', '', '', ''])

    window.setTimeout(() => {
      setIsShaking(false)
      inputRefs.current[0]?.focus()
    }, 500)
  }

  return (
    <div className={styles.keySignaturePuzzle}>
      <div className={styles.clue}>
        <p className={styles.keys}>
          A major · B♭ major · B major · C major
        </p>
        <p className={styles.hint}>Count the sharps or flats.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className={`${styles.padlock} ${isShaking ? styles.shake : ''}`}>
          <div className={styles.digits}>
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element
                }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={(event) =>
                  handleChange(index, event.target.value)
                }
                onKeyDown={(event) => handleKeyDown(index, event)}
                aria-label={`Digit ${index + 1} of 4`}
                autoComplete="off"
              />
            ))}
          </div>

          <button type="submit" className={styles.openButton}>
            Open
          </button>
        </div>
      </form>
    </div>
  )
}

export default KeySignaturePuzzle
