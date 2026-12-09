// import { useNavigate } from "react-router-dom";

// function Home() {
//   const navigate = useNavigate();

//   return (
//     <div className="container">
//       <h1 className="title">
//         STUDENT MANAGEMENT SYSTEM
//       </h1>

//       <div className="home-card">
//         <button
//           className="home-btn"
//           onClick={() =>
//             navigate("/addstudent")
//           }
//         >
//           Student Form
//         </button>

//         <button
//           className="home-btn"
//           onClick={() =>
//             navigate("/students")
//           }
//         >
//           Student Details
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Home;
import { useNavigate } from "react-router-dom";
import LampLayout from "../components/LampLayout";
import { useLamp } from "../context/LampContext";

function Home() {
  const navigate = useNavigate();
  const { setLampOn } = useLamp(); // ✅ INSIDE component

  return (
    <LampLayout>
      <div className="home-content">

        <h1 className="title">
          STUDENT MANAGEMENT SYSTEM
        </h1>

        <div className="home-card">

          <button
            className="home-btn"
            onClick={() => navigate("/addstudent")}
          >
            Student Form
          </button>

          <button
            className="home-btn"
            onClick={() => {
              setLampOn(false);
              navigate("/students");
            }}
          >
            Student Details
          </button>

        </div>

      </div>
    </LampLayout>
  );
}

export default Home;