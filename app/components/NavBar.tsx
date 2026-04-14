import Link from "next/link"

export default function NavBar(){
    return(
        <header className="w-full border-b border-white/10 bg-red-500">
            <nav className="max-w[900px] mx-auto px-6 py-4 flex items-center justify-between">
                
                <span className="font-mono text-[13px] tracking-wide text-lime-300">
                    gr.dev
                </span>

                <ul className="flex items-center gap-7 font-sans text-white">
                    <li>
                        <Link href="#Projetos" className="hover:text-black transition">
                            Projetos
                        </Link>
                    </li>
                    <li>
                        <Link href="#Skills" className="hover:text-black transition">
                            Skills
                        </Link>
                    </li>
                    <li>
                        <Link href="#Experiência" className="hover:text-black transition">
                            Experiência
                        </Link>
                    </li>
                    <li>
                        <Link href="#Contato" className="hover:text-black transition">
                            Contato
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}