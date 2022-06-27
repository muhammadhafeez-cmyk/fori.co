import React from 'react'
import Navbar from '../../Components/Navber/Navbar'
import MobileNav from '../../Components/MobileNav/MobileNav'
import SocialMedia from '../../Components/SocialMedia/SocialMedia'
import './ForiBanner.css'
import {BsChevronDoubleDown} from 'react-icons/bs'
import bgvideo from '../../assets/foriweb720.mp4'




const ForiBanner = () => {
  return (
    <>
    <Navbar/>
    <MobileNav/>
    <SocialMedia/>
    <section id='home'  className='Top_banner_section'>
    <div className='logo_Home'>
        <a href="/">
        <img src={require('../../assets/logo.png')} alt="" />
        </a>
        </div>
    <video loop autoPlay muted playsInline id='bgvideo'>
        <source
          src={bgvideo}
          type="video/mp4"
          poster='../../assets/bannerHome.png'
        />
        Your browser does not support the video tag.
      </video>

    <div className="Banner flex_row">
      <div className='Banner_heading'>
        <h1>Where Data and Creativity Comes Together !</h1>
      </div>
      <div className='fall_down'>
        <a href="#about"><button><BsChevronDoubleDown/></button></a>
      </div>
    </div>
</section>
</>
  )
}

export default ForiBanner