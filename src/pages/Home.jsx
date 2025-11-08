import React from 'react'
import '../App.css'
import { FaLongArrowAltRight } from 'react-icons/fa'
import About from './About'

const Home = () => {
  return (
    <div>
      <main className='hero-section main'>
      <div className='container grid grid-two-cols'>
        <div className='hero-content'>
          <h1 className='heading-xl'>
            Explore the world, One Country at a time.
          </h1>
          <p className='paragraph'> 
            Dicover the history , culture , and beauty of every nation . Sort,search, and filter through countries to find the details you need. 
          </p>
          <button className='btn btn-darken btn-inline bg-white-box'>Start Exploring <FaLongArrowAltRight /></button>
        </div>
        <div className='hero-image'>
          <img src="/images/world.jpg" alt="world is beauty"  className='banner-image '/>
        </div>
      </div>
    </main>
    <About />
    </div>
  )
}

export default Home
