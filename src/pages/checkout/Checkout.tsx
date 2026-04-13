import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCarrinho } from '../../contexts/CarrinhoContext'
import { usePedido } from '../../contexts/PedidoContext'
import { ClipLoader } from 'react-spinners'

interface FormData {
    nome: string
    endereco: string
    pagamento: 'credito' | 'debito' | 'pix' | 'boleto'
}

const labelPagamento: Record<string, string> = {
    credito: 'Cartão de Crédito',
    debito: 'Cartão de Débito',
    pix: 'Pix',
    boleto: 'Boleto'
}

function Checkout() {
    const navigate = useNavigate()
    const { itens, totalPreco, limparCarrinho } = useCarrinho()
    const { criarPedido } = usePedido()
    const [isLoading, setIsLoading] = useState(false)
    const [form, setForm] = useState<FormData>({ nome: '', endereco: '', pagamento: 'pix' })

    if (itens.length === 0) {
        navigate('/carrinho')
        return null
    }

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault()
        setIsLoading(true)
        const pedido = criarPedido({ ...form, itens, total: totalPreco })
        limparCarrinho()
        navigate(`/confirmacao/${pedido.id}`)
    }

    return (
        <div className="bg-cyan-100 min-h-[80vh] py-8">
            <div className="container mx-auto px-8 max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8">

                <div className="bg-indigo-50 rounded-2xl shadow-lg p-8 flex flex-col gap-6">
                    <h1 className="text-2xl font-black text-indigo-900">Finalizar Compra</h1>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="font-semibold text-indigo-900">Nome completo</label>
                            <input name="nome" value={form.nome} onChange={handleChange}
                                placeholder="Seu nome" required
                                className="border-2 border-indigo-300 rounded p-2 outline-none focus:border-indigo-600" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="font-semibold text-indigo-900">Endereço de entrega</label>
                            <input name="endereco" value={form.endereco} onChange={handleChange}
                                placeholder="Rua, número, bairro, cidade" required
                                className="border-2 border-indigo-300 rounded p-2 outline-none focus:border-indigo-600" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="font-semibold text-indigo-900">Forma de pagamento</label>
                            <select name="pagamento" value={form.pagamento} onChange={handleChange}
                                className="border-2 border-indigo-300 rounded p-2 outline-none focus:border-indigo-600">
                                {Object.entries(labelPagamento).map(([val, label]) => (
                                    <option key={val} value={val}>{label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex gap-4 mt-2">
                            <button type="button" onClick={() => navigate('/carrinho')}
                                className="w-full bg-red-400 hover:bg-red-700 text-white py-2 rounded font-semibold">
                                Voltar
                            </button>
                            <button type="submit"
                                className="w-full bg-indigo-700 hover:bg-indigo-900 text-white py-2 rounded font-semibold flex items-center justify-center">
                                {isLoading ? <ClipLoader color="#fff" size={22} /> : 'Confirmar Pedido'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="bg-indigo-50 rounded-2xl shadow-lg p-8 flex flex-col gap-4">
                    <h2 className="text-xl font-black text-indigo-900">Resumo do Pedido</h2>
                    <div className="flex flex-col gap-3 overflow-y-auto max-h-72">
                        {itens.map(({ produto, quantidade }) => (
                            <div key={produto.id} className="flex items-center gap-3">
                                <img src={produto.foto} alt={produto.nome} className="w-12 h-12 object-contain bg-white rounded p-1" />
                                <div className="flex-1">
                                    <p className="font-semibold text-indigo-900 text-sm">{produto.nome}</p>
                                    <p className="text-xs text-gray-500">Qtd: {quantidade}</p>
                                </div>
                                <p className="font-bold text-indigo-700 text-sm">
                                    {(produto.preco * quantidade).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-indigo-200 pt-4 flex justify-between text-xl font-black text-indigo-900">
                        <span>Total</span>
                        <span>{totalPreco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Checkout
