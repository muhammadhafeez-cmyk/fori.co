import React from 'react'
import './ProductsSection.css'
import {data} from '../../data/AppData'

const ProductsSection = () => {
  return (
        
    <div className='productsWrap'>
    <div className='products_heading_container'>
    <h2 className="heading bold_heading">Products & Smart Solutions</h2>
    <p className="para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis nostrum molestiae,</p>
    </div>
    <div className='ProductsSection'>
        {data.map((item)=>{
            return(
                <div className='article_parent'>
                <article className='products_article'> 
                <div className='Product_image'>
                <a href={item.link} target='_blank' rel="noreferrer" ><img src={item.img} alt="" /></a>
                <a className='image_link' href={item.link} target='_blank' rel="noreferrer" >View Demo</a>
                </div>
                <div className='products_description'>
                    <h2 className='heading'>{item.name}</h2>
                    <p className='para item_description'>{item.description}</p>
                    <a href={item.link} target='_blank' rel="noreferrer" >
                    <button className='View-Demo'>View Demo</button>
                    </a>
                </div>
                </article>
                </div>
            )
        })}

    </div>
    </div>
  )
}

export default ProductsSection