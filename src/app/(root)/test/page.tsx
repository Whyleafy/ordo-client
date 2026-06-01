import { CreateWorkspaceModal } from "@/features";
import { ReactNode } from "react";

export interface PageProps {
  children: ReactNode;
}

export default function TestPgae({ children }: PageProps) {
  return (
    <div>
      <CreateWorkspaceModal />
    </div>
  );
}
