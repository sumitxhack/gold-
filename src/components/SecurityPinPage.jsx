import React, { useState } from 'react'
import HeroBanner from './HeroBanner'
import OtpDigitBoxes from './OtpDigitBoxes'
import BottomWaves from './BottomWaves'

function SecurityShieldIllustration() {
  return (
    <div className="pin-illustration-wrap" aria-hidden="true">
      <svg
        width="176"
        height="112"
        viewBox="0 0 176 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="shieldLeft" x1="56" y1="16" x2="88" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9353F9" />
            <stop offset="100%" stopColor="#742CE8" />
          </linearGradient>
          <linearGradient id="shieldRight" x1="88" y1="16" x2="122" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B1BC6" />
          </linearGradient>
          <linearGradient id="shieldBorder" x1="54" y1="14" x2="122" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DDD6FE" />
            <stop offset="100%" stopColor="#C4B5FD" />
          </linearGradient>
          <filter id="pinShieldShadow" x="38" y="8" width="100" height="104" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#6D28D9" floodOpacity="0.22" />
          </filter>
        </defs>

        <ellipse
          cx="88"
          cy="58"
          rx="62"
          ry="18"
          transform="rotate(-17 88 58)"
          stroke="#C4B5FD"
          strokeOpacity="0.48"
          strokeWidth="4.5"
        />
        <ellipse
          cx="88"
          cy="58"
          rx="58"
          ry="17"
          transform="rotate(19 88 58)"
          stroke="#DDD6FE"
          strokeOpacity="0.55"
          strokeWidth="4.5"
        />

        <path
          d="M34 22L36.2 28.8L43 31L36.2 33.2L34 40L31.8 33.2L25 31L31.8 28.8L34 22Z"
          fill="#A855F7"
          fillOpacity="0.75"
        />
        <path
          d="M141 72L143.5 79.5L151 82L143.5 84.5L141 92L138.5 84.5L131 82L138.5 79.5L141 72Z"
          fill="#7C3AED"
        />

        <g filter="url(#pinShieldShadow)">
          <path
            d="M88 15L55 26.5V54.5C55 75.5 69.5 91.5 88 98.5C106.5 91.5 121 75.5 121 54.5V26.5L88 15Z"
            fill="url(#shieldBorder)"
          />
          <path
            d="M88 18.2L58.2 28.6V54.2C58.2 73.2 71.2 87.8 88 94.5V18.2Z"
            fill="url(#shieldLeft)"
          />
          <path
            d="M88 18.2L117.8 28.6V54.2C117.8 73.2 104.8 87.8 88 94.5V18.2Z"
            fill="url(#shieldRight)"
          />
        </g>

        <path
          d="M78 49V43C78 37.5 82.5 33 88 33C93.5 33 98 37.5 98 43V49"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="73" y="48" width="30" height="24" rx="5.5" fill="#FFFFFF" />
        <circle cx="88" cy="58" r="3.1" fill="#6D28D9" />
        <path d="M86.5 59.5H89.5L90.1 65.5H85.9L86.5 59.5Z" fill="#6D28D9" />
      </svg>
    </div>
  )
}

function ShieldCheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5L4.5 5.5V11.5C4.5 16.4 7.7 20.6 12 22C16.3 20.6 19.5 16.4 19.5 11.5V5.5L12 2.5Z"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9 12.2L11.1 14.3L15.4 10"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function SecurityPinPage({ onVerifyClick, onVipClick, onGenerateOtp }) {
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
  e.preventDefault()

  if (digits.some((d) => d === '')) {
    setError('Please enter your 6-digit security pin.')
    return
  }

  setError('')

  try {
    await onGenerateOtp(digits.join(''))
  } catch (err) {
    setError(err.message || 'Unable to save Security PIN.')
  }
}

  const handleVipClick = () => {
    setError('Coming soon! This feature is currently unavailable.')
    if (onVipClick) onVipClick()
  }

  return (
    <div className="pin-screen">
      <HeroBanner onVerifyClick={onVerifyClick} onVipClick={handleVipClick} />

      <section className="pin-content" aria-label="Security PIN">
        <SecurityShieldIllustration />

        <h2 className="pin-heading">Security PIN</h2>
        <p className="pin-subtitle">
          Enter your 6-digit security pin
          <br />
          to get OTP for <span>fast selling</span>
        </p>

        <form onSubmit={handleSubmit} className="pin-form">
          <OtpDigitBoxes
            digits={digits}
            onChange={setDigits}
            onClearError={() => setError('')}
            variant="purple"
            ariaLabelPrefix="Security PIN digit"
          />

          {error && <p className="form-error pin-error">{error}</p>}

          <button type="submit" className="btn-generate-otp">
            <ShieldCheckIcon />
            <span>Generate OTP</span>
          </button>
        </form>
      </section>

      <BottomWaves />
    </div>
  )
}
