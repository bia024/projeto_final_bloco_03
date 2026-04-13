import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CheckCircle } from '@phosphor-icons/react'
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

function Confirmacao() {
    const { id } = useParams<{ id: string }>()
    const { pedidos, avancarEtapa } = usePedido()
    const pedido = pedidos.find(p => p.id === id)
    const [etapaAnimada, setEtapaAnimada] = useState(-1)

    useEffect(() => {
        if (!pedido) return

        const timers: ReturnType<typeof setTimeout>[] = []

        for (let i = 0; i <= 4; i++) {
            const t = setTimeout(() => {
                setEtapaAnimada(i)
                avancarEtapa(pedido.id)
            }, i * 1100)
            timers.push(t)
        }

        return () => timers.forEach(clearTimeout)
    }, [id])

    if (!pedido) {
        return (
            <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
                <div className="bg-indigo-50 rounded-2xl shadow p-12 text-center">
                    <p className="text-xl text-gray-600">Pedido não encontrado.</p>
                    <Link to="/home"><button className="mt-4 bg-indigo-700 text-white px-6 py-2 rounded">Voltar</button></Link>
                </div>
            </div>
        )
    }

    const cidade = extrairCidade(pedido.endereco)

    return (
        <div className="bg-cyan-100 min-h-[80vh] py-8">
            <div className="container mx-auto px-8 max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

                <div className="bg-indigo-50 rounded-2xl shadow-lg p-8 flex flex-col items-center gap-6">
                    <CheckCircle size={72} color="#4f46e5" weight="fill" />
                    <h1 className="text-2xl font-black text-indigo-900 text-center">Pedido Confirmado!</h1>

                    <div className="w-full bg-indigo-100 rounded-xl p-4 flex flex-col gap-2 text-sm">
                        <p><span className="font-bold text-indigo-900">Nº do Pedido:</span> {pedido.id}</p>
                        <p><span className="font-bold text-indigo-900">Data:</span> {pedido.data}</p>
                        <p><span className="font-bold text-indigo-900">Nome:</span> {pedido.nome}</p>
                        <p><span className="font-bold text-indigo-900">Endereço:</span> {pedido.endereco}</p>
                        <p><span className="font-bold text-indigo-900">Pagamento:</span> {labelPagamento[pedido.pagamento]}</p>
                        <p><span className="font-bold text-indigo-900">Total:</span> {pedido.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                    </div>

                    <p className="text-sm text-indigo-700 font-semibold text-center">
                        Acompanhe o andamento do seu pedido em{' '}
                        <Link to="/meuspedidos" className="underline hover:text-indigo-900">Meus Pedidos</Link>
                    </p>

                    <div className="flex gap-4 w-full">
                        <Link to="/meuspedidos" className="w-full">
                            <button className="w-full bg-indigo-400 hover:bg-indigo-700 text-white py-2 rounded font-semibold">
                                Meus Pedidos
                            </button>
                        </Link>
                        <Link to="/produtos" className="w-full">
                            <button className="w-full bg-indigo-700 hover:bg-indigo-900 text-white py-2 rounded font-semibold">
                                Continuar Comprando
                            </button>
                        </Link>
                    </div>
                </div>

                <div className="bg-indigo-50 rounded-2xl shadow-lg p-8 flex flex-col gap-6">
                    <h2 className="text-xl font-black text-indigo-900">Acompanhamento do Pedido</h2>
                    <TimelinePedido etapaAtual={etapaAnimada} cidade={cidade} />
                </div>

            </div>
        </div>
    )
}

export default Confirmacao
