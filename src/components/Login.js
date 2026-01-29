import Header from "./Header";
import { useState } from "react";

const Login = () => {

  const[isSignIn, setIsSignIn] = useState(true);

  const ontoggle = () => {
    setIsSignIn(!isSignIn);
    console.log("Toggle to Sign Up form");
  }

  return (
    <div>
    <Header/>
    <div className="absolute">
        <img 
          className="w-full h-screen object-cover "
          src="https://assets.nflxext.com/ffe/siteui/vlv3/cc73e7c7-7860-4ef4-8fc8-1baf24569d2f/web/GB-en-20260126-TRIFECTA-perspective_77149ae7-227b-4f50-8a71-b5887b89c583_medium.jpg" 
          alt="Netflix Background" 
        />
    </div>
    <form className="absolute w-3/12 p-12 bg-black my-36 mx-auto right-0 left-0  bg-opacity-75 flex flex-col gap-4">
        <h1 className="text-white text-3xl font-bold">
           {isSignIn ? "Sign In" : "Sign Up"}
        </h1>
        {
          !isSignIn && <input 
            type="name" 
            placeholder="Full Name" 
            className=" p-2 my-2  bg-gray-700 w-full"></input>
        } 

        <input 
          type="email" 
          placeholder="Email Address" 
          className=" p-2 my-2  bg-gray-700 w-full"></input>
        
       <input type="password" placeholder="Password" className="p-2 my-2 bg-gray-700 w-full" />
       <button className=" p-2 my-4 bg-red-600 rounded-md font-bold hover:bg-red-700">
            {isSignIn ? "Sign In" : "Sign Up"}
       </button>
       <p className="text-white font-bold cursor-pointer" onClick={ontoggle} >
         
          {isSignIn ? "New to Netflix? Sign up here." : "Already a member? Sign in here."}  
       </p>
    </form>
    </div>
  );
};

export default Login;