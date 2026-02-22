import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  collection,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../firebase";

const Attendance = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);

  // ✅ Fetch Students
  useEffect(() => {
    const fetchStudents = async () => {
      const querySnapshot = await getDocs(collection(db, "students"));

      const studentList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setStudents(studentList);
    };

    fetchStudents();
  }, []);

  // ✅ Checkout Function
  const handleCheckout = async (id) => {
    const studentRef = doc(db, "students", id);

    await updateDoc(studentRef, {
      checkout: new Date().toLocaleTimeString(),
    });

    // Refresh data without reload
    const querySnapshot = await getDocs(collection(db, "students"));
    const studentList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setStudents(studentList);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white p-10 relative">
      
      {/* Back Button */}
      <button
        onClick={() => navigate("/services")}
        className="absolute top-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-xl text-white hover:bg-white/20 transition"
      >
        ← Back to Dashboard
      </button>

      <h1 className="text-4xl font-extrabold text-center mb-12 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
        📊 Today’s Attendance
      </h1>

      <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl overflow-x-auto">

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/10 text-purple-300 text-sm uppercase tracking-wider">
              <th className="p-4">Sr. No.</th>
              <th className="p-4">Roll Number</th>
              <th className="p-4">Name</th>
              <th className="p-4">Check-in Time</th>
              <th className="p-4">Check-out Time</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student, index) => (
                <tr
                  key={student.id}
                  className="border-b border-white/10 hover:bg-white/5 transition"
                >
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4">{student.rollNumber}</td>
                  <td className="p-4 capitalize">{student.name}</td>

                  {/* Check-in */}
                  <td className="p-4">
                    <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-xl text-sm font-semibold border border-green-400/30">
                      {student.checkin || "—"}
                    </span>
                  </td>

                  {/* Check-out */}
                  <td className="p-4">
                    {student.checkout ? (
                      <span className="bg-red-500/20 text-red-400 px-4 py-1 rounded-xl text-sm font-semibold border border-red-400/30">
                        {student.checkout}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleCheckout(student.id)}
                        className="bg-yellow-500/20 text-yellow-300 px-4 py-1 rounded-xl text-sm font-semibold border border-yellow-400/30 hover:bg-yellow-500/30 transition"
                      >
                        Checkout
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-6 text-gray-400">
                  No attendance marked today
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

      <div className="mt-12 text-center text-gray-400 text-sm tracking-widest">
        ✨ Smart Attendance • Real-Time Tracking • Premium Dashboard
      </div>
    </div>
  );
};

export default Attendance;
