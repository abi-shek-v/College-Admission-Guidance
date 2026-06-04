import React from 'react'

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Welcome to College Admission Guidance</h1>
      <p>Your AI-powered assistant for navigating the college admissions process</p>
      
      <div className="feature-cards">
        <div className="card">
          <h3>College Search</h3>
          <p>Find colleges that match your profile and preferences</p>
        </div>
        <div className="card">
          <h3>Essay Guidance</h3>
          <p>Get tips and feedback on your college essays</p>
        </div>
        <div className="card">
          <h3>Financial Aid</h3>
          <p>Learn about scholarships and financial aid options</p>
        </div>
        <div className="card">
          <h3>Timeline</h3>
          <p>Stay organized with personalized application timelines</p>
        </div>
      </div>
    </div>
  )
}
