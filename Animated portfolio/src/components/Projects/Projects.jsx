import React from 'react'
import Card from '../Card/Card'
import "./Projects.css"
import elp from "../../assets/elp.png"
import va from "../../assets/va.png"
import chat from "../../assets/chat.png"
import food from "../../assets/food.png"


function Projects() {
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