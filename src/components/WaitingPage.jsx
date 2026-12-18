import React from 'react'
import { Timer } from 'lucide-react'
import HeroBanner from './HeroBanner'

const loaderSegments = Array.from({ length: 12 }, (_, index) => index)

export default function WaitingPage() {
  return (
    <div className="waiting-page">
      <HeroBanner
        onVerifyClick={() => {}}
        onVipClick={() => {}}
      />

      <main className="waiting-content" aria-live="polite">
        <span className="waiting-dot waiting-dot-one" aria-hidden="true" />
        <span className="waiting-dot waiting-dot-two" aria-hidden="true" />
        <span className="waiting-dot waiting-dot-three" aria-hidden="true" />
        <span className="waiting-dot waiting-dot-four" aria-hidden="true" />

        <div className="waiting-loader" role="status" aria-label="Processing your request">
          <div className="waiting-spinner" aria-hidden="true">
            {loaderSegments.map((segment) => (
              <span
                className="waiting-spinner-segment"
                key={segment}
                style={{
                  transform: `rotate(${segment * 30}deg) translateY(-42px)`,
                  animationDelay: `${-segment * 0.1}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="waiting-title-wrap">
          <span className="waiting-rays waiting-rays-left" aria-hidden="true" />
          <h1>Please Wait...</h1>
          <span className="waiting-rays waiting-rays-right" aria-hidden="true" />
        </div>

        <p className="waiting-message">
          We are processing your request.
          <br />
          This may take a few seconds.
        </p>

        <div className="loading-pill">
          <Timer size={34} strokeWidth={2} aria-hidden="true" />
          <span className="loading-divider" aria-hidden="true" />
          <span>Loading...</span>
        </div>
      </main>

      <div className="waiting-bottom-wave" aria-hidden="true">
        <svg viewBox="0 0 768 160" preserveAspectRatio="none">
          <path
            d="M0 16 C130 5 205 72 350 82 C505 94 625 8 768 4 V160 H0 Z"
            fill="#f1ddff"
          />
          <path
            d="M0 45 C145 18 215 91 365 103 C530 117 640 30 768 25 V160 H0 Z"
            fill="#d2a0ff"
          />
          <path
            d="M0 81 C128 51 228 119 380 128 C548 138 637 57 768 47 V160 H0 Z"
            fill="#b86cf7"
          />
        </svg>
      </div>

      <style>{`
        .waiting-page {
          position: relative;
          display: flex;
          flex: 1;
          flex-direction: column;
          width: 100%;
          min-height: 100dvh;
          overflow: hidden;
          background:
            radial-gradient(circle at 50% 49%, rgba(245, 232, 255, 0.34), transparent 34%),
            #fff;
        }

        .waiting-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex: 1;
          min-height: 0;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 28px 20px 112px;
          text-align: center;
        }

        .waiting-loader {
          display: grid;
          width: 220px;
          height: 220px;
          flex: 0 0 auto;
          place-items: center;
          margin-bottom: 18px;
          border: 10px solid rgba(226, 199, 249, 0.32);
          border-radius: 50%;
          background: radial-gradient(circle, #fff 58%, rgba(247, 239, 255, 0.68) 100%);
          box-shadow: inset 0 0 0 10px rgba(248, 240, 255, 0.72);
        }

        .waiting-spinner {
          position: relative;
          width: 110px;
          height: 110px;
          animation: waiting-spinner-rotation 2.4s linear infinite;
          transform-origin: center;
          will-change: transform;
        }

        .waiting-spinner-segment {
          position: absolute;
          top: 50%;
          left: calc(50% - 6px);
          width: 12px;
          height: 27px;
          margin-top: -13.5px;
          border-radius: 8px;
          background: #6900e8;
          transform-origin: 50% 50%;
          animation: waiting-spinner-pulse 2.4s ease-in-out infinite;
        }

        @keyframes waiting-spinner-rotation {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes waiting-spinner-pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }

        .waiting-title-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 15px;
        }

        .waiting-content h1 {
          color: #21105c;
          font-size: clamp(36px, 8vw, 58px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -1.6px;
        }

        .waiting-rays {
          position: absolute;
          top: 50%;
          width: 30px;
          height: 36px;
          transform: translateY(-50%);
        }

        .waiting-rays::before,
        .waiting-rays::after {
          position: absolute;
          width: 8px;
          height: 21px;
          border-radius: 8px;
          background: #7200e8;
          content: '';
        }

        .waiting-rays::before {
          top: 0;
          transform: rotate(-32deg);
        }

        .waiting-rays::after {
          right: 2px;
          bottom: 0;
          transform: rotate(56deg);
        }

        .waiting-rays-left {
          left: -48px;
        }

        .waiting-rays-right {
          right: -48px;
          transform: translateY(-50%) scaleX(-1);
        }

        .waiting-message {
          margin: 0 0 22px;
          color: #7352b5;
          font-size: clamp(17px, 4.3vw, 26px);
          font-weight: 600;
          line-height: 1.55;
        }

        .loading-pill {
          display: flex;
          min-width: 260px;
          align-items: center;
          justify-content: center;
          gap: 18px;
          padding: 12px 25px;
          border: 2px solid #e8ccff;
          border-radius: 60px;
          background: rgba(248, 239, 255, 0.88);
          color: #6900df;
          font-size: 21px;
          font-weight: 700;
        }

        .loading-divider {
          width: 2px;
          height: 34px;
          background: #b77aff;
        }

        .waiting-dot {
          position: absolute;
          display: block;
          border-radius: 50%;
          background: #e7d0ff;
          pointer-events: none;
        }

        .waiting-dot-one {
          top: 36%;
          left: 9%;
          width: 17px;
          height: 17px;
        }

        .waiting-dot-two {
          top: 24%;
          right: 17%;
          width: 15px;
          height: 15px;
        }

        .waiting-dot-three {
          top: 57%;
          right: 9%;
          width: 22px;
          height: 22px;
          opacity: 0.72;
        }

        .waiting-dot-four {
          top: 64%;
          left: 15%;
          width: 9px;
          height: 9px;
          background: #cf9dff;
        }

        .waiting-bottom-wave {
          position: absolute;
          z-index: 1;
          right: 0;
          bottom: 0;
          left: 0;
          height: 88px;
          overflow: hidden;
        }

        .waiting-bottom-wave svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        @media (max-width: 480px) {
          .waiting-content {
            padding: 24px 18px 100px;
          }

          .waiting-loader {
            width: min(220px, 58vw);
            height: min(220px, 58vw);
            margin-bottom: 18px;
          }

          .waiting-spinner-segment {
            transform-origin: 50% 50%;
          }

          .waiting-content h1 {
            font-size: clamp(34px, 8vw, 48px);
            letter-spacing: -1.2px;
          }

          .waiting-message {
            margin-bottom: 20px;
            font-size: clamp(16px, 4.3vw, 22px);
          }

          .loading-pill {
            min-width: 250px;
            gap: 15px;
            padding: 11px 22px;
            font-size: 19px;
          }

          .waiting-bottom-wave {
            height: 78px;
          }
        }

        @media (max-height: 700px) {
          .waiting-content {
            padding-top: 16px;
            padding-bottom: 88px;
          }

          .waiting-loader {
            width: 176px;
            height: 176px;
            margin-bottom: 12px;
          }

          .waiting-title-wrap {
            margin-bottom: 10px;
          }

          .waiting-message {
            margin-bottom: 14px;
            line-height: 1.4;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .waiting-spinner {
            animation-duration: 3s;
          }

          .waiting-spinner-segment {
            animation-duration: 3s;
          }
        }
      `}</style>
    </div>
  )
}
