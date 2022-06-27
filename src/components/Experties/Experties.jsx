import React from 'react'
import './Experties.css'
import {useRef} from 'react';
import useIsInViewport from '../../Components/scrollFunction'


// Component
const Experties= () => {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);

  const isInViewport1 = useIsInViewport(ref1);
  // console.log('isInViewport: ', isInViewport1);

  const isInViewport2 = useIsInViewport(ref2);
  // console.log('isInViewport2: ', isInViewport2);

  const isInViewport3 = useIsInViewport(ref3);
  // console.log('isInViewport3: ', isInViewport3);



  return (
    <section id='experties'  className='Experties_section section_relative_div'>
          <span ref={ref1} className='isinview_span1'></span>
          <span ref={ref2} className='isinview_span2'></span>
          <span ref={ref3} className='isinview_span3'></span>


    <div className="Experties_Banner section_controller">
      <div  className='Experties_Banner_heading flex_row_experties'>
        <div className={isInViewport1 && isInViewport2 && isInViewport3 ?'Experties_Banner_heading experties_heading_animation':"Experties_Banner_heading"}>
        <h1>GROW</h1> <h1>YOUR</h1> <h1>BUSINESS</h1> <h1>WITH US</h1>
        </div>
        <div className='experties_description'>
          <h2 className={isInViewport1 && isInViewport2 && isInViewport3 ?'experties_description_animation':null}>Our Competency</h2>
          <div className={isInViewport1 && isInViewport2 && isInViewport3 ?'experties_bullet_animation':"experties_bullets"}>
            <h5>E-Mobility Solutions</h5>
            <h5>Imapct Analytics</h5>
            <h5>Backend Developement</h5>
            <h5>UI & Front-End</h5>
            <h5>Data Sciences</h5>
          </div>
        </div>

      </div>
    </div>
</section>
  )
}

export default Experties

