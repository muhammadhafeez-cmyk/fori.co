import React from 'react'
import './Special.css'
import bgvideo from '../../assets/cars3.mp4'






const Special= () => {

  return (
    <section id='Special'  className='Special_section section_relative_div'>
    <div className="Special_Banner Special_section_controller">
      <div className='Special_Banner_flex'>
        <div className="Special_container">
            <h4>What is FORI Share!</h4>
            <h5>FORI's multimodal mobility sharing technology contributes to more than just asset ownership, ultimately leading to a greener environment.</h5>
            <h5 className='Special_container_span'>Comming Soon</h5>
        </div>
        <div className='Special_vedio'>

        <video loop autoPlay muted playsInline id='car_vedio'>
        <source
          src={bgvideo}
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      </div>
      </div>
    </div>
</section>
  )
}

export default Special