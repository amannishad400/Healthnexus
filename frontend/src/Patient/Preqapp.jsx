import React, { useState } from 'react'
import {Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Psidenav from '../Component/Psidenav';
import axios from 'axios';

function Preqapp() {
    const [doctors,setDoctor]=useState([]);
    const [spe,setSpe] = useState("");
    const [fdoc,setFdoc] = useState([]);
    const navigate = useNavigate();
    const[did,setDid] = useState("");
    const[pid,setPid] = useState("");
    const[date,setDate] = useState("");
    const[slot,setSlot] = useState("");
    const[desc,setDesc] = useState("");
    async function getdoc() {
        const response =  await axios.get('http://localhost:8000/api/doctor');
        if(response.data.msg=="Success"){
            setDoctor(response.data.value);
            setFdoc(response.data.value);
        }

        }
        function filterdoc(e){
            setSpe(e.target.value);
            console.log(e.target.value);
            const doc = doctors.filter((d)=>{
                return d.spe == e.target.value;
                
            })
            setFdoc(doc);
        }
        async function reqapp(e) {
          e.preventDefault();
          const data = {pid,did,date,slot,desc};
          const response = await axios.post('http://localhost:8000/api/app',data);
          if(response.data.msg == "Success"){
            window.alert("Appointment Request Send");
            setSpe("");
            setDid("");
            setDate("");
            setSlot("");
            setDesc("");
          }
          else{
            window.alert("Something went wrong");
            setDate("");
            setSlot("");
            setDesc("");
          }
        }
    function validation(){
        const data = localStorage.getItem('patient');
        if(data == null){
            navigate('/login');
        }
        else{
          setPid(data);
        }
    }
    useEffect(()=>{
        validation();
        getdoc();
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
            <h4 className='my-5 text-center' >Request Appointment</h4>

            <div className="row my-4">

              <div className="col-md-8 mx-auto p-5">
                <form onSubmit={reqapp} className="shadow-lg p-5 rounded-4 ">
                  <h5>Appointment</h5>
                  <br />
                  <label htmlFor="" >Select Speciality:</label>
                  <select onChange={filterdoc} className="form-control rounded-pill px-3">
                    <option value="">--Select Spe--</option>
                    <option value="Cardiologist">Cardiologist</option>
                    <option value="Neurologist">Neurologist</option>
                    <option value="Orthopedic">Orthopedic</option>
                    <option value="Gynecologist">Gynecologist</option>
                    <option value="Oncologist">Oncologist</option>
                    <option value="Pediatrician">Pediatrician</option>
                    <option value="Psychiatrist">Psychiatrist</option>
                    <option value="Dentist">Dentist</option>
                    <option value="Orthopedic Surgeon">Orthopedic Surgeon</option>
                    </select>
                  <label htmlFor="" >Select Doctor:</label>
                  <select value={did} onChange={(e)=>setDid(e.target.value)} className="form-control rounded-pill px-3">
                    <option >--Select Doctor--</option>
                    {fdoc.map((d,i)=>(
                        <option value={d._id}>Dr. {d.name}/{d.spe}</option>
                    ))

                    }
                      
                  </select>
                  <label htmlFor="">Enter Date: </label>
                  <input type="date" value={date} onChange={(e)=>setDate(e.target.value)}  className="form-control rounded-pill px-3" />
                  <br />
                  <label htmlFor="" >Select Slot:</label>
                  <select value={slot} onChange={(e)=>setSlot(e.target.value)} className="form-control rounded-pill px-3">
                    <option value="">--Select Slot--</option>
                    <option value="Morning">Morning(09am - 12pm)</option>
                    <option value="Afternoon">Afternoon(1pm - 04pm)</option>
                    <option value="Evening">Evening(04pm - 08pm)</option>
                  </select>
                  <br />
                  <label htmlFor="">Description:</label>
                  <textarea value={desc} onChange={(e)=>setDesc(e.target.value)} className="form-control rounded-pill px-3"></textarea>
                  <br />
                  <input type="submit" value="Book Appointment" className="form-control btn btn-primary" />

                </form>
               

              </div>

            </div>
        </div>
    </div>

    </>
  )
}

export default Preqapp