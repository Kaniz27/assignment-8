import React from 'react';
import myImage from "../assets/doctor-sample.png";
import BookNowButton from '../Layout/BookNowButton';

const PhoneDetails = () => {
  // ✅ doctor object ডিফাইন করলাম
  const doctor = {
    id: 1,
    name: "Dr. John Smith",
    fee: 273,
    education: "MBBS, MD",
    speciality: "General Medicine, DNB",
    hospital: "TMSS Medical College & Rafatullah Community Hospital, Bogura",
    regNo: "BD 12451254",
    availableDays: ["Sunday", "Tuesday", "Friday"]
  };

  return (
    <div className="space-y-16 bg-gray-200 py-20"> 
      
      {/* ----- Section 1: Doctor Profile Info ----- */}
      <div className="flex justify-center items-center text-center py-20 bg-white mx-auto w-[88%] rounded-3xl px-8 shadow-md">
        <div>
          <h1 className="text-3xl font-bold mb-4 text-gray-800">Doctor’s Profile Details</h1>
          <p className="text-gray-600 leading-relaxed">
           Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's <br />a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
          </p>
        </div>
      </div>

      {/* ----- Section 2: Doctor Info Card ----- */}
      <div className="flex flex-col md:flex-row justify-center items-center text-center md:text-left py-20 bg-white mx-auto w-[88%] rounded-3xl px-8 shadow-md gap-10">
        
        {/* Left: Doctor Image */}
        <div className="w-full md:w-[35%] flex justify-center">
          <img
            src={myImage}
            alt="Doctor"
            className="w-60 h-60 rounded-full object-cover shadow-lg border-4 border-white"
          />
        </div>

        {/* Right: Doctor Info */}
        <div className="w-full md:w-[55%] flex flex-col items-center md:items-start gap-4 pt-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
            {doctor.name}
          </h1>

          <p className="text-gray-700 text-lg">
            {doctor.education} <br /> {doctor.speciality}
          </p>

          <p className="text-gray-600">
            Working at <br />
            {doctor.hospital}
          </p>

          <p className="text-gray-600">Reg No: {doctor.regNo}</p>

          {/* Availability Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4 items-center">
            <h2 className="font-semibold text-gray-700">Availability:</h2>
            {doctor.availableDays.map((day, index) => (
              <button
                key={index}
                className="px-5 py-2 rounded-lg bg-amber-100 text-amber-300 font-medium shadow-sm hover:bg-gray-100 focus:ring-2 focus:ring-blue-300"
              >
                {day}
              </button>
            ))}
          </div>

          {/* Fee Section */}
          <div className="flex flex-col sm:flex-row gap-2 items-center md:items-start">
            <h2 className="font-semibold text-gray-700">Consultation Fee:</h2>
            <h3 className="text-gray-800 font-medium">
              Taka {doctor.fee} <span className='text-amber-300'>(incl. VAT)</span> per consultation
            </h3>
          </div>
        </div>
      </div>

      {/* ----- Section 3: BookNow Button ----- */}
      <BookNowButton doctor={doctor} />

    </div>
  );
};

export default PhoneDetails;
