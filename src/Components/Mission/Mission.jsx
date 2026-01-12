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
        <p>We build a global digital economy where sustainability drives growth. Through innovative ride-sharing platforms, precise carbon tracking, and intelligent dashboards, we empower startups to make eco friendly and data-backed decisions.</p> 
        </div>
    </div>
  )
}

export default Mission