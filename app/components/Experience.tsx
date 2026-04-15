export default function Experiencia(){
    return(
        <section className="max-w-5xl mx-auto px-6 py-10">
            <h2 className="text-3xl font-semibold text-blue-700 mb-8">Experiências</h2>

            <div className="space-y-12">
                {/*ITEM*/}
                <div className="grid md:grid-cols-[150px_1fr] gap-6 group">
                    <span className="text-zinc-500">2023 - atual</span>
                    <div className="transition duration-300 p-6 rounded-lg hover:bg-zinc-800">
                        <h3 className="text-xl font-semibold text-amber-600">Dev full stack pleno</h3>
                        <p className="text-yellow-300 font-medium">Conta simples</p>
                        <p className="text-zinc-400 mt-3 leading-relaxed">Desenvolvimento de features no projeto principal</p>
                    </div>
                </div>

                {/* ITEM 2*/}
                <div className="grid md:grid-cols-[150px_1fr] gap-6 group">
                    <span className="text-zinc-500">2021 - 2023</span>
                    <div className="transition duration-300 p-6 rounded-lg hover:bg-zinc-800">
                        <h3 className="text-xl font-semibold text-amber-600">Dev frontend Junior</h3>
                        <p className="text-yellow-300 font-medium">Conta simples</p>
                        <p className="text-zinc-400 mt-3 leading-relaxed">Desenvolvimento de features no produto principal</p>
                    </div>
                </div>

                {/* ITEM 3*/}
                <div className="grid md:grid-cols-[150px_1fr] gap-6 group">
                    <span className="text-zinc-500">2020 - 2021</span>
                    <div className="transition duration-300 p-6 rounded-lg hover:bg-zinc-800">
                        <h3 className="text-xl font-semibold text-amber-600">Estágio em Desenvolvimento</h3>
                        <p className="text-yellow-300 font-medium">Conta simples</p>
                        <p className="text-zinc-400 mt-3 leading-relaxed">Desenvolvimento de features no produto principal</p>
                    </div>
                </div>
            </div>
        </section>
    )
}