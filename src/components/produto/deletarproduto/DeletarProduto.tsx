import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ClipLoader } from 'react-spinners'
import { ToastAlerta } from '../../../utils/ToastAlerta'
import type Produto from '../../../models/Produto'
import { buscar, deletar } from '../../../services/Service'

function DeletarProduto() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [produto, setProduto] = useState<Produto>({} as Produto)

    useEffect(() => {
        if (id !== undefined) buscarPorId(id)
    }, [id])

    async function buscarPorId(id: string) {
        try {
            await buscar(`/produtos/${id}`, setProduto)
        } catch {
            ToastAlerta('Erro ao buscar produto!', 'erro')
        }
    }

    async function deletarProduto() {
        setIsLoading(true)
        try {
            await deletar(`/produtos/${id}`)
            ToastAlerta('Produto deletado com sucesso!', 'sucesso')
        } catch {
            ToastAlerta('Erro ao deletar produto!', 'erro')
        } finally {
            setIsLoading(false)
            navigate('/produtos')
        }
    }

    return (
        <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
            <div className="bg-indigo-50 rounded-2xl shadow-lg p-10 w-full max-w-md flex flex-col gap-6">
                <h1 className="text-3xl font-black text-indigo-900 text-center">Deletar Produto</h1>
                <p className="text-center text-gray-600 font-semibold">
                    Tem certeza que deseja apagar o produto abaixo?
                </p>
                <div className="bg-indigo-200 rounded-xl p-4 text-center">
                    <p className="text-xl font-bold text-indigo-900">{produto.nome}</p>
                    <p className="text-indigo-700 font-semibold">
                        {produto.preco?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => navigate('/produtos')}
                        className="w-full bg-indigo-400 hover:bg-indigo-700 text-white py-2 rounded font-semibold"
                    >
                        Não
                    </button>
                    <button
                        onClick={deletarProduto}
                        className="w-full bg-red-400 hover:bg-red-700 text-white py-2 rounded font-semibold flex items-center justify-center"
                    >
                        {isLoading ? <ClipLoader color="#ffffff" size={24} /> : 'Sim'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeletarProduto
