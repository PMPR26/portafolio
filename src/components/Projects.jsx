import React, { useState } from "react";
import "./Projects.css";
import ProjectModal from "./ProjectModal";

const projects = [
  {
    name: "Plataforma de tramites y servicios INNOVA",
    desc: "Sistema web de la Alcaldía de Cochabamba para gestionar trámites y servicios municipales de manera digital, incluyendo solicitudes ciudadanas, seguimiento de procesos y notificaciones automáticas.",
    tech: "PHP, Laravel, Lumen, Vue.js, Bootstrap, Css, JavaScript, Ajax, PostgreSql (Adminlte - liveware - Blade ), API'S para integracion con otros servidores" ,
    images: [
      "/captures/innova1.png",
      "/captures/innova2.png",
      "/captures/innova3.png",
      "/captures/innova4.png",
     ],
  },
   {
    name: "Sistema de información Cementerio General de Cochabamba",
    desc: "Plataforma integral para el Cementerio General de Cochabamba que digitaliza la gestión de difuntos, nichos, contratos y pagos, ofreciendo control administrativo, reportes y herramientas de búsqueda avanzada para el personal municipal.",
    tech: "PHP, Laravel, Lumen,  Vue.js, Bootstrap, Css, JavaScript, Ajax, PostgreSql, API'S para integracion con otros servidores",
    images: [
      "/captures/cementerio1.png",
      "/captures/cementerio2.png",
      "/captures/cementerio3.png",
      "/captures/cementerio4.png",
     ],
  },
   {
    name: "Portal Web Observatorio Municipal de Violencia en Razón de Género",
    desc: "Plataforma de análisis y visualización de datos sobre violencia de género, con reportes, mapas, estadísticas y APIs de integración.",
    tech: "PHP, Laravel, AmCharts, Bootstrap, Css, JavaScript, Ajax, PostgreSql, API'S para integracion con otros servidores",
    images: [
      "/captures/observatorio1.png",
      "/captures/observatorio2.png",
      "/captures/observatorio3.png",
      "/captures/observatorio4.png",
      "/captures/observatorio5.png",
     ],
     link: "https://observatorioviolencia.cochabamba.bo/"   
  },

    {
    name: "Portal Web importadora de equipos medicos Tucson Bolivia",
    desc: "Portal web desarrollado para la importadora Tucson Bolivia, que permite la gestión y visualización de productos médicos, incluyendo catálogos interactivos, reportes de stock, pedidos y consultas de disponibilidad en tiempo real. La plataforma ofrece un panel administrativo intuitivo y herramientas de análisis de ventas y stock.",
    tech: "PHP PURO, Bootstrap, Css, Sass, JavaScript,  Mysql",
    images: [
      "/captures/tucson1.png",
      "/captures/tucson2.png",
      "/captures/tucson3.png",
   
     ],
     link: "https://www.tucsonbolivia.com.bo/monitores.php"   
  },

   {
    name: "Sistema de gestión y administración de proyectos - CONSULTORA FLEXO S.R.L",
    desc: "Sistema de informacion de administracion y gestion de proyectos de inenieria civil, que crear proyectos y presupuestos de los proyectos asi como el seguimiento del avance de obra en ejecucion..",
    tech: "PHP Symfony,  Css, Sass, JavaScript,  PostgreSql",
    images: [
          ],
     link: ""   
  },
   {
    name: "Sistema  para la gestión de obras y presupuestos en ingeniería civil - CONSULTORA UGARTE RODRIGUEZ ",
    desc: "Portal web desarrollado para la importadora Tucson Bolivia, que permite la gestión y visualización de productos médicos, incluyendo catálogos interactivos, reportes de stock, pedidos y consultas de disponibilidad en tiempo real. La plataforma ofrece un panel administrativo intuitivo y herramientas de análisis de ventas y stock.",
    tech: "PHP CodeIgniter, Bootstrap, Css, Sass, JavaScript,  Mysql",
    images: [
          ],
     link: ""   
  },

{
  name: "Sistema de Inversión y Preinversión de Proyectos GAMCB",
  desc: "Plataforma web para la gestión integral de proyectos públicos, incluyendo creación de ítems, materias primas, mano de obra, herramientas y cálculo de presupuestos de inversión (obras públicas, FPS, UPRE). Permite seguimiento detallado de cada componente y generación de reportes administrativos.",
  tech: "Node.js, Express, Vue.js, Bootstrap, Sass, JavaScript, PostgreSQL, REST APIs, Docker",
  images: [
   
  ],
  link: "" 
},

{
  name: "SISTEMA DE VENTAS DE COMIDA RÁPIDA",
  desc: "Sistema de ventas y gestión de pedidos de comida rapida",
  tech: "Angular y Symfony  PostgreSQL, ",
  images: [
   
  ],
  link: "" 
},

{
  name: "SISTEMA DE GESTIÓN PARA FARMACIA",
  desc: "Sistema de ventas y gestión de pedidos de comida rapida",
  tech: "Angular y Symfony  PostgreSQL, ",
  images: [
   
  ],
  link: "" 
}



];

const Projects = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <section className="projects">
      <h2>Proyectos Destacados</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.name}</h3>
            <p>{project.desc}</p>
            <p><strong>Tecnologías:</strong> {project.tech}</p>

            {/* Mostrar botón modal solo si hay imágenes */}
            {project.images && project.images.length > 0 ? (
              <button className="btn-modal" onClick={() => openModal(project)}>
                Ver Capturas
              </button>
            ) : (
              <p className="no-images">Sin capturas disponibles</p>
            )}

            {/* Mostrar botón link solo si hay URL */}
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link"
              >
                Ver Proyecto
              </a>
            ) : (
              <p className="no-link">Proyecto interno / sin URL pública</p>
            )}
          </div>
        ))}
      </div>

      {modalOpen && selectedProject.images && selectedProject.images.length > 0 && (
        <ProjectModal
          project={selectedProject}
          closeModal={() => setModalOpen(false)}
        />
      )}
    </section>
  );
};

export default Projects;
