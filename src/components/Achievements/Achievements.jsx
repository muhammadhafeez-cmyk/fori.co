import React,{useState} from 'react'
import './Achievements.css'


const Achievements= () => {

  const[cardSize,setcardSize]=useState({
    card1:false,
    card2:true,
    card3:false
  })

  const changeSize=(e)=>{
    if(e.currentTarget.id!=='card2'){

      setcardSize({...cardSize,card2:false,[e.currentTarget.id]:true})
  }
  }

  const originalSize=(e)=>{   
    if(e.currentTarget.id!=='card2'){
        setcardSize({...cardSize,card2:true,[e.currentTarget.id]:false})
    }
  }

  return (
    <section id='achievements' className='Achievements_section section_relative_div'>
    <div className="Achievements_Banner flex_row achievement_section_controller">
      <div className='Achievements_Banner'>


            <article className={!cardSize.card1?'acheivement_card':"acheivement_card_XL"}  onMouseEnter={(e)=>changeSize(e)} onMouseLeave={(e)=>originalSize(e)} id="card1">
            <div className='achievement_img'>
            <img src={require('../../assets/partnership.png')} alt="card_img" />
                </div>
                <div className='acheivement_card_descr flex_column'>
                <h5>Partnerships</h5>
                <p>We have a strong partnership with leading cloud providers including AZURE and AWS</p>
                <h6>YEEEY !</h6>
                </div>
            </article>

            <article className={!cardSize.card2?'acheivement_card':"acheivement_card_XL"}  onMouseEnter={(e)=>changeSize(e)} onMouseLeave={(e)=>originalSize(e)} id="card2">
            <div className='achievement_img'>
            <img src={require('../../assets/moneybgr.png')} alt="card_img" />

                
                </div>
                <div  className='acheivement_card_descr flex_column'>
                <h5>Raised $M+</h5>
                <p>We raised Million+ Dollars in revenues and fundings</p>
                <h6>WOW !</h6>
                </div>
            </article>

            <article className={!cardSize.card3?'acheivement_card':"acheivement_card_XL"}  onMouseEnter={(e)=>changeSize(e)} onMouseLeave={(e)=>originalSize(e)} id="card3">
              <div className='achievement_img'>
                <img src={require('../../assets/uptime.png')} alt="card_img" />
                </div>
                <div className='acheivement_card_descr flex_column'>
                <h5>100% Up Time</h5>
                <p>We always ensures 100% UP Time of client applications and operation streams</p>
                <h6>GREAT !</h6>
                </div>
            </article>




      </div>
    </div>
</section>
  )
}

export default Achievements