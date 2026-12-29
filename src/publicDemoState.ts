import { demoProfiles, demoDirections, demoSubjectChoices, demoSteps, initialDemoTasks, type DemoProfileId, type DemoTask } from './publicDemoData.ts'
import type { Profile } from './recommendationEngine.ts'

export type DemoState = {
  persona: DemoProfileId; profile: Profile; step: number; selected: string
  reviewed: boolean; approved: boolean; tasks: DemoTask[]
}
export type DemoAction =
  | { type: 'profile'; id: DemoProfileId }
  | { type: 'subject'; subject: string }
  | { type: 'direction'; name: string }
  | { type: 'step'; index: number }
  | { type: 'review'; checked: boolean }
  | { type: 'approve' }
  | { type: 'task'; id: string }
  | { type: 'add_task'; id: string; title: string }

export function createDemoState(persona: DemoProfileId, step = 0): DemoState {
  return { persona, profile: structuredClone(demoProfiles[persona].profile), step: validDemoStep(step), selected: '', reviewed: false, approved: false, tasks: initialDemoTasks() }
}
export function validDemoStep(index: number): number {
  return Number.isInteger(index) && index >= 0 && index < demoSteps.length ? index : 0
}
const resetPlan = { selected: '', reviewed: false, approved: false }
export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'profile': return createDemoState(action.id)
    case 'step': return { ...state, step: validDemoStep(action.index) }
    case 'subject': {
      if (!demoSubjectChoices.includes(action.subject)) return state
      const subjects = { ...state.profile.subjects, [action.subject]: ['love', 'like'].includes(state.profile.subjects[action.subject]) ? 'not-studied' : 'love' } as Profile['subjects']
      return { ...state, ...resetPlan, profile: { ...state.profile, subjects }, tasks: initialDemoTasks() }
    }
    case 'direction': {
      const directions = demoDirections(state.profile)
      if (!directions.some(item => item.name === action.name) || (state.selected || directions[0].name) === action.name) return state
      return { ...state, ...resetPlan, selected: action.name, tasks: initialDemoTasks() }
    }
    case 'review': return { ...state, reviewed: action.checked, approved: false }
    case 'approve': return state.reviewed ? { ...state, approved: true } : state
    case 'task': return { ...state, tasks: state.tasks.map(item => item.id === action.id ? { ...item, done: !item.done } : item) }
    case 'add_task': {
      const title = action.title.trim()
      if (!title || title.length > 120 || state.tasks.length >= 10 || state.tasks.some(item => item.id === action.id)) return state
      return { ...state, tasks: [...state.tasks, { id: action.id, title, done: false }] }
    }
  }
}
