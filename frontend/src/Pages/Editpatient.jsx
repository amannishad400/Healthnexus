import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Editpatient() {
    const[name,setName] = useState("");
    const[number,setNumber] = useState("");
    const[altnumber,setAltnumber] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const [gender,setGender] = useState("");
    const [age,setAge] = useState("");
    const [bloodgrp,setBloodgrp] = useState("");
    const [address,setAddress] = useState("")
    const [user,setUser] = useState({});

    const navigate = useNavigate();
    async function getuser(){
        const id = localStorage.getItem('edit');
        const response = await axios.get(`http://localhost:8000/api/patient/${id}`);
        setUser(response.data.value);
        setName(response.data.value.name);
        setEmail(response.data.value.email);
        setNumber(response.data.value.number);
        setAltnumber(response.data.value.altnumber);
        setGender(response.data.value.gender);
        setAge(response.data.value.age);
        setBloodgrp(response.data.value.bloodgrp);
        setAddress(response.data.value.address);

    }

    const updateuser = async (e)=>{
        e.preventDefault();
        const user = {name,email,number,altnumber,gender,bloodgrp,age,address};
        const id = localStorage.getItem('edit');
        const response = await axios.put(`http://localhost:8000/api/patient/${id}`,user);
        if(response.data.msg == "Success"){
            window.alert("Data Update Successful");
            navigate('/viewpatient');
        }
        else{
            window.alert("Something Went Wrong");
            navigate('/editpatient');
        }

    }
    useEffect(()=>{
        getuser();
    },[])
  return (
    <>
    <div className="row">
        <div className="col-md-8 mx-auto p-5">
            <form  onSubmit={updateuser}  className='w-75 mx-auto p-5 rounded-4 shadow-lg'>
                <h4>Edit Form</h4>
                <br />
                <label htmlFor="">Enter Your Name:</label>
                <input type="text" value={name} onChange={(e)=>setName(e.target.value)} className='form-control' />
                <br />
                <label htmlFor="">Enter Mobile No. :</label>
                    <input type="number" value={number} onChange={(e)=>setNumber(e.target.value)} className='form-control rounded-pill px-3' />
                <br />
                <label htmlFor="">Enter Alternate Number: </label>
                <input type="number" value={altnumber} onChange={(e)=>setAltnumber(e.target.value)} className='form-control'  />
                <br />
                <label htmlFor="">Enter Your Email:</label>
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className='form-control' />
                <br />
                <label htmlFor="" >Select Gender :</label>
                    <select value={gender} onChange={(e)=>setGender(e.target.value)} className='form-control rounded-pill px-3'>
                        <option value="">--Select Gender--</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                <br />
                <label htmlFor="">Enter Age: </label>
                <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} className='form-control'  />
                <br />
                <label htmlFor="">Address</label>
                    <input type="text" value={address} onChange={(e)=>setAddress(e.target.value)} className='form-control rounded-pill px-3' />
                <br />
               
                <input type="submit" value="Update " className='form-control btn btn-primary' />
            </form>
            
        </div>
        
    </div>
    </>
  )
}

export default Editpatient