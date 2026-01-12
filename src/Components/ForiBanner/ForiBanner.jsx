import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import './ForiBanner.css'
import { Pagination , Autoplay , Navigation} from "swiper";
import Navbar from "../Navbar/Navbar";



const ForiBanner = () => {
  return (


    <div className="ForiBanner">
    <Navbar/>
      <Swiper
        autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
        pagination={{
          dynamicBullets: true,
          clickable: true
        }}
        navigation={false}
        modules={[Pagination, Autoplay, Navigation]}
        className="mySwiper"
      >

        <SwiperSlide>
            <div className="slide1">
                <h1 className="banner_slide">Power your green startup.</h1>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="slide2">
                <h1 className="banner_slide">Reduce emissions up to 30% with data-driven growth.</h1>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="slide3">
                <h1 className="banner_slide">Custom mobility. Real impact.</h1>
            </div>
        </SwiperSlide>

      </Swiper>
      </div>
  


  )
}

export default ForiBanner