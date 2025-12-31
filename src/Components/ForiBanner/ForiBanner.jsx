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
                <h1 className="banner_slide">Building Sustainable Mobility Solutions with Data-Driven Innovation</h1>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="slide2">
                <h1 className="banner_slide">Accelerating Impact-Focused Startups Through Green Ride-Sharing and Carbon Emission Tracking Technology</h1>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="slide3">
                <h1 className="banner_slide">At Fori, we build sustainable mobility solutions that support ride-sharing, cut carbon emissions, and deliver measurable environmental impact</h1>
            </div>
        </SwiperSlide>

      </Swiper>
      </div>
  


  )
}

export default ForiBanner