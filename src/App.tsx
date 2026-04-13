import { BrowserRouter, Route, Routes } from 'react-router-dom'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'
import { CarrinhoProvider } from './contexts/CarrinhoContext'
import { PedidoProvider } from './contexts/PedidoContext'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import Home from './pages/home/Home'
import NotFound from './pages/notfound/NotFound'
import EmConstrucao from './pages/emconstrucao/EmConstrucao'
import Busca from './pages/busca/Busca'
import ListaCategorias from './components/categoria/listacategorias/ListaCategorias'
import FormCategoria from './components/categoria/formcategoria/FormCategoria'
import DeletarCategoria from './components/categoria/deletarcategoria/DeletarCategoria'
import ListaProdutos from './components/produto/listaprodutos/ListaProdutos'
import FormProduto from './components/produto/formproduto/FormProduto'
import DeletarProduto from './components/produto/deletarproduto/DeletarProduto'
import Carrinho from './pages/carrinho/Carrinho'
import Checkout from './pages/checkout/Checkout'
import Confirmacao from './pages/confirmacao/Confirmacao'
import MeusPedidos from './pages/meuspedidos/MeusPedidos'

function App() {
  return (
    <PedidoProvider>
      <CarrinhoProvider>
        <BrowserRouter>
          <ToastContainer />
          <Navbar />
          <div className="min-h-[80vh]">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/login" element={<EmConstrucao />} />
              <Route path="/busca" element={<Busca />} />
              <Route path="/categorias" element={<ListaCategorias />} />
              <Route path="/cadastrarcategoria" element={<FormCategoria />} />
              <Route path="/editarcategoria/:id" element={<FormCategoria />} />
              <Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />
              <Route path="/produtos" element={<ListaProdutos />} />
              <Route path="/cadastrarproduto" element={<FormProduto />} />
              <Route path="/editarproduto/:id" element={<FormProduto />} />
              <Route path="/deletarproduto/:id" element={<DeletarProduto />} />
              <Route path="/carrinho" element={<Carrinho />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/confirmacao/:id" element={<Confirmacao />} />
              <Route path="/meuspedidos" element={<MeusPedidos />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
        </BrowserRouter>
      </CarrinhoProvider>
    </PedidoProvider>
  )
}

export default App
