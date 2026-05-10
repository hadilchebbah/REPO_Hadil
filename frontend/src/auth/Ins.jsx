import { inscrireEleve } from '../services/user.service';
import background from '../assets/background_img.jpg'; 
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthNavbar from './Authnavbar';
import { useLanguage } from '../i18n/LanguageContext';
import './Ins.css';

function Ins() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [passw, setPassw] = useState("");
  const [date, setDate] = useState("");
  const [sexe, setSexe] = useState("");
  const [level, setLevel] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [erreur, setErreur] = useState('');      // ✅ ajouté
  const [loading, setLoading] = useState(false); // ✅ ajouté
  const dateInputRef = useRef(null);

  const handleDateWrapperClick = () => {
    if (dateInputRef.current) dateInputRef.current.click();
  };

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreur('')
    setLoading(true)

    try {
      await inscrireEleve({
        full_name:      name,
        email:          email,
        mot_de_passe:   passw,
        date_naissance: date,
        sexe:           sexe === 'Homme' ? 'M' : 'F',
        classe:         level
      })

      // ✅ Sauvegarder email pour la page de vérification
      localStorage.setItem('verify_email', email)
      localStorage.setItem('verify_password', passw) // pour auto-login après vérification

      // ✅ Aller vers la page de vérification du code email
    navigate('/verification')

    } catch (err) {
      setErreur(err.message) // ✅ affiche l'erreur dans la page, pas alert()
    } finally {
      setLoading(false)
    }
  }
    
  return (
    <div className="ins-page">
      <AuthNavbar />
      <img src={background} alt="background" className="ins-background"/>
      <div className='ins-card'>
        <h1>{t('auth.insTitle')}</h1>
        <form onSubmit={handleSubmit}>
        
          <div className="field">
            <div className="form_row full">
              <label htmlFor="name">{t('auth.fullName')}</label>
              <div className="input-wrap">
                <span className="person_icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M4 20a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <input id="name" type="text" placeholder={t('auth.fullNamePlaceholder')}
                  value={name} onChange={(e) => setName(e.target.value)} required/>
              </div>
            </div>

            <div className="form_row full">
              <label htmlFor="email">{t('auth.email')}</label>
              <div className="input-wrap">
                <span className="mail_icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <input id="email" type="email" placeholder="example@gmail.com" 
                  value={email} onChange={(e) => setEmail(e.target.value)} required/>
              </div>
            </div>

            <div className="form_row full">
              <label htmlFor="password">{t('auth.password')}</label>
              <div className="input-wrap">
                <span className="lock_icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.9" />
                    <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                    <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
                  </svg>
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="············"
                  value={passw}
                  onChange={(e) => setPassw(e.target.value)}
                  required
                />
                <button
                  className="toggle_pw"
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? `${t('auth.password')} : masquer` : `${t('auth.password')} : afficher`}
                >
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="12" cy="12" r="2.8" fill="currentColor" />
                    {!showPassword && (
                      <path d="M4 4 20 20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <div className="row-2">
              <div className="field" style={{ marginBottom: 0 }}>
                <label>{t('auth.birthDate')}</label>
                <div className="input-wrap" onClick={handleDateWrapperClick} style={{ cursor: 'pointer' }}>
                  <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  <input
                    ref={dateInputRef}
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form_row sex_col">
                <label>{t('auth.sex')}</label>
                <div className="radio-group">
                  <label className="radio-option">
                    <input type="radio" name="sexe" value="Homme"
                      checked={sexe === "Homme"} onChange={(e) => setSexe(e.target.value)} required
                    /> {t('auth.male')}
                  </label>
                  <label className="radio-option">
                    <input type="radio" name="sexe" value="Femme"
                      checked={sexe === "Femme"} onChange={(e) => setSexe(e.target.value)} required
                    /> {t('auth.female')}
                  </label>
                </div>
              </div>
            </div>

            <div className="form_row full">
              <label>{t('auth.level')}</label>
              <div className="niveau_group">
                <label className="niveau-option" htmlFor="level-bem">
                  <input type="radio" id="level-bem" name="level" value="BEM"
                    checked={level === "BEM"} onChange={(e) => setLevel(e.target.value)} required />
                  <span>BEM</span>
                </label>
                <label className="niveau-option" htmlFor="level-bac">
                  <input type="radio" id="level-bac" name="level" value="BAC"
                    checked={level === "BAC"} onChange={(e) => setLevel(e.target.value)} required />
                  <span>BAC</span>
                </label>
              </div>
            </div>
          </div>

          {/* ✅ Message d'erreur stylisé */}
          {erreur && (
            <div style={{
              background: '#fff0f0',
              border: '1px solid #fca5a5',
              borderRadius: 8,
              padding: '10px 14px',
              marginBottom: 12,
              fontSize: '0.83rem',
              color: '#dc2626',
              fontWeight: 500,
              textAlign: 'center'
            }}>
              ❌ {erreur}
            </div>
          )}

          <button type="submit" className='send_btn' disabled={loading}>
            {loading ? t('auth.loading') : t('auth.signupSubmit')}
          </button>
        </form>

        <p className="footer-text">
          {t('auth.existingAccount')}
          <a href="/login">{t('auth.loginLink')}</a>
        </p>
      </div>
    </div>     
  );
}

export default Ins;