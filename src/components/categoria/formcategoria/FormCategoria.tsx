import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ClipLoader } from 'react-spinners'
import { ToastAlerta } from '../../../utils/ToastAlerta'
import type Categoria from '../../../models/Categoria'
import { buscar, cadastrar, atualizar } from '../../../services/Service'

function FormCategoria() {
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

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        })
    }

    function retornar() {
        navigate('/categorias')
    }

    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        try {
            if (id !== undefined) {
                await atualizar('/categorias', categoria, setCategoria)
                ToastAlerta('Categoria atualizada com sucesso!', 'sucesso')
            } else {
                await cadastrar('/categorias', categoria, setCategoria)
                ToastAlerta('Categoria cadastrada com sucesso!', 'sucesso')
            }
        } catch (error: any) {
            ToastAlerta('Erro ao salvar categoria!', 'erro')
        } finally {
            setIsLoading(false)
            retornar()
        }
    }

    return (
        <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
            <div className="bg-indigo-50 rounded-2xl shadow-lg p-10 w-full max-w-md flex flex-col gap-6">
                <h1 className="text-3xl font-black text-indigo-900 text-center">
                    {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
                </h1>
                <form onSubmit={gerarNovaCategoria} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="nome" className="text-lg font-semibold text-indigo-900">
                            Nome da Categoria
                        </label>
                        <input
                            type="text"
                            id="nome"
                            name="nome"
                            placeholder="Digite o nome da categoria"
                            value={categoria.nome || ''}
                            onChange={atualizarEstado}
                            className="border-2 border-indigo-300 rounded p-2 outline-none focus:border-indigo-600"
                            required
                        />
                    </div>
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={retornar}
                            className="w-full bg-red-400 hover:bg-red-700 text-white py-2 rounded font-semibold"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-900 text-white py-2 rounded font-semibold flex items-center justify-center"
                        >
                            {isLoading ? (
                                <ClipLoader color="#ffffff" size={24} />
                            ) : (
                                id === undefined ? 'Cadastrar' : 'Atualizar'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default FormCategoria
