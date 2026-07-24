import { createFileRoute } from "@tanstack/react-router";
import ResponsiveImage from "@/components/ResponsiveImage";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projets — Riixid" },
      { name: "description", content: "Parcourez les réalisations digitales de Riixid : sites web, applications et plateformes sur mesure." },
      { property: "og:title", content: "Projets — Riixid" },
      { property: "og:description", content: "Études de cas de projets digitaux réalisés par Riixid pour ses clients." },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  {
    title: "Plateforme SaaS de réservation",
    desc: "Solution en ligne pour automatiser la gestion des réservations et améliorer l'expérience client.",
  },
  {
    title: "Refonte d'identité visuelle",
    desc: "Création d'une identité moderne et percutante pour un acteur du secteur B2B.",
  },
  {
    title: "Application mobile de productivité",
    desc: "Interface intuitive pour aider les utilisateurs à organiser leurs tâches et routines.",
  },
];

const covers = [
  "/covers/images 1.jfif",
  "/covers/images 2.jfif",
  "/covers/images 3.jfif",
  "/covers/images 4.jfif",
  "/covers/images 5.jfif",
  "/covers/images 6.jfif",
];

function ProjectsPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [projectModal, setProjectModal] = useState<number | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (lightboxIndex == null && projectModal == null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setProjectModal(null);
      }
      if (e.key === "ArrowRight") {
        if (lightboxIndex != null) setLightboxIndex((lightboxIndex + 1) % covers.length);
      }
      if (e.key === "ArrowLeft") {
        if (lightboxIndex != null) setLightboxIndex((lightboxIndex - 1 + covers.length) % covers.length);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, projectModal]);

  function openLightbox(i: number) {
    setLightboxIndex(i);
  }

  function openProjectModal(i: number) {
    setProjectModal(i);
  }

  function closeAll() {
    setLightboxIndex(null);
    setProjectModal(null);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
      <section className="rounded-3xl border border-border bg-card p-6 md:p-10">
        <div className="md:flex md:items-center md:gap-10">
          <div className="md:flex-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Projets</span>
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">Réalisations digitales qui font la différence.</h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl">
              Découvrez une sélection de projets Riixid menés avec une approche centrée utilisateur et orientée résultats.
            </p>
            <div className="mt-6 flex gap-3">
              <a className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-95" href="#projects-list">Voir les projets</a>
              <a className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-foreground hover:bg-muted-foreground/5" href="#gallery">Galerie</a>
            </div>
          </div>

          <div id="gallery" className="mt-6 md:mt-0 md:w-[480px] grid grid-cols-3 gap-2 md:gap-3">
            {covers.map((src, i) => (
                  <button key={src} onClick={() => openLightbox(i)} className="overflow-hidden rounded-xl focus:outline-none">
                    <ResponsiveImage src={src} alt={`Projet couverture ${i + 1}`} className="w-full h-28 md:h-32 lg:h-40 object-cover transform transition-transform hover:scale-105" />
                </button>
            ))}
          </div>
        </div>

        <div id="projects-list" className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project, idx) => (
            <article key={project.title} className="group rounded-2xl overflow-hidden border border-border bg-background shadow-sm">
              <button onClick={() => openProjectModal(idx)} className="w-full text-left">
                <div className="h-44 md:h-36 lg:h-40 bg-muted-foreground/5">
                  <img loading="lazy" src={covers[idx % covers.length]} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5 md:p-6">
                  <h2 className="text-lg font-semibold text-foreground">{project.title}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{project.desc}</p>
                  <div className="mt-4">
                    <span className="text-sm font-medium text-primary">En savoir plus →</span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Lightbox modal */}
      {lightboxIndex != null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
          <div className="relative max-w-[90%] max-h-[90%]">
            <button onClick={closeAll} className="absolute right-2 top-2 rounded-full bg-black/40 p-2 text-white">✕</button>
            <img src={covers[lightboxIndex]} alt={`Image ${lightboxIndex + 1}`} className="w-full h-auto max-h-[80vh] object-contain rounded-lg" />
            <button onClick={() => setLightboxIndex((lightboxIndex + covers.length - 1) % covers.length)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-3 text-white">‹</button>
            <button onClick={() => setLightboxIndex((lightboxIndex + 1) % covers.length)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-3 text-white">›</button>
          </div>
        </div>
      )}

      {/* Project detail modal */}
      {projectModal != null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6">
          <div className="relative max-w-3xl w-full rounded-xl bg-background overflow-hidden">
            <button onClick={closeAll} className="absolute right-3 top-3 rounded-md bg-muted-foreground/10 px-3 py-1">Fermer</button>
            <div className="h-56 md:h-72 bg-muted-foreground/5">
              <img src={covers[projectModal % covers.length]} alt={projects[projectModal].title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold">{projects[projectModal].title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{projects[projectModal].desc}</p>
              <p className="mt-4 text-sm">Contenu détaillé du projet. Remplacez ce texte par une étude de cas, technologies utilisées et résultats obtenus.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
