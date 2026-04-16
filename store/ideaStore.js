import { create } from 'zustand';

export const useIdeaStore = create((set) => ({
  coreIdea: '',
  setCoreIdea: (idea) => set({ coreIdea: idea }),
  answers: {},
  setAnswer: (questionId, answer) => set((state) => ({ answers: { ...state.answers, [questionId]: answer } })),
  spec: null,
  setSpec: (spec) => set({ spec: spec }),
  reset: () => set({ coreIdea: '', answers: {}, spec: null }),
}));
