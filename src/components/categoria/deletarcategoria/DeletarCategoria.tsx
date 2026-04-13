import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ClipLoader } from 'react-spinners'
import { ToastAlerta } from '../../../utils/ToastAlerta'
import type Categoria from '../../../models/Categoria'
import { buscar, deletar } from '../../../services/Service'

function DeletarCategoria() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            ToastAlerta('Erro ao buscar categoria!', 'erro')
        }
    }

    function retornar() {
        navigate('/categorias')
    }

    async function deletarCategoria() {
        setIsLoading(true)
        try {
            await deletar(`/categorias/${id}`)
            ToastAlerta('Categoria deletada com sucesso!', 'sucesso')
        } catch (error: any) {
            ToastAlerta('Erro ao deletar categoria!', 'erro')
        } finally {
            setIsLoading(false)
            retornar()
        }
    }

    return (
        <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
            <div className="bg-indigo-50 rounded-2xl shadow-lg p-10 w-full max-w-md flex flex-col gap-6">
                <h1 className="text-3xl font-black text-indigo-900 text-center">
                    Deletar Categoria
                </h1>
                <p className="text-center text-gray-600 font-semibold">
                    Tem certeza que deseja apagar a categoria abaixo?
                </p>
                <div className="bg-indigo-200 rounded-xl p-4 text-center">
                    <p className="text-xl font-bold text-indigo-900">{categoria.nome}</p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={retornar}
                        className="w-full bg-indigo-400 hover:bg-indigo-700 text-white py-2 rounded font-semibold"
                    >
                        Não
                    </button>
                    <button
                        onClick={deletarCategoria}
                        className="w-full bg-red-400 hover:bg-red-700 text-white py-2 rounded font-semibold flex items-center justify-center"
                    >
                        {isLoading ? (
                            <ClipLoader color="#ffffff" size={24} />
                        ) : (
                            'Sim'
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeletarCategoria
