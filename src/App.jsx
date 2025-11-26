import React from "react";
import Home from "./pages/Home.jsx";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import form from "./form/Studentform.jsx";
import UploadFile from "./pages/UploadFile.jsx";
import MessageBoard from "./pages/Message.jsx";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StudentForm from "./form/Studentform.jsx";
function App() {
  return (
   <Router>
      <nav style={{ padding: "10px", display: "flex", gap: "10px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/form">Student Form</Link>
        <Link to="/messages">Message Board</Link>
        <Link to="/upload">Upload File</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/form" element={<StudentForm />} />
        <Route path="/messages" element={<MessageBoard />} />
        <Route path="/upload" element={<UploadFile />} />
      </Routes>
   </Router>  
   );
}

export default App;
