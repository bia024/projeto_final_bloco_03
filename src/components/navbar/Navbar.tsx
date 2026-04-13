import { useState } from 'react'
import { MagnifyingGlass, User, ShoppingCart } from '@phosphor-icons/react'
import { Link, useNavigate } from 'react-router-dom'
import { useCarrinho } from '../../contexts/CarrinhoContext'

function Navbar() {
    const [busca, setBusca] = useState('')
    const navigate = useNavigate()

    function handleBusca() {
        if (busca.trim()) {
            navigate(`/busca?q=${busca.trim()}`)
            setBusca('')
        }
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Enter') handleBusca()
    }

    const { totalItens } = useCarrinho()

    return (
        <div className="w-full bg-indigo-900 text-white">
            <div className="container mx-auto flex justify-between items-center py-3 px-4">

                <Link to="/home" className="flex items-center gap-2 text-2xl font-bold">
                    <span className="text-red-500 text-3xl font-black">✚</span>
                    FARMÁCIA
                </Link>

                <div className="flex items-center bg-white rounded overflow-hidden w-1/3">
                    <input
                        type="text"
                        placeholder="Procurar"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="w-full px-4 py-2 text-gray-800 outline-none text-sm"
                    />
                    <button onClick={handleBusca} className="bg-blue-500 hover:bg-blue-600 px-3 py-2">
                        <MagnifyingGlass size={20} color="white" weight="bold" />
                    </button>
                </div>

                <div className="flex items-center gap-6 text-sm">

                    <div className="relative group">
                        <Link to="/categorias" className="hover:underline">Categorias</Link>
                        <div className="absolute top-full left-0 pt-1 bg-indigo-800 rounded shadow-lg hidden group-hover:flex flex-col min-w-[180px] z-50">
                            <Link to="/categorias" className="px-4 py-2 hover:bg-indigo-600">Ver Categorias</Link>
                            <Link to="/cadastrarcategoria" className="px-4 py-2 hover:bg-indigo-600">Cadastrar Categoria</Link>
                        </div>
                    </div>

                    <div className="relative group">
                        <Link to="/produtos" className="hover:underline">Produtos</Link>
                        <div className="absolute top-full left-0 pt-1 bg-indigo-800 rounded shadow-lg hidden group-hover:flex flex-col min-w-[180px] z-50">
                            <Link to="/produtos" className="px-4 py-2 hover:bg-indigo-600">Ver Produtos</Link>
                            <Link to="/cadastrarproduto" className="px-4 py-2 hover:bg-indigo-600">Cadastrar Produto</Link>
                        </div>
                    </div>

                    <div className="relative group">
                        <Link to="/login" className="hover:underline">
                            <User size={28} weight="bold" />
                        </Link>
                        <div className="absolute top-full right-0 pt-1 bg-indigo-800 rounded shadow-lg hidden group-hover:flex flex-col min-w-[160px] z-50">
                            <Link to="/login" className="px-4 py-2 hover:bg-indigo-600">Login</Link>
                            <Link to="/meuspedidos" className="px-4 py-2 hover:bg-indigo-600">Meus Pedidos</Link>
                        </div>
                    </div>
                    <Link to="/carrinho" className="hover:underline relative">
                        <ShoppingCart size={28} weight="bold" />
                        {totalItens > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                {totalItens}
                            </span>
                        )}
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default Navbar
