import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle } from '@phosphor-icons/react'
import { usePedido } from '../../contexts/PedidoContext'
import type { ItemCarrinho } from '../../models/ItemCarrinho'
import type Pedido from '../../models/Pedido'

interface LocationState {
    nome: string
    endereco: string
    pagamento: Pedido['pagamento']
    itens: ItemCarrinho[]
    total: number
}

function extrairCidade(endereco: string): string {
    const partes = endereco.split(',')
    return partes[partes.length - 1]?.trim() || endereco
}

function Processando() {
    const navigate = useNavigate()
    const { state } = useLocation() as { state: LocationState }
    const { criarPedido } = usePedido()
    const [etapaAtual, setEtapaAtual] = useState(-1)

    const cidade = extrairCidade(state?.endereco || '')

    const etapas = [
        { label: 'Pedido recebido', icone: '📋' },
        { label: 'Separando itens no estoque', icone: '📦' },
        { label: 'Embalando seu pedido', icone: '🎁' },
        { label: `Saindo da Farmácia Generation → ${cidade}`, icone: '🚚' },
        { label: 'A caminho do destino', icone: '📍' },
    ]

    useEffect(() => {
        if (!state) {
            navigate('/carrinho')
            return
        }

        const timers: ReturnType<typeof setTimeout>[] = []

        etapas.forEach((_, i) => {
            const t = setTimeout(() => {
                setEtapaAtual(i)

                if (i === etapas.length - 1) {
                    const pedido = criarPedido({
                        itens: state.itens,
                        total: state.total,
                        nome: state.nome,
                        endereco: state.endereco,
                        pagamento: state.pagamento,
                    })

                    const t2 = setTimeout(() => {
                        navigate(`/confirmacao/${pedido.id}`)
                    }, 1000)
                    timers.push(t2)
                }
            }, i * 1100)
            timers.push(t)
        })

        return () => timers.forEach(clearTimeout)
    }, [state])

    return (
        <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
            <div className="bg-indigo-50 rounded-2xl shadow-lg p-10 w-full max-w-md flex flex-col items-center gap-8">
                <div className="text-center">
                    <h1 className="text-2xl font-black text-indigo-900">Processando seu pedido</h1>
                    <p className="text-gray-500 text-sm mt-1">Aguarde um momento...</p>
                </div>

                <div className="w-full flex flex-col gap-0">
                    {etapas.map((etapa, i) => {
                        const concluida = i <= etapaAtual
                        const ativa = i === etapaAtual

                        return (
                            <div key={i} className="flex items-stretch gap-4">
                                <div className="flex flex-col items-center">
                                    <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-500 border-2 ${
                                        concluida
                                            ? 'bg-indigo-700 border-indigo-700'
                                            : 'bg-white border-indigo-200'
                                    }`}>
                                        {concluida
                                            ? <CheckCircle size={22} color="white" weight="fill" />
                                            : <span className="text-indigo-300 text-sm font-bold">{i + 1}</span>
                                        }
                                    </div>
                                    {i < etapas.length - 1 && (
                                        <div className={`w-0.5 flex-1 min-h-[28px] transition-all duration-500 ${
                                            i < etapaAtual ? 'bg-indigo-700' : 'bg-indigo-200'
                                        }`} />
                                    )}
                                </div>

                                <div className={`pb-6 flex items-start gap-2 ${i === etapas.length - 1 ? 'pb-0' : ''}`}>
                                    <span className="text-xl mt-0.5">{etapa.icone}</span>
                                    <p className={`font-semibold transition-all duration-500 ${
                                        ativa
                                            ? 'text-indigo-900 text-base'
                                            : concluida
                                                ? 'text-indigo-500 text-sm'
                                                : 'text-gray-300 text-sm'
                                    }`}>
                                        {etapa.label}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Processando
