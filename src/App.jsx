import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <div className="container contenido-principal">
        <div className="row">
          <div className="order-1 order-md-2">
            <Navbar />
          </div>

          <div className="order-2 order-md-1">
            <Hero />
          </div>
        </div>

        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>

      <Footer />
    </>
  )
}

export default App