import React from 'react';
import doctorImage from "../assets/success-doctor.png";
import doctorImage1 from "../assets/success-patients.png";
import doctorImage2 from "../assets/success-review.png";
import doctorImage3 from "../assets/success-staffs.png";


const ServiceCard = () => {
    return (

       <div className='pb-5 px-4 sm:px-6 md:px-10 lg:px-16 '>
        <h1 className='text-center text-3xl font-bold py-3'>We Provide Best Medical Services</h1>
        <p className='text-center' >Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
         <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-16 py-10">
  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 justify-center">
    
    {/* Card 1 */}
    <div className="card bg-white shadow-sm">
      <figure className="px-10 pt-10">
        <img
          src={doctorImage}
          alt="Doctor"
          className="rounded-xl "
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title text-4xl font-bold">199+</h2>
        <p className='opacity-50'>Total Doctors</p>
      </div>
    </div>

    {/* Card 2 */}
    <div className="card bg-white shadow-sm">
      <figure className="px-10 pt-10">
        <img
          src={doctorImage3}
          alt="Doctor"
          className="rounded-xl "
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title text-4xl font-bold">367+</h2>
        <p className='opacity-50'>Total Doctors</p>
      </div>
    </div>

    {/* Card 3 */}
    <div className="card bg-white shadow-sm">
      <figure className="px-10 pt-10">
        <img
          src={doctorImage1}
          alt="Doctor"
          className="rounded-xl "
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title text-4xl font-bold">19000+</h2>
        <p className='opacity-50'>Total Doctors</p>
      </div>
    </div>

    {/* Card 4 */}
    <div className="card bg-[#ffffff] shadow-sm">
      <figure className="px-10 pt-10">
        <img
          src={doctorImage2}
          alt="Doctor"
          className="rounded-xl "
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title text-4xl font-bold">300+</h2>
        <p className='opacity-50'>Total Stuffs</p>
      </div>
    </div>

  </div>
</div>

       </div>
        
        
    );
};

export default ServiceCard;