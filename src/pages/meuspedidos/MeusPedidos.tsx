import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package } from '@phosphor-icons/react'
import { usePedido } from '../../contexts/PedidoContext'
import TimelinePedido from '../../components/pedido/TimelinePedido'

const labelPagamento: Record<string, string> = {
    credito: 'Cartão de Crédito',
    debito: 'Cartão de Débito',
    pix: 'Pix',
    boleto: 'Boleto'
}

function extrairCidade(endereco: string): string {
    const partes = endereco.split(',')
    return partes[partes.length - 1]?.trim() || endereco
}

function MeusPedidos() {
    const { pedidos } = usePedido()
    const [aberto, setAberto] = useState<string | null>(null)

    if (pedidos.length === 0) {
        return (
            <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
                <div className="bg-indigo-50 rounded-2xl shadow-lg flex flex-col items-center gap-4 p-12">
                    <Package size={80} color="#4f46e5" weight="thin" />
                    <h1 className="text-3xl font-black text-indigo-900">Nenhum pedido ainda!</h1>
                    <Link to="/produtos">
                        <button className="bg-indigo-700 hover:bg-indigo-900 text-white px-6 py-2 rounded">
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
                <h1 className="text-3xl font-black text-indigo-900 text-center mb-8">Meus Pedidos</h1>
                <div className="flex flex-col gap-6">
                    {pedidos.map(pedido => (
                        <div key={pedido.id} className="bg-indigo-50 rounded-2xl shadow p-6 flex flex-col gap-4">

                            <div className="flex justify-between items-center flex-wrap gap-2">
                                <div>
                                    <p className="font-black text-indigo-900">{pedido.id}</p>
                                    <p className="text-sm text-gray-500">{pedido.data}</p>
                                </div>
                                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase">
                                    {pedido.status}
                                </span>
                            </div>

                            <div className="flex flex-col gap-2">
                                {pedido.itens.map(({ produto, quantidade }) => (
                                    <div key={produto.id} className="flex items-center gap-3">
                                        <img src={produto.foto} alt={produto.nome} className="w-10 h-10 object-contain bg-white rounded p-1" />
                                        <p className="flex-1 text-sm font-semibold text-indigo-900">{produto.nome}</p>
                                        <p className="text-sm text-gray-500">x{quantidade}</p>
                                        <p className="text-sm font-bold text-indigo-700">
                                            {(produto.preco * quantidade).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-indigo-200 pt-3 flex justify-between text-sm flex-wrap gap-2">
                                <p className="text-gray-600"><span className="font-semibold">Pagamento:</span> {labelPagamento[pedido.pagamento]}</p>
                                <p className="font-black text-indigo-900 text-base">
                                    Total: {pedido.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </p>
                            </div>

                            <button
                                onClick={() => setAberto(aberto === pedido.id ? null : pedido.id)}
                                className="text-indigo-700 hover:text-indigo-900 text-sm font-semibold underline text-left"
                            >
                                {aberto === pedido.id ? 'Ocultar andamento' : 'Ver andamento do pedido'}
                            </button>

                            {aberto === pedido.id && (
                                <div className="pt-2">
                                    <TimelinePedido etapaAtual={pedido.etapa} cidade={extrairCidade(pedido.endereco)} />
                                </div>
                            )}

                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MeusPedidos
