import React, { useState } from 'react'
import { api } from '../services/api'
import { useStore } from '../services/store'
import { CollegeRecommendation } from '../services/types'

export default function CollegeSearch() {
  const [colleges, setColleges] = useState<CollegeRecommendation[]>([])
  const [loading, setLoading] = useState(false)
  const studentProfile = useStore((state) => state.studentProfile)

  const handleSearch = async () => {
    if (!studentProfile.name) {
      alert('Please complete your profile first')
      return
    }

    setLoading(true)
    try {
      const response = await api.guidance.searchColleges(studentProfile)
      setColleges(response.data.colleges || [])
    } catch (error) {
      console.error('Error searching colleges:', error)
      alert('Error searching colleges. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="college-search">
      <h1>College Search</h1>
      <button onClick={handleSearch} disabled={loading}>
        {loading ? 'Searching...' : 'Search Colleges'}
      </button>

      {colleges.length > 0 && (
        <div className="college-results">
          <h2>Recommended Colleges</h2>
          {colleges.map((college, index) => (
            <div key={index} className="college-card">
              <h3>{college.name}</h3>
              <p>Match Score: {(college.match_score * 100).toFixed(1)}%</p>
              <p>Acceptance Rate: {(college.acceptance_rate * 100).toFixed(1)}%</p>
              <p>Average GPA: {college.avg_gpa}</p>
              <p>Average SAT: {college.avg_sat}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
