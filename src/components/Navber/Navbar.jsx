import React from 'react'
import './Navbar.css'

import {AiFillPhone} from 'react-icons/ai'
import {MdEmail} from 'react-icons/md'




const Navbar = () => {
  return (
    <div className='Navbar_container'>
    <div className="Navbar flex_row">
        <div className='Navbar_left flex_row'>
        <div className='logo'>
        <a href="/">
        <img src={require('../../assets/logo.png')} alt="" />
        </a>
        </div>
        </div>


        <div className="Navbar_right flex_row">
        <div className="socials flex_row">
           <a href="tel:+4740717345"><AiFillPhone/></a>
           <a href="mailto:info@fori.co"><MdEmail/></a>
        </div>
        <div>
        <a className='btn btn_primary' style={{margin:"0px"}} href="#contact">
          GET IN TOUCH
        </a>
        </div>
        </div>

    </div>
    </div>
  )
}

export default Navbar