import React from 'react'
import './ForiShare.css'
import bgvideo from '../../assets/car.webp'
  
const ForiShare = () => {
  return (
    <div className='ForiShare'>
        <div className="ForiShare_left">
            <h2 className='heading bold_heading'>What is FORI Share!</h2>
            <p className='para'>FORI Share is our multimodal mobility sharing platform that goes beyond traditional ride-sharing. It promotes asset sharing, reduces vehicle ownership, and directly contributes to lower emissions and greener urban mobility</p>
        </div>
        <div className="ForiShare_right">
          <img src={bgvideo} alt="" />
        </div>
    </div>
  )
}

export default ForiShare