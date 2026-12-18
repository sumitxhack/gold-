import React, { useState, useEffect } from 'react'
import { X, ShieldCheck, Crown, KeyRound, UserSearch, UserPlus, CheckCircle2 } from 'lucide-react'
import {
  registerUser,
  recoverAccountByContact,
  resetUserPassword,
} from '../utils/authStore'

export default function ActionModal({ type, onClose, onPrefillAccount, onSwitchModal }) {
  const [account, setAccount] = useState('')
  const [contact, setContact] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    setAccount('')
    setContact('')
    setPassword('')
    setConfirmPassword('')
    setError('')
    setSuccess('')
  }, [type])

  if (!type) return null

  const handleRegister = (e) => {
    e.preventDefault()
    setError('')
    const res = registerUser({ account, contact, password, confirmPassword })
    if (!res.ok) {
      setError(res.error)
      return
    }
    setSuccess(`Account "${res.user.account}" created! You can sign in now.`)
    setTimeout(() => {
      onPrefillAccount(res.user.account)
      onClose()
    }, 1000)
  }

  const handleForgotAccount = (e) => {
    e.preventDefault()
    setError('')
    const res = recoverAccountByContact(contact)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setSuccess(`Found account: ${res.account}`)
    onPrefillAccount(res.account)
  }

  const handleForgotPassword = (e) => {
    e.preventDefault()
    setError('')
    const res = resetUserPassword(account, password)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setSuccess(`Password updated for "${res.account}".`)
    setTimeout(() => {
      onPrefillAccount(res.account)
      onClose()
    }, 1000)
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {type === 'register' && (
          <>
            <div className="modal-header">
              <div className="modal-icon-badge">
                <UserPlus size={20} />
              </div>
              <div>
                <h2>Create VIP Account</h2>
                <p>Join GOLD-GO and earn huge commissions</p>
              </div>
            </div>

            <form onSubmit={handleRegister} className="modal-form">
              <input
                type="text"
                className="auth-input"
                placeholder="Choose account username"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                autoFocus
              />
              <input
                type="text"
                className="auth-input"
                placeholder="Email or phone (for recovery)"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
              <input
                type="password"
                className="auth-input"
                placeholder="Create password (min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <input
                type="password"
                className="auth-input"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              {error && <p className="form-error">{error}</p>}
              {success && (
                <p className="form-success">
                  <CheckCircle2 size={15} /> {success}
                </p>
              )}

              <button type="submit" className="btn-primary">
                Create Account
              </button>
            </form>
          </>
        )}

        {type === 'forgot-account' && (
          <>
            <div className="modal-header">
              <div className="modal-icon-badge">
                <UserSearch size={20} />
              </div>
              <div>
                <h2>Forgot Account</h2>
                <p>Recover your GOLD-GO account ID</p>
              </div>
            </div>

            <form onSubmit={handleForgotAccount} className="modal-form">
              <input
                type="text"
                className="auth-input"
                placeholder="Enter registered email or phone"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                autoFocus
              />
              <p className="modal-hint">Demo email: demo@goldgo.vip</p>

              {error && <p className="form-error">{error}</p>}
              {success && (
                <p className="form-success">
                  <CheckCircle2 size={15} /> {success}
                </p>
              )}

              <button type="submit" className="btn-primary">
                Find Account
              </button>
            </form>
          </>
        )}

        {type === 'forgot-password' && (
          <>
            <div className="modal-header">
              <div className="modal-icon-badge">
                <KeyRound size={20} />
              </div>
              <div>
                <h2>Reset Password</h2>
                <p>Enter your account and choose a new password</p>
              </div>
            </div>

            <form onSubmit={handleForgotPassword} className="modal-form">
              <input
                type="text"
                className="auth-input"
                placeholder="Enter your account"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                autoFocus
              />
              <input
                type="password"
                className="auth-input"
                placeholder="New password (min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {error && <p className="form-error">{error}</p>}
              {success && (
                <p className="form-success">
                  <CheckCircle2 size={15} /> {success}
                </p>
              )}

              <button type="submit" className="btn-primary">
                Update Password
              </button>
            </form>
          </>
        )}

        {type === 'verify-info' && (
          <>
            <div className="modal-header">
              <div className="modal-icon-badge gold">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h2>Verify for Fast Selling</h2>
                <p>Unlock instant payouts &amp; higher commissions</p>
              </div>
            </div>
            <div className="modal-info-body">
              <ul>
                <li>Sign in to your GOLD-GO account or register as a VIP member.</li>
                <li>Complete 1-tap account verification inside your dashboard.</li>
                <li>Enjoy priority Fast Selling &amp; 12% instant commission rewards.</li>
              </ul>
            </div>
          </>
        )}

        {type === 'vip-info' && (
          <>
            <div className="modal-header">
              <div className="modal-icon-badge gold">
                <Crown size={20} />
              </div>
              <div>
                <h2>VIP Members Only</h2>
                <p>Exclusive commission tiers for GOLD-GO VIPs</p>
              </div>
            </div>
            <div className="modal-info-body">
              <p className="modal-demo-box">
                Try Demo Login: <strong>vip_demo</strong> / <strong>123456</strong>
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onPrefillAccount('vip_demo', '123456')
                  onClose()
                }}
              >
                Fill Demo Credentials
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
