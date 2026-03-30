import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Accueil from './components/Accueil'
import Probleme from './components/Probleme'
import Solution from './components/Solution'
import Steps from './components/Steps'
import Footer from './components/Footer'

function App() {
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

export default App