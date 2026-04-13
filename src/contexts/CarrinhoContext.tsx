import { createContext, useContext, useState, type ReactNode } from 'react'
import type Produto from '../models/Produto'
import type { ItemCarrinho } from '../models/ItemCarrinho'

interface CarrinhoContextType {
    itens: ItemCarrinho[]
    adicionarItem: (produto: Produto) => void
    removerItem: (id: number) => void
    alterarQuantidade: (id: number, quantidade: number) => void
    limparCarrinho: () => void
    totalItens: number
    totalPreco: number
}

const CarrinhoContext = createContext<CarrinhoContextType>({} as CarrinhoContextType)

export function CarrinhoProvider({ children }: { children: ReactNode }) {
    const [itens, setItens] = useState<ItemCarrinho[]>([])

    function adicionarItem(produto: Produto) {
        setItens(prev => {
            const existe = prev.find(i => i.produto.id === produto.id)
            if (existe) {
                return prev.map(i =>
                    i.produto.id === produto.id
                        ? { ...i, quantidade: i.quantidade + 1 }
                        : i
                )
            }
            return [...prev, { produto, quantidade: 1 }]
        })
    }

    function removerItem(id: number) {
        setItens(prev => prev.filter(i => i.produto.id !== id))
    }

    function alterarQuantidade(id: number, quantidade: number) {
        if (quantidade <= 0) return removerItem(id)
        setItens(prev =>
            prev.map(i => i.produto.id === id ? { ...i, quantidade } : i)
        )
    }

    function limparCarrinho() {
        setItens([])
    }

    const totalItens = itens.reduce((acc, i) => acc + i.quantidade, 0)
    const totalPreco = itens.reduce((acc, i) => acc + i.produto.preco * i.quantidade, 0)

    return (
        <CarrinhoContext.Provider value={{ itens, adicionarItem, removerItem, alterarQuantidade, limparCarrinho, totalItens, totalPreco }}>
            {children}
        </CarrinhoContext.Provider>
    )
}

export function useCarrinho() {
    return useContext(CarrinhoContext)
}
