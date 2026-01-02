import './Login.css';
import { useState } from 'react';
import axios from 'axios';
import {__userapiurl} from '../../ApiUrl';
import {useNavigate} from 'react-router-dom';
function Login()
{
    const [email,setEmail] = useState();
    const [password,setPassword] = useState();
    const [output,setOutput] = useState();
    const navigate=useNavigate();
    const handleSubmit=()=>{
    const userDetail ={"email":email,"password":password};
    axios.post(__userapiurl + "login",userDetail).then((response)=>{
          let user = response.data.userList;
          //console.log(user);
          localStorage.setItem('token',response.data.token);
          localStorage.setItem('name',user.name);
          localStorage.setItem('email',user.email);
          localStorage.setItem('password',user.password);
          localStorage.setItem('address',user.address);
          localStorage.setItem('mobile',user.mobile);
          localStorage.setItem('city',user.city);
          localStorage.setItem('gender',user.gender);
          localStorage.setItem('info',user.info);
          localStorage.setItem('role',user.role);
          localStorage.setItem('_id',user._id);
          localStorage.setItem('status',user.status);
        
          if(user.role=="user")
            navigate('/user');
          else 
          navigate('/admin');
           
        }).catch((err)=>{
            console.log(err);
            setOutput("Login UnSuccessfull,Inavlid Password or Email ");
        });
    }

    return (
    <>
         {/*Content Area  */}
    <section class="container py-5">
        <div class="col-lg-12 m-auto">
            <h1 class="h1">Login Here!!!!</h1>
                <br/><br/>
               <font style={{"color":"blue"}}>{output}</font>
            <form>
                  <div class="form-group">
                     <label for="email">Email </label>
                     <input type="email" class="form-control" onChange={e=>setEmail(e.target.value)}  value={email} />
                  </div>
                  <br/>
                  <div class="form-group">
                     <label for="password">Passowrd </label>
                     <input type="password" class="form-control" onChange={e=>setPassword(e.target.value)}  value={password}/><br/>
                     <button type="button" onClick={handleSubmit} class="btn btn-dark">Login</button>
                  </div>
                </form>  

          </div>  
    </section>
    {/*content Area*/}
 
    </>
     );
}

export default Login;
