import React , {useState} from 'react'
import './Contact.css'
import{FaMapMarkerAlt} from 'react-icons/fa'
import {AiFillPhone} from 'react-icons/ai'
import {MdEmail} from 'react-icons/md'






const Contact= () => {





  const [input,setInput]=useState({
    name:"",
    email:"",
    subject:"",
    message:""
});

function message(e){

    const inputName=e.target.name;
    const inputValue=e.target.value;
    setInput({...input,[inputName]:inputValue})
}


// const [record,setRecord]=useState();
const SendMessage=(e)=>{
    e.preventDefault();
    // setRecord(input);
        console.log(input)
    // usersRecords.push(record);
    setInput({
    name:"",
    email:"",
    subject:"",
    message:""
})
}









  return (
    <section id='contact'  className='Contact_section section_relative_div'>
    <div className="Contact_Banner contact_section_controller">
      <div className='Contact_Banner_flex'>
        <div className="contactForm">
        <form onSubmit={SendMessage} className="contact_form_div">
          <div className='input_div'>
            <input autocomplete="off" type="text" name="name"  id="name"placeholder="Name" className="contact_box2_input"  value={input.name} onChange={message}/>
            <hr/>
          </div>
          <div  className='input_div'>
            <input autocomplete="off" type="email" name="email" id="email" placeholder="Your Email" className="contact_box2_input " value={input.email} onChange={message} />
            <hr/>
          </div>

          <div  className='input_div_text'>
            <textarea autocomplete="off" type="textarea" name="message" id="message" placeholder="Message" className="contact_box2_input" value={input.message} onChange={message} rows='8'/>
            <hr/>
          </div>
          <div className='contact_btn input_div'>
            <button type="submit" id="suscribe" className="btn btn_primary">SEND MESSAGE</button>
          </div>
        </form>
        </div>
        <div className='contact_Info_div'>
          <h4>Say Hello</h4>
          <p>We are open to your suggestions</p>
          <div className="contact_info_text">
            <FaMapMarkerAlt />
            <h5>545 Center Dr, Palo Alto, 94301, CA, USA</h5>
          </div>
          <div className="contact_info_text">
          <AiFillPhone/>
          <h5>+47 407 17 345</h5>
          </div>
          <div className="contact_info_text">
            <MdEmail />
            <h5>info@fori.co</h5>
          </div>
      </div>
      </div>
    </div>
</section>
  )
}

export default Contact