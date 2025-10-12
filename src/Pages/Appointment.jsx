import React, { useEffect, useState } from "react";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(stored);
  }, []);

  const handleCancel = (id) => {
    const updated = appointments.filter(a => a.id !== id);
    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);
  };

  if (appointments.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">No Appointments Found</h1>
        <a href="/" className="bg-blue-500 text-white px-6 py-3 rounded-lg">Go to Homepage</a>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 space-y-6">
      {appointments.map((doc) => (
        <div key={doc.id} className="bg-white shadow-md p-6 rounded-xl flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">{doc.name}</h2>
            <p>{doc.education} - {doc.speciality}</p>
            <p>Fee: {doc.fee} Taka</p>
          </div>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
            onClick={() => handleCancel(doc.id)}
          >
            Cancel Appointment
          </button>
        </div>
      ))}
    </div>
  );
};

export default Appointments;
