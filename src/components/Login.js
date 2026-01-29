import Header from "./Header";
import { useRef, useState } from "react";
import {checkValidData} from "../Utils/validate";

const Login = () => {

  const[isSignIn, setIsSignIn] = useState(true);
  const email  = useRef(null);
  const password = useRef(null);
  const [errorMessage, setErrorMessage] = useState("");

  const ontoggle = () => {
    setIsSignIn(!isSignIn);
    console.log("Toggle to Sign Up form");
  }

  const handleButtonClick = (e) => {
    e.preventDefault(); 
    if (isSignIn) {
      console.log("Sign In button clicked");
      const validationResult = checkValidData({email: email.current.value, password: password.current.value});
      if (!validationResult.valid) {
        setErrorMessage(validationResult.message);
        return;
      }
    } else {
      console.log("Sign Up button clicked");
    } 
  };

 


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
    <form className="absolute w-3/12 p-12 bg-black my-36 mx-auto right-0 left-0  bg-opacity-75 flex flex-col gap-4"
    onSubmit={(e)=> e.preventDefault()}>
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
          placeholder="Email Address"  ref={email}
          className=" p-2 my-2  bg-gray-700 w-full"></input>
        
       <input type="password" placeholder="Password" className="p-2 my-2 bg-gray-700 w-full" ref={password} />
       <p className="text-red-500">{errorMessage}</p>
       <button className=" p-2 my-4 bg-red-600 rounded-md font-bold hover:bg-red-700" onClick={handleButtonClick}>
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