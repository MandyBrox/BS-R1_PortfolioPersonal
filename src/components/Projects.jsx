import ProjectCard from './ProjectCard'

import iCorporativa from '../assets/identidad.jpg'
import dEditorial from '../assets/maqueta.jpg'
import dWeb from '../assets/web.png'

const proyectos = [
  {
    nombre: 'Identidad corporativa',
    descripcion: 'Diseño de identidad visual para una marca.',
    imagen: iCorporativa,
  },
  {
    nombre: 'Diseño editorial',
    descripcion: 'Maquetación de una publicación.',
    imagen: dEditorial,
  },
  {
    nombre: 'Diseño web',
    descripcion: 'Diseño de una página web.',
    imagen: dWeb,
  },
]

function Projects() {
  return (
    <section id="proyectos" className="pb-5">
      <div className="container">
        <h2 className="mb-3">Mis proyectos</h2>
        <div className="row">
        {proyectos.map((proyecto) => (
            <div className="col-12 col-md-6 col-lg-4 mb-4" key={proyecto.nombre}>
            <ProjectCard
            nombre={proyecto.nombre}
            descripcion={proyecto.descripcion}
            imagen={proyecto.imagen}
            />
            </div>
        ))}
        </div>
      </div>
    </section>
  )
}

export default Projects