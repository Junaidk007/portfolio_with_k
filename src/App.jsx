import './App.css'
import Hero from './Hero'
import Skill from './Skill'
import Project from './Project'
import Navbar from './Navbar'
import Example from './example'
import About from './About'

function App() {

  return (
    <>
      <div className='navBox'>
        <Navbar />
      </div>
      <div className='mainBox'>
        <Hero />
        <Skill />
        <Project />
        <About/>
      </div>

      {/* <Example/> */}
    </>
  )
}

export default App
