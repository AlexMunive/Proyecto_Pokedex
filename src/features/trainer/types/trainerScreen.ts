import { FieldErrors, UseFormSetValue } from "react-hook-form";
import { AppColors } from "../../../shared/types/theme";
import { TrainerProfile } from "./trainer";

export interface TrainerFormValues {
  fullName: string;
  age: string;
  email: string;
  department: string;
  province: string;
  district: string;
  favoriteType: string;
}

export interface TrainerStepProps {
  values: TrainerFormValues;
  errors: FieldErrors<TrainerFormValues>;
  setValue: UseFormSetValue<TrainerFormValues>;
  colors: AppColors;
}

export interface ReviewStepProps {
  values: TrainerFormValues;
  colors: AppColors;
}

export interface LocationPickerProps {
  label: string;
  value: string;
  options: { code: string; name: string }[];
  onChange: (value: string) => void;
  colors: AppColors;
  error?: string;
  disabled?: boolean;
}

export interface FormFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  colors: AppColors;
  error?: string;
  keyboardType?: "default" | "number-pad" | "email-address";
  autoCapitalize?: "none" | "words" | "sentences";
}

export interface OptionButtonProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  colors: AppColors;
}

export interface ActionButtonProps {
  label: string;
  onPress: () => void;
  colors: AppColors;
  secondary?: boolean;
}

export interface ReviewRowProps {
  label: string;
  value: string | number | undefined;
  colors: AppColors;
}

export interface TrainerCardProps {
  profile: TrainerProfile;
  colors: AppColors;
  onEdit: () => void;
}
