import './AddJob.css';
import { useState } from "react";
import axios from "axios";
import {apiurlJob} from '../../ApiUrl'
function AddJob()
{
  const [title,setTitle] = useState();
  const [location,setLocation] = useState();
  const [company,setCompany] = useState();
  const [exp,setExp] = useState();
  const [salary,setSalary] = useState();
  const [jobType,setJobType] = useState();
  const [skill,setSkill] = useState();
  const [description,setDescription] = useState();
  const [output,setOutput] = useState();

  const handleSubmit = ()=>{
   const jobDetail ={"title":title,"company":company,"location":location,"experience":exp,"salary":salary,"jobtype":jobType,"description":description,"skills":skill};
   axios.post(apiurlJob + "save",jobDetail).then((response)=>{
     setTitle("");
     setCompany("");
     setLocation("");
     setSalary("");
     setDescription("");
     setExp("");
     setJobType("");
     setSkill("")
      setOutput("Job posted Successfully");
   }).catch((error)=>{
      console.log(error);
      setOutput("Job not Posted Successfully");
   })

  }
    return (
    <>
           {/* Content Area */}
<section className="container py-5">
<div class="col-lg-12 m-auto">
                <h1 class="h1">Post JOb Here!!!!</h1>
                <br/><br/>
               <font style={{"color":"blue"}}>{output}</font>
            <form>
                 <div class="form-group">
                     <label for="name">Title </label>
                     <input type="text" class="form-control" onChange={e=>setTitle(e.target.value)}  value={title}/>
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="email">Company Name </label>
                     <input type="text" class="form-control" onChange={e=>setCompany(e.target.value)}  value={company} />
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="pwd">Job Location:</label>
                     <input type="text" class="form-control" onChange={e=>setLocation(e.target.value)}  value={location} />
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="gender">Experience:</label>
                      <input type="text" value = {exp} onChange={e=>setExp(e.target.value)} class="form-control"/>
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="mobile">Salary:</label>
                     <input type="text" class="form-control" onChange={e=>setSalary(e.target.value)}  value={salary}/>
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="city">Job Type:</label>
                     <select class="form-control" onChange={e=>setJobType(e.target.value)}  value={jobType} >
                        <option>Select City</option>
                        <option>Full Time</option>
                        <option>Part time</option>
                        <option>Contract Base</option>
                     </select>  
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="gender">skills:</label>
                      <input type="text" value = {skill} onChange={e=>setSkill(e.target.value)} class="form-control"/>
                  </div>
                  <br/>

                  <div class="form-group">
                     <label for="add">Description:</label>
                     <textarea class="form-control"  onChange={e=>setDescription(e.target.value)}  value={description}></textarea>  
                  </div>
                  <br/>
                  
                  <button type="button" onClick={handleSubmit} class="btn btn-dark">Post Job</button>
                  </form>
        </div>  



</section>

   </>
     );
}

export default AddJob;
