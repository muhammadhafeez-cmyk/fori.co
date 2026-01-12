import React, { useState } from 'react';
import './Testimonials.css';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs';

const testimonialsData = [
  { id:1, text:"Fori transformed how we track our environmental impact. Their dashboards gave us the insights we needed to make data-driven decisions and reduce our carbon footprint by 40%. The team is incredibly responsive and truly understands the mobility space.", author:"Sarah Jensen", position:"CEO, GreenRide Oslo", avatar:"SJ" },
  { id:2, text:"The ride-sharing platform Fori built for us scaled seamlessly from 100 to 50,000 users in just 8 months. Their backend is rock-solid, and the real-time carbon tracking feature became our biggest differentiator in the market.", author:"Michael Torres", position:"CTO, ShareMove", avatar:"MT" },
  { id:3, text:"Working with Fori was a game-changer. They delivered our custom mobility solution in weeks, not months. The fleet optimization tools helped us cut operational costs by 30% while improving our sustainability metrics. Highly recommended!", author:"Fatima Al-Rashid", position:"Founder, EcoTransit Dubai", avatar:"FA" },
  { id:4, text:"Fori's team doesn't just build technology – they understand the sustainability mission. Their Impact API and behavioral dashboards helped us demonstrate real environmental value to our investors and users. Couldn't have scaled without them.", author:"Jonas Bergström", position:"VP Product, Nordic Mobility Hub", avatar:"JB" }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const nextTestimonial = () => setCurrentIndex(prev => prev === testimonialsData.length - 1 ? 0 : prev + 1);
  const prevTestimonial = () => setCurrentIndex(prev => prev === 0 ? testimonialsData.length - 1 : prev - 1);
  const goToTestimonial = i => setCurrentIndex(i);
  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className='Testimonials'>
      <div className='Testimonials_header'>
        <h2 className='heading bold_heading'>What Our Clients Say</h2>
        <p className='para'>Trusted by innovative mobility startups across the globe</p>
      </div>

      <div className='Testimonials_carousel'>
        <div className='Testimonial_card'>
          <div className='quote_icon'>"</div>
          <p className='Testimonial_text'>{currentTestimonial.text}</p>

          <div className='Testimonial_author'>
            <div className='author_avatar'>{currentTestimonial.avatar}</div>
            <div className='author_info'>
              <h4>{currentTestimonial.author}</h4>
              <p>{currentTestimonial.position}</p>
            </div>
          </div>
        </div>

        <div className='carousel_controls'>
          <button className='carousel_button' onClick={prevTestimonial} aria-label="Previous testimonial"><BsChevronLeft /></button>

          <div className='carousel_dots'>
            {testimonialsData.map((_, idx) => (
              <div key={idx} className={`dot ${idx === currentIndex ? 'active' : ''}`} onClick={() => goToTestimonial(idx)} />
            ))}
          </div>

          <button className='carousel_button' onClick={nextTestimonial} aria-label="Next testimonial"><BsChevronRight /></button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
