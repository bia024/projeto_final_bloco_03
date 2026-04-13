import { CheckCircle } from '@phosphor-icons/react'

interface TimelinePedidoProps {
    etapaAtual: number
    cidade: string
}

const etapas = [
    { label: 'Pedido recebido', icone: '📋' },
    { label: 'Separando itens no estoque', icone: '📦' },
    { label: 'Embalando seu pedido', icone: '🎁' },
    { label: '', icone: '🚚' },
    { label: 'A caminho do destino', icone: '📍' },
]

function TimelinePedido({ etapaAtual, cidade }: TimelinePedidoProps) {
    return (
        <div className="w-full flex flex-col gap-0">
            {etapas.map((etapa, i) => {
                const label = i === 3 ? `Saindo da Farmácia Generation → ${cidade}` : etapa.label
                const concluida = i <= etapaAtual
                const ativa = i === etapaAtual

                return (
                    <div key={i} className="flex items-stretch gap-4">
                        <div className="flex flex-col items-center">
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-500 border-2 ${
                                concluida ? 'bg-indigo-700 border-indigo-700' : 'bg-white border-indigo-200'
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
                                ativa ? 'text-indigo-900 text-base'
                                    : concluida ? 'text-indigo-500 text-sm'
                                        : 'text-gray-300 text-sm'
                            }`}>
                                {label}
                            </p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default TimelinePedido
