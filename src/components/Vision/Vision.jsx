import React from 'react'
import './Vision.css'






const Vision= () => {

  return (
    <section id='Moto'  className='Moto_section section_relative_div'>
    <div className="Moto_Banner Moto_section_controller">
      <div className='Moto_Banner_flex'>
      <div className='Moto_img'>
          <img className='ceo_img' src={require('../../assets/ceo1.png')} alt="" />
       
      </div>
        <div className="Moto_container">
            <h4>Our Vision is to Provide</h4>
            <h5>A Shared Global Digital Economy, with a laser-like focus on environmental issues and unprecedented value creation for our planet and its people.</h5>
        </div>

      </div>
    </div>
</section>
  )
}

export default Vision