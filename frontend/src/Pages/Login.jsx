import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Component/site/Navbar';

function Login() {
  const[email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("");
  const navigate= useNavigate();
  async function adlog(e){
    e.preventDefault();
    const user = {email,password,role};
    console.log(user);
    if(user.role == "Doctor"){
        const response = await axios.post('http://localhost:8000/api/doctor/log',user);
        if(response.data.msg == "Success"){
            localStorage.setItem("doctor",response.data.id);
            setEmail("");
            setPassword("");
            setRole("");
            navigate('/ddash');
        }
        else{
            window.alert("Invalid Doctor Credential");
            setPassword("");
        }
    }
    else if(user.role == "Patient"){
        const response = await axios.post('http://localhost:8000/api/patient/log',user);
        if(response.data.msg == "Success"){
            localStorage.setItem("patient",response.data.id);
            setEmail("");
            setPassword("");
            setRole("");
            navigate('/pdash');
        }
        else{
            window.alert("Invalid Patient Credential");
            setPassword("");
        }

    }
    else{
        window.alert("Select Valid Role");
    }
    
  }

  return (
    <>
    <div className="row">
        <Navbar/>
        <div className="col-md-8 mx-auto p-5 my-4">
            <form onSubmit={adlog}className="p-5 rounded-4 shadow-lg w-75 mx-auto">
                <h4>Login Form</h4>
                <br />
                <label htmlFor="">Enter Email: </label>
                <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} className='form-control'  />
                <br />
                <label htmlFor="">Enter Password : </label>
                <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className='form-control' />
                <br />
                <label htmlFor="">Select Role : </label>
                <br />
                <select value={role} onChange={(e)=>setRole(e.target.value)} className='form-control'>
                    <option value="">Select Role</option>
                    <option value="Doctor">Doctor</option>
                    <option value="Patient">Patient</option>
                </select>
                <br />
                <input type="submit" value="Login" className='btn btn-primary form-control' />
            </form>
        </div>
    </div>
    
    </>
  )
}

export default Login