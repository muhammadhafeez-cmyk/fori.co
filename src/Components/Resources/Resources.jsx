import React from 'react';
import './Resources.css';
import { BsDownload, BsArrowRightShort } from 'react-icons/bs';

const resourcesData = [
  { id:1, icon:"📊", type:"Guide", title:"The Complete Guide to Carbon Tracking for Mobility Startups", description:"Learn how to measure, track, and reduce your carbon footprint with data-driven strategies and best practices.", format:"PDF • 24 pages", variant:"" },
  { id:2, icon:"🚀", type:"Whitepaper", title:"Scaling Green: How to Grow Your Ride-Sharing Platform Sustainably", description:"Case studies and frameworks for balancing rapid growth with environmental impact reduction.", format:"PDF • 18 pages", variant:"alt1" },
  { id:3, icon:"⚡", type:"Checklist", title:"EV Fleet Optimization Checklist", description:"A practical checklist to maximize efficiency, cut costs, and reduce emissions in your electric vehicle fleet.", format:"PDF • 8 pages", variant:"alt2" },
  { id:4, icon:"📈", type:"Report", title:"2025 Sustainable Mobility Trends Report", description:"Industry insights, emerging technologies, and forecasts shaping the future of green transportation.", format:"PDF • 32 pages", variant:"" }
  // Removed id 5 (Template) and id 6 (Calculator)
];

const Resources = () => {
  const handleDownload = (title) => {
    console.log(`Downloading: ${title}`);
    window.location.hash = '#contact';
  };

  return (
    <section className='Resources'>
      <div className='Resources_header'>
        <h2 className='heading bold_heading'>Free Resources for Sustainable Mobility</h2>
        <p className='para'>Expert guides, templates, and tools to help you build and scale your green startup</p>
      </div>

      <div className='Resources_grid'>
        {resourcesData.map(resource => (
          <div key={resource.id} className={`Resource_card ${resource.variant}`} onClick={() => handleDownload(resource.title)}>
            <span className='Resource_icon'>{resource.icon}</span>
            <div className='Resource_type'>{resource.type}</div>
            <h3 className='Resource_title'>{resource.title}</h3>
            <p className='Resource_description'>{resource.description}</p>

            <div className='Resource_meta'>
              <span className='Resource_format'>{resource.format}</span>
              <button className='Resource_button'>Download <BsDownload /></button>
            </div>
          </div>
        ))}
      </div>

      <div className='Resources_cta'>
        <h3>Need Custom Solutions?</h3>
        <p>Let's discuss how Fori can build the perfect mobility platform for your startup</p>
        <a href='#contact'>
          <button className='btn btn_primary' style={{display:'inline-flex',alignItems:'center',gap:'.5rem'}}>
            Get Started <BsArrowRightShort style={{fontSize:'1.5rem'}}/>
          </button>
        </a>
      </div>
    </section>
  );
};

export default Resources;
