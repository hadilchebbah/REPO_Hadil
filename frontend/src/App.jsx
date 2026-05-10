import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { LanguageProvider } from './i18n/LanguageContext'
import { ThemeProvider } from './i18n/ThemeContext'

// ─── Pages publiques ──────────────────────────────────────────────────────────
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import Accueil   from './components/Accueil'
import Probleme  from './components/Probleme'
import Solution  from './components/Solution'
import Steps     from './components/Steps'
import Footer    from './components/Footer'
import PredictionPublique from './pages/PredictionPublique'

// ─── Pages protégées (un par profil) ─────────────────────────────────────────
import AdminLayout    from './pages/admin/AdminLayout'
import EleveDashboard from './pages/EleveDashboard'
import EtabLayout from './pages/etablissement/EtabLayout'

// ─── Auth ─────────────────────────────────────────────────────────────────────
import Cnx              from './auth/Cnx'
import Ins              from './auth/Ins'
import Verf             from './auth/Verf'
import CompteCree       from './auth/CompteCree'
import MDPoubliee       from './auth/MDPoubliee'
import NvMdp            from './auth/NvMdp'
import MotDePasseChange from './auth/MotDePasseChange'
import ModifierMDP      from './auth/ModifierMDP'

// ─── Utilitaires de routage ───────────────────────────────────────────────────
import ProtectedRoute     from './auth/ProtectedRoute'
import RedirectAfterLogin from './auth/RedirectAfterLogin'

// ─── Page d'accueil publique ──────────────────────────────────────────────────
function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Accueil />
      <Probleme />
      <Solution />
      <Steps />
      <Footer />
    </>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
function App() {
  return (
    <ThemeProvider>
    <LanguageProvider>
      <BrowserRouter>
        <Routes>

        {/* ── Publiques ── */}
        <Route path="/"        element={<HomePage />} />
        <Route path="/predire" element={<PredictionPublique />} />

        {/* ── Après login : redirige automatiquement selon le rôle ── */}
        <Route path="/redirect" element={<RedirectAfterLogin />} />

        {/* ── Pages protégées par rôle ── */}
        <Route path="/admin"
          element={<ProtectedRoute role="admin" element={<AdminLayout />} />}
        />
        <Route path="/eleve"
          element={<ProtectedRoute role="eleve" element={<EleveDashboard />} />}
        />

        <Route path="/etablissement"
          element={<ProtectedRoute role="etablissement" element={<EtabLayout />} />}
        />

        {/* ── Auth ── */}
        <Route path="/login"           element={<Cnx />} />
        <Route path="/inscription"     element={<Ins />} />
        <Route path="/verification"    element={<Verf />} />
        <Route path="/compte-cree"     element={<CompteCree />} />
        <Route path="/forgot-password" element={<MDPoubliee />} />
        <Route path="/nouveau-mdp"     element={<NvMdp />} />
        <Route path="/mdp-change"      element={<MotDePasseChange />} />
        <Route path="/modifier-mdp"    element={<ModifierMDP />} />

        </Routes>
      </BrowserRouter>
    </LanguageProvider>
    </ThemeProvider>
  )
}

export default App