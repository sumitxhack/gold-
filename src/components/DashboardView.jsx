import React, { useState } from 'react'
import {
  ShieldCheck,
  Sparkles,
  LogOut,
  TrendingUp,
  Zap,
  Crown,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import { verifyUserAccount, recordFastSale } from '../utils/authStore'

export default function DashboardView({
  session,
  user,
  onUserUpdated,
  onLogout,
  onSwitchToRegister,
}) {
  const isGuest = session?.mode === 'guest'
  const [saleNotice, setSaleNotice] = useState('')

  const handleVerifyNow = () => {
    if (isGuest || !user) return
    const updated = verifyUserAccount(user.account)
    if (updated) {
      onUserUpdated(updated)
      setSaleNotice('Account verified! Fast Selling & 12% commissions unlocked.')
    }
  }

  const handleQuickSell = () => {
    if (isGuest || !user) return
    const amount = 250
    const res = recordFastSale(user.account, amount)
    if (res) {
      onUserUpdated(res.user)
      setSaleNotice(
        `Fast Sale completed (+$${amount.toFixed(2)}) • Commission earned: +$${res.commissionEarned.toFixed(2)}`
      )
    }
  }

  return (
    <div className="dashboard-wrap">
      <div className="dash-hero">
        <div className="dash-top-bar">
          <div className="dash-brand">
            <Crown size={18} className="gold-text" />
            <span>GOLD-GO</span>
          </div>
          <button type="button" className="dash-logout-btn" onClick={onLogout}>
            <LogOut size={15} />
            <span>Sign out</span>
          </button>
        </div>

        <div className="dash-profile">
          <div className="dash-avatar">
            {isGuest ? 'G' : user?.account?.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="dash-name-row">
              <h2>{isGuest ? 'Guest Visitor' : user?.account}</h2>
              <span className={`tier-badge ${user?.verified ? 'verified' : ''}`}>
                {isGuest ? 'Preview Mode' : user?.vipTier}
              </span>
            </div>
            <p className="dash-sub">
              {isGuest
                ? 'Sign in or Register to unlock VIP commissions'
                : user?.verified
                ? 'Verified Fast Seller • Priority Payouts Active'
                : 'Unverified • Verify your account for Fast Selling'}
            </p>
          </div>
        </div>
      </div>

      <div className="dash-body">
        {!isGuest && user && !user.verified && (
          <div className="dash-verify-card">
            <div className="dash-verify-left">
              <ShieldCheck size={22} className="gold-text" />
              <div>
                <strong>Verify Your Account</strong>
                <p>Enable Fast Selling &amp; instant commission payouts</p>
              </div>
            </div>
            <button type="button" className="dash-verify-btn" onClick={handleVerifyNow}>
              Verify Now
            </button>
          </div>
        )}

        {!isGuest && user && user.verified && (
          <div className="dash-verified-banner">
            <CheckCircle2 size={18} />
            <span>Fast Selling Verified • 12% Commission Tier Active</span>
          </div>
        )}

        <div className="dash-stats-grid">
          <div className="stat-card">
            <span className="stat-label">Wallet Balance</span>
            <strong className="stat-value">
              ${isGuest ? '0.00' : user?.balance?.toFixed(2)}
            </strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Total Commissions</span>
            <strong className="stat-value purple">
              ${isGuest ? '0.00' : user?.commissions?.toFixed(2)}
            </strong>
          </div>
        </div>

        {saleNotice && (
          <div className="dash-toast">
            <Sparkles size={16} />
            <span>{saleNotice}</span>
          </div>
        )}

        <div className="dash-actions">
          {isGuest ? (
            <div className="guest-cta-box">
              <TrendingUp size={24} className="purple-text" />
              <h3>Ready to earn huge commissions?</h3>
              <p>
                Create a free GOLD-GO VIP account to start Fast Selling and earning
                up to 12% commission per order.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={onSwitchToRegister}
              >
                Register VIP Account <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-primary dash-sell-btn"
              onClick={handleQuickSell}
            >
              <Zap size={17} />
              <span>Simulate Fast Sale ($250 Order)</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
