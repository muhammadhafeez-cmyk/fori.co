import React, { useState } from 'react';
import './FAQ.css';
import { BsChevronDown } from 'react-icons/bs';

const faqData = [
  { id: 1, question: "What exactly does Fori do?", answer: "Fori is a technology partner for sustainable mobility startups. We build custom ride-sharing platforms, carbon tracking systems, fleet optimization tools, and impact dashboards. Our solutions help green startups scale efficiently while reducing their carbon footprint." },
  { id: 2, question: "How long does it take to build a custom mobility platform?", answer: "Unlike traditional development that can take 6-12 months, we deploy green mobility solutions in weeks, not months. Our typical timeline is 4-8 weeks for a full-featured ride-sharing platform with carbon tracking, depending on your specific requirements and integrations." },
  { id: 3, question: "What is the Impact API and how does it work?", answer: "Our Impact API calculates the carbon footprint of each ride in real-time. It factors in vehicle type (petrol, diesel, hybrid, electric), distance traveled, and regional emission data. You can integrate it into your app to show users their environmental impact and help them make greener choices." },
  { id: 4, question: "Do I need technical expertise to use Fori's dashboards?", answer: "No technical expertise required! Our dashboards are designed to be intuitive and user-friendly. You get plug-and-play solutions for behavioral analytics, fleet performance, and carbon tracking. We also provide onboarding support and documentation to get you started quickly." },
  { id: 5, question: "What kind of startups do you work with?", answer: "We partner with impact-driven mobility startups of all sizes – from early-stage companies validating their MVP to scale-ups expanding to new markets. Our clients include ride-sharing platforms, EV fleet operators, bike/scooter sharing services, and multimodal mobility solutions across Europe, Middle East, and beyond." },
  { id: 6, question: "How much does Fori's technology cost?", answer: "Our pricing is flexible and depends on your specific needs – platform complexity, number of users, features, and support level. We offer startup-friendly packages and can scale with you. Contact us for a custom quote tailored to your requirements and budget." },
  { id: 7, question: "Can Fori help us reduce emissions by a specific percentage?", answer: "Yes! Our clients typically see 30-40% reduction in carbon emissions through intelligent routing, fleet optimization, and data-driven insights. We provide detailed impact reports showing exactly how your platform contributes to sustainability goals, making it easier to communicate your environmental value to users and investors." },
  { id: 8, question: "Do you provide ongoing support after launch?", answer: "Absolutely. We offer maintenance packages, technical support, feature updates, and scalability consulting. As your business grows, we're here to optimize performance, add new capabilities, and ensure your platform continues to deliver maximum impact." }
];

const FAQ = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleFAQ = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="FAQ">
      <div className="FAQ_container">
        {/* Header */}
        <div className="FAQ_header">
          <h2 className="heading bold_heading">Common Questions Answered</h2>
          <p className="para">Everything you need to know about partnering with Fori</p>
        </div>

        {/* FAQ List */}
        <div className="FAQ_list">
          {faqData.map((faq) => (
            <div key={faq.id} className="FAQ_item">
              {/* Question */}
              <button
                className="FAQ_question"
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={activeId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <span>{faq.question}</span>
                <BsChevronDown
                  className={`FAQ_icon ${activeId === faq.id ? 'active' : ''}`}
                />
              </button>

              {/* Answer */}
              <div
                id={`faq-answer-${faq.id}`}
                className={`FAQ_answer ${activeId === faq.id ? 'active' : ''}`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="FAQ_cta">
          <h3>Still have questions?</h3>
          <p>Our team is here to help. Get in touch and let's discuss how Fori can power your green mobility startup.</p>
          <a href="#contact">
            <button className="btn btn_primary">Contact Us</button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
