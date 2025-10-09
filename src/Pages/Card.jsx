import React from "react";
import { Link } from "react-router";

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
          <h2 className="card-title">{name}</h2>
          <p>{designation}</p>
          <p>{reg_id}</p>
           <div className="card-actions">
          {/*  Link  */}
          <Link to={`/phonedetails/${reg_id}`}>
            <button className="btn btn-primary">View Detail</button>
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
