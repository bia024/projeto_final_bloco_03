import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'

interface CardCategoriaProps {
    categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {
    return (
        <div className="border border-indigo-200 rounded-2xl overflow-hidden shadow flex flex-col justify-between bg-indigo-50">
            <div className="bg-indigo-700 py-3 px-4">
                <h3 className="text-lg font-bold text-white uppercase text-center">
                    {categoria.nome}
                </h3>
            </div>
            <div className="flex">
                <Link
                    to={`/editarcategoria/${categoria.id}`}
                    className="w-full text-white bg-indigo-400 hover:bg-indigo-700 flex items-center justify-center py-2"
                >
                    <button>Editar</button>
                </Link>
                <Link
                    to={`/deletarcategoria/${categoria.id}`}
                    className="w-full text-white bg-red-400 hover:bg-red-700 flex items-center justify-center py-2"
                >
                    <button>Deletar</button>
                </Link>
            </div>
        </div>
    )
}

export default CardCategoria
