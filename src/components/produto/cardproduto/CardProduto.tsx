import { Link } from 'react-router-dom'
import { ShoppingCart } from '@phosphor-icons/react'
import type Produto from '../../../models/Produto'
import { useCarrinho } from '../../../contexts/CarrinhoContext'
import { ToastAlerta } from '../../../utils/ToastAlerta'

interface CardProdutoProps {
    produto: Produto
}

function CardProduto({ produto }: CardProdutoProps) {
    const { adicionarItem } = useCarrinho()

    function handleAdicionar() {
        adicionarItem(produto)
        ToastAlerta(`${produto.nome} adicionado ao carrinho!`, 'sucesso')
    }

    return (
        <div className="border border-indigo-200 rounded-2xl overflow-hidden shadow flex flex-col justify-between bg-indigo-50">
            <div className="w-full h-48 overflow-hidden flex items-center justify-center bg-white">
                <img
                    src={produto.foto}
                    alt={produto.nome}
                    className="h-full w-full object-contain p-2"
                />
            </div>
            <div className="p-4 flex flex-col gap-2 flex-1">
                <h3 className="text-lg font-bold text-indigo-900">{produto.nome}</h3>
                <p className="text-gray-500 text-sm">{produto.categoria?.nome}</p>
                <p className="text-indigo-700 font-bold text-xl">
                    {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </p>
            </div>
            <button
                onClick={handleAdicionar}
                className="w-full bg-indigo-700 hover:bg-indigo-900 text-white py-2 flex items-center justify-center gap-2 font-semibold"
            >
                <ShoppingCart size={20} weight="bold" />
                Adicionar ao Carrinho
            </button>
            <div className="flex">
                <Link
                    to={`/editarproduto/${produto.id}`}
                    className="w-full text-white bg-indigo-400 hover:bg-indigo-700 flex items-center justify-center py-2"
                >
                    <button>Editar</button>
                </Link>
                <Link
                    to={`/deletarproduto/${produto.id}`}
                    className="w-full text-white bg-red-400 hover:bg-red-700 flex items-center justify-center py-2"
                >
                    <button>Deletar</button>
                </Link>
            </div>
        </div>
    )
}

export default CardProduto
