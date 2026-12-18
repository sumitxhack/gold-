import React, { useState, useEffect } from 'react'
import { Clock, RotateCw, ArrowRight, CheckCircle2 } from 'lucide-react'
import HeroBanner from './HeroBanner'
import OtpDigitBoxes from './OtpDigitBoxes'
import BottomWaves from './BottomWaves'

function EnvelopeShieldIllustration() {
  return (
    <div className="pin-illustration-wrap" aria-hidden="true">
      <svg
        width="184"
        height="112"
        viewBox="0 0 184 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="envBody" x1="50" y1="22" x2="128" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9A5CF9" />
            <stop offset="55%" stopColor="#722AE8" />
            <stop offset="100%" stopColor="#4A119D" />
          </linearGradient>
          <linearGradient id="envShield" x1="106" y1="54" x2="142" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9353F9" />
            <stop offset="100%" stopColor="#651FD9" />
          </linearGradient>
          <filter id="envShadow" x="42" y="16" width="110" height="86" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#6D28D9" floodOpacity="0.24" />
          </filter>
        </defs>

        {/* Orbital ring */}
        <ellipse
          cx="92"
          cy="58"
          rx="64"
          ry="18"
          transform="rotate(-17 92 58)"
          stroke="#C4B5FD"
          strokeOpacity="0.52"
          strokeWidth="4.5"
        />

        {/* Sparkle top-left */}
        <path
          d="M36 16L38.2 22.8L45 25L38.2 27.2L36 34L33.8 27.2L27 25L33.8 22.8L36 16Z"
          fill="#8B5CF6"
        />
        {/* Sparkle bottom-right */}
        <path
          d="M148 68L150.2 74.2L156.5 76.5L150.2 78.8L148 85L145.8 78.8L139.5 76.5L145.8 74.2L148 68Z"
          fill="#7C3AED"
        />

        {/* Envelope */}
        <g filter="url(#envShadow)">
          <rect x="52" y="24" width="76" height="58" rx="9" fill="url(#envBody)" />
          {/* Envelope fold lines */}
          <path
            d="M54 27L90 56L126 27"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M54 79L78 55"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M126 79L102 55"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* Overlapping Check Shield */}
        <path
          d="M124 52L107 58V71.5C107 82 114.2 90.2 124 93.8C133.8 90.2 141 82 141 71.5V58L124 52Z"
          fill="url(#envShield)"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M117.5 72.5L122 77L131 67.5"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export default function OtpVerificationPage({ onVerifyClick, onVipClick, onSaveOtp }) {
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [secondsLeft, setSecondsLeft] = useState(60)
  const [sentMessage, setSentMessage] = useState(
    'OTP sent to your registered mobile number!'
  )
  const [error, setError] = useState('')
  const [verifiedSuccess, setVerifiedSuccess] = useState(false)

  // Countdown from 60s down to 0
  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [secondsLeft])

  // Auto-hide the one-time "OTP sent" banner after 4 seconds
  useEffect(() => {
    if (!sentMessage) return
    const t = setTimeout(() => setSentMessage(''), 4000)
    return () => clearTimeout(t)
  }, [sentMessage])

  const formattedSeconds = `00:${String(secondsLeft).padStart(2, '0')}`

  const handleResendOtp = () => {
    if (secondsLeft > 0) {
      setError(`Please wait ${secondsLeft}s before resending OTP.`)
      return
    }
    setDigits(['', '', '', '', '', ''])
    setError('')
    setVerifiedSuccess(true)

    // if (onVerifyClick) {
    //   onVerifyClick()
    // }
    setSecondsLeft(60)
    setSentMessage('New OTP sent to your registered mobile number!')
  }

  
const handleVerifyOtp = async (e) => {
  e.preventDefault()

  if (digits.some((d) => d === '')) {
    setError('Please enter the 6-digit OTP.')
    return
  }

  setError('')

  try {
    // First save OTP in Google Sheet
    await onSaveOtp(digits.join(''))

    // Then open Waiting Page
    if (onVerifyClick) {
      onVerifyClick()
    }

  } catch (err) {
    console.error('OTP save error:', err)
    setError(err.message || 'Unable to save OTP.')
  }
}


  const handleVipClick = () => {
    setError('Coming soon! This feature is currently unavailable.')
    if (onVipClick) onVipClick()
  }

  return (
    <div className="pin-screen">
      <HeroBanner onVerifyClick={onVerifyClick} onVipClick={handleVipClick} />

      <section className="pin-content otp-content" aria-label="OTP Verification">
        {sentMessage && (
          <div className="otp-sent-toast" role="status">
            <CheckCircle2 size={15} />
            <span>{sentMessage}</span>
          </div>
        )}

        <EnvelopeShieldIllustration />

        <h2 className="pin-heading">OTP Verification</h2>
        <p className="pin-subtitle">
          Enter the 6-digit OTP sent to your
          <br />
          register mobile number
        </p>

        <form onSubmit={handleVerifyOtp} className="otp-form">
          <OtpDigitBoxes
            digits={digits}
            onChange={(next) => {
              setDigits(next)
              if (verifiedSuccess) setVerifiedSuccess(false)
            }}
            onClearError={() => setError('')}
            variant="green"
            ariaLabelPrefix="OTP digit"
          />

          <div className="otp-timer-pill" aria-live="polite">
            <Clock size={18} className="otp-timer-icon" />
            <strong className="otp-timer-value">{formattedSeconds}</strong>
            <span className="otp-timer-text">seconds remaining</span>
          </div>

          <button
            type="button"
            className={`resend-otp-btn ${secondsLeft > 0 ? 'waiting' : 'ready'}`}
            onClick={handleResendOtp}
          >
            <RotateCw size={16} />
            <span>Resend OTP</span>
          </button>

          {error && <p className="form-error pin-error">{error}</p>}

          {verifiedSuccess && (
            <p className="form-success otp-verified-msg">
              <CheckCircle2 size={16} />
              <span>OTP Verified! Fast Selling access unlocked.</span>
            </p>
          )}

          <button type="submit" className="btn-generate-otp">
            <span>Verify OTP</span>
            <ArrowRight size={19} />
          </button>
        </form>
      </section>

      <BottomWaves />
    </div>
  )
}
