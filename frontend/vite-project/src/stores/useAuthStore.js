import {create} from "zustand"
import toast from "react-hot-toast"
import {axiosInstance} from "../lib/axios"

export const useAuthStore = create((set,get)=>({
authUser: null,
  isSigningUp: false,
  isLoggingIn: false,
  isCheckingAuth: true,

  chechAuth: async()=>{
    try {
        const res = axiosInstance.get("/user/check")
        set({authUser:res.data});
        
    } catch (error) {
        console.log("Error in checkAuth",error.message);
        set({authUser:null});
    }
    finally{
      set({isCheckingAuth:false})
    }
  },
  signup: async(data)=>{
    set({isSigningUp:true})
    try {
      const res = await axiosInstance.post("/user/signup",data)
      set({authUser:res.data});
      toast.success("User Created Successfully");
    } catch (error) {
      console.log("Error in signup",error.message);
      toast.error(error.response.data.message);
      
    }
    finally{
      set({isSigningUp:false})
    }
  }
}))