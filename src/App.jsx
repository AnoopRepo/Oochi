import React from 'react'
import Navbar from './Component/Navbar'
import Landing from './Component/Landing'
import Marque from './Component/Marque'
import About from './Component/About'
import Eyes from './Component/Eyes'
import Features from './Component/Features'
import Cards from './Component/Cards'
import Footer from './Component/Footer'
import LocomotiveScroll from 'locomotive-scroll';

const App = () => {


  const locomotiveScroll = new LocomotiveScroll();

  return (
    <div className='bg-zinc-900 w-full h-screen text-white'>
      <Navbar/>
      <Landing/>
      <Marque/>
      <About/>
      <Eyes/>
      <Features/>
      <Cards/>
      <Footer/>
    </div>
  )
}

export default App
