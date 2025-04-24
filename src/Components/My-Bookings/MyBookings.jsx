import React from 'react';
import { useLoaderData, useParams } from 'react-router';


const MyBookings = () => {



    const data=useLoaderData();
    console.log(data)
    const {name} =useParams();


   
   

   





    return (
        <div>
            <h3 className='text-center font-bold text-3xl mb-5'>My Today Appointments</h3>
            <p className='text-center text-xl
             text-[#0F0F0F80] mb-4'><small>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</small></p>


             <p>{name}</p>
        </div>
    );
};

export default MyBookings;