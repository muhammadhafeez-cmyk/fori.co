import React from 'react'
import './SocialMedia.css'
import {FaLinkedinIn} from 'react-icons/fa'
import {FaTwitter} from 'react-icons/fa'
import {RiInstagramFill} from 'react-icons/ri'


const HeaderSocials = () => {
  return (
    <div className='Header__socials'>
      <a href="https://www.linkedin.com/company/foriinc/mycompany/" target='_blank' rel="noreferrer"><FaLinkedinIn/></a>
      <a href="https://twitter.com/ForiInc?t=lQe8e6zbps3rXYu2K4TYvA&s=08" target='_blank' rel="noreferrer"><FaTwitter/></a>
      <a href="https://www.instagram.com/fori_inc/?igshid=YmMyMTA2M2Y=" target='_blank' rel="noreferrer"><RiInstagramFill/></a>
    </div>
  )
}

export default HeaderSocials