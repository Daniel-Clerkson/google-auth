// components/SignOutButton.tsx (Client Component)
"use client";
import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
      onClick={() => signOut()}
    >
      Sign Out
    </button>
  );
}