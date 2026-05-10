import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function RedirectAfterLogin() {
  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    const role = user.role

    console.log('Role détecté:', role)  // 👈 pour déboguer

    if (role === 'admin')              navigate('/admin',          { replace: true })
    else if (role === 'etablissement') navigate('/etablissement',  { replace: true })
    else                               navigate('/eleve',          { replace: true })
  }, [])

  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh' }}>
      Redirection...
    </div>
  )
}

export default RedirectAfterLogin