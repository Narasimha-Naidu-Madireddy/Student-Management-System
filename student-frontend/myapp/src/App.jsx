import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AddStudent from "./pages/AddStudent";
import Students from "./pages/Students";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/addstudent"
          element={<AddStudent />}
        />



        <Route
          path="/students"
          element={<Students />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;