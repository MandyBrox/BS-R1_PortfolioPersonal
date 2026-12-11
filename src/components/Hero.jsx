import foto from '../assets/ImagenCabecera.webp'

function Hero() {
  return (
    <section id="inicio" className="py-5">
        <div className="container">
            <div className="row align-items-center">

            <div className="col-md-4 order-1 order-md-2 mb-4 mb-md-0">
                <img src={foto} alt="Fotografía de Claudia Tenerife" className="img-fluid" />
            </div>

            <div className="col-md-8 order-2 order-md-1">
                <h1>Claudia Tenerife</h1>
                <h2>Diseño gráfico y maquetación</h2>
                <p>
                Arte y creatividad para proyectos que buscan destacar y no ser uno más.
                </p>
            </div>

            </div>
        </div>
    </section>
  )
}

export default Hero