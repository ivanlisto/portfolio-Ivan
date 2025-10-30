import React from 'react';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8 md:p-12">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <img
            src="https://media.licdn.com/dms/image/v2/D4D03AQHSzXkwdPimSQ/profile-displayphoto-shrink_200_200/B4DZcXHHScGwAY-/0/1748439430746?e=1762992000&v=beta&t=Pimxu-USd2qQ8nEXsD0Z2Fi_W6K8kNitcdRCTf9M_iU"
            alt="Foto de perfil de Ivan Listo"
            className="w-32 h-32 rounded-full object-cover border-2 border-indigo-200"
          />
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">Ivan de Queiroz Campelo Listo</h1>
            <p className="text-indigo-600 font-medium mt-1">Engenheiro de TI — Geotecnologias & Gestão Ambiental</p>
            <p className="text-sm text-gray-600 mt-2">Disponível para mudanças e viagens</p>
          </div>
        </header>

        <section id="projetos" className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">Projetos em Destaque</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <ProjectCard
              title="Sistema de Monitoramento Hidrológico (CEMADEN)"
              desc="Integração de dados geoespaciais, modelagem de risco e alertas automáticos."
              projectLink="#"
              repoLink="#"
            />
            <ProjectCard
              title="SIG Ambiental (INTERPI)"
              desc="Sistema de informação geográfica para gestão territorial e ambiental."
              projectLink="#"
              repoLink="#"
            />
            <ProjectCard
              title="Painel BI de Recursos Ambientais"
              desc="Dashboard interativo para indicadores e relatórios de sustentabilidade."
              projectLink="#"
              repoLink="#"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function ProjectCard({ title, desc, projectLink, repoLink }) {
  return (
    <div className="p-4 border rounded-lg bg-gray-50 shadow-sm">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-gray-700 mt-2">{desc}</p>
      <div className="flex gap-3 mt-3">
        <a href={projectLink} className="px-3 py-1 bg-indigo-600 text-white rounded text-sm">Ver Projeto</a>
        <a href={repoLink} className="px-3 py-1 border border-indigo-600 text-indigo-600 rounded text-sm">Repositório</a>
      </div>
    </div>
  );
}
