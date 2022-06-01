import React from "react";
import "./pro.css";
function Pro(){
    return(
        <>
        <div className="ProC">
            <div className="proImg">
            <img src={require("../imgs/Group20.png")} alt="img" />
            </div>
            <div className="pro_box2">
                <h1 style={{color:'white', fontWeight:"bold" }}>Professional who works to help with your business.</h1>
                <p className="pro_box2_p">Do you need assistance or a mentor in your business?  Fori can be an excellent enlistment option for a variety of reasons. Using Fori's expertise in technology and beyond for business mentoring can help you save time and put your mind at ease. </p>
            </div>
           </div>

        </>
    )
}
export default Pro;