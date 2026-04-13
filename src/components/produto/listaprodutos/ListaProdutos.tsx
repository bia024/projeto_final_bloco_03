import { useEffect, useState } from 'react'
import { SyncLoader } from 'react-spinners'
import type Produto from '../../../models/Produto'
import { buscar } from '../../../services/Service'
import CardProduto from '../cardproduto/CardProduto'

function ListaProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        buscarProdutos()
    }, [produtos.length])

    async function buscarProdutos() {
        try {
            setIsLoading(true)
            await buscar('/produtos', setProdutos)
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
                    Lista de Produtos
                </h2>

                {isLoading && (
                    <div className="flex justify-center my-8">
                        <SyncLoader color="#312e81" size={16} />
                    </div>
                )}

                {(!isLoading && produtos.length === 0) && (
                    <span className="text-2xl text-center block my-8 text-gray-600">
                        Nenhum Produto foi encontrado!
                    </span>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {produtos.map((produto) => (
                        <CardProduto key={produto.id} produto={produto} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ListaProdutos
