import './CpAdmin.css';
import { useState } from 'react';
import axios from 'axios';
import { __userapiurl } from '../../ApiUrl';

function CpAdmin() {

  const [oPass, setOldPass] = useState('');
  const [nPass, setNPass] = useState('');
  const [cnPass, setCnPass] = useState('');
  const [output, setOutput] = useState('');
  const [msgColor, setMsgColor] = useState('blue');

  const handleSubmit = () => {

    if (!oPass || !nPass || !cnPass) {
      setMsgColor('red');
      setOutput("All fields are required");
      return;
    }

    // Step 1: verify old password
    axios.get(__userapiurl +"fetch?email=" +      localStorage.getItem('email') +"&password=" +oPass
      ).then((res) => {
        if (res.data.length === 0) {
          setMsgColor('red');
          setOutput("Invalid Old Password");
          return;
        }
        // Step 2: match new & confirm password
        if (nPass !== cnPass) {          setMsgColor('red');
          setOutput("New & Confirm password do not match");
          setNPass('');
          setCnPass('');
          return;
        }
        const updateDetail = {"password":cnPass};
        // Step 3: update password
        axios.patch(__userapiurl + "update?email="+localStorage.getItem('email'),updateDetail).then(() => {
            setMsgColor('green');
            setOutput("Password changed successfully");
            setOldPass('');
            setNPass('');
            setCnPass('');
          }).catch(() => {
            setMsgColor('red');
            setOutput("Unable to update password");
          });
      }).catch(() => {
        setMsgColor('red');
        setOutput("Invalid Old Password");
        setOldPass('');
        setNPass('');
        setCnPass('');
      });
  };

  return (
    <>
      <section className="about_section layout_padding">
        <div className="container">
          <h1>Change Password</h1>

          <p style={{ color: msgColor }}>{output}</p>

          <div className="form-group">
            <label>Old Password</label>
            <input
              type="password"
              className="form-control"
              value={oPass}
              onChange={(e) => setOldPass(e.target.value)}
            />
          </div>

          <br />

          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              className="form-control"
              value={nPass}
              onChange={(e) => setNPass(e.target.value)}
            />
          </div>

          <br />

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              className="form-control"
              value={cnPass}
              onChange={(e) => setCnPass(e.target.value)}
            />
          </div>

          <br />

          <button className="btn btn-primary" onClick={handleSubmit}>
            Change Password
          </button>
        </div>
      </section>
    </>
  );
}

export default CpAdmin;
