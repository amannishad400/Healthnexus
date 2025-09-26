import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Editdoc() {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [number,setNumber] = useState("");
    const [gender,setGender] = useState("");
    const [qua,setQua] = useState("");
    const [exp,setExp] = useState("");
    const [address,setAddress] = useState("");
    const [spe,setSpe] = useState("");
    const [user,setUser] = useState({});

    const navigate = useNavigate();
    async function getuser(){
        const id = localStorage.getItem('edit');
        const response = await axios.get(`http://localhost:8000/api/doctor/${id}`);
        setUser(response.data.value);
        setName(response.data.value.name);
        setEmail(response.data.value.email);
        setNumber(response.data.value.number);
        setGender(response.data.value.gender);
        setQua(response.data.value.qua);
        setSpe(response.data.value.spe);
        setAddress(response.data.value.address);
        setExp(response.data.value.exp);

    }

    const updateuser = async (e)=>{
        e.preventDefault();
        const user = {name,email,number,gender,qua,spe,exp,address};
        const id = localStorage.getItem('edit');
        const response = await axios.put(`http://localhost:8000/api/doctor/${id}`,user);
        if(response.data.msg == "Success"){
            window.alert("Data Update Successful");
            navigate('/viewdoc');
        }
        else{
            window.alert("Something Went Wrong");
            navigate('/editdoc');
        }

    }
    useEffect(()=>{
        getuser();
    },[])
  return (
    <>
    <div className="row">
        <div className="col-md-8 mx-auto p-5">
            <form  onSubmit={updateuser} action="" className='w-75 mx-auto p-5 rounded-4 shadow-lg'>
                <h4>Edit Form</h4>
                <br />
                <label htmlFor="">Enter Your Name:</label>
                <input type="text" value={name} onChange={(e)=>setName(e.target.value)} className='form-control' />
                <br />
                <label htmlFor="">Enter Mobile No. :</label>
                    <input type="number" value={number} onChange={(e)=>setNumber(e.target.value)} className='form-control rounded-pill px-3' />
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
                <label htmlFor="">Qualification</label>
                    <input type="text" value={qua} onChange={(e)=>setQua(e.target.value)} className='form-control rounded-pill px-3' />
                <br />
                <label htmlFor="">Experience</label>
                    <input type="text" value={exp} onChange={(e)=>setExp(e.target.value)} className='form-control rounded-pill px-3' />
                <br />
                <label htmlFor="">Speciality</label>
                    <input type="text" value={spe} onChange={(e)=>setSpe(e.target.value)} className='form-control rounded-pill px-3'/>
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

export default Editdoc