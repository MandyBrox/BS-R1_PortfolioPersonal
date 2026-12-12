function ProjectCard({ nombre, descripcion, imagen }) {
  return (
    <div className="card h-100 shadow">
        <img
            src={imagen}
            alt={nombre}
            className="card-img-top"
            style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body">
            <h3>{nombre}</h3>
            <p>{descripcion}</p>
        </div>
    </div>
  )
}

export default ProjectCard