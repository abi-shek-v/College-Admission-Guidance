import axios from 'axios'
import {
  StudentProfile,
  CollegeRecommendation,
  GuidanceResponse,
  EssayGuidanceResponse,
  FinancialAidResponse,
  TimelineResponse,
} from './types'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const api = {
  guidance: {
    getGuidance: (studentProfile: StudentProfile, query: string) =>
      apiClient.post<GuidanceResponse>('/guidance', {
        student_profile: studentProfile,
        query,
      }),
    searchColleges: (studentProfile: StudentProfile) =>
      apiClient.post<{ colleges: CollegeRecommendation[] }>('/college-search', studentProfile),
    getEssayGuidance: (studentProfile: StudentProfile, topic: string) =>
      apiClient.post<EssayGuidanceResponse>('/essay-guidance', {
        profile: studentProfile,
        essay_topic: topic,
      }),
    getFinancialAidInfo: (studentProfile: StudentProfile) =>
      apiClient.post<FinancialAidResponse>('/financial-aid-info', {
        profile: studentProfile,
      }),
    getApplicationTimeline: (studentProfile: StudentProfile) =>
      apiClient.post<TimelineResponse>('/application-timeline', {
        profile: studentProfile,
      }),
  },
}
