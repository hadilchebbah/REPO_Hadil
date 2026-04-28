import { inscrireEleve } from '../services/user.service';
import background from '../assets/background_img.jpg'; 
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthNavbar from './Authnavbar';
import './Ins.css';
function Ins() {
  const navigate = useNavigate();
  
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [passw, setPassw] = useState("");
    const [date, setDate] = useState("");
    const [sexe, setSexe] = useState("");
    const [level, setLevel] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const dateInputRef = useRef(null);

    const handleDateWrapperClick = () => {
      if (dateInputRef.current) {
        dateInputRef.current.click();
      }
    };

    const togglePasswordVisibility = () => {
      setShowPassword((prev) => !prev);
    };
const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    const result = await inscrireEleve({
      full_name:      name,
      email:          email,
      mot_de_passe:   passw,
      date_naissance: date,
      sexe:           sexe === 'Homme' ? 'M' : 'F',
      classe:         level
    })

    // ─── Auto-login après inscription ──────────────────────────────────────
    const { login } = await import('../services/auth.service')
    const loginResult = await login({ email, mot_de_passe: passw })

    // loginResult.user.role === 'eleve' → redirige vers /eleve
    setName(""); setEmail(""); setPassw("")
    setDate(""); setSexe(""); setLevel("")

    navigate('/eleve')   // 👈 direct vers le dashboard élève

  } catch (err) {
    alert(err.message)
  }
}
    
    return (
       <div className="ins-page">
         <AuthNavbar />
         <img  src={background} alt="background" className="ins-background"/>
         <div className='ins-card'>
           <h1>Inscription</h1>
           <form onSubmit={handleSubmit}>
          
          <div className="field">
            <div className="form_row full">
              <label htmlFor="name">Nom complet</label>
              <div className="input-wrap">
                <span className="person_icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M4 20a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <input id="name" type="text" placeholder="nom et prenom"
                 value={name}  onChange={(e)=>setName(e.target.value)} required/>
              </div>
            </div>

            <div className="form_row full">
              <label htmlFor="email">E-mail</label>
              <div className="input-wrap">
                <span className="mail_icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <input id="email" type="email" placeholder="example@gmail.com" 
                value={email} onChange={(e)=>setEmail(e.target.value)} required/>
              </div>
            </div>
  
  <div className="form_row full">
  <label htmlFor="password">Mot de passe</label>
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
      aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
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
    <label>Date de naissance</label>

    <div className="input-wrap" onClick={handleDateWrapperClick} style={{ cursor: 'pointer' }}>
      {/* calendar icon */}
      <svg
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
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
  <label>Sexe</label>
        <div className="radio-group">
          <label className="radio-option">
            <input
              type="radio"
              name="sexe"
              value="Homme"
              checked={sexe === "Homme"}
              onChange={(e) => setSexe(e.target.value)}
              required
            /> Homme
          </label>
          <label className="radio-option">
            <input
              type="radio"
              name="sexe"
              value="Femme"
              checked={sexe === "Femme"}
              onChange={(e) => setSexe(e.target.value)}
              required
            /> Femme
          </label>
        </div>
  </div>
</div>

      
 

            <div className="form_row full">
              <label>Niveau</label>
              <div className="niveau_group">
                <label className="niveau-option" htmlFor="level-bem">
                  <input
                    type="radio"
                    id="level-bem"
                    name="level"
                    value="BEM"
                    checked={level === "BEM"}
                    onChange={(e) => setLevel(e.target.value)}
                    required
                  />
                  <span>BEM</span>
                </label>
                <label className="niveau-option" htmlFor="level-bac">
                  <input
                    type="radio"
                    id="level-bac"
                    name="level"
                    value="BAC"
                    checked={level === "BAC"}
                    onChange={(e) => setLevel(e.target.value)}
                    required
                  />
                  <span>BAC</span>
                </label>
              </div>
            </div>
          </div>
         <button type="submit" className='send_btn'>S'inscrire</button>
         </form>

       <p className="footer-text">
      Vous avez deja un compte ?
      <a href="/login">Se connecter</a>
    </p>

        </div>
        </div>     
    );}
export default Ins; 