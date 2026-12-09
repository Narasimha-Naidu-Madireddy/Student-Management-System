import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function Students() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}/allstudents`)
      .then((res) => {
        setStudents(res.data.students || []);
      })
      .catch((err) => {
        console.error("Fetch Students Error:", err);
        setError("Unable to load student details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">

      <h2 className="students-title">
        STUDENT DETAILS
      </h2>

      <h3 style={{ color: "white", marginBottom: "20px" }}>
        Total Students : {students.length}
      </h3>

      {loading && <p style={{ color: "white" }}>Loading students...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && students.length === 0 && (
        <p style={{ color: "white" }}>
          No students found.
        </p>
      )}

      <div className="student-grid">
        {students.map((student) => {

          const skills = Array.isArray(student.skills)
            ? student.skills
            : typeof student.skills === "string"
              ? student.skills.split(",").map(skill => skill.trim())
              : [];

          return (
            <div
              key={student._id}
              className="student-card"
            >
              <h3>{student.name}</h3>

              <p>Email : {student.email}</p>
              <p>Gender : {student.gender}</p>
              <p>Age : {student.age}</p>
              <p>Course : {student.course}</p>

              <p>Skills :</p>

              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="skill-badge"
                >
                  {skill}
                </span>
              ))}
            </div>
          );
        })}
      </div>

      <br />

      <button
        className="home-btn"
        onClick={() => navigate("/")}
      >
        Back Home
      </button>

    </div>
  );
}

export default Students;