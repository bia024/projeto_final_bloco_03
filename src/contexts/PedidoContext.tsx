import { createContext, useContext, useState, type ReactNode } from 'react'
import type Pedido from '../models/Pedido'
import type { ItemCarrinho } from '../models/ItemCarrinho'

interface PedidoContextType {
    pedidos: Pedido[]
    criarPedido: (dados: Omit<Pedido, 'id' | 'data' | 'status' | 'etapa'>) => Pedido
    avancarEtapa: (id: string) => void
}

const STORAGE_KEY = 'farmacia_pedidos'

const PedidoContext = createContext<PedidoContextType>({} as PedidoContextType)

function carregarPedidos(): Pedido[] {
    try {
        const salvo = localStorage.getItem(STORAGE_KEY)
        return salvo ? JSON.parse(salvo) : []
    } catch {
        return []
    }
}

function salvarPedidos(pedidos: Pedido[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pedidos))
}

export function PedidoProvider({ children }: { children: ReactNode }) {
    const [pedidos, setPedidos] = useState<Pedido[]>(carregarPedidos)

    function criarPedido(dados: { itens: ItemCarrinho[], total: number, nome: string, endereco: string, pagamento: Pedido['pagamento'] }): Pedido {
        const novoPedido: Pedido = {
            ...dados,
            id: `PED-${Date.now()}`,
            data: new Date().toLocaleString('pt-BR'),
            status: 'confirmado',
            etapa: 0
        }
        const atualizados = [novoPedido, ...pedidos]
        setPedidos(atualizados)
        salvarPedidos(atualizados)
        return novoPedido
    }

    function avancarEtapa(id: string) {
        setPedidos(prev => {
            const atualizados = prev.map(p =>
                p.id === id && p.etapa < 4 ? { ...p, etapa: p.etapa + 1 } : p
            )
            salvarPedidos(atualizados)
            return atualizados
        })
    }

    return (
        <PedidoContext.Provider value={{ pedidos, criarPedido, avancarEtapa }}>
            {children}
        </PedidoContext.Provider>
    )
}

export function usePedido() {
    return useContext(PedidoContext)
}
