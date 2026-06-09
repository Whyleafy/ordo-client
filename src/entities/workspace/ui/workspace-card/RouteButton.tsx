"use client";

import { Button } from "@/shared/ui";
import { useRouter } from "next/navigation";
import React from "react";

interface Props {
  wsId: string;
}

export const RouteButton: React.FC<Props> = ({ wsId }) => {
  const router = useRouter();
  return (
    <Button
      size="small"
      textVariant="body-xs"
      variant="neutral"
      onClick={() => router.push(`/workspaces/${wsId}/overview`)}
    >
      Все проекты
    </Button>
  );
};
