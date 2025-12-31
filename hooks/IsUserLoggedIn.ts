
import {auth} from "@/auth"
import { useEffect } from "react";

import { useRouter } from "next/navigation";
 
 
 const session = await auth();
  const router = useRouter();

  useEffect(()=>{
    if(session){
        router.push("/loggedIn")
    }
  }, [])