import React, { useState } from "react";

export default function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    course: "",
    gender: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Form Submitted Successfully!");
    if (window.electronAPI) {
    window.electronAPI.saveStudentData(formData);
    alert("Form sent to Electron main process!");
    } 
  else {
    console.error("❌ electronAPI is not available");
  }
   // Listen for save confirmation from main.js
  window.electronAPI.onSaveResponse((msg) => {
    alert(msg); // Alert: Data saved successfully!
  });
};
  

  return (
    <div style={styles.container}>
      <h2>🎓 Student Registration Form</h2>
      <form style={styles.form} onSubmit={handleSubmit}>
        
        <label>Full Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Enter full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Age:</label>
        <input
          type="number"
          name="age"
          placeholder="Enter age"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Course:</label>
        <select name="course" value={formData.course} onChange={handleChange} required>
          <option value="">Select a course</option>
          <option value="React">React</option>
          <option value="Node">Node</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
        </select>

        <label>Gender:</label>
        <div style={styles.gender}>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={handleChange}
            />
            Male
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={handleChange}
            />
            Female
          </label>
        </div>

        <button type="submit" style={styles.button}>Submit</button>
      </form>
    </div>
  );
}

// Simple inline styles
const styles = {
  container: {
    maxWidth: "400px",
    margin: "auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginTop: "50px",
    fontFamily: "Arial",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  gender: {
    display: "flex",
    gap: "10px",
  },
  button: {
    padding: "10px",
    background: "blue",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
