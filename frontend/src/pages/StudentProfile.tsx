import React, { useEffect, useState } from 'react'
import { useStore } from '../services/store'
import { StudentProfile as ProfileType } from '../services/types'

const initialProfile: ProfileType = {
  name: '',
  gpa: 3.5,
  sat_score: 1200,
  act_score: 0,
  extracurriculars: [],
  interests: [],
  preferences: '',
}

export default function StudentProfile() {
  const studentProfile = useStore((state) => state.studentProfile)
  const setStudentProfile = useStore((state) => state.setStudentProfile)
  const [profile, setProfile] = useState<ProfileType>(studentProfile || initialProfile)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    setProfile(studentProfile)
  }, [studentProfile])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]:
        name === 'gpa'
          ? value === ''
            ? 0
            : parseFloat(value)
          : name === 'sat_score' || name === 'act_score'
          ? value === ''
            ? 0
            : parseInt(value, 10)
          : name === 'interests' || name === 'extracurriculars'
          ? value.split(',').map((item) => item.trim()).filter(Boolean)
          : value,
    } as ProfileType))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStudentProfile(profile)
    setStatusMessage('Profile saved successfully!')
    window.setTimeout(() => setStatusMessage(''), 3000)
  }

  return (
    <div className="student-profile">
      <h1>Student Profile</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={profile.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="gpa">GPA:</label>
          <input
            type="number"
            id="gpa"
            name="gpa"
            min="0"
            max="4"
            step="0.01"
            value={profile.gpa}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="sat_score">SAT Score:</label>
          <input
            type="number"
            id="sat_score"
            name="sat_score"
            min="400"
            max="1600"
            value={profile.sat_score}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="act_score">ACT Score:</label>
          <input
            type="number"
            id="act_score"
            name="act_score"
            min="1"
            max="36"
            value={profile.act_score}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="interests">Interests:</label>
          <textarea
            id="interests"
            name="interests"
            value={profile.interests.join(', ')}
            onChange={handleChange}
            placeholder="Add interests separated by commas"
          />
        </div>

        <div className="form-group">
          <label htmlFor="extracurriculars">Extracurriculars:</label>
          <textarea
            id="extracurriculars"
            name="extracurriculars"
            value={profile.extracurriculars.join(', ')}
            onChange={handleChange}
            placeholder="Add extracurriculars separated by commas"
          />
        </div>

        <div className="form-group">
          <label htmlFor="preferences">Preferences:</label>
          <textarea
            id="preferences"
            name="preferences"
            value={profile.preferences}
            onChange={handleChange}
            placeholder="Enter your college preferences..."
          />
        </div>

        <button type="submit">Save Profile</button>
        {statusMessage && <p style={{ marginTop: '1rem', color: '#2c3e50' }}>{statusMessage}</p>}
      </form>
    </div>
  )
}
