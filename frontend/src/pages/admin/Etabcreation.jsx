import { useState, useCallback } from "react";
import { Building2, Mail, Lock, Phone, MapPin, CheckCircle, AlertCircle, ChevronDown } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { creerEtablissementCompte } from "../../services/etablissement.service";

const PHONE_LENGTH = 10;

const WILAYAS = [
  "Adrar","Chlef","Laghouat","Oum El Bouaghi","Batna","Béjaïa","Biskra","Béchar",
  "Blida","Bouira","Tamanrasset","Tébessa","Tlemcen","Tiaret","Tizi Ouzou","Alger",
  "Djelfa","Jijel","Sétif","Saïda","Skikda","Sidi Bel Abbès","Annaba","Guelma",
  "Constantine","Médéa","Mostaganem","M'Sila","Mascara","Ouargla","Oran","El Bayadh",
  "Illizi","Bordj Bou Arréridj","Boumerdès","El Tarf","Tindouf","Tissemsilt",
  "El Oued","Khenchela","Souk Ahras","Tipaza","Mila","Aïn Defla","Naâma",
  "Aïn Témouchent","Ghardaïa","Relizane","Timimoun","Bordj Badji Mokhtar",
  "Ouled Djellal","Béni Abbès","In Salah","In Guezzam","Touggourt","Djanet",
  "El M'Ghair","El Menia",
];

const initialForm = {
  nom: "", email: "", motDePasse: "", confirmerMdp: "",
  telephone: "", adresse: "", wilaya: "",
};

export default function Etabcreation() {
  const { language } = useLanguage()
  const tr = (en, fr) => (language === 'en' ? en : fr)
  const [form, setForm]         = useState(initialForm);
  const [errors, setErrors]     = useState({});
  const [success, setSuccess]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [apiError, setApiError] = useState(null);
  const [wilayaOpen, setWilayaOpen]   = useState(false);
  const [wilayaSearch, setWilayaSearch] = useState("");

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
    setApiError(null);
  }, []);

  const handlePhone = useCallback((e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, PHONE_LENGTH);
    setForm(prev => ({ ...prev, telephone: val }));
    setErrors(prev => ({ ...prev, telephone: undefined }));
    setApiError(null);
  }, []);

  const selectWilaya = (w) => {
    setForm(prev => ({ ...prev, wilaya: w }));
    setErrors(prev => ({ ...prev, wilaya: undefined }));
    setWilayaOpen(false);
    setWilayaSearch("");
  };

  const filteredWilayas = WILAYAS.filter(w =>
    w.toLowerCase().includes(wilayaSearch.toLowerCase())
  );

  const validate = () => {
    const e = {};
    if (!form.nom.trim())           e.nom         = tr("Institution name is required", "Nom de l'établissement requis");
    if (!form.email.trim())         e.email       = tr("Email is required", "Email requis");
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = tr("Invalid email", "Email invalide");
    if (!form.motDePasse)           e.motDePasse  = tr("Password is required", "Mot de passe requis");
    else if (form.motDePasse.length < 8) e.motDePasse = tr("Minimum 8 characters", "Minimum 8 caractères");
    if (form.confirmerMdp !== form.motDePasse) e.confirmerMdp = tr("Passwords do not match", "Les mots de passe ne correspondent pas");
    if (!form.telephone)            e.telephone   = tr("Phone number is required", "Numéro de téléphone requis");
    else if (form.telephone.length < PHONE_LENGTH) e.telephone = tr(`Incomplete number — ${PHONE_LENGTH} digits required (entered: ${form.telephone.length})`, `Numéro incomplet — ${PHONE_LENGTH} chiffres requis (saisi : ${form.telephone.length})`);
    if (!form.wilaya.trim())        e.wilaya      = tr("Wilaya is required", "Wilaya requise");
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    setApiError(null);

    try {
      await creerEtablissementCompte({
        nom:       form.nom,
        email:     form.email,
        motDePasse: form.motDePasse,
        telephone: form.telephone,
        adresse:   form.adresse,
        wilaya:    form.wilaya,
        type:      null
      });
      setSuccess(true);
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      setApiError(err.message || tr("❌ Error while creating account.", "❌ Erreur lors de la création du compte."));
    } finally {
      setLoading(false);
    }
  };

  const fieldWrap = { display: "flex", flexDirection: "column", gap: 6 };

  const label = (txt) => (
    <label style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{txt}</label>
  );

  const inputStyle = (hasError) => ({
    width: "100%", padding: "11px 14px 11px 40px", borderRadius: 9,
    border: `1.5px solid ${hasError ? "#ef4444" : "#d1d5db"}`,
    fontSize: 14, color: "#111827", outline: "none",
    fontFamily: "Poppins, sans-serif", background: "#fff",
    boxSizing: "border-box", transition: "border-color 0.15s",
  });

  const iconWrap = {
    position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
    color: "#6b7280", pointerEvents: "none",
  };

  const errorMsg = (key) => errors[key] ? (
    <span style={{ fontSize: 12, color: "#ef4444", display: "flex", alignItems: "center", gap: 4 }}>
      <AlertCircle size={12} /> {errors[key]}
    </span>
  ) : null;

  return (
    <div className="etabcreation-page" style={{ padding: "32px 36px", fontFamily: "Poppins, sans-serif" }}>
      {/* Titre */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#111827", margin: 0 }}>
          {tr('Create institution account', "Création de compte établissement")}
        </h1>
        <p style={{ fontSize: 14, color: "#6b7280", marginTop: 6 }}>
          {tr('Fill the information to create a new account', 'Remplissez les informations pour créer un nouveau compte')}
        </p>
      </div>

      {/* Carte centrée */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ width: "100%", maxWidth: 640, background: "#fff", borderRadius: 16, border: "1px solid #dbeafe", padding: "36px 40px", boxShadow: "0 2px 12px rgba(30,64,175,0.07)" }}>

          {/* Succès */}
          {success && (
            <div style={{ background: "#d1fae5", border: "1px solid #6ee7b7", borderRadius: 10, padding: "14px 18px", marginBottom: 24, display: "flex", alignItems: "center", gap: 10, color: "#065f46", fontSize: 14, fontWeight: 500 }}>
              <CheckCircle size={18} color="#059669" />
              {tr('Institution account created successfully!', "Compte établissement créé avec succès !")}
            </div>
          )}

          {/* Erreur API */}
          {apiError && (
            <div style={{ background: "#fee2e2", border: "1px solid #fca5a5", borderRadius: 10, padding: "14px 18px", marginBottom: 24, display: "flex", alignItems: "center", gap: 10, color: "#991b1b", fontSize: 14, fontWeight: 500 }}>
              <AlertCircle size={18} color="#ef4444" />
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: "grid", gap: 20 }}>

              {/* Nom */}
              <div style={fieldWrap}>
                {label(tr("Institution name *", "Nom de l'établissement *"))}
                <div style={{ position: "relative" }}>
                  <span style={iconWrap}><Building2 size={16} /></span>
                  <input type="text" name="nom" value={form.nom} onChange={handleChange}
                    placeholder={tr('Ex: Ibn Khaldoun High School', 'Ex: Lycée Ibn Khaldoun')} style={inputStyle(errors.nom)} autoComplete="organization" />
                </div>
                {errorMsg("nom")}
              </div>

              {/* Email */}
              <div style={fieldWrap}>
                {label(tr('Email address *','Adresse email *'))}
                <div style={{ position: "relative" }}>
                  <span style={iconWrap}><Mail size={16} /></span>
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder={tr('institution@example.com','etablissement@example.com')} style={inputStyle(errors.email)} autoComplete="email" />
                </div>
                {errorMsg("email")}
              </div>

              {/* Mot de passe */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={fieldWrap}>
                  {label(tr('Password *','Mot de passe *'))}
                  <div style={{ position: "relative" }}>
                    <span style={iconWrap}><Lock size={16} /></span>
                    <input type="password" name="motDePasse" value={form.motDePasse} onChange={handleChange}
                      placeholder={tr('Min. 8 characters','Min. 8 caractères')} style={inputStyle(errors.motDePasse)} autoComplete="new-password" />
                  </div>
                  {errorMsg("motDePasse")}
                </div>
                <div style={fieldWrap}>
                  {label(tr('Confirm password *','Confirmer mot de passe *'))}
                  <div style={{ position: "relative" }}>
                    <span style={iconWrap}><Lock size={16} /></span>
                    <input type="password" name="confirmerMdp" value={form.confirmerMdp} onChange={handleChange}
                      placeholder={tr('Repeat the password','Répéter le mot de passe')} style={inputStyle(errors.confirmerMdp)} autoComplete="new-password" />
                  </div>
                  {errorMsg("confirmerMdp")}
                </div>
              </div>

              {/* Téléphone */}
              <div style={fieldWrap}>
                {label(tr('Phone number * (10 digits)','Numéro de téléphone * (10 chiffres)'))}
                <div style={{ position: "relative" }}>
                  <span style={iconWrap}><Phone size={16} /></span>
                  <input type="tel" name="telephone" value={form.telephone} onChange={handlePhone}
                    placeholder="0555 123 456" style={inputStyle(errors.telephone)} autoComplete="tel" inputMode="numeric" />
                  <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", fontSize: 12, color: form.telephone.length === PHONE_LENGTH ? "#22c55e" : "#9ca3af", fontWeight: 500 }}>
                    {form.telephone.length}/{PHONE_LENGTH}
                  </span>
                </div>
                {errorMsg("telephone")}
              </div>

              {/* Wilaya + Adresse */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 16 }}>

                {/* Wilaya dropdown */}
                <div style={fieldWrap}>
                  {label(tr('Wilaya *', 'Wilaya *'))}
                  <div style={{ position: "relative" }}>
                    <span style={iconWrap}><MapPin size={16} /></span>
                    <button type="button" onClick={() => setWilayaOpen(!wilayaOpen)}
                      style={{
                        ...inputStyle(errors.wilaya),
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        cursor: "pointer", textAlign: "left", padding: "11px 36px 11px 40px",
                        color: form.wilaya ? "#111827" : "#9ca3af",
                      }}>
                      {form.wilaya || tr('Choose...','Choisir...')}
                    </button>
                    <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#6b7280" }}>
                      <ChevronDown size={15} style={{ transform: wilayaOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
                    </span>

                    {wilayaOpen && (
                      <div style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, background: "#fff", border: "1.5px solid #d1d5db", borderRadius: 9, boxShadow: "0 8px 24px rgba(0,0,0,0.1)", zIndex: 100, overflow: "hidden" }}>
                        <div style={{ padding: "8px 10px", borderBottom: "1px solid #f0f4ff" }}>
                            <input
                            type="text"
                            placeholder={tr('Search...','Rechercher...')}
                            value={wilayaSearch}
                            onChange={e => setWilayaSearch(e.target.value)}
                            autoFocus
                            style={{ width: "100%", padding: "7px 10px", border: "1px solid #e5e9f5", borderRadius: 6, fontSize: 13, fontFamily: "Poppins, sans-serif", outline: "none", boxSizing: "border-box" }}
                          />
                        </div>
                        <div style={{ maxHeight: 200, overflowY: "auto" }}>
                            {filteredWilayas.length === 0 ? (
                            <div style={{ padding: "12px 14px", fontSize: 13, color: "#9ca3af" }}>{tr('No results','Aucun résultat')}</div>
                          ) : filteredWilayas.map(w => (
                            <button key={w} type="button" onClick={() => selectWilaya(w)}
                              style={{
                                width: "100%", padding: "9px 14px", textAlign: "left", border: "none",
                                background: form.wilaya === w ? "#eff6ff" : "transparent",
                                color: form.wilaya === w ? "#1E40AF" : "#111827",
                                fontSize: 13, fontFamily: "Poppins, sans-serif", cursor: "pointer",
                                fontWeight: form.wilaya === w ? 600 : 400,
                              }}
                              onMouseEnter={e => { if (form.wilaya !== w) e.currentTarget.style.background = "#f8faff"; }}
                              onMouseLeave={e => { if (form.wilaya !== w) e.currentTarget.style.background = "transparent"; }}
                            >
                              {w}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  {errorMsg("wilaya")}
                </div>

                {/* Adresse */}
                <div style={fieldWrap}>
                  {label(tr('Address', 'Adresse'))}
                  <div style={{ position: "relative" }}>
                    <span style={iconWrap}><MapPin size={16} /></span>
                    <input type="text" name="adresse" value={form.adresse} onChange={handleChange}
                      placeholder={tr('Street, neighborhood...', 'Rue, quartier...')} style={inputStyle(false)} />
                  </div>
                </div>
              </div>

              {/* Bouton */}
              <button type="submit" disabled={loading}
                style={{
                  marginTop: 8, padding: "13px 0",
                  background: loading ? "#93c5fd" : "#1E40AF",
                  color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700,
                  cursor: loading ? "not-allowed" : "pointer", fontFamily: "Poppins, sans-serif",
                  transition: "background 0.2s", width: "100%",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                }}>
                {loading ? tr('Creating…','Création en cours…') : tr('Create account','Créer le compte')}
              </button>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
}