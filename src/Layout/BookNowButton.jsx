import React from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const BookNowButton = ({ doctor }) => {
  const navigate = useNavigate();

  const handleBooking = () => {
    if (!doctor) {
      toast.error("Doctor data missing!");
      return;
    }

    
    let storedAppointments = JSON.parse(localStorage.getItem("appointments")) || [];

    // Null 
    storedAppointments = storedAppointments.filter(item => item);

    // Already booked check 
    const alreadyBooked = storedAppointments.find(item => item.id === doctor.id);

    if (alreadyBooked) {
      // Already booked → error toast, no redirect
      toast.error(`You have already booked ${doctor.name}`);
      return;
    }

    // Not booked → save appointment
    storedAppointments.push(doctor);
    localStorage.setItem("appointments", JSON.stringify(storedAppointments));

    // Success toast with doctor name
    toast.success(`Appointment booked with ${doctor.name}`);

    // Redirect to Booking Page
    navigate("/appointments");
  };

  return (
      <div className="bg-gray-100 p-6 shadow-lg container px-16 w-[88%] rounded-3xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-4">Book an Appointment</h1>

      {/* Availability section */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-gray-600">Availability</p>
        <button className="btn bg-green-100 text-green-600 rounded-3xl px-4 py-2">
          Doctor Available Today
        </button>
      </div>

      {/* Info */}
      <p className="text-amber-600 bg-amber-100 rounded-3xl mb-4 p-2 text-center">
        Due to high patient volume, appointments are open for today only.
      </p>

      {/* Book button */}
      <div className="flex justify-center">
        <button 
          className="btn bg-blue-500 text-white font-bold rounded-3xl py-3 w-full text-lg hover:bg-blue-600"
          onClick={handleBooking}
        >
          Book Appointment Now
        </button>
       
      </div>
    </div>

  );
};

export default BookNowButton;
