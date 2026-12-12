function ProjectCard({ nombre, descripcion, imagen }) {
  return (
    <div className="card h-100 shadow border-0">
        <img
            src={imagen}
            alt={nombre}
            className="card-img-top"
            style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body">
            <h3 className="fs-5">{nombre}</h3>
            <p className="fs-6">{descripcion}</p>
        </div>
    </div>
  )
}

export default ProjectCard