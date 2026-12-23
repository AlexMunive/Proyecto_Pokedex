import { create } from 'zustand';
import { TrainerState } from '../types/store';

export const useTrainerStore = create<TrainerState>((set) => ({
  trainerName: '',
  trainerProfile: null,
  setTrainerName: (trainerName) => set({ trainerName }),
  saveTrainerProfile: (trainerProfile) =>
    set({ trainerProfile, trainerName: trainerProfile.fullName }),
}));
