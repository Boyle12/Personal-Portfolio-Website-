import React from 'react'
import "./About.css"
import github from '../../assets/github.png'
import Card from '../Card/Card'
import mern from '../../assets/mern.png'
import java from '../../assets/java.png'
import dsa from '../../assets/dsa.png'
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';gsap.registerPlugin(ScrollTrigger);

function About() {
  useGSAP(()=>{
    gsap.from(".circle",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".circle",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".line",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".line",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })

    gsap.from(".aboutdetails h1",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails h1",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })

    gsap.from(".aboutdetails ul",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails ul",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })

    gsap.from(".rightabout",{
      x:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".rightabout",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })

  })
    
  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          </div>
                <div className="aboutdetails">

                  <div className="personalinfo">
                    <h1>Personal Info</h1>
                    <ul>
                      <li>
                        <span>NAME</span>: ABHINAV KAUSHAL
                      </li>
                      <li>
                        <span>ROLE</span>: Full Stack MERN Developer
                      </li>
                      <li>
                        <span>GITHUB</span>:
                        <a href="https://github.com/Boyle12" target="_blank" rel="noopener noreferrer" aria-label="Boyle12 on GitHub" title="Boyle12 on GitHub">
                          <img src={github} alt="GitHub" className="icon" />
                        </a>
                      </li>
                      <li>
                        <span>LOCATION</span>: INDIA
                      </li>
                    </ul>
                  </div>
                

                  <div className="education">
                    <h1>Education</h1>
                    <ul>
                      <li>
                        <span>DEGREE</span>: B.Tech
                      </li>
                      <li>
                        <span>BRANCH</span>: Computer Science & Engineering
                      </li>
                      </ul>
                  </div>

                  <div className="skills">
                    <h1>Skills</h1>
                    <ul>
                      <li>
                        FRONTEND: React.js, Next.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS
                      </li>
                      <li>
                        BACKEND: Node.js, Express.js, REST APIs, MongoDB
                      </li>
                      <li>
                        OTHERS & TOOLS: Git, GitHub, Java, DSA (Data Structures & Algorithms)
                      </li>
                    </ul>
                  </div>
                            
        </div>
      </div>

      <div className="rightabout">
        <Card title="MERN STACK WEB DEVELOPER" image={mern}/>
        <Card title="JAVA" image={java}/>
        <Card title="DSA" image={dsa}/>
    </div>
  </div>
  )
}

export default About 