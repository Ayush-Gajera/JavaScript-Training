import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Assignment1 from "./components/Assignment-1";
import Assignment2 from "./components/Assignment-2";
import Assignment3 from "./components/Assignment-3";
import Assignment4 from "./components/Assignment-4"
import Assignment5 from "./components/Assignment-5";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Assignment 1</Link>
        <Link to="/Assignment2"> Assignment 2</Link>
        <Link to="/Assignment3">Assignment 3</Link>
        <Link to="/Assignment4">Assignment 4</Link>
        <Link to="/Assignment5"> Assignment 5</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Assignment1 />} />
        <Route path="/Assignment2" element={<Assignment2 />}></Route>
        <Route path="/Assignment3" element={<Assignment3 />}></Route>
        <Route path="/Assignment4" element={<Assignment4 />}></Route>
        <Route path="/Assignment5" element={<Assignment5 />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
