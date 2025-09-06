import React from 'react'
import Header from './Header'
import Home from './Home'
import Services from './Services'
import About from './About'
import Gallery from './Gallery'
import Contact from './Contact'
import Footer from './Footer'

function Main() {
  return (
    <div>
        <Header />
        <Home />
        <Services />
        <About />
        <Gallery />
        <Contact />
        <Footer />
    </div>
  )
}

export default Main