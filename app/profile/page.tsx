import { LoginForm } from "@/components/login-form";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
const page = async () => {
  const session = await auth();

    if(session){
        redirect("/profile/loggedIn")
    }

  return (
    <>
      <div className="flex justify-center items-center h-screen">
        <div className="w-80">
          <LoginForm />
        </div>
      </div>
    </>
  );
};

export default page;
