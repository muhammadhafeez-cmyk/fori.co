import React from 'react'
import './Home.css'
import ForiBanner from '../../Components/Fori_Banner/ForiBanner'
import About from '../../Components/AboutFori/About'
import Vision from '../../Components/Vision/Vision'
import API from '../../Components/API/API'
import Experties from '../../Components/Experties/Experties'
import Achievements from '../../Components/Achievements/Achievements'
import OurPartners from "../../Components/OurParteners/OurPartners"
import Products from '../../Components/Products/Products'
import Services from '../../Components/Services/Services'
import Contact from '../../Components/Contact/Contact'
import Partners from '../../Components/Partners/Partners'
import Special from '../../Components/Special/Special'



const Home = () => {



  return (
    <div className='home scroller'>
       <ForiBanner/>
       <About/>
      <Vision/>
      <API/>
      <Experties/>
      <Special/>
      <Achievements/>
      <Products/>
      <Services/>
      <Partners/>
      <OurPartners />
      <Contact/>

    </div>
  )
}

export default Home





