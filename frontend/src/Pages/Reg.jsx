import axios from 'axios';
import React, { useState } from 'react'
import Navbar from '../Component/site/Navbar';

function Reg() {
    const[name,setName] = useState("");
    const[number,setNumber] = useState("");
    const[altnumber,setAltnumber] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const [gender,setGender] = useState("");
    const [age,setAge] = useState("");
    const [bloodgrp,setBloodgrp] = useState("");
    const [address,setAddress] = useState("");

    async function regcode(e) {
        e.preventDefault();
        const patient = {name,email,password,altnumber,number,age,gender,bloodgrp,address};
        const response = await axios.post('http://localhost:8000/api/patient',patient);
        console.log(response);
        if(response.data.msg == "Success"){
            window.alert("Patient Registration Successful");
            setName("");
            setEmail("");
            setNumber("");
            setAltnumber("");
            setPassword("");
            setGender("");
            setAge("");
            setBloodgrp("");
            setAddress("");
        }
        else{
            window.alert("Something Went Wrong");
            setPassword("");
        }
    }
  return (
    <>
    <div className="row">
        <Navbar/>
        <div className="col-md-8 mx-auto p-5 my-5">
            
            <form onSubmit={regcode} className="p-5 rounded-4 shadow-lg w-75 mx-auto">
                <h4>Patient Registration Form</h4>
                <br />
                <label htmlFor="">Enter Name: </label>
                <input type="text" value={name} onChange={(e)=>setName(e.target.value)} className='form-control'  />
                <br />
                <label htmlFor="">Enter Number: </label>
                <input type="number" value={number} onChange={(e)=>setNumber(e.target.value)} className='form-control'  />
                <br />
                <label htmlFor="">Enter Alternate Number: </label>
                <input type="number" value={altnumber} onChange={(e)=>setAltnumber(e.target.value)} className='form-control'  />
                <br />
                <label htmlFor="">Enter Email: </label>
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className='form-control'  />
                <br />
                <label htmlFor="">Enter Password : </label>
                <br />
                <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className='form-control' />
                <br />
                <label htmlFor="">Enter Age: </label>
                <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} className='form-control'  />
                <br />
                <label htmlFor="" >Select Gender :</label>
                    <select value={gender} onChange={(e)=>setGender(e.target.value)} className='form-control '>
                        <option value="">--Select Gender--</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                <br />
                <label htmlFor="" >Select Blood Group :</label>
                    <select value={bloodgrp} onChange={(e)=>setBloodgrp(e.target.value)} className='form-control rounded-pill px-3'>
                        <option value="">--Select Blood Group--</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                    </select>
                <br />
                <label htmlFor="">Enter Address: </label>
                <input type="text" value={address} onChange={(e)=>setAddress(e.target.value)} className='form-control'  />
                <br />

                
                <input type="submit" value="Register" className='btn btn-primary form-control' />
            </form>
        </div>
    </div>
    </>
  )
}

export default Reg
