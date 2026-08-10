import React from 'react'
import "./About.css"

function About() {
  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker">
                <div className="circle"></div>
                <div className="line"></div>
                <div className="aboutdetails">
            <div className="personalinfo">
              <h1>Personal Info</h1>
              <li>
                <span>NAME</span> :  ABHINAV KAUSHAL
              </li>
              <li>
                <span>ROLE</span> : Full Stack MERN Developer 
              </li>
              <li>
                <span>GITHUB</span> : https://github.com/
              </li>
              <li>
                <span>LOCATION</span> : INDIA
              </li>
          

              </div>
            </div>
          </div>
          
            </div>
          </div>
        </div>
      </div>

      <div className="rightabout"></div>
    </div>
  )
}

export default About