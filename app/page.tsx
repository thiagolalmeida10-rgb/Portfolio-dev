import Image from "next/image";
import foto from "../public/foto.jpg";
import { projects } from "@/data/project";
import ProjectCard from "./components/ProjectCard";
import Skills from "./components/Skills";
import Experiencia from "./components/Experience";
import Contato from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
    <main className="flex items-center justify-around mt-15">
      <div className="max-w-2xl space-y-6 mt-5 px-6 text-gray-800">
        <h3 className="text-sm uppercase tracking-[0.2em] text-indigo-500 font-black">
          DESENVOLVEDOR FULL BACK
        </h3>
        <h1 className="text-5xl md:text-7xl font-serif leading-tight tracking-tight">
          Thiago Lopes do Valle Almeida
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed max-w-md">
          Construo produtos web do zero desde a API até a interface.
          Foco em código limpo, UX que faz sentido e entregas que não travam.</p>
      </div>
      <div>
        <Image
        className="rounded-full"
        src={foto}
        alt="foto perfil"
        width={250}
        height={250}
        />
      </div>
    </main>

    <div className="relative -top-5 mt-8 flex gap-4 justify-center">
      <a href=""
      className="
      px-6 py-3
      border
      border-yellow-600
      bg-lime-500
      text-black
      font-semibold
      rounded-lg
      hover:bg-lime-200
      transition">
        Falar comigo
      </a>
      <a href=""
      className="
      px-6 py-3
      border
      border-zinc-200
      text-blue-700
      font-semibold
      rounded-lg
      hover:bg-blue-300
      transition">
        Ver projetos
      </a>
    </div>

    <main className="bg-mauve-900">
      <section className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold mb-10">
          Projetos
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index)=>(
            <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            techs={project.techs}
            githubUrl={project.githubUrl}
            />
          ))}
        </div>
      </section>

      <section className="max-w-5xl ml-25 mx-auto px-6" id="skills">
            <Skills />
      </section>

      <section className="max-w-5xl ml-25 mx-auto px-6" id="experience">
        <Experiencia />
      </section>

      <section id="contact">
        <Contato />
      </section>

      <section id="footer">
        <Footer />
      </section>
    </main>
    </>
  );
}
