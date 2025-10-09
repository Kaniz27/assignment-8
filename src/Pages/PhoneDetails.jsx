import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const PhoneDetails = () => {
    const data=useLoaderData();
    const{id}=useParams()
    
    const singlePhone=data.find(phone=>phone.id===parseInt(id))
    const{name,designation,reg_id,image}=singlePhone || {}
    return (
        <div>
            <h1>details{name}</h1>
            <h1>{designation}</h1>
        </div>
    );
};

export default PhoneDetails;