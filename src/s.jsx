
import { useState } from "react";

function Student() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("Female");
  const [department, setDepartment] = useState("MCA");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    padding: "11px",
    marginTop: "7px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    boxSizing: "border-box",
    fontSize: "14px"
  };

  return (
    <main id="home" style={{
      maxWidth: "480px",
      margin: "40px auto",
      padding: "30px",
      backgroundColor: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 15px #cbd5e1"
    }}>

      <h2 style={{
        textAlign: "center",
        color: "#172554"
      }}>
        Student Registration
      </h2>

      <p style={{
        textAlign: "center",
        color: "#64748b"
      }}>
        Enter your details to register
      </p>

      <form onSubmit={handleSubmit}>

        <div style={{marginBottom: "18px"}}>
          <label>Full Name</label>
          <input
            style={inputStyle}
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSubmitted(false);
            }}
            required
          />
        </div>

        <div style={{marginBottom: "18px"}}>
          <label>Register Number</label>
          <input
            style={inputStyle}
            type="text"
            placeholder="Enter register number"
            value={rollNo}
            onChange={(e) => {
              setRollNo(e.target.value);
              setSubmitted(false);
            }}
            required
          />
        </div>

        <div style={{marginBottom: "18px"}}>
          <label>Email Address</label>
          <input
            style={inputStyle}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSubmitted(false);
            }}
            required
          />
        </div>

        <div style={{marginBottom: "18px"}}>
          <label>Gender</label>
          <select
            style={inputStyle}
            value={gender}
            onChange={(e) => {
              setGender(e.target.value);
              setSubmitted(false);
            }}
          >
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </select>
        </div>

        <div style={{marginBottom: "22px"}}>
          <label>Department</label>
          <select
            style={inputStyle}
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setSubmitted(false);
            }}
          >
            <option>MCA</option>
            <option>Computer Science</option>
            <option>Information Technology</option>
            <option>Commerce</option>
            <option>Mathematics</option>
          </select>
        </div>

        <button type="submit" style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#1e40af",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "16px",
          cursor: "pointer"
        }}>
          Register Now
        </button>

      </form>

      {submitted && (
        <div style={{
          marginTop: "22px",
          padding: "15px",
          backgroundColor: "#dcfce7",
          color: "#166534",
          borderRadius: "8px"
        }}>
          <h3>✓ Registration Successful!</h3>
          <p>Name: {name}</p>
          <p>Roll No: {rollNo}</p>
          <p>Email: {email}</p>
          <p>Gender: {gender}</p>
          <p>Department: {department}</p>
        </div>
      )}

    </main>
  );
}

export default Student;
