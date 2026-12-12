function Footer(){
    return(
    <footer>
      <div className="container" >
        <h3>Mis redes</h3>
        <div className="d-flex gap-4 justify-content-center">
            <a href="https://www.instagram.com/nombre" target="_blank" rel="noopener noreferrer"><i className="bi bi-instagram"></i></a>
            <a href="https://www.behance.net/gallery/258139269/nombre" target="_blank" rel="noopener noreferrer"><i className="bi bi-behance"></i></a>
            <a href="https://www.linkedin.com/in/nombre" target="_blank" rel="noopener noreferrer"><i className="bi bi-linkedin"></i></a>
        </div>
        <p>© {new Date().getFullYear()}. Claudia Tenerife.</p>
      </div>
    </footer>
    )
}

export default Footer