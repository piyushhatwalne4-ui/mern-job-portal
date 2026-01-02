import logo from './logo.svg';
import './App.css';
import { Route,Routes } from 'react-router-dom';
import Header from './component/HeaderComponent/Header';
import Nav from './component/NavComponent/Nav';
import Banner from './component/BannerComponent/Banner';
import SideBar from './component/SideBarComponent/SideBar';
import Home from './component/HomeComponent/Home';
import About from './component/AboutComponent/About';
import Service from './component/ServiceComponent/Service';
import Contact from './component/ContactComponent/Contact';
import Register from './component/RegisterComponent/Register';
import Login from './component/LoginComponent/Login';
import Footer from './component/FooterComponent/Footer';
import UserHome from './component/UserHomeComponent/UserHome';
import AdminHome from './component/AdminHomeComponent/AdminHome';
import Logout from './component/LogoutComponent/Logout';
import EpAdmin from './component/EpAdminComponent/EpAdmin';
import CpAdmin from './component/CpAdminComponent/CpAdmin';
import ManageUser from './component/ManageUserComponent/ManageUser';
import AddJob from './component/AddJobComponent/AddJob';
import ShowJob from './component/ShowJobComponent/ShowJob';
import JobDetails from './component/JobDetailsComponent/JoDetails';
function App() {
  return (
   <> 
    <Header />

    <Nav />
   
   <Banner />
   
   <Routes>
      <Route path="/" element ={<Home />} ></Route>
      <Route path="/about" element ={<About />} ></Route>
      <Route path="/contact" element ={<Contact />} ></Route>
      <Route path="/Service" element ={<Service />} ></Route>
      <Route path="/register" element ={<Register />} ></Route>
      <Route path="/login" element ={<Login />} ></Route>
      <Route path="/logout" element ={<Logout />} ></Route>
     
      <Route path="/user" element ={<UserHome />} ></Route>
      <Route path="/admin" element ={<AdminHome />} ></Route>
      <Route path="/epadmin" element ={<EpAdmin />} ></Route>
      <Route path="/cpadmin" element ={<CpAdmin />} ></Route>
      <Route path="/manageuser" element ={<ManageUser />} ></Route>
      <Route path="/postjob" element ={<AddJob />} ></Route>
      <Route path="/showjob" element ={<ShowJob />} ></Route>
      <Route path="/jobdetails/:_id" element={<JobDetails />} />
    </Routes>
    
  <Footer /> 
   </>
  );
}

export default App;
