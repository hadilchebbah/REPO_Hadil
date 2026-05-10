import { useRef, useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { verifierCompte, demanderReinitialisation } from '../services/auth.service'
import background from '../assets/background_img.jpg'
import AuthNavbar from './AuthNavbar'
import { useLanguage } from '../i18n/LanguageContext'
import './Verf.css'

const TIMER_DURATION = 45

function Verf() {
  const navigate  = useNavigate()
  const { t } = useLanguage()
  const [code,      setCode]      = useState(['', '', '', '', '', ''])
  const [seconds,   setSeconds]   = useState(TIMER_DURATION)
  const [isRunning, setIsRunning] = useState(true)
  const [toast,     setToast]     = useState('')
  const [erreur,    setErreur]    = useState('')
  const [loading,   setLoading]   = useState(false)
  const inputRefs   = useRef([])
  const intervalRef = useRef(null)
  const toastRef    = useRef(null)

  // Récupérer l'email et le contexte (inscription ou reset)
  const email   = localStorage.getItem('verify_email') || localStorage.getItem('reset_email') || 'votre email'
  const context = localStorage.getItem('verify_email') ? 'inscription' : 'reset'

  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastRef.current)
    toastRef.current = setTimeout(() => setToast(''), 3500)
  }, [])

  const startTimer = useCallback((duration) => {
    clearInterval(intervalRef.current)
    setSeconds(duration)
    setIsRunning(true)
    intervalRef.current = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }, [])

  useEffect(() => {
    startTimer(TIMER_DURATION)
    return () => {
      clearInterval(intervalRef.current)
      clearTimeout(toastRef.current)
    }
  }, [startTimer])

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const handleChange = (index, value) => {
    const nextChar = value.replace(/\D/g, '').slice(-1)
    const nextCode = [...code]
    nextCode[index] = nextChar
    setCode(nextCode)
    if (nextChar && index < 5) inputRefs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !code[index] && index > 0) {
      const nextCode = [...code]
      nextCode[index - 1] = ''
      setCode(nextCode)
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (event) => {
    event.preventDefault()
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted) return
    const nextCode = ['', '', '', '', '', '']
    pasted.split('').forEach((ch, i) => { nextCode[i] = ch })
    setCode(nextCode)
    inputRefs.current[Math.min(pasted.length, 5)]?.focus()
  }

const handleContinue = async () => {
  setErreur('')
  const codeComplet = code.join('')

  if (codeComplet.length < 6) {
    setErreur(t('auth.enterCode') || 'Veuillez entrer le code complet à 6 chiffres.')
    return
  }

  setLoading(true)
  try {
    if (context === 'inscription') {
      // ✅ verifierCompte retourne maintenant token + user
      const result = await verifierCompte({ email, code: codeComplet })
      
      // ✅ Sauvegarder token et user directement
      localStorage.setItem('token', result.data.token)
      localStorage.setItem('user', JSON.stringify(result.data.user))

      // ✅ Nettoyer
      localStorage.removeItem('verify_email')
      localStorage.removeItem('verify_password')
      clearInterval(intervalRef.current)

      // ✅ Rediriger vers dashboard élève
      navigate('/eleve')

    } else {
      localStorage.setItem('reset_code', codeComplet)
      clearInterval(intervalRef.current)
      navigate('/nouveau-mdp')
    }
  } catch (err) {
    setErreur(err.message)
  } finally {
    setLoading(false)
  }
}
  const handleResend = async () => {
    setLoading(true)
    try {
      if (context === 'inscription') {
        // Renvoyer code vérification compte
        await fetch('http://localhost:3000/api/auth/renvoyer-code', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        })
      } else {
        // Renvoyer code reset mot de passe
        await demanderReinitialisation({ email })
      }
      setCode(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
      showToast(t('auth.codeSent') || 'Un nouveau code a été envoyé à votre email')
      startTimer(TIMER_DURATION)
    } catch (err) {
      setErreur(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="verf-page">
      <AuthNavbar />
      <img src={background} alt="background" className="verf-background" />
      <div className="verf-card">
        <h1 className="verf-title">{t('auth.verifyTitle')}</h1>
        <p className="verf-subtitle">
          {t('auth.verifySubtitle')}<br />
          <strong>{email}</strong>
        </p>

        <div className="verf-code-row">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={el => { inputRefs.current[index] = el }}
              type="text"
              inputMode="numeric"
              maxLength="1"
              placeholder="-"
              value={digit}
              onChange={e => handleChange(index, e.target.value)}
              onKeyDown={e => handleKeyDown(index, e)}
              onPaste={handlePaste}
            />
          ))}
        </div>

        <p className={`verf-timer${seconds <= 10 ? ' verf-timer--urgent' : ''}`}>
          {formatTime(seconds)}
        </p>

        {erreur && (
          <p style={{ color: '#dc2626', fontSize: '0.85rem',
            marginBottom: '0.5rem', textAlign: 'center' }}>
            {erreur}
          </p>
        )}

        <button
          className="verf-resend"
          type="button"
          onClick={handleResend}
          disabled={isRunning || loading}
        >
          {loading ? t('auth.loading') : t('auth.resend')}
        </button>

        {toast && <p className="verf-toast">{toast}</p>}

        <button
          className="verf-continue"
          type="button"
          onClick={handleContinue}
          disabled={loading}
        >
          {loading ? t('auth.verifying') : t('auth.continue')}
        </button>
      </div>
    </div>
  )
}

export default Verf