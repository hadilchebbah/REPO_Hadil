import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Accueil from './components/Accueil'
import Probleme from './components/Probleme'
import Solution from './components/Solution'
import Steps from './components/Steps'
import Footer from './components/Footer'
import AdminLayout from './pages/admin/AdminLayout'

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
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminLayout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App