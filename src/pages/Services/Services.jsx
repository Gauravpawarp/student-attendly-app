import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";

const Services = () => {
  const navigate = useNavigate();

  const [totalStudents, setTotalStudents] = useState(0);
  const [presentStudents, setPresentStudents] = useState(0);

  useEffect(() => {
  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "students"));

    const total = querySnapshot.size;
    setTotalStudents(total);

    // ✅ Count students who checked in but not checked out
    const present = querySnapshot.docs.filter((doc) => {
      const data = doc.data();
      return data.checkin && !data.checkout;
    }).length;

    setPresentStudents(present);
  };

  fetchData();
}, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white p-10 relative">

      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 bg-white/10 backdrop-blur-lg border border-white/20 px-4 py-2 rounded-xl hover:bg-white/20 transition duration-300"
      >
        ← Back to Login
      </button>

      <h1 className="text-4xl font-extrabold text-center mb-12 tracking-wide">
        🚀 Attendance Command Center
      </h1>

      <div className="grid md:grid-cols-4 gap-8">

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl">
          <h2 className="text-xl font-bold mb-4">📋 Take Attendance</h2>
          <button
            onClick={() => navigate("/mark")}
            className="bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2 rounded-xl"
          >
            Mark Now
          </button>
        </div>

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl">
          <h2 className="text-xl font-bold mb-4">📊 View Reports</h2>
          <button
            onClick={() => navigate("/attendance")}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 px-5 py-2 rounded-xl"
          >
            View Data
          </button>
        </div>

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl">
          <h2 className="text-xl font-bold mb-2">👨‍🎓 Total Students</h2>
          <p className="text-3xl font-extrabold text-yellow-400">
            {totalStudents}
          </p>
        </div>

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl">
          <h2 className="text-xl font-bold mb-2">✅ Present Today</h2>
          <p className="text-3xl font-extrabold text-green-400">
            {presentStudents}
          </p>
        </div>

      </div>

      <div className="mt-16 text-center text-gray-300 text-sm tracking-widest">
        ✨ Smart Attendance • Real-Time Insights • Future Ready
      </div>
    </div>
  );
};

export default Services;
