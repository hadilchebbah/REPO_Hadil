import { useRef, useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import background from '../assets/background_img.jpg'
import AuthNavbar from './AuthNavbar'
import './Verf.css'

const TIMER_DURATION = 45

function Verf() {
  const navigate = useNavigate()
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [seconds, setSeconds] = useState(TIMER_DURATION)
  const [isRunning, setIsRunning] = useState(true)
  const [toast, setToast] = useState('')
  const inputRefs = useRef([])
  const intervalRef = useRef(null)
  const toastRef = useRef(null)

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
        if (prev <= 1) { clearInterval(intervalRef.current); setIsRunning(false); return 0 }
        return prev - 1
      })
    }, 1000)
  }, [])

  useEffect(() => {
    startTimer(TIMER_DURATION)
    return () => { clearInterval(intervalRef.current); clearTimeout(toastRef.current) }
  }, [startTimer])

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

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

  const handleContinue = () => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    navigate('/compte-cree')
  }

  const handleResend = () => {
    setCode(['', '', '', '', '', ''])
    inputRefs.current[0]?.focus()
    showToast('✉ Un nouveau code a été envoyé à votre email')
    startTimer(TIMER_DURATION)
  }

  return (
    <div className="verf-page">
      <AuthNavbar />
      <img src={background} alt="background" className="verf-background" />
      <div className="verf-card">
        <h1 className="verf-title">Verification</h1>
        <p className="verf-subtitle">le code a ete envoye a<br />example@gmail.com</p>

        <div className="verf-code-row">
          {code.map((digit, index) => (
            <input key={index} ref={el => { inputRefs.current[index] = el }}
              type="text" inputMode="numeric" maxLength="1" placeholder="-"
              value={digit}
              onChange={e => handleChange(index, e.target.value)}
              onKeyDown={e => handleKeyDown(index, e)}
              onPaste={handlePaste} />
          ))}
        </div>

        <p className={`verf-timer${seconds <= 10 ? ' verf-timer--urgent' : ''}`}>{formatTime(seconds)}</p>
        <button className="verf-resend" type="button" onClick={handleResend} disabled={isRunning}>Renvoyer</button>
        {toast && <p className="verf-toast">{toast}</p>}
        <button className="verf-continue" type="button" onClick={handleContinue}>Continuer</button>
      </div>
    </div>
  )
}

export default Verf