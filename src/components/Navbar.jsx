function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
      <div className="container">

        <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#menu"
        aria-controls="menu"
        aria-expanded="false"
        aria-label="Mostrar navegación"
        >
        <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="menu">
            <ul className="navbar-nav">
                <li className="nav-item">
                    <a className="nav-link" href="#inicio">Inicio</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#sobre-mi">Sobre mí</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#habilidades">Habilidades</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#proyectos">Proyectos</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#contacto">Contacto</a>
                </li>
            </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar