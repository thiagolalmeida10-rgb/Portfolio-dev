import Link from "next/link"

export default function NavBar(){
    return(
        <header className="w-full border-b border-white/10 bg-red-500">
            <nav className="max-w-[900px] mx-auto px-6 py-4 flex items-center justify-between">
                
                <span className="text-white font-bold text-lg">
                    Thiago Lopes do  Valle Almeida.dev
                </span>

                <ul className="flex items-center gap-7 text-white">
                    <li>
                        <Link href="" className="hover:text-black transition">
                            Projetos
                        </Link>
                    </li>
                    <li>
                        <Link href="" className="hover:text-black transition">
                            Skills
                        </Link>
                    </li>
                    <li>
                        <Link href="" className="hover:text-black transition">
                            Experiência
                        </Link>
                    </li>
                    <li>
                        <Link href="" className="hover:text-black transition">
                            Contato
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}