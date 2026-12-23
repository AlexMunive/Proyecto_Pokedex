
export interface TrainerState {
  trainerName: string;
  trainerProfile: TrainerProfile | null;
  setTrainerName: (name: string) => void;
  saveTrainerProfile: (profile: TrainerProfile) => void;
}
import { TrainerProfile } from './trainer';

