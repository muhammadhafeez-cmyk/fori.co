import React from 'react'
import './ImageComp.css'
import sectionOneBg from '../../assets/bg.webp'
const ImageComp = ({sectionName}) => {
  return (
    <div className='ImageComp' style={{backgroundImage:sectionName==='one'?`url(${sectionOneBg})`:`url(${sectionOneBg})`}}></div>
  )
}

export default ImageComp 