import React,{useContext} from 'react'
import { AppContext } from '../../context/Context'
import './MobileNav.css'
import {CgHomeAlt} from 'react-icons/cg'
import {BiBook} from 'react-icons/bi'
import {MdOutlineDashboardCustomize} from 'react-icons/md'
import {CgSmartphoneChip} from 'react-icons/cg'
import {HiOutlineMail} from 'react-icons/hi'





const Navigation = () => {

  const {activeNav, setActiveNav} = useContext(AppContext)
  
  return (
   <nav className='floting_Navigation'>
     
     <a href="#home" onClick={()=>setActiveNav('#')} className={activeNav==='#' ? 'active':''}><CgHomeAlt className='MobileNavIcons'/></a>
     <a href="#about" onClick={()=>setActiveNav('#about')} className={activeNav==='#about' ? 'active':''}><BiBook className='MobileNavIcons'/></a>
     <a href="#api" onClick={()=>setActiveNav('#api')} className={activeNav==='#api' ? 'active':''}><CgSmartphoneChip className='MobileNavIcons'/></a>
     <a href="#products" onClick={()=>setActiveNav('#products')} className={activeNav==='#products' ? 'active':''}><MdOutlineDashboardCustomize className='MobileNavIcons'/></a>
     <a href="#contact" onClick={()=>setActiveNav('#contact')} className={activeNav==='#contact' ? 'active':''}><HiOutlineMail className='MobileNavIcons'/></a>
    
   </nav>
  )
}

export default Navigation