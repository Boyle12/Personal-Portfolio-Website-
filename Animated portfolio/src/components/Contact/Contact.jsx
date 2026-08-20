import React from 'react'
import contact from '../../assets/contact.png'
import "./Contact.css"
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);

function Contact() {
  useGSAP(()=>{
      gsap.from(".leftcontact img",{
        x:-100,
        duration:1,
        opacity:0,
        stagger:1,
        scrollTrigger:{
          trigger:".leftcontact img",
          scroll:"body",
          scrub:2,
          start:"top 80%",
          end:"top 30%"
        }
      })
      gsap.from(".rightcontact",{
        x:100,
        duration:1,
        opacity:0,
        stagger:1,
        scrollTrigger:{
          trigger:".rightcontact ",
          scroll:"body",
          scrub:2,
          start:"top 80%",
          end:"top 30%"
        }
      })
  })
  return (
  <div id="contact">
    <div className="leftcontact">
      <img src={contact} alt="" />
    </div>
    <div className="rightcontact">
  <div className="sphere sphere-1"></div>
  <div className="sphere sphere-2"></div>
  <div className="sphere sphere-3"></div>

  <form
    className="contact-form"
    action="https://formspree.io/f/xppaozra"
    method="POST"
  >
    <h2>Contact Me</h2>

    <label htmlFor="name">Name</label>
    <input id="name" name="name" type="text" placeholder="Your name" required />

    <label htmlFor="email">Email</label>
    <input id="email" name="email" type="email" placeholder="you@example.com" required />

    <label htmlFor="message">Message</label>
    <textarea id="message" name="message" rows="4" placeholder="Write a message..." required></textarea>

    <button type="submit" className="btn">Send</button>
    <p className="form-note">I'll reply within 48 hours.</p>
  </form>
 </div>  
</div>
  )
}

export default Contact