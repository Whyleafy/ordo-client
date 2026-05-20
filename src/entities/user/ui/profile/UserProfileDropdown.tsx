"use client";
import { Dropdown } from "@/shared/ui/dropdown/Dropdown";

import { UserProfile } from "./UserProfile";

export const UserProfileDropdown = () => {
  return (
    <Dropdown.Root>
      <Dropdown.Trigger>
        <UserProfile />
      </Dropdown.Trigger>

      <Dropdown.Content>
        <div>UserProfileDropdown</div>

        <div>UserProfileDropdown</div>
        <div>UserProfileDropdown</div>
        <div>осел</div>
      </Dropdown.Content>
    </Dropdown.Root>
  );
};
