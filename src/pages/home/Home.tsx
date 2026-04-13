import { Link } from 'react-router-dom'
import logoHome from '../../assets/images/logo-home.png'

function Home() {
    return (
        <div className="bg-cyan-100 min-h-[80vh] flex items-center justify-center">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 items-center px-8 py-12 gap-8">

                <div className="flex flex-col gap-4 items-center justify-center">
                    <h1 className="text-5xl font-black text-gray-900">
                        Seja bem vinde!
                    </h1>
                    <p className="text-xl text-gray-800">
                        Aqui você encontra Medicamentos e Cosméticos!
                    </p>
                    <Link to="/cadastrarcategoria">
                        <button className="bg-indigo-700 hover:bg-indigo-900 text-white px-6 py-2 rounded">
                            Cadastrar Produto
                        </button>
                    </Link>
                </div>

                <div className="flex justify-center items-center">
                    <img
                        src={logoHome}
                        alt="Farmácia"
                        className="w-[320px] object-contain"
                    />
                </div>

            </div>
        </div>
    )
}

export default Home
