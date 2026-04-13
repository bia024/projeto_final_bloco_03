import { BrowserRouter, Route, Routes } from 'react-router-dom'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import Home from './pages/home/Home'
import NotFound from './pages/notfound/NotFound'
import EmConstrucao from './pages/emconstrucao/EmConstrucao'
import Busca from './pages/busca/Busca'

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Navbar />
      <div className="min-h-[80vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<EmConstrucao />} />
          <Route path="/carrinho" element={<EmConstrucao />} />
          <Route path="/busca" element={<Busca />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  )
}

export default App
