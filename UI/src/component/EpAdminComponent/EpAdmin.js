import './EpAdmin.css';
import { useState ,useEffect} from 'react';
import axios from 'axios';
import {__userapiurl} from '../../ApiUrl';

function EpAdmin()
{
    const [name,setName] = useState();
    const [email,setEmail] = useState();
    const [mobile,setMobile] = useState();
    const [city,setCity] = useState();
    const [address,setAdd] = useState();
    const [gender,setgender] = useState();
    const [output,setOutput] = useState();

    useEffect(()=>{
      const fetchProfile = async()=>{
       let res = await axios.get(__userapiurl + "fetch?email="+localStorage.getItem('email')); 
        let user = res.data[0];
        //console.log(user);
        setName(user.name);
        setEmail(user.email);
        setAdd(user.address);
        setMobile(user.mobile);
        setCity(user.city);
        setgender(user.gender);
      }  
       fetchProfile(); 
    },[]);

    const handleSubmit =()=>{
        const updateDetail = {name,mobile,city,address,gender};
        axios.patch(__userapiurl +"update?email="+email,updateDetail).then((response)=>{
            console.log(response.data);
            setOutput("Profile Edit Successfully!!!");
        }).catch((err)=>{
            console.log(err);
            setOutput("Profile not Edit Successfully!!!");
        });
    }

    return (
    <>
    {/*Content Area  */}
    <section class="container py-5">
      <div class="col-lg-12 m-auto">
           <h1 class="h1">Edit Profile Here!!!</h1>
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
                     <input type="email" class="form-control" onChange={e=>setEmail(e.target.value)}  value={email}  disabled/>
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
                    <input type="radio"  name="gender" onChange={e=>setgender(e.target.value)}  value={"Male"} checked={gender=='male'}/> {" "} Male
                     &nbsp;&nbsp;&nbsp;&nbsp;
                    <input type="radio"  name="gender" onChange={e=>setgender(e.target.value)}  value={"female"} checked={gender=='female'}/> {" "}Female 
                  </div>
                  <br/>
                  
                  <button type="button" onClick={handleSubmit} class="btn btn-dark">Update Profile </button>
                  </form>
       </div>
     </section>
    {/*content Area*/}
 </>
     );
}

export default EpAdmin;
