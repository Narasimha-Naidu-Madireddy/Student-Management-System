// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function AddStudent() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     gender: "",
//     age: "",
//     course: "",
//     skills: "",
//   });

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]:
//         e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await axios.post(
//         "http://localhost:3000/addstudent",
//         {
//           ...form,
//           age: Number(form.age),
//           skills:
//             form.skills.split(","),
//         }
//       );

//       alert(
//         "Student Added Successfully"
//       );

//       setForm({
//         name: "",
//         email: "",
//         gender: "",
//         age: "",
//         course: "",
//         skills: "",
//       });
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="container">
//       <div className="form-card">
//         <h2>Add Student</h2>

//         <form
//           onSubmit={handleSubmit}
//         >
//           <input
//             type="text"
//             name="name"
//             placeholder="Name"
//             value={form.name}
//             onChange={handleChange}
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//           />

//           <select
//             name="gender"
//             value={form.gender}
//             onChange={handleChange}
//           >
//             <option value="">
//               Select Gender
//             </option>

//             <option value="Male">
//               Male
//             </option>

//             <option value="Female">
//               Female
//             </option>
//           </select>

//           <input
//             type="number"
//             name="age"
//             placeholder="Age"
//             value={form.age}
//             onChange={handleChange}
//           />

//           <input
//             type="text"
//             name="course"
//             placeholder="Course"
//             value={form.course}
//             onChange={handleChange}
//           />

//           <input
//             type="text"
//             name="skills"
//             placeholder="Skills (HTML,CSS,JS)"
//             value={form.skills}
//             onChange={handleChange}
//           />

//           <button type="submit">
//             Submit
//           </button>
//         </form>

//         <br />

//         <button
//           onClick={() =>
//             navigate("/")
//           }
//         >
//           Back Home
//         </button>
//       </div>
//     </div>
//   );
// }

// export default AddStudent;

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import LampLayout from "../components/LampLayout";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function AddStudent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    gender: "",
    age: "",
    course: "",
    skills: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API_URL}/addstudent`, {
        ...form,
        age: Number(form.age),
        skills: form.skills.split(","),
      });

      alert("Student Added Successfully");

      setForm({
        name: "",
        email: "",
        gender: "",
        age: "",
        course: "",
        skills: "",
      });
    } catch (err) {
  console.error("Registration Error:", err);

  alert(
    err.response?.data?.message ||
    "Unable to register student. Please try again."
  );
}
  };

  return (
    <LampLayout>
      <div className="form-card">

        <h2>Student Registration</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
          />

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <input
            type="number"
            name="age"
            placeholder="Enter Age"
            value={form.age}
            onChange={handleChange}
          />

          <input
            type="text"
            name="course"
            placeholder="Enter Course"
            value={form.course}
            onChange={handleChange}
          />

          <input
            type="text"
            name="skills"
            placeholder="HTML,CSS,JS"
            value={form.skills}
            onChange={handleChange}
          />

          <button type="submit">
            Register Student
          </button>

        </form>

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back Home
        </button>

      </div>
    </LampLayout>
  );
}

export default AddStudent;