import React, { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase-config";

const Submit = () => {
  const [studentName, setStudentName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!studentName || !rollNumber) {
      setError("All fields are required");
      return;
    }

    try {
      await addDoc(collection(db, "students"), {
        name: studentName,
        rollNumber: rollNumber,
        createdAt: new Date(),
      });

      setStudentName("");
      setRollNumber("");
      setError("");
      alert("Student Added Successfully");
    } catch (err) {
      console.error(err);
      setError("Error adding student");
    }
  };

  return (
    <div>
      <h2>Add Student</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Submit;
