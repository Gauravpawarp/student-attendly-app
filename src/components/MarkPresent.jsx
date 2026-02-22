import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { setStudents, setAlertBox } from "../store";
import AlertComponent from "./AlertComponent";

const MarkPresent = () => {
  const [rollNumber, setRollNumber] = useState("");
  const [name, setName] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (name.trim() === "" || rollNumber.trim() === "") {
      dispatch(
        setAlertBox({
          title: "Empty Fields",
          message: "All the fields are required!",
          color: "orange",
          show: true,
        })
      );
      return;
    }

    try {
      const studentRef = collection(db, "students");

      const now = new Date();

await addDoc(studentRef, {
  rollNumber,
  name,
  checkin: now.toLocaleTimeString(),
  checkout: "",
  date: now.toISOString().split("T")[0], // ✅ STORE DATE (YYYY-MM-DD)
  createdAt: now.toISOString(),
});


      // ✅ FETCH AGAIN
      const studentsSnapshot = await getDocs(studentRef);

      // ✅ CONVERT DATA BEFORE REDUX
      const studentList = studentsSnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          data: {
            ...data,
            createdAt: data.createdAt || null, // already string
          },
        };
      });

      dispatch(setStudents(studentList));

      dispatch(
        setAlertBox({
          title: "Attendance Marked",
          message: `${name}'s attendance is marked`,
          color: "teal",
          show: true,
        })
      );

      setRollNumber("");
      setName("");

    } catch (error) {
      console.log("Firestore Error:", error);

      dispatch(
        setAlertBox({
          title: "Error",
          message: error.message,
          color: "red",
          show: true,
        })
      );
    }
  };

  return (
    <>
      <AlertComponent />

      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black flex items-center justify-center relative">

        {/* 🔙 Back Button */}
        <button
          onClick={() => navigate("/services")}
          className="absolute top-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-xl text-white hover:bg-white/20 transition"
        >
          ← Back to Dashboard
        </button>

        {/* Glow Effects */}
        <div className="absolute w-80 h-80 bg-purple-600 opacity-30 rounded-full blur-3xl top-10 left-10"></div>
        <div className="absolute w-80 h-80 bg-pink-600 opacity-30 rounded-full blur-3xl bottom-10 right-10"></div>

        {/* Premium Card */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-10 rounded-3xl shadow-2xl w-[420px] text-white relative z-10">

          <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            🚀 Take Attendance
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="text-sm text-gray-300">
                Student Full Name
              </label>
              <input
                type="text"
                placeholder="Enter Student Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-2 p-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-300"
              />
            </div>

            <div>
              <label className="text-sm text-gray-300">
                Roll Number
              </label>
              <input
                type="text"
                placeholder="Enter Roll Number"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="w-full mt-2 p-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-500 text-white placeholder-gray-300"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-xl font-semibold hover:scale-105 transition duration-300 shadow-lg"
            >
              ✨ Add Student
            </button>

          </form>

          <div className="text-center text-gray-400 text-xs mt-6">
            Smart Attendance • Real-Time Firestore Sync
          </div>

        </div>
      </div>
    </>
  );
};

export default MarkPresent;
