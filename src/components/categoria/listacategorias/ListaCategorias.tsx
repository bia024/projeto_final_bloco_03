import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SyncLoader } from 'react-spinners'
import type Categoria from '../../../models/Categoria'
import { buscar } from '../../../services/Service'
import CardCategoria from '../cardcategoria/CardCategoria'

function ListaCategorias() {
    const navigate = useNavigate()

    const [categorias, setCategorias] = useState<Categoria[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        buscarCategorias()
    }, [categorias.length])

    async function buscarCategorias() {
        try {
            setIsLoading(true)
            await buscar('/categorias', setCategorias)
        } catch (error: any) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="bg-cyan-100 min-h-[80vh] py-8">
            <div className="container mx-auto px-8">

                <h2 className="text-3xl font-black text-indigo-900 text-center mb-8">
                    Lista de Categorias
                </h2>

                {isLoading && (
                    <div className="flex justify-center my-8">
                        <SyncLoader color="#312e81" size={16} />
                    </div>
                )}

                {(!isLoading && categorias.length === 0) && (
                    <span className="text-2xl text-center block my-8 text-gray-600">
                        Nenhuma Categoria foi encontrada!
                    </span>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categorias.map((categoria) => (
                        <CardCategoria key={categoria.id} categoria={categoria} />
                    ))}
                </div>

            </div>
        </div>
    )
}

export default ListaCategorias
