import React from 'react'
import './About.css'
import aboutUsImage from '../../assets/about us.png'

const About = () => {
  return (
    <div id='about' className="About">
        <div className='About_heading'>
        <p>About Us</p>
        <p>Fori is your tech partner for impact-driven startups in sustainable mobility. We deliver custom ride-sharing platforms, real time carbon tracking, and fleet optimization. Reduce carbon  emissions, scale efficiently, and deploy green solutions in weeks, not months.</p> 
        </div>
        <div className='About_image'>
          <img src={aboutUsImage} alt="About Us" />
        </div>
    </div>
  )
}

export default About