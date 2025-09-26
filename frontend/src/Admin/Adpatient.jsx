import React, { useState } from 'react'
import {Link, useNavigate } from 'react-router-dom';
import Adsidenav from '../Component/Adsidenav';
import { useEffect } from 'react';
import axios from 'axios';

function Adpatient() {
    const navigate = useNavigate();
    const[name,setName] = useState("");
    const[number,setNumber] = useState("");
    const[altnumber,setAltnumber] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const [gender,setGender] = useState("");
    const [age,setAge] = useState("");
    const [bloodgrp,setBloodgrp] = useState("");
    const [address,setAddress] = useState("");
    function validation(){
        const data = localStorage.getItem('admin');
        if(data != "admin@gmail.com"){
            navigate('/admin');
        }
    }
    async function addpat(e) {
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
    useEffect(()=>{
        validation();
        addpat();
    })
  return (
    <>
    <div className="row" style={{height:"8vh",background:"lightgrey"}}>
        <div className="col-4 my-auto">
            <h4>Admin Dashboard</h4>
        </div>
        <div className="col-2 pe-3 my-auto ms-auto text-end">
            <button onClick={()=>{
                localStorage.removeItem("admin");
                validation();
            }} className='btn btn-sm btn-outline-danger'>Logout</button>
        </div>
    </div>
    <div className="row p-4" style={{height:"92vh",background:"grey"}}>
         <Adsidenav></Adsidenav>
        <div className="col-10 h-100 ms-auto bg-light rounded-4 shadow-lg" style={{overflow:"auto"}}>
            <h4 className='my-5 text-center' >Add Patient</h4>
            <div className="row">
        <div className="col-md-8 mx-auto p-5 my-5">
            <form onSubmit={addpat} className="p-3 rounded-4 shadow-lg w-100 mx-auto">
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
        </div>
    </div>

    </>
  )
}

export default Adpatient