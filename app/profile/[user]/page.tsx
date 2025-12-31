// app/profile/page.tsx (Server Component)
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/SignOutButton";

export default async function UserProfile() {
  const session = await auth();
  const user = session?.user;

  if (!session) {
    redirect("/");
  }

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md max-w-md">
        <img
          src={user?.image || "/default-avatar.png"}
          alt={user?.name || "User"}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex flex-col flex-1">
          <h3 className="font-semibold text-gray-900 text-lg">{user?.name}</h3>
          <p className="text-gray-600 text-sm">{user?.email}</p>
        </div>
        <SignOutButton />
      </div>
    </div>
  );
}