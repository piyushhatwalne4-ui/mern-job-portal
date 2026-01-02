import './ManageUser.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { __userapiurl } from '../../ApiUrl';

function ManageUser() {

  const [userDetails, setUserDetails] = useState([]);

  const fetchUsers = () => {
    axios.get(__userapiurl + "fetch?role=user").then((res) => {
        setUserDetails(res.data);
      }).catch((err) => console.log(err));
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  const changeStatus = (_id, action) => {
    // VERIFY USER
    if (action === "verify") {
      axios.patch(__userapiurl + "update?_id=" + _id,{ status: 1 }).then(() => fetchUsers()).catch(err => console.log(err));
    }
    // BLOCK USER
    else if (action === "block") {
      axios.patch(__userapiurl + "update?_id=" + _id,{ status: 0 })
        .then(() => fetchUsers())
        .catch(err => console.log(err));
    }
    // DELETE USER
    else {
      axios.delete(__userapiurl + "delete?_id=" + _id).then(() => fetchUsers())
        .catch(err => console.log(err));
    }
  };

  return (
    <>
      <div className="container-fluid py-5">
        <div className="container">
          <h1>View and Manage User Detail</h1>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>RegId</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>City</th>
                <th>Address</th>
                <th>Info</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {userDetails.map((row) => (
                <tr key={row._id}>
                  <td>{row._id}</td>
                  <td>{row.name}</td>
                  <td>{row.email}</td>
                  <td>{row.mobile}</td>
                  <td>{row.city}</td>
                  <td>{row.address}</td>
                  <td>{row.info}</td>
                  <td>
                    {row.status === 0 && (
                      <span style={{ color: "green", cursor: "pointer" }}onClick={() => changeStatus(row._id, "verify")}>Verify</span>)}

                    {row.status === 1 && (
                      <span style={{ color: "orange", cursor: "pointer" }}  onClick={() => changeStatus(row._id, "block")}>Block</span>
                    )}
                  </td>
                  <td>
                    <span style={{ color: "red", cursor: "pointer" }}
                      onClick={() => changeStatus(row._id, "delete")}>
                      Delete</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ManageUser;
