import React, { useState } from 'react'
import {Link, useNavigate } from 'react-router-dom';
import Adsidenav from '../Component/Adsidenav';
import { useEffect } from 'react';
import axios from 'axios';

function Viewdoc() {
    const [doc,setDoc] = useState([]);
    const getdoc = async ()=>{
        const response  = await axios.get('http://localhost:8000/api/doctor');
        if(response.data.msg == "Success"){
            setDoc(response.data.value);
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
    const response = await axios.delete(`http://localhost:8000/api/doctor/${id}`);
    if(response.data.msg == "Success"){
        window.alert("Deleted Successfuly");
        getdoc();
    }
    else{
        window.alert("Something Wrong");
        getdoc();
    }
    }
    function edituser(id){
        localStorage.setItem('edit',id);
        navigate('/editdoc');
    }
    useEffect(()=>{
        validation();
        getdoc();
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
            <h4 className='my-5 text-center' >View Doctor</h4>

            <div className="row">
                <div className="col-md-11 p-5 rounded shadow-lg mx-auto table-responsive ">
                    <table className='table table-dark'>
                        <thead>
                            <tr>
                                <th>S.no</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Mobile</th>
                                <th>Qualification</th>
                                <th>Experience</th>
                                <th>Speciality</th>
                                <th colSpan={2}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                doc?.map((d,i)=>(
                                    <tr>
                                        <td>{i+1}</td>
                                        <td>{d.name}</td>
                                        <td>{d.email}</td>
                                        <td>{d.number}</td>
                                        <td>{d.qua}</td>
                                        <td>{d.exp}</td>
                                        <td>{d.spe}</td>
                                        <td>
                                        <button onClick={()=>{
                                            edituser(d._id)
                                        }} className="btn btn-sm btn-warning">Edit</button>
                                      </td>
                                    <td><button onClick={()=>{
                                        deluser(d._id)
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

export default Viewdoc