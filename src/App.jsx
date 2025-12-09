import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trending from './components/Trending'
import Footer from './components/Footer'

export default function App() {
  return (
    <div>
       <Navbar/>
       <Hero/>
       <Trending/>
       <Footer/>
    </div>
  )
}
