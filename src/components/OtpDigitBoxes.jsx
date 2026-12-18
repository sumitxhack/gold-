import React, { useRef } from 'react'

/**
 * Reusable 6-digit input grid with auto-advance, backspace, arrow navigation, and paste support.
 */
export default function OtpDigitBoxes({
  digits,
  onChange,
  onClearError,
  variant = 'purple',
  ariaLabelPrefix = 'Digit',
}) {
  const inputRefs = useRef([])

  const handleDigitChange = (idx, rawValue) => {
    const clean = rawValue.replace(/\D/g, '')
    if (onClearError) onClearError()

    if (!clean) {
      const next = [...digits]
      next[idx] = ''
      onChange(next)
      return
    }

    if (clean.length > 1) {
      const next = [...digits]
      for (let i = 0; i < clean.length && idx + i < 6; i++) {
        next[idx + i] = clean[i]
      }
      onChange(next)
      const nextFocus = Math.min(idx + clean.length, 5)
      inputRefs.current[nextFocus]?.focus()
      return
    }

    const next = [...digits]
    next[idx] = clean
    onChange(next)
    if (idx < 5) {
      inputRefs.current[idx + 1]?.focus()
    }
  }

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace') {
      if (digits[idx]) {
        const next = [...digits]
        next[idx] = ''
        onChange(next)
      } else if (idx > 0) {
        const next = [...digits]
        next[idx - 1] = ''
        onChange(next)
        inputRefs.current[idx - 1]?.focus()
      }
      if (onClearError) onClearError()
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      inputRefs.current[idx - 1]?.focus()
    } else if (e.key === 'ArrowRight' && idx < 5) {
      inputRefs.current[idx + 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted) return
    e.preventDefault()
    const next = ['', '', '', '', '', '']
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i]
    }
    onChange(next)
    if (onClearError) onClearError()
    const focusIdx = Math.min(pasted.length, 5)
    inputRefs.current[focusIdx]?.focus()
  }

  return (
    <div className={`pin-boxes ${variant === 'green' ? 'variant-green' : ''}`} onPaste={handlePaste}>
      {digits.map((digit, idx) => (
        <div key={idx} className={`pin-box-wrap ${digit ? 'filled' : ''}`}>
          <input
            ref={(el) => {
              inputRefs.current[idx] = el
            }}
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={digit}
            onChange={(e) => handleDigitChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className="pin-box-input"
            aria-label={`${ariaLabelPrefix} ${idx + 1}`}
          />
          {!digit && <span className="pin-dash" aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}
