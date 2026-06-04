export interface StudentProfile {
  name: string
  gpa: number
  sat_score?: number
  act_score?: number
  extracurriculars: string[]
  interests: string[]
  preferences: string
}

export interface CollegeRecommendation {
  name: string
  match_score: number
  acceptance_rate: number
  avg_gpa: number
  avg_sat: number
}

export interface GuidanceResponse {
  response: string
  recommendations: string[]
  sources: string[]
}

export interface EssayGuidanceResponse {
  guidance: string
}

export interface FinancialAidResponse {
  financial_aid_info: string
}

export interface TimelineResponse {
  timeline: string
}
