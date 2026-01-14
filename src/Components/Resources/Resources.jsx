import React from 'react';
import './Resources.css';
import { BsArrowRightShort } from 'react-icons/bs';
import foriFlyCover from '../../assets/Fly forii.png';
import foriMazdooriCover from '../../assets/Fori Mazdoori.png';
import foriMobilityCover from '../../assets/Fori mobility.png';

const resourcesData = [
  {
    id: 1,
    icon: foriFlyCover,
    title: "Fori Fly",
    description:
      "Fori Fly is an aviation mobility platform designed to streamline air travel operations. It helps operators manage flights, optimize logistics, and improve efficiency across aviation services.",
    cta: "Visit Fori Fly",
    url: "https://fly.fori.co",
    variant: ""
  },
  {
    id: 2,
    icon: foriMazdooriCover,
    title: "Fori Mazdoori",
    description:
      "Fori Mazdoori is a workforce and labor management platform that connects businesses with verified workers. It simplifies hiring, task allocation, and workforce coordination at scale.",
    cta: "Explore Fori Mazdoori",
    url: "https://forimazdoori.com",
    variant: "alt1"
  },
  {
    id: 3,
    icon: foriMobilityCover,
    title: "Fori Mobility",
    description:
      "Fori Mobility is a smart mobility platform built to power modern transportation solutions. It enables fleet management, trip optimization, and scalable mobility operations for growing markets.",
    cta: "Go to Fori Mobility",
    url: "https://dev-fori-mobility-v2.fori.co",
    variant: "alt2"
  }
];

const Resources = () => {
  return (
    <section className='Resources'>
      <div className='Resources_header'>
        <h2 className='heading bold_heading'>Free Resources for Sustainable Mobility</h2>
        <p className='para'>
          Explore Fori’s digital platforms built to support modern mobility, workforce, and transportation ecosystems
        </p>
      </div>

      <div className='Resources_grid'>
        {resourcesData.map(resource => (
          <div key={resource.id} className={`Resource_card ${resource.variant}`}>
            <img src={resource.icon} alt={resource.title} className='Resource_icon' />
            <h3 className='Resource_title'>{resource.title}</h3>
            <p className='Resource_description'>{resource.description}</p>

            <div className='Resource_meta'>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className='Resource_button'>
                  {resource.cta}
                  <BsArrowRightShort style={{ fontSize: '1.3rem' }} />
                </button>
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className='Resources_cta'>
        <h3>Need Custom Solutions?</h3>
        <p>Let’s discuss how Fori can build the right platform for your business needs</p>
        <a href='#contact'>
          <button
            className='btn btn_primary'
            style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem' }}
          >
            Get Started <BsArrowRightShort style={{ fontSize: '1.5rem' }} />
          </button>
        </a>
      </div>
    </section>
  );
};

export default Resources;
