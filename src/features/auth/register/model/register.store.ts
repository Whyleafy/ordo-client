import { create } from "zustand";
import { RegisterData } from "./register.scheme";

type WizardState = {
  data: Partial<RegisterData>;
  update: (value: Partial<RegisterData>) => void;
  reset: () => void;
};

export const useWizardStore = create<WizardState>((set) => ({
  data: {},
  update: (values) => set((state) => ({ data: { ...state.data, ...values } })),
  reset: () => set({ data: {} }),
}));
