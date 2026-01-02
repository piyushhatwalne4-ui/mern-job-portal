import './Nav.css';
import {Link} from 'react-router-dom';
import { useState,useEffect } from 'react';

function Nav()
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
       {role === "admin" && (
        <>
        {/*Header */}
      <nav class="navbar navbar-expand-lg navbar-light shadow">
        <div class="container d-flex justify-content-between align-items-center">
             <a class="navbar-brand text-success logo h1 align-self-center">
            <Link to="/admin">Hello Admin</Link>
            </a>
            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#templatemo_main_nav" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="align-self-center collapse navbar-collapse flex-fill  d-lg-flex justify-content-lg-between" id="templatemo_main_nav">
                <div class="flex-fill">
                    <ul class="nav navbar-nav d-flex justify-content-between mx-lg-auto">
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/admin">AdminHome</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/postjob">Post Job</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/epadmin">Edit Profile</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/cpadmin">Change Password</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/manageuser">ManageUser</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/logout">Logout</Link></a>
                        </li>
                        {/*<li class="nav-item">
                            <a class="nav-link"><Link to="/register">Register</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/login">Login</Link></a>
                        </li>*/}
                    </ul>
                </div>
                <div class="navbar align-self-center d-flex">
                    <div class="d-lg-none flex-sm-fill mt-3 mb-4 col-7 col-sm-auto pr-3">
                        <div class="input-group">
                            <input type="text" class="form-control" id="inputMobileSearch" placeholder="Search ..." />
                            <div class="input-group-text">
                                <i class="fa fa-fw fa-search"></i>
                            </div>
                        </div>
                    </div>
                    <a class="nav-icon d-none d-lg-inline" href="#" data-bs-toggle="modal" data-bs-target="#templatemo_search">
                        <i class="fa fa-fw fa-search text-dark mr-2"></i>
                    </a>
                  
                </div>
            </div>

        </div>
    </nav>
    {/*Close Header */}
    </>
      )}

      {role === "user" && (
      <>
        
      {/*Header */}
      <nav class="navbar navbar-expand-lg navbar-light shadow">
        <div class="container d-flex justify-content-between align-items-center">
            <a class="navbar-brand text-success logo h1 align-self-center">
            <Link to="/user">Hello user</Link>
            </a>
            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#templatemo_main_nav" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="align-self-center collapse navbar-collapse flex-fill  d-lg-flex justify-content-lg-between" id="templatemo_main_nav">
                <div class="flex-fill">
                    <ul class="nav navbar-nav d-flex justify-content-between mx-lg-auto">
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/user">UserHome</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/showjob">Sowh Job</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/epuser">Edit Profile</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/cpuser">Change Passowrd</Link></a>
                        </li>
                        
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/logout">Logout</Link></a>
                        </li>
                        {/*<li class="nav-item">
                            <a class="nav-link"><Link to="/register">Register</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/login">Login</Link></a>
                        </li>*/}
                    </ul>
                </div>
                <div class="navbar align-self-center d-flex">
                    <div class="d-lg-none flex-sm-fill mt-3 mb-4 col-7 col-sm-auto pr-3">
                        <div class="input-group">
                            <input type="text" class="form-control" id="inputMobileSearch" placeholder="Search ..." />
                            <div class="input-group-text">
                                <i class="fa fa-fw fa-search"></i>
                            </div>
                        </div>
                    </div>
                    <a class="nav-icon d-none d-lg-inline" href="#" data-bs-toggle="modal" data-bs-target="#templatemo_search">
                        <i class="fa fa-fw fa-search text-dark mr-2"></i>
                    </a>
                    
                </div>
            </div>

        </div>
    </nav>
    {/*Close Header */}


        </>
      )}

      {!role && (
        <>

      {/*Header */}
      <nav class="navbar navbar-expand-lg navbar-light shadow">
        <div class="container d-flex justify-content-between align-items-center">

            <a class="navbar-brand text-success logo h1 align-self-center">
            <Link to="/">Job Portal</Link>
            </a>

            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#templatemo_main_nav" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="align-self-center collapse navbar-collapse flex-fill  d-lg-flex justify-content-lg-between" id="templatemo_main_nav">
                <div class="flex-fill">
                    <ul class="nav navbar-nav d-flex justify-content-between mx-lg-auto">
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/">Home</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/about">About</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/service">Service</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/contact">Contact</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/register">Register</Link></a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link"><Link to="/login">Login</Link></a>
                        </li>
                    </ul>
                </div>
                <div class="navbar align-self-center d-flex">
                    <div class="d-lg-none flex-sm-fill mt-3 mb-4 col-7 col-sm-auto pr-3">
                        <div class="input-group">
                            <input type="text" class="form-control" id="inputMobileSearch" placeholder="Search ..." />
                            <div class="input-group-text">
                                <i class="fa fa-fw fa-search"></i>
                            </div>
                        </div>
                    </div>
                    <a class="nav-icon d-none d-lg-inline" href="#" data-bs-toggle="modal" data-bs-target="#templatemo_search">
                        <i class="fa fa-fw fa-search text-dark mr-2"></i>
                    </a>
                    {/*<a class="nav-icon position-relative text-decoration-none" href="#">
                        <i class="fa fa-fw fa-cart-arrow-down text-dark mr-1"></i>
                        <span class="position-absolute top-0 left-100 translate-middle badge rounded-pill bg-light text-dark">7</span>
                    </a>
                    <a class="nav-icon position-relative text-decoration-none" href="#">
                        <i class="fa fa-fw fa-user text-dark mr-3"></i>
                        <span class="position-absolute top-0 left-100 translate-middle badge rounded-pill bg-light text-dark">+99</span>
                    </a>*/}
                </div>
            </div>

        </div>
    </nav>
    {/*Close Header */}


        </>
      )}
     </>
     );
}

export default Nav;