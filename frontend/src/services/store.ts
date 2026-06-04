import { create } from 'zustand'
import { StudentProfile } from './types'

interface Store {
  studentProfile: StudentProfile
  setStudentProfile: (profile: StudentProfile) => void
}

export const useStore = create<Store>((set) => ({
  studentProfile: {
    name: '',
    gpa: 3.5,
    sat_score: 1200,
    act_score: 0,
    extracurriculars: [],
    interests: [],
    preferences: '',
  },
  setStudentProfile: (profile: StudentProfile) => set({ studentProfile: profile }),
}))
