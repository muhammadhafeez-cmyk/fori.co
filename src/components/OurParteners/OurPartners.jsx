import React from 'react';
import './OurPartners.css';
import {partners} from "../../data/AppData";



const OurPartners= () => {
  return (
    <section id='about' className='Partner_section section_relative_div'>
    <div className="About_Banner Partner_controller">
      <div className='About_Banner_heading'>
        <div>
        <h4>Our Powerfull Partners</h4>
        <p>Fori enjoys strong relationships with leading names in the tech world and beyond.</p>
        </div>
    
        <div className='Partners-Cards-Parent'>
          {partners.map((partner)=>{
            return(
              <div className='Partner-card flex_row' key={partner.id}>
                <img src={require(`../../assets/${partner.logo}`)} alt="partner.logo" />
              </div>
            )
          })}
        </div>
      </div>
    </div>
</section>
  )
}

export default OurPartners