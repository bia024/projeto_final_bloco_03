import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ClipLoader } from 'react-spinners'
import { ToastAlerta } from '../../../utils/ToastAlerta'
import type Produto from '../../../models/Produto'
import type Categoria from '../../../models/Categoria'
import { buscar, cadastrar, atualizar } from '../../../services/Service'

function FormProduto() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [categorias, setCategorias] = useState<Categoria[]>([])
    const [produto, setProduto] = useState<Produto>({} as Produto)

    useEffect(() => {
        buscar('/categorias', setCategorias)
        if (id !== undefined) buscarPorId(id)
    }, [id])

    async function buscarPorId(id: string) {
        try {
            await buscar(`/produtos/${id}`, setProduto)
        } catch {
            ToastAlerta('Erro ao buscar produto!', 'erro')
        }
    }

    function atualizarEstado(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        setProduto({ ...produto, [e.target.name]: e.target.value })
    }

    function atualizarCategoria(e: ChangeEvent<HTMLSelectElement>) {
        setProduto({ ...produto, categoria: { id: Number(e.target.value), nome: '' } })
    }

    async function gerarNovoProduto(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)
        try {
            if (id !== undefined) {
                await atualizar('/produtos', produto, setProduto)
                ToastAlerta('Produto atualizado com sucesso!', 'sucesso')
            } else {
                await cadastrar('/produtos', produto, setProduto)
                ToastAlerta('Produto cadastrado com sucesso!', 'sucesso')
            }
        } catch {
            ToastAlerta('Erro ao salvar produto!', 'erro')
        } finally {
            setIsLoading(false)
            navigate('/produtos')
        }
    }

    return (
        <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
            <div className="bg-indigo-50 rounded-2xl shadow-lg p-10 w-full max-w-md flex flex-col gap-6">
                <h1 className="text-3xl font-black text-indigo-900 text-center">
                    {id === undefined ? 'Cadastrar Produto' : 'Editar Produto'}
                </h1>
                <form onSubmit={gerarNovoProduto} className="flex flex-col gap-4">
                    {[
                        { label: 'Nome do Produto', name: 'nome', type: 'text', placeholder: 'Digite o nome' },
                        { label: 'Preço', name: 'preco', type: 'number', placeholder: 'Digite o preço' },
                        { label: 'Foto (URL)', name: 'foto', type: 'text', placeholder: 'Cole a URL da imagem' },
                    ].map(({ label, name, type, placeholder }) => (
                        <div key={name} className="flex flex-col gap-2">
                            <label htmlFor={name} className="text-lg font-semibold text-indigo-900">{label}</label>
                            <input
                                type={type}
                                id={name}
                                name={name}
                                placeholder={placeholder}
                                value={(produto as any)[name] || ''}
                                onChange={atualizarEstado}
                                className="border-2 border-indigo-300 rounded p-2 outline-none focus:border-indigo-600"
                                required
                            />
                        </div>
                    ))}

                    <div className="flex flex-col gap-2">
                        <label htmlFor="categoria" className="text-lg font-semibold text-indigo-900">Categoria</label>
                        <select
                            id="categoria"
                            name="categoria"
                            value={produto.categoria?.id || ''}
                            onChange={atualizarCategoria}
                            className="border-2 border-indigo-300 rounded p-2 outline-none focus:border-indigo-600"
                            required
                        >
                            <option value="">Selecione uma categoria</option>
                            {categorias.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.nome}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={() => navigate('/produtos')}
                            className="w-full bg-red-400 hover:bg-red-700 text-white py-2 rounded font-semibold"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-900 text-white py-2 rounded font-semibold flex items-center justify-center"
                        >
                            {isLoading ? <ClipLoader color="#ffffff" size={24} /> : (id === undefined ? 'Cadastrar' : 'Atualizar')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default FormProduto
