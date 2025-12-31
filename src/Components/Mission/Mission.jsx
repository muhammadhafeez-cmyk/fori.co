import React from 'react'
import './Mission.css'
import CEO from '../../assets/ceo.png'

const Mission = () => {
  return (
    <div className="Mission">
        <div className='Mission_img'>
          <img src={CEO} alt="" />
        </div>
        <div className='Mission_heading'>
        <p>Our Mission</p>
        <p>Our mission is to foster a shared global digital economy centered on sustainability. We solve environmental challenges through innovative ride-sharing platforms, accurate carbon tracking tools, and intelligent dashboards that enable eco-friendly, data-backed decisions</p> 
        </div>
    </div>
  )
}

export default Mission