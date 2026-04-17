"use client";

import { BottomSheet } from "@/shared/ui/bottom-sheet";
import { NextPage } from "next";
import { useState } from "react";

const Workspace: NextPage = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Открыть Bottom Sheet</button>

      <BottomSheet open={isOpen} onClose={() => setIsOpen(false)}>
        Детка возьми мой поцелуй
      </BottomSheet>
    </div>
  );
};

export default Workspace;
