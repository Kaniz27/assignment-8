import React, { useEffect, useState } from "react";
import Card from "./Card";

const Container = ({ data }) => {
  const [displayCard,setDisplayCard]=useState([]);
  const [showAll, setShowAll] = useState(false)
  useEffect(() => {
    if (showAll) {
      setDisplayCard(data)
    } else {
      setDisplayCard(data.slice(0, 6))
    }
  }, [showAll, data])


  return (
    <div className="p-8">
      <div className="flex flex-col items-center justify-center py-10 bg-gray-100">
        <h1 className="text-4xl font-bold mb-4">Our Best Doctors</h1>
        <p className="text-lg text-gray-700 text-center max-w-2xl">
          Our platform connects you with verified, experienced doctors across various specialties — 
          all at your convenience. Whether it's a routine checkup or urgent consultation, 
          book appointments in minutes and receive quality care you can trust.
        </p>
      </div>

     {/* map */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
        {data.map((doctor) => (
          <Card key={doctor.reg_id} phone={doctor} />
        ))}
      </div > 
      <div className="flex items-center justify-center py-10">
         <button onClick={ ()=>{
               setShowAll(prv=>!prv)
               if (showAll) window.scrollTo(0, 1000)
            }
        } 
            className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600">
             {
             showAll ? 'View Less Doctors' : 'View All Doctors'
             }
            </button>
      </div>
    </div>

  );
};

export default Container;
