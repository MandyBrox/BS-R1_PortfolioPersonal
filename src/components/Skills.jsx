const habilidades = [
  { nombre: 'Photoshop', nivel: 90 },
  { nombre: 'Illustrator', nivel: 85 },
  { nombre: 'InDesign', nivel: 95 },
  { nombre: 'Figma', nivel: 75 },
]

function Skills() {
  return (
    <section id="habilidades">
      <div className="container mb-5">
        <h2 className="mb-3">Esto es lo mío</h2>

        <div>
        {habilidades.map((habilidad) => (
            <div key={habilidad.nombre} className="row align-items-center justify-content-center mb-3">
              <div className="col-3 text-end">
                <p>{habilidad.nombre}</p>
              </div>
              <div className="col-4">
                <div className="progress" style={{ height: '20px' }}>
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${habilidad.nivel}%` }}
                    aria-valuenow={habilidad.nivel}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            </div>
        ))}
        </div>
      </div>
    </section>
  )
}

export default Skills