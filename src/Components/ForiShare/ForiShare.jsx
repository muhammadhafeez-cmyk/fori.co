import React from 'react'
import './ForiShare.css'
import bgvideo from '../../assets/car.webp'
  
const ForiShare = () => {
  return (
    <div className='ForiShare'>
        <div className="ForiShare_left">
            <h2 className='heading bold_heading'>What is FORI Share!</h2>
            <p className='para'>Fori's multimodal mobility platform transforms ride-sharing: share cars, bikes, scooters, and low emission vehicles. Ease congestion, maximize fleet use, and create greener, smarter cities.</p>
        </div>
        <div className="ForiShare_right">
          <img src={bgvideo} alt="" />
        </div>
    </div>
  )
}

export default ForiShare