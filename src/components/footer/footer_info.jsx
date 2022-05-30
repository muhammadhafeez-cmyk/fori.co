import React from "react";
import "./footer.css";
import {MdEmail} from "react-icons/md";
import{ImLocation}from"react-icons/im";
import {BsFillTelephoneFill} from"react-icons/bs";
function Footerinfo (){
    return(
        <div className="f_fori_info">
        <img src={require("./logo.png")} alt="img" />
        <div className="f_text_icon"><BsFillTelephoneFill className="f_info_icon"/><span>+1 914 4165380</span></div>
        <div className="f_text_icon"><MdEmail className="f_info_icon"/><span>info@fori.co</span></div>
        <div className="f_text_icon"><ImLocation className="f_info_icon"/><span>534 Center Dr, Palo Alto, 94301, CA, USA</span></div>
    </div>
    )
}
export default Footerinfo;