import React, { useState} from "react";
import Hero from "./Hero";
import Container from "./Container";
import { useLoaderData } from "react-router-dom";
import ServiceCard from "./ServiceCard";

const Home = () => {
  const data = useLoaderData(); 
  console.log(data);
  
  
  
  const [filteredDoctors, setFilteredDoctors] = useState(data);

 const handleSearch = (e, text) => {
  e.preventDefault();

  const searchText = text.toLowerCase().trim();
  console.log(searchText);
  

  if (!searchText) {
      
      setFilteredDoctors(data);
      console.log('data painai');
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
      <ServiceCard></ServiceCard>
    </div>
  );
};

export default Home;