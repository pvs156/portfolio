import { MotionConfig } from 'motion/react'
import NeuralField from './components/NeuralField'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Expertise from './components/Expertise'
import Experience from './components/Experience'
import Education from './components/Education'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <NeuralField />
        <Navbar />
        <main>
          <Hero />
          <Work />
          <Experience />
          <Education />
          <Expertise />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
