import React from "react";
import Footer from "../footer/footer";
import Banner7 from '../home/banner7/banner7';
import { PartnersTeam } from "../home/banner6/banner6";
import "./partner.css"

function Partners() {
    return (
        <>
            <div className="partner">
                <div className="partner__container-banner">
                <div style={{display:"flex" , flexDirection:"column", justifyContent:"center", alignItems:"center"}}>
                    <h1 className="main_heading">Building the Future we<br/> want to Work in</h1>
                <div className="partner_box1">
                    <img className="partner_box1_img" src={require("./banner2.png")} alt="img" />
                </div>
                </div>

                <p className="b6_para partner_team_box-p">Fori assists industry and geeks in gaining new knowledge, skills, and information about the market's various industries. These entities can discover new opportunities in the education tech market, learn about avenues of exploration where there will be scope for development in the coming years, and make informed decisions for themselves by participating in the industries' creation, development, and promotion. They can ensure a sustainable future for individuals, corporations, and the world as a whole by capitalizing on our technology, data, and insights.</p>
                </div>

                <div className="partner_new_img">
                    <h1 className="main_heading1">Fully committed to being <br></br> fully remote</h1>
                    <p className="b6_para partner_team_box-p1    "> Fori has been remote-first since day one. We’re proving to the world that remote work is the future, not a fad.</p>
                <div className="partner_box2">
                    <img className="partner_box2_img" src={require("./Group9.png")} alt="img" />
                </div>
                
                </div>
                <div className="b6_info partner_team_box">
                    <PartnersTeam className="b6_info partner_team_box"/>
                </div>
                <Banner7 />


            </div>
            <Footer />
        </>
    )
}
export default Partners;