import React, { useState } from 'react'
import {Link, useNavigate } from 'react-router-dom';
import Adsidenav from '../Component/Adsidenav';
import { useEffect } from 'react';
import axios from 'axios';

function Viewpatient() {
    const [patient,setPatient] = useState([]);
    const getPatient = async ()=>{
        const response = await axios.get('http://localhost:8000/api/patient');
        if(response.data.msg == "Success"){
            setPatient(response.data.value);
        }
    }
    const navigate = useNavigate();
    function validation(){
        const data = localStorage.getItem('admin');
        if(data != "admin@gmail.com"){
            navigate('/admin');
        }
    }
    async function deluser(id) {
    const response = await axios.delete(`http://localhost:8000/api/patient/${id}`);
    if(response.data.msg == "Success"){
        window.alert("Deleted Successfuly");
        getPatient();
    }
    else{
        window.alert("Something Wrong");
        getPatient();
    }
    }
    function edituser(id){
        localStorage.setItem('edit',id);
        navigate('/editpatient');
    }
    useEffect(()=>{
        validation();
        getPatient();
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
            <h4 className='my-5 text-center' >View Patient</h4>
            <div className="row">
                <div className="col-md-11 p-5 rounded shadow-lg mx-auto table-responsive ">
                    <table className='table table-dark'>
                        <thead>
                            <tr>
                                <th>S.no</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Mobile</th>
                                <th>Gender</th>
                                <th>Age</th>
                                <th>Bloodgroup</th>
                                <th>Address</th>
                                <th colSpan={2}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                patient.map((p,i)=>(
                                    <tr>
                                        <td>{i+1}</td>
                                        <td>{p.name}</td>
                                        <td>{p.email}</td>
                                        <td>{p.number}</td>
                                        <td>{p.gender}</td>
                                        <td>{p.age}</td>
                                        <td>{p.bloodgrp}</td>
                                        <td>{p.address}</td>
                                        <td>
                                        <button onClick={()=>{
                                            edituser(p._id)
                                        }} className="btn btn-sm btn-warning">Edit</button>
                                      </td>
                                      <td><button onClick={()=>{
                                        deluser(p._id)
                                        }}
                                     className='btn btn-sm btn-danger'>Delete</button></td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    </>
  )
}

export default Viewpatient