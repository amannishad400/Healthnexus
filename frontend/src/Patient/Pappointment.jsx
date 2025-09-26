import React from 'react'
import {Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Psidenav from '../Component/Psidenav';
import { useState } from 'react';
import axios from 'axios';

function Pappointment() {
    const navigate = useNavigate();
    const [appointment,setAppointment] = useState([]);

    async function getapp() {
        const response = await axios.get(`http://localhost:8000/api/app/p/${localStorage.getItem('patient')}`);
        console.log(response)
        if(response.data.msg == "Success"){
            setAppointment(response.data.value);
        }

        
    }
    function validation(){
        const data = localStorage.getItem('patient');
        if(data == null){
            navigate('/login');
        }
    }
    useEffect(()=>{
        validation();
        getapp();
    },[])
  return (
    <>
    <div className="row" style={{height:"8vh",background:"lightgrey"}}>
        <div className="col-4 my-auto">
            <h4>Patient Dashboard</h4>
        </div>
        <div className="col-2 pe-3 my-auto ms-auto text-end">
            <button onClick={()=>{
                localStorage.removeItem("patient");
                validation();
            }} className='btn btn-sm btn-outline-danger'>Logout</button>
        </div>
    </div>
    <div className="row p-4" style={{height:"92vh",background:"grey"}}>
         <Psidenav></Psidenav>
        <div className="col-10 h-100 ms-auto bg-light rounded-4 shadow-lg" style={{overflow:"auto"}}>
            <h4 className='my-5 text-center' >Patient Appontment</h4>
            <div className="row">
                <div className="col-md-11 p-5 rounded shadow-lg mx-auto table-responsive ">
                    <table className='table table-dark'>
                        <thead>
                            <tr>
                                <th>S.no</th>
                                <th>Doctor Name</th>
                                <th>Patient Name</th>
                                <th>Patient Age</th>
                                <th>Department</th>
                                <th>Date</th>
                                <th>Slot</th>
                                
                            </tr>
                        </thead>
                        <tbody>
                            {
                                
                                appointment.map((app,i)=>(
                                    <tr>
                                        <td>{i+1}</td>
                                        <td>{app.did?.name || "N/A"}</td>
                                        <td>{app.pid?.name || "N/A"}</td>
                                        <td>{app.pid?.age || "N/A"}</td>
                                        <td>{app.did?.spe || "N/A"}</td>
                                        <td>{app.date}</td>
                                        <td>{app.slot}</td>

                                        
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

export default Pappointment;