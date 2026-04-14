import { useCarrinho } from '../../contexts/CarrinhoContext'
import { Link, useNavigate } from 'react-router-dom'
import { Trash } from '@phosphor-icons/react'

function Carrinho() {
    const navigate = useNavigate()
    const { itens, removerItem, alterarQuantidade, limparCarrinho, totalPreco } = useCarrinho()

    if (itens.length === 0) {
        return (
            <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
                <div className="bg-indigo-50 rounded-2xl shadow-lg flex flex-col items-center gap-4 p-12">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
                        alt="Carrinho vazio"
                        className="w-32 h-32 object-contain"
                    />
                    <h1 className="text-3xl font-black text-indigo-900">Carrinho vazio!</h1>
                    <p className="text-gray-600">Adicione produtos para continuar.</p>
                    <Link to="/produtos">
                        <button className="bg-indigo-700 hover:bg-indigo-900 text-white px-6 py-2 rounded mt-2">
                            Ver Produtos
                        </button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-cyan-100 min-h-[80vh] py-8">
            <div className="container mx-auto px-8 max-w-3xl">
                <h1 className="text-3xl font-black text-indigo-900 text-center mb-8">Meu Carrinho</h1>

                <div className="flex flex-col gap-4">
                    {itens.map(({ produto, quantidade }) => (
                        <div key={produto.id} className="bg-indigo-50 rounded-2xl shadow flex items-center gap-4 p-4">
                            <img
                                src={produto.foto}
                                alt={produto.nome}
                                className="w-20 h-20 object-contain rounded-lg bg-white p-1"
                            />
                            <div className="flex-1">
                                <p className="font-bold text-indigo-900">{produto.nome}</p>
                                <p className="text-sm text-gray-500">{produto.categoria?.nome}</p>
                                <p className="text-indigo-700 font-semibold">
                                    {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => alterarQuantidade(produto.id, Math.max(1, quantidade - 1))}
                                    className="w-8 h-8 bg-indigo-200 hover:bg-indigo-400 rounded font-bold text-indigo-900"
                                >-</button>
                                <span className="w-6 text-center font-bold">{quantidade}</span>
                                <button
                                    onClick={() => alterarQuantidade(produto.id, quantidade + 1)}
                                    className="w-8 h-8 bg-indigo-200 hover:bg-indigo-400 rounded font-bold text-indigo-900"
                                >+</button>
                            </div>
                            <p className="w-24 text-right font-bold text-indigo-900">
                                {(produto.preco * quantidade).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                            </p>
                            <button onClick={() => removerItem(produto.id)} className="text-red-400 hover:text-red-700">
                                <Trash size={24} weight="bold" />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="bg-indigo-50 rounded-2xl shadow p-6 mt-6 flex flex-col gap-4">
                    <div className="flex justify-between text-xl font-black text-indigo-900">
                        <span>Total</span>
                        <span>{totalPreco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={limparCarrinho}
                            className="w-full bg-red-400 hover:bg-red-700 text-white py-2 rounded font-semibold"
                        >
                            Limpar Carrinho
                        </button>
                        <button
                            onClick={() => navigate('/checkout')}
                            className="w-full bg-indigo-700 hover:bg-indigo-900 text-white py-2 rounded font-semibold"
                        >
                            Finalizar Compra
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Carrinho
