import { useEffect, useState } from 'react'
import { ClipLoader } from 'react-spinners'

interface LoadingProps {
    children: React.ReactNode
}

function Loading({ children }: LoadingProps) {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000)
        return () => clearTimeout(timer)
    }, [])

    if (loading) {
        return (
            <div className="bg-cyan-100 min-h-[80vh] flex flex-col items-center justify-center gap-4">
                <ClipLoader color="#312e81" size={64} />
                <p className="text-indigo-900 text-xl font-semibold">Carregando...</p>
            </div>
        )
    }

    return <>{children}</>
}

export default Loading
