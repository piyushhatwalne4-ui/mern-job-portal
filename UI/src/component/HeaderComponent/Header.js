import './Header.css';
import { useState,useEffect } from 'react';
import Auth from '../AuthComponent/Auth';
function Header()
{
    const [role, setRole] = useState(localStorage.getItem("role"));
    
    useEffect(() => {
      const interval = setInterval(() => {
        setRole(localStorage.getItem("role"));
      }, 200);
  
      return () => clearInterval(interval);
    }, []);

    return (
    <>
    <Auth />
    {role === "admin" && (
        <>
      {/*Start Top Nav */}
    <nav class="navbar navbar-expand-lg bg-dark navbar-light d-none d-lg-block" id="templatemo_nav_top">
        <div class="container text-light">
            <div class="w-100 d-flex justify-content-between">
                <div>
                    <i class="fa fa-envelope mx-2"></i>
                    <a class="navbar-sm-brand text-light text-decoration-none" href="mailto:info@company.com">{localStorage.getItem('email')}</a>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    <a class="navbar-sm-brand text-light text-decoration-none" href="tel:010-020-0340">Welcome {localStorage.getItem('name')}</a>
                </div>
                <div>
                    <a class="text-light" href="https://fb.com/templatemo" target="_blank" rel="sponsored"><i class="fab fa-facebook-f fa-sm fa-fw me-2"></i></a>
                    <a class="text-light" href="https://www.instagram.com/" target="_blank"><i class="fab fa-instagram fa-sm fa-fw me-2"></i></a>
                    <a class="text-light" href="https://twitter.com/" target="_blank"><i class="fab fa-twitter fa-sm fa-fw me-2"></i></a>
                    <a class="text-light" href="https://www.linkedin.com/" target="_blank"><i class="fab fa-linkedin fa-sm fa-fw"></i></a>
                </div>
            </div>
        </div>
    </nav>
    {/*Close Top Nav */}

        </>
      )}

      {role === "user" && (
         <>
         {/*Start Top Nav */}
       <nav class="navbar navbar-expand-lg bg-dark navbar-light d-none d-lg-block" id="templatemo_nav_top">
           <div class="container text-light">
               <div class="w-100 d-flex justify-content-between">
                   <div>
                       <i class="fa fa-envelope mx-2"></i>
                       <a class="navbar-sm-brand text-light text-decoration-none" href="mailto:info@company.com">{localStorage.getItem('email')}</a>
                       &nbsp;&nbsp;&nbsp;&nbsp;
                       <a class="navbar-sm-brand text-light text-decoration-none" href="tel:010-020-0340">Welcome {localStorage.getItem('name')}</a>
                   </div>
                   <div>
                       <a class="text-light" href="https://fb.com/templatemo" target="_blank" rel="sponsored"><i class="fab fa-facebook-f fa-sm fa-fw me-2"></i></a>
                       <a class="text-light" href="https://www.instagram.com/" target="_blank"><i class="fab fa-instagram fa-sm fa-fw me-2"></i></a>
                       <a class="text-light" href="https://twitter.com/" target="_blank"><i class="fab fa-twitter fa-sm fa-fw me-2"></i></a>
                       <a class="text-light" href="https://www.linkedin.com/" target="_blank"><i class="fab fa-linkedin fa-sm fa-fw"></i></a>
                   </div>
               </div>
           </div>
       </nav>
       {/*Close Top Nav */}
   
           </>
      )}

      {!role && (
       <>
      {/*Start Top Nav */}
    <nav class="navbar navbar-expand-lg bg-dark navbar-light d-none d-lg-block" id="templatemo_nav_top">
        <div class="container text-light">
            <div class="w-100 d-flex justify-content-between">
                <div>
                    <i class="fa fa-envelope mx-2"></i>
                    <a class="navbar-sm-brand text-light text-decoration-none" href="mailto:info@company.com">jobprotal@gmail.com</a>
                    <i class="fa fa-phone mx-2"></i>
                    <a class="navbar-sm-brand text-light text-decoration-none" href="tel:010-020-0340">8109726890</a>
                </div>
                <div>
                    <a class="text-light" href="https://fb.com/templatemo" target="_blank" rel="sponsored"><i class="fab fa-facebook-f fa-sm fa-fw me-2"></i></a>
                    <a class="text-light" href="https://www.instagram.com/" target="_blank"><i class="fab fa-instagram fa-sm fa-fw me-2"></i></a>
                    <a class="text-light" href="https://twitter.com/" target="_blank"><i class="fab fa-twitter fa-sm fa-fw me-2"></i></a>
                    <a class="text-light" href="https://www.linkedin.com/" target="_blank"><i class="fab fa-linkedin fa-sm fa-fw"></i></a>
                </div>
            </div>
        </div>
    </nav>
    {/*Close Top Nav */}

       </>
      )}
    </>
     );
}

export default Header;