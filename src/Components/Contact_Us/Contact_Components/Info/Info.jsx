import React from 'react';
import './Info.css';
import { BiPhone } from 'react-icons/bi';
import { MdOutlineAlternateEmail } from 'react-icons/md';
import { BsLinkedin, BsFacebook, BsInstagram } from 'react-icons/bs';

const Info = () => {
  return (
    <div className='info_parent_container'>
      <h2 className="heading">Contact Details</h2>

      <div className="Info_container">
        <div className="Info_child">
          <BiPhone />
          <a href="tel:+4740717345" className="para">+47 407 17 345</a>
        </div>

        <div className="Info_child">
          <MdOutlineAlternateEmail />
          <a href='mailto:info@fori.co' className='para'>info@fori.co</a>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="social_links">
        <h4>Follow Us</h4>
        <div className="social_icons">
          <a href="https://www.linkedin.com/company/foriinc/" target="_blank" rel="noopener noreferrer" className="social_link_text">
            <BsLinkedin className="social_link_icon" />
            <span>LinkedIn</span>
          </a>
         
          <a href="https://www.instagram.com/fori_inc/" target="_blank" rel="noopener noreferrer" className="social_link_text">
            <BsInstagram className="social_link_icon" />
            <span>Instagram</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Info;
