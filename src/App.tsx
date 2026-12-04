import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Estoque from './pages/Estoque'
import Veiculo from './pages/Veiculo'
import Sobre from './pages/Sobre'
import FAQ from './pages/FAQ'
import Contato from './pages/Contato'
import NotFound from './pages/NotFound'

export default function App() {
  return <BrowserRouter>
    <ScrollToTop/>
    <Header/>
    <main id="conteudo">
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/estoque" element={<Estoque/>}/>
        <Route path="/veiculo/:slug" element={<Veiculo/>}/>
        <Route path="/sobre" element={<Sobre/>}/>
        <Route path="/faq" element={<FAQ/>}/>
        <Route path="/contato" element={<Contato/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <Footer/>
    <WhatsAppFloat/>
  </BrowserRouter>
}
