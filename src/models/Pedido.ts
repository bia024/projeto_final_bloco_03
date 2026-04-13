import type { ItemCarrinho } from './ItemCarrinho'

export default interface Pedido {
    id: string
    data: string
    itens: ItemCarrinho[]
    total: number
    nome: string
    endereco: string
    pagamento: 'credito' | 'debito' | 'pix' | 'boleto'
    status: 'confirmado'
    etapa: number
}
