import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import ComoFunciona from './pages/ComoFunciona/ComoFunciona'
import Recursos from './pages/Recursos/Recursos'
import Fornecedores from './pages/Fornecedores/Fornecedores'
import Sobre from './pages/Sobre/Sobre'
import Governanca from './pages/Governanca/Governanca'
import GestaoTI from './pages/GestaoTI/GestaoTI'
import CuidadosServicos from './pages/CuidadosServicos/CuidadosServicos'
import Lgpd from './pages/Lgpd/Lgpd'
import Contato from './pages/Contato/Contato'
import { LocalProvider } from './context/LocalProvider'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app">
        <Navbar />
        <main className="main-content">
          <LocalProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/como-funciona" element={<ComoFunciona />} />
              <Route path="/recursos" element={<Recursos />} />
              <Route path="/fornecedores" element={<Fornecedores />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/governanca" element={<Governanca />} />
              <Route path="/gestao-ti" element={<GestaoTI />} />
              <Route path="/cuidados-servicos" element={<CuidadosServicos />} />
              <Route path="/lgpd" element={<Lgpd />} />
              <Route path="/contato" element={<Contato />} />
            </Routes>
          </LocalProvider>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
