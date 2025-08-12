import { create } from 'zustand'

export const useGame = create((set) => ({
  score: 0,
  gameOver: false,
  resetFlag: 0,
  add: (n=1) => set(s => ({ score: s.score + n })),
  end: () => set({ gameOver: true }),
  reset: () => set(s => ({ score: 0, gameOver: false, resetFlag: s.resetFlag + 1 })),
}))
