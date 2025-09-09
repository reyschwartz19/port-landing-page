import React from "react";
import experience from './experience.css'
import h5 from '../../assets/html5.png'
import css3 from '../../assets/css-3.png'
import js from '../../assets/developer.png'
import react from '../../assets/java-script.png'
const Experience = () => {
    return(
        <div className="experience" id="experience">
           <p>Experience with</p>
           <div className="logos">
            <img src={h5} alt="html5" className="logoImg"/>
            <img src={css3} alt="css3" className="logoImg"/>
            <img src={js} alt="javascript" className="logoImg"/>
            <img src={react} alt="react" className="logoImg"/>
           </div>
        </div>
    );
};
export default Experience;