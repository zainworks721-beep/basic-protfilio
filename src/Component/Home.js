import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Home() {
  return (
    <>

      <section id="home" className="home-section">
        <div className="home-content">
          <h3>Welcome to my portfolio</h3>
          <h1>Hi, I am <span className="highlight">Zain</span></h1>
          <h2>Frontend Developer</h2>
          <p>Main modern, fast aur responsive web applications banata hoon.</p>
          <NavLink to="/contact" className="btn">Connect With Me</NavLink>
        </div>
      </section>
    </>
  )
}
