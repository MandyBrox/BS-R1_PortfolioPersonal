function Footer(){
    return(
    <footer className="footer">
      <div className="container" >
        <h3 className="titulo-footer">Mis redes</h3>
        <div className="d-flex gap-4 justify-content-center pb-3">
            <a className="text-white" href="https://www.instagram.com/nombre" target="_blank" rel="noopener noreferrer"><i className="bi bi-instagram"></i></a>
            <a className="text-white" href="https://www.behance.net/gallery/258139269/nombre" target="_blank" rel="noopener noreferrer"><i className="bi bi-behance"></i></a>
            <a className="text-white" href="https://www.linkedin.com/in/nombre" target="_blank" rel="noopener noreferrer"><i className="bi bi-linkedin"></i></a>
        </div>
        <p className="copyright">© {new Date().getFullYear()}. Claudia Tenerife.</p>
      </div>
    </footer>
    )
}

export default Footer