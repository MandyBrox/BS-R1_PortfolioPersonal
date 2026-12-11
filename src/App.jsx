import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'

function App() {
  return (
    <div className="container">
      <div className="row">
        <div className="order-1 order-md-2">
          <Navbar />
        </div>

        <div className="order-2 order-md-1">
          <Hero />
        </div>
      </div>

      <About />
    </div>
  )
}

export default App