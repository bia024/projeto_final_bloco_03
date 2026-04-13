import { Link } from 'react-router-dom'
import Loading from '../../components/loading/Loading'

function EmConstrucao() {
    return (
        <Loading>
            <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
                <div className="bg-indigo-50 rounded-2xl shadow-lg flex flex-col items-center justify-center gap-4 p-12">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/1275/1275479.png"
                        alt="Página em construção"
                        className="w-32 h-32 object-contain"
                    />
                    <h1 className="text-4xl font-black text-indigo-900">Em Construção!</h1>
                    <p className="text-lg text-gray-600">Esta página estará disponível em breve.</p>
                    <Link to="/home">
                        <button className="bg-indigo-700 hover:bg-indigo-900 text-white px-6 py-2 rounded mt-2">
                            Voltar para a Home
                        </button>
                    </Link>
                </div>
            </div>
        </Loading>
    )
}

export default EmConstrucao
