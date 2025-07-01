"use client";

import { signIn, useSession } from "next-auth/react";
import LogoutButton from "../dashboard/components/LogoutButton";
import { useThemeClasses } from "../hooks/useThemeClasses";

export default function ClientNavbarButtons() {
  const { data: session } = useSession();
  const { buttonPrimary } = useThemeClasses();

  return (
    <>
      {session ? (
        <LogoutButton />
      ) : (
        <button
          className={`${buttonPrimary} px-6 py-3 rounded-full font-inter cursor-pointer select-none transition-colors ease`}
          onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
        >
          TRY A DEMO
        </button>
      )}
    </>
  );
}
