import './Register.css';
import { useState } from 'react';
import axios from 'axios';
import {__userapiurl} from '../../ApiUrl';
function Register()
{
    const [name,setName] = useState();
    const [email,setEmail] = useState();
    const [password,setPassword] = useState();
    const [mobile,setMobile] = useState();
    const [city,setCity] = useState();
    const [address,setAdd] = useState();
    const [gender,setgender] = useState();
    const [output,setOutput] = useState();

   const handleSubmit=()=>{
      let userDetail = {"name":name,"email":email,"password":password,"mobile":mobile,"city":city,"address":address,"gender":gender};
  
      axios.post(__userapiurl + "save",userDetail).then((response)=>{
         setName("");
         setEmail("");
         setPassword("");
         setAdd("");
         setCity("");
         setMobile("");
         setOutput("User Register Successfully");
      }).catch((error)=>{
         console.log(error);
         setOutput("User not Register Successfully");
      })
   }   
   return (
    <>
        {/*Content Area  */}
        <section class="container py-5">
             <div class="col-lg-12 m-auto">
                <h1 class="h1">Register Here!!!!</h1>
                <br/><br/>
               <font style={{"color":"blue"}}>{output}</font>
            <form>
                 <div class="form-group">
                     <label for="name">Name </label>
                     <input type="text" class="form-control" onChange={e=>setName(e.target.value)}  value={name}/>
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="email">Email </label>
                     <input type="email" class="form-control" onChange={e=>setEmail(e.target.value)}  value={email} />
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="pwd">Password:</label>
                     <input type="password" class="form-control" onChange={e=>setPassword(e.target.value)}  value={password} />
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="add">Address:</label>
                     <textarea class="form-control"  onChange={e=>setAdd(e.target.value)}  value={address}></textarea>  
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="mobile">Mobile:</label>
                     <input type="text" class="form-control" onChange={e=>setMobile(e.target.value)}  value={mobile}/>
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="city">City:</label>
                     <select class="form-control" onChange={e=>setCity(e.target.value)}  value={city} >
                        <option>Select City</option>
                        <option>Indore</option>
                        <option>Bhopal</option>
                        <option>Ujjain</option>
                     </select>  
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="gender">gender:</label>
                     Male :<input type="radio"  name="gender" onChange={e=>setgender(e.target.value)}  value={"Male"}/>
                     &nbsp;&nbsp;&nbsp;&nbsp;
                     Female :<input type="radio"  name="gender" onChange={e=>setgender(e.target.value)}  value={"female"}/>
                  </div>
                  <br/>
                  
                  <button type="button" onClick={handleSubmit} class="btn btn-dark">Register</button>
                  </form>
        </div>  
    </section>
    {/*content Area*/}

    </>
     );
}

export default Register;
