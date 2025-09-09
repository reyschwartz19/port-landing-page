import React from "react";
import project from './project.css'
import learn from '../../assets/learn.jfif'
import link from '../../assets/external-link.png'

const Project = () => {
    return (
        <div className="project" id="projects">
            <h2>Projects</h2>
            <div className="projectContainer">
                <img src= {learn} alt="ii" className="project-img" />
                <div className="projectDetails">
                    <span>HTML TUTORIAL</span>
                    <img src={link} alt="ii" className="link" />
                </div>
            </div>
        </div>
    );
};
export default Project;