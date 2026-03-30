import React, { useState } from 'react';
import './CSS/LoginSignup.css';
import Swal from 'sweetalert2';


const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: ""
  });

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const login = async () => {
    console.log("Login Function Executed", formData);
    let responseData;
    await fetch('http://localhost:4000/login', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-type': 'application/json',
      },
      body: JSON.stringify(formData),
    }).then((response) => response.json()).then((data) => responseData = data);
  
    console.log("Response Data: ", responseData); // Debugging line
  
    if (responseData.success) {
      localStorage.setItem('auth-token', responseData.token);
      localStorage.setItem('username', responseData.username); // Store username
      console.log("Username stored: ", responseData.username); // Debugging line
      alert('login successfully');
   
      window.location.replace("/");
    } else {
      alert(responseData.errors);
    }
  };
  

const signup = async () => {
    console.log("Signup Function Executed", formData);
    let responseData;
    await fetch('http://localhost:4000/signup', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-type': 'application/json',
      },
      body: JSON.stringify(formData),
    }).then((response) => response.json()).then((data) => responseData = data);

    console.log("Response Data: ", responseData); // Debugging line

    if (responseData.success) {
      localStorage.setItem('auth-token', responseData.token);
      localStorage.setItem('username', responseData.username); // Store username
      console.log("Username stored: ", responseData.username); // Debugging line
      alert('signup successfully');
      setState("Login"); // Change state to "Login" after successful signup
    } else {
      alert(responseData.errors);
    }
};


  return (
    
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state === "Sign Up" ? <input type="text" name='username' value={formData.username} onChange={changeHandler} placeholder='Your Name' /> : <></>}
          <input type="email" name='email' value={formData.email} onChange={changeHandler} placeholder='Email Address' />
          <input type="password" name='password' value={formData.password} onChange={changeHandler} placeholder='Password' />
        </div>
        <button onClick={() => { state === "Login" ? login() : signup() }}>Submit</button>
        {state === "Sign Up" ? <p className="loginsignup-login">Already have an account? <span onClick={() => { setState("Login") }}>Login here</span></p>
          : <p className="loginsignup-login">Create an account? <span onClick={() => { setState("Sign Up") }}>Click here</span></p>}

        <div className="loginsignup-agree">
          <input type="checkbox" name='' id='' />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
    
  );
}

export default LoginSignup;