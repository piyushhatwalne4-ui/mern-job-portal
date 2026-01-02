import { useEffect, useState } from "react";
import axios from "axios";
import { apiurlJob, apiurlApply } from "../../ApiUrl";
import { useParams } from "react-router-dom";

function JobDetails() {

  const { _id } = useParams();
  const [job, setJob] = useState({});
  const [resume, setResume] = useState(null);
  const [msg, setMsg] = useState("");
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    axios.get(apiurlJob + "fetch?_id=" + _id)
      .then(res => setJob(res.data[0]));

    axios.get(
      apiurlApply +
      "fetch?jobId=" + _id +
      "&userId=" + localStorage.getItem("_id")
    ).then(res => {
      if (res.data.length > 0) setApplied(true);
    });
  }, [_id]);

  const applyJob = () => {

    if (!resume) {
      setMsg("Please upload resume");
      return;
    }

    const formData = new FormData();
    formData.append("jobId", _id);
    formData.append("userId", localStorage.getItem("_id"));
    formData.append("resume", resume);

    axios.post(apiurlApply + "save", formData)
      .then(() => {
        setMsg("Job Applied Successfully");
        setApplied(true);
      })
      .catch(() => setMsg("Error while applying"));
  };

  return (
    <>
      <h2>{job.title}</h2>
      <p><b>Company:</b> {job.company}</p>
      <p><b>Location:</b> {job.location}</p>
      <p><b>Description:</b> {job.description}</p>

      {applied ? (
        <button disabled className="btn btn-secondary">
          Already Applied
        </button>
      ) : (
        <>
          <input
            type="file"
            className="form-control"
            onChange={e => setResume(e.target.files[0])}
          />

          <br />

          <button onClick={applyJob} className="btn btn-success">
            Apply with Resume
          </button>
        </>
      )}

      <p style={{ color: "green" }}>{msg}</p>
    </>
  );
}

export default JobDetails;
