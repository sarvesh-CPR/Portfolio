import React from 'react'
import NavBar from './Sections/NavBar'
import Hero from './Sections/Hero'
import About from './Sections/About'
import Projects from './Sections/Project'
import Clients from './Sections/Clients'
import Contact from './Sections/Contact'
import Footer from './Sections/Footer'
import Experience from './Sections/Experience'
import ProfileSidebar from './Components/ProfileSidebar'

const App = () => {
  return (
    <main className="max-w-7xl mx-auto">
      <NavBar />
      <Hero />
      <About />
      <Projects />
      <Clients />
      <Experience />
      <Contact />
      <Footer />
      
    </main>
  )
}

export default App