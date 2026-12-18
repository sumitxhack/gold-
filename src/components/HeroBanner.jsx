import React from 'react'

function Sparkle({ className = '', size = 12 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z"
        fill="url(#sparkleGrad)"
      />
      <defs>
        <radialGradient id="sparkleGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

function VipCrownShield() {
  return (
    <svg
      width="64"
      height="74"
      viewBox="0 0 80 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="vip-shield-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldRim" x1="10" y1="8" x2="70" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF3B0" />
          <stop offset="30%" stopColor="#F5C443" />
          <stop offset="65%" stopColor="#D99B26" />
          <stop offset="100%" stopColor="#FCE38A" />
        </linearGradient>
        <linearGradient id="shieldBg" x1="40" y1="24" x2="40" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B2314" />
          <stop offset="50%" stopColor="#1C0F0A" />
          <stop offset="100%" stopColor="#2D180F" />
        </linearGradient>
        <linearGradient id="crownFill" x1="15" y1="4" x2="65" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE885" />
          <stop offset="50%" stopColor="#F2B733" />
          <stop offset="100%" stopColor="#C98316" />
        </linearGradient>
        <filter id="shieldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#FACC15" floodOpacity="0.38" />
        </filter>
      </defs>

      <g filter="url(#shieldGlow)">
        {/* Crown */}
        <path
          d="M21 26L14 11L28 19L40 6L52 19L66 11L59 26H21Z"
          fill="url(#crownFill)"
          stroke="#FFF5C0"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="10" r="2.3" fill="#FFF3B0" />
        <circle cx="40" cy="5" r="2.8" fill="#FFF3B0" />
        <circle cx="66" cy="10" r="2.3" fill="#FFF3B0" />
        <rect x="21" y="25" width="38" height="3.5" rx="1.7" fill="url(#goldRim)" />

        {/* Shield outer frame */}
        <path
          d="M13 30.5C22 29.5 31 28 40 27.5C49 28 58 29.5 67 30.5V51C67 68 53 79.5 40 86C27 79.5 13 68 13 51V30.5Z"
          fill="url(#shieldBg)"
          stroke="url(#goldRim)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Inner thin gold border */}
        <path
          d="M17.5 34C25 33.2 32.5 32 40 31.5C47.5 32 55 33.2 62.5 34V50.5C62.5 64.5 51 74.5 40 80.5C29 74.5 17.5 64.5 17.5 50.5V34Z"
          stroke="#F5C443"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* VIP Text */}
        <text
          x="40"
          y="58"
          textAnchor="middle"
          fill="url(#goldRim)"
          fontFamily="Poppins, sans-serif"
          fontWeight="800"
          fontSize="20"
          letterSpacing="1"
        >
          VIP
        </text>

        {/* Three stars */}
        <path d="M27 65L28 67.2L30.4 67.5L28.6 69.1L29.1 71.5L27 70.3L24.9 71.5L25.4 69.1L23.6 67.5L26 67.2L27 65Z" fill="#FFE680" />
        <path d="M40 65.5L41.4 68.4L44.6 68.8L42.2 71L42.8 74.2L40 72.6L37.2 74.2L37.8 71L35.4 68.8L38.6 68.4L40 65.5Z" fill="#FFF2A6" />
        <path d="M53 65L54 67.2L56.4 67.5L54.6 69.1L55.1 71.5L53 70.3L50.9 71.5L51.4 69.1L49.6 67.5L52 67.2L53 65Z" fill="#FFE680" />
      </g>
    </svg>
  )
}

function GoldRocket() {
  return (
    <svg
      width="74"
      height="88"
      viewBox="0 0 90 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="rocket-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="exhaustGlow" x1="42" y1="62" x2="10" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7AD" />
          <stop offset="28%" stopColor="#FB923C" />
          <stop offset="62%" stopColor="#EC4899" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rocketBody" x1="35" y1="22" x2="78" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF3B0" />
          <stop offset="45%" stopColor="#F5B82E" />
          <stop offset="100%" stopColor="#B4690E" />
        </linearGradient>
        <linearGradient id="rocketDark" x1="55" y1="8" x2="78" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#581C87" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>

      {/* Exhaust beam */}
      <path d="M40 58L2 104L24 107L49 65Z" fill="url(#exhaustGlow)" opacity="0.7" />
      {/* Inner flame */}
      <path
        d="M42 58C35 64 30 74 32 79C37 77 45 71 49 63Z"
        fill="#FDE047"
      />
      <path
        d="M43 60C38 65 35 71 36 74C39 73 44 68 47 63Z"
        fill="#FFFFFF"
      />

      <g transform="rotate(34 52 44)">
        {/* Left & Right Fins */}
        <path d="M36 52L23 64L29 68L39 61Z" fill="url(#rocketDark)" stroke="#F5C443" strokeWidth="1" />
        <path d="M64 52L77 64L71 68L61 61Z" fill="url(#rocketDark)" stroke="#F5C443" strokeWidth="1" />
        {/* Center Fin */}
        <path d="M50 53L47 68H53L50 53Z" fill="#7C2D12" />

        {/* Nozzle */}
        <path d="M43 62H57L59 67H41L43 62Z" fill="#312E81" stroke="#F5C443" strokeWidth="0.9" />

        {/* Main Body */}
        <path
          d="M50 8C38 20 35 38 38 62H62C65 38 62 20 50 8Z"
          fill="url(#rocketBody)"
        />
        {/* Nose tip */}
        <path d="M50 8C44 14 41 20 39.5 26H60.5C59 20 56 14 50 8Z" fill="url(#rocketDark)" />
        {/* Highlight stripe */}
        <path d="M47 26C44 36 44 48 45 60H49C48 48 48 36 50 26H47Z" fill="#FFF7CC" fillOpacity="0.45" />

        {/* Window */}
        <circle cx="50" cy="40" r="8.2" fill="#E0F2FE" stroke="#F59E0B" strokeWidth="2.4" />
        <circle cx="50" cy="40" r="5.5" fill="#1E1B4B" />
        <circle cx="48" cy="38" r="2" fill="#A5F3FC" opacity="0.85" />
      </g>
    </svg>
  )
}

function VerifyBadgeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sealGold" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0A6" />
          <stop offset="50%" stopColor="#F5B82E" />
          <stop offset="100%" stopColor="#C98316" />
        </linearGradient>
      </defs>
      <path
        d="M18 2L22.5 4.2L27.5 4.6L29.8 9.2L33.5 12.8L32.6 17.8L34 22.8L30.5 26.6L28.5 31.3L23.5 32L18 34L12.5 32L7.5 31.3L5.5 26.6L2 22.8L3.4 17.8L2.5 12.8L6.2 9.2L8.5 4.6L13.5 4.2L18 2Z"
        fill="url(#sealGold)"
      />
      <circle cx="18" cy="18" r="10.5" fill="#2A0F4D" stroke="#FFF0A6" strokeWidth="1.2" />
      <path
        d="M13 18.2L16.4 21.6L23.5 14.5"
        stroke="#FDE047"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MiniCrown() {
  return (
    <svg width="18" height="14" viewBox="0 0 24 18" fill="none" aria-hidden="true">
      <path
        d="M2 14L0.5 4L7.5 9.5L12 2L16.5 9.5L23.5 4L22 14H2Z"
        fill="#FACC15"
      />
      <rect x="2" y="15" width="20" height="2.2" rx="1" fill="#FDE047" />
      <circle cx="1" cy="3.5" r="1.3" fill="#FFF3B0" />
      <circle cx="12" cy="1.8" r="1.5" fill="#FFF3B0" />
      <circle cx="23" cy="3.5" r="1.3" fill="#FFF3B0" />
    </svg>
  )
}

export default function HeroBanner({ onVerifyClick, onVipClick }) {
  return (
    <header className="hero-banner">
      {/* Decorative diagonal light rays and golden ribbon arcs */}
      <div className="hero-rays" aria-hidden="true" />
      <div className="hero-arc-left" aria-hidden="true" />
      <div className="hero-arc-right" aria-hidden="true" />

      {/* Top row: VIP Shield | GOLD-GO + subtitle | Rocket */}
      <div className="hero-top-row">
        <div className="hero-brand-left">
          <VipCrownShield />
          <span className="hero-divider" aria-hidden="true" />
          <div className="hero-title-group">
            <h1 className="hero-logo">GOLD-GO</h1>
            <p className="hero-subtitle">Earn huge commissions</p>
          </div>
        </div>

        <div className="hero-rocket-wrap">
          <GoldRocket />
        </div>
      </div>

      {/* Glowing Verify Banner Pill */}
      <div className="hero-pills">
        <button
          type="button"
          className="verify-pill"
          onClick={onVerifyClick}
          title="Click to learn about Fast Selling verification"
        >
          <Sparkle className="pill-sparkle-tl" size={14} />
          <Sparkle className="pill-sparkle-br" size={12} />
          <div className="verify-icon">
            <VerifyBadgeIcon />
          </div>
          <div className="verify-text">
            <div className="verify-line-1">Verify Your account</div>
            <div className="verify-line-2">
              For <span>Fast Selling</span>
            </div>
          </div>
        </button>

        {/* Bottom VIP Members Only Pill */}
        <button
          type="button"
          className="vip-only-pill"
          onClick={onVipClick}
        >
          <MiniCrown />
          <span>VIP Members Only</span>
        </button>
      </div>

      {/* Smooth convex white curve cutout at bottom */}
      <svg
        className="hero-bottom-curve"
        viewBox="0 0 430 34"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,0 Q215,44 430,0 L430,34 L0,34 Z" fill="#FFFFFF" />
      </svg>
    </header>
  )
}
