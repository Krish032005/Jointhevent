import React from 'react'
import Navbar from "./Components/Navbar"
import Hero from './Components/Hero'
import About from './Components/About'
import RaceCategories from './Components/RaceCategories'
import PrizePool from './Components/PrizePool'
import RunnerBenefits from './Components/RunnerBenefits'
import EventSchedule from './Components/EventSchedule'
import Gallery from './Components/Gallery'
import FAQ from './Components/FAQ'
import FinalCTA from './Components/FinalCTA'
const App = () => {
  return (
    <div className='bg-black w-full h-screen '>
      <Navbar/>
      <Hero/>
      <About/>
      <RaceCategories/>
      <PrizePool/>
      <RunnerBenefits/>
      <EventSchedule/>
      <Gallery/>
      <FAQ/>
      <FinalCTA/>
    </div>
  )
}

export default App