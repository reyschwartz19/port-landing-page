import React from "react";
import hero from './hero.css'

const Hero = () => {
    return(
        <div className="hero" id="home">
            <img 
            src = "https://avatars.githubusercontent.com/u/9919?s=280&v=4"
            alt="profile-img"
            className="profile-img"
            />
            <h2>I do code and make content about it!</h2>
            <p>I am a seasoned full-stack software engineer with over 
               8 years of professional experience, specializing in backend development. 
               My expertise lies in crafting robust and scalable SaaS-based 
               architectures on the Amazon AWS platform.</p>
           <div className="heroButton">
            <button className="btn btn1">Get in touch</button>
            <button className="btn" >Download CV</button>
          </div>
        </div>
    );
};
export default Hero;