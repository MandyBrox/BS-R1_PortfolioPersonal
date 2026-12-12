import yo from '../assets/yo.webp'

function About(){
    return(
    <section id="sobre-mi" className="pb-5">
      <div className="container" >
        <h2 className="mb-3">¿Quién soy?</h2>

        <div className="row align-items-center">
          <div className="col-md-4 mb-4 mb-md-0">
              <img src={yo} alt="Collage de Claudia Tenerife trabajando" className="img-fluid" />
          </div>
          <div className="col-md-8">
          <p className="text-start">
          Soy diseñadora gráfica especializada en comunicación visual y maquetación.
          Me apasiona el mundo del diseño y la creatividad, y disfruto transformando
          ideas en proyectos visuales que transmitan mensajes y conecten con las personas.
          <br /><br />
          Me interesa especialmente la combinación de tipografía, color y composición
          para crear diseños equilibrados, originales y funcionales. Considero que cada
          proyecto es una oportunidad para experimentar, aprender y encontrar nuevas
          formas de comunicar visualmente.
          <br /><br />
          Mi objetivo es seguir creciendo profesionalmente, afrontar nuevos retos
          creativos y desarrollar soluciones gráficas que destaquen por su personalidad
          y cuidado por los detalles.
          </p>
          </div>
        </div>
      </div>
    </section>
    )
}

export default About