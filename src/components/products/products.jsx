import React, { useState } from 'react'
import './Products.css'
import {BiRightArrowAlt, BiLeftArrowAlt} from 'react-icons/bi'
import { data } from '../../data/AppData'

//  Functions to change product


const Products= () => {

  const [id, setId] = useState(1)

  const nextSlide = ()=>{
    if(id<data.length){
      setId((prev)=>{
        return prev+1
      })
    }

    console.log(id)


  } 
  const previousSlide = ()=>{
    if(id>1){
      setId((prev)=>{
        return prev-1
      })
    }
    console.log(id)
  } 

  const project = data.find((item)=>{
    return item.id ===id
  })
  
  return (
    <section id='products' className='Products_section section_relative_div'>
    <div className="Products_Banner project_section_controller">
      <div className='Products_Banners'>
        <a href='https://google.com' target='_blank' rel="noreferrer" >
        <div className='product_image'>
          <img key={project.id} className='animation' src={project.img} alt="" />
        </div>
        </a>
        <div className='product_description_Container'>
          <div className="product_description_card">
            <h4 className='animation_heading' key={project.id}>{project.name}</h4>
            <p>{project.description}</p>
          <div className='button_parent'>
            <button className='View-Demo'>View Demo</button>
            <div className="project_buttons_container" key={project.id}>
              <button className={id===1?'deactive': 'project_button'}  onClick={previousSlide}><BiLeftArrowAlt className='btn_icon'/></button>
              <button className={id===data.length?'deactive': 'project_button'}  onClick={nextSlide}><BiRightArrowAlt className='btn_icon'/></button>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
</section>
  )
}

export default Products