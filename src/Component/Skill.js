import React from 'react'

export default function Skill() {
    // Aap yahan apni skills aur unki percentage change kar sakte hain
    const skillsData = [
        { name: 'HTML5 & CSS3', level: '90%' },
        { name: 'JavaScript', level: '85%' },
        { name: 'React.js', level: '80%' },
        { name: 'Tailwind CSS', level: '75%' },
        { name: 'Git & GitHub', level: '70%' },
    ];

    return (
        <>
        <section id="skills" className="skills-section">
            <div className="skills-container">
                <h2 className="skills-title">My <span className="highlight">Skills</span></h2>
                <p className="skills-subtitle">Jo technologies main use karta hoon web applications banane ke liye</p>

                <div className="skills-list">
                    {skillsData.map((skill, index) => (
                        <div className="skill-card" key={index}>
                            <div className="skill-info">
                                <span className="skill-name">{skill.name}</span>
                                <span className="skill-level">{skill.level}</span>
                            </div>
                            {/* Progress Bar */}
                            <div className="progress-bar-bg">
                                <div
                                    className="progress-bar-fill"
                                    style={{ width: skill.level }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>   
   </>
  )
}
