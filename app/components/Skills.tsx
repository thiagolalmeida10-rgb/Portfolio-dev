export default function Skills(){

    const skills = [
        "Next.js",
        "Nest.js",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "React",
        "Docker",
        "Tailwind",
        "REST APIS",
        "Git / Github",
        "Figma"
    ]

    return(
        <section className="mt-10">
            <h2 className="text-3xl font-semibold mb-8">Skills</h2>

            <div className="flex flex-wrap gap-4">
                {skills.map((skills)=> (
                    <div key={skills} className="px-10 py-2 bg-zinc-800 rounded-lg border border-white/10 hover:bg-mauve-500 transition">
                        {skills}
                    </div>
                ))}
            </div>
        </section>
    )
}