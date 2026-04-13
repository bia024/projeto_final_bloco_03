import { LinkedinLogo, InstagramLogo, FacebookLogo } from '@phosphor-icons/react'

function Footer() {
    const data = new Date().getFullYear()

    return (
        <div className="flex justify-center bg-indigo-900 text-white">
            <div className="container flex flex-col items-center py-4 gap-2">
                <p className="text-xl font-bold">
                    Farmácia Generation | Copyright: {data}
                </p>
                <p className="text-lg">Acesse nossas Redes Sociais</p>
                <div className="flex gap-4">
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                        <LinkedinLogo size={48} weight="bold" />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer">
                        <InstagramLogo size={48} weight="bold" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noreferrer">
                        <FacebookLogo size={48} weight="bold" />
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Footer
