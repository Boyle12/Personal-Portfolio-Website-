import React from 'react'
import Card from '../Card/Card'
import "./Projects.css"
import elp from "../../assets/elp.png"
import va from "../../assets/va.png"
import chat from "../../assets/chat.png"
import food from "../../assets/food.png"
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);


function Projects() {
  useGSAP(()=>{
    gsap.from("#para",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"#para",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
    })
    gsap.from(".slider",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".slider",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
    })
  })

  return (
    <div id='projects'>
      <h1 id='para'>My Projects:</h1>
      <div className='slider'>
        <Card title="E-LEARNING PLATFORM" image={elp}/>
        <Card title="VIRTUAL ASSISTANT" image={va}/>
        <Card title="AI CHATBOT" image={chat}/>
        <Card title="REALTIME FOOD DELIVERY WEBSITE" image={food}/>
      </div>
    </div>
  )
}

export default Projects