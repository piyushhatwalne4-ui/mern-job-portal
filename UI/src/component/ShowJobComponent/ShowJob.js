import './ShowJob.css';
import { useState,useEffect } from 'react';
import axios from 'axios';
import {apiurlJob} from '../../ApiUrl';
import { useNavigate } from "react-router-dom";

function ShowJob()
{
    const [jobDetail,setJobDetail]=useState([]);
    const navigate = useNavigate();
    const fetchJobs=()=>{
      axios.get(apiurlJob + "fetch?status=1").then((response)=>{
            //console.log(response.data);
            setJobDetail(response.data);
      }).catch((err)=>{
         console.log(err);
      })

    }

    useEffect(()=>{
      fetchJobs();  
    },[])
    
    return (
    <>
    {/* Content Area */}
    <section className="container py-5">
      <div className="row text-center mb-4">
        <div className="col-lg-12">
          <h1 className="h1 fw-bold">Available Jobs</h1>
          <p className="text-muted">Find the best opportunity for you</p>
        </div>
      </div>
      <div className="row">
        {jobDetail.map((job) => (
          <div className="col-md-4 mb-4" key={job._id}>
            <div className="card shadow-sm h-100 job-card">
              <div className="card-body">
                <h5 className="card-title text-primary fw-bold">
                  {job.title}
                </h5>
                <p className="mb-1">
                  <strong>Company:</strong>{job.company}
                </p>
                <p className="mb-1">
                  <strong>Location:</strong>{job.location}
                </p>
                <p className="mb-1">
                  <strong>Experience:</strong>{job.experience}
                </p>
                <p className="mb-2">
                  <strong>Salary:</strong> ₹{job.salary}
                </p>
                <span className="badge bg-success">
                  {job.jobType}
                </span>
              </div>
              <div className="card-footer bg-white border-0">
             <button className="btn btn-outline-primary" onClick={() => navigate("/jobdetails/" + job._id)}>show Description</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
 </>
     );
}

export default ShowJob;
