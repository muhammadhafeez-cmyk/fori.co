import React from 'react';
import './CaseStudies.css';
import { BsArrowRightShort } from 'react-icons/bs';

// ...component data...
const caseStudiesData = [
  { id:1, company:"GreenRide Oslo", title:"Cutting Fleet Emissions by 42% in 6 Months", description:"A Nordic ride-sharing startup reduced their carbon footprint through Fori's intelligent routing and fleet optimization platform.", metrics:[{value:"42%",label:"Emissions Reduced"},{value:"3,500",label:"Tonnes CO₂ Saved"}], icon:"🚗" },
  { id:2, company:"EcoTransit Dubai", title:"Scaling EV Fleet with Real-Time Carbon Tracking", description:"Middle East's fastest-growing mobility platform leveraged Fori's dashboards to track and optimize their environmental impact.", metrics:[{value:"85%",label:"EV Adoption"},{value:"12K",label:"Daily Rides Tracked"}], icon:"⚡" },
  { id:3, company:"ShareMove Berlin", title:"Data-Driven Growth: From Pilot to 50K Users", description:"European mobility startup used Fori's analytical dashboards to make strategic decisions, scaling efficiently while staying green.", metrics:[{value:"50K",label:"Active Users"},{value:"30%",label:"Cost Savings"}], icon:"📊" }
];

const CaseStudies = () => {
  return (
    <section className='CaseStudies'>
      <div className='CaseStudies_header'>
        <h2 className='heading bold_heading'>Real Impact: How Startups Are Reducing Emissions with Fori</h2>
        <p className='para'>See how innovative mobility companies are using our technology to drive sustainability and scale their business.</p>
      </div>

      <div className='CaseStudies_grid'>
        {caseStudiesData.map((study) => (
          <div key={study.id} className='CaseStudy_card'>
            <div className='CaseStudy_image'>{study.icon}</div>
            <div className='CaseStudy_content'>
              <p className='CaseStudy_company'>{study.company}</p>
              <h3 className='CaseStudy_title'>{study.title}</h3>
              <p className='CaseStudy_description'>{study.description}</p>

              <div className='CaseStudy_metrics'>
                {study.metrics.map((metric, idx) => (
                  <div key={idx} className='metric'>
                    <div className='metric_value'>{metric.value}</div>
                    <div className='metric_label'>{metric.label}</div>
                  </div>
                ))}
              </div>

              <a href='#contact' className='CaseStudy_link'>
                Read Full Story <BsArrowRightShort style={{ fontSize: '1.5rem' }} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
