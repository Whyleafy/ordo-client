import { RegisterWizardLayout } from "@/features/auth/register";

import type { ReactNode } from "react";

type RegisterLayoutProps = {
  children: ReactNode;
};

export default function RegisterLayout({ children }: RegisterLayoutProps) {
  return <RegisterWizardLayout>{children}</RegisterWizardLayout>;
}
