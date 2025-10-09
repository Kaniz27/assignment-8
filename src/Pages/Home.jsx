import React, { useState} from "react";
import Hero from "./Hero";
import Container from "./Container";
import { useLoaderData } from "react-router-dom";

const Home = () => {
  const data = useLoaderData(); 
  
  
  const [filteredDoctors, setFilteredDoctors] = useState(data);

 const handleSearch = (e, text) => {
  e.preventDefault();

  const searchText = text.toLowerCase().trim();

  if (!searchText) {
    
    setFilteredDoctors(data);
    return;
  }

  const result = data.filter(doctor =>
    doctor.name.toLowerCase().includes(searchText) ||
    doctor.designation.toLowerCase().includes(searchText)
  );

  setFilteredDoctors(result);
};


  return (
    <div>
      <Hero handleSearch={handleSearch} />
      <Container data={filteredDoctors} />
    </div>
  );
};

export default Home;