import { useEffect, useState } from 'react'
import "./Home.css"
import man from "../../assets/man.avif"
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
const roles = ["MERN STACK WEB DEVELOPER", "FULL STACK WEB DEVELOPER"]

function Home() {
  useGSAP(()=>{
    let t11 = gsap.timeline();
    t11.from(".line1",{
      y:100,
      duration:1,
      opacity:0
    })
    t11.from(".line2",{
      y:100,
      duration:1,
      opacity:0
    })
    t11.from(".line3",{
      y:80,
      duration:1,
      opacity:0
    })
    gsap.from(".righthome img",{
      x:900,
      duration:1,
      opacity:0
    })
  })

  const [roleIndex, setRoleIndex] = useState(0)
  const [typedRole, setTypedRole] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]

    if (!isDeleting && typedRole === currentRole) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 1000)
      return () => clearTimeout(pauseTimer)
    }

    if (isDeleting && typedRole === "") {
      setIsDeleting(false)
      setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length)
      return
    }

    const typingTimer = setTimeout(() => {
      setTypedRole((currentText) =>
        isDeleting
          ? currentText.slice(0, -1)
          : currentRole.slice(0, currentText.length + 1)
      )
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(typingTimer)
  }, [isDeleting, roleIndex, typedRole])


  return (
    <div id="home">
   <div className="lefthome">
    <div className="homedetails">
      <div className="line1">I'M</div>
      <div className="line2">ABHINAV&nbsp;KAUSHAL</div>
      <div className="line3">
        {typedRole}<span className="cursor">!</span>
      </div>
      <button>HIRE ME</button>
    </div>

   </div>
    
    <div className="righthome">
     <img src={man} alt="" />
    </div>

    </div>
  )
}

export default Home
