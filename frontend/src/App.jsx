import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import Accueil   from './components/Accueil'
import Probleme  from './components/Probleme'
import Solution  from './components/Solution'
import Steps     from './components/Steps'
import Footer    from './components/Footer'
import AdminLayout        from './pages/admin/AdminLayout'
import EleveDashboard     from './pages/EleveDashboard'
import PredictionPublique from './pages/PredictionPublique'
import EtabLayout         from './Etablissement/EtabLayout'

// Auth
import Cnx              from './auth/Cnx'
import Ins              from './auth/Ins'
import Verf             from './auth/Verf'
import CompteCree       from './auth/CompteCree'
import MDPoubliee       from './auth/MDPoubliee'
import NvMdp            from './auth/NvMdp'
import MotDePasseChange from './auth/MotDePasseChange'
import ModifierMDP      from './auth/ModifierMDP'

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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                element={<HomePage />} />
        <Route path="/admin"           element={<AdminLayout />} />
        <Route path="/eleve"           element={<EleveDashboard />} />
        <Route path="/predire"         element={<PredictionPublique />} />
        <Route path="/etablissement"   element={<EtabLayout />} />

        {/* Auth */}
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
  )
}

export default App