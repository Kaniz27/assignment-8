import React from "react";
import { Link } from "react-router-dom"; 

const Card = ({ phone }) => {
  const { name, designation, reg_id, image } = phone; 
  

  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm container mx-auto mg:gap-4 px-16">
        <figure>
          <img
            src={image}
            alt={name}
            className="rounded-xl h-48 w-full object-cover"
          />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title text-2xl">{name}</h2>
          <p className="text-black opacity-50">{designation}</p>
          <p className="">{reg_id}</p>
           <div className="card-actions">
          {/*  Link  */}
          <Link to={`/phonedetails/${reg_id}`}>
            <button className="btn bg-white text-blue-500 rounded-3xl  px-10  text-[12px]">View Details</button>
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
