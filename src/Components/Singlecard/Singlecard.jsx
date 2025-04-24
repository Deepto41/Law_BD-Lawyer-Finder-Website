import React from 'react';
import { Link } from 'react-router';



const Singlecard = ({singlecard}) => {
  

    


    return (
        <div className='mb-8 w-11/12 mx-auto justify-center items-center grid lg:grid-cols-2 grid-cols-1 '>

        <div className='flex border-indigo-100  shadow-lg rounded-lg'>
            <div className='p-2'>

                <img className='w-40 h-40 border-2 border-b-black rounded-lg mr-8' src={singlecard.image} alt="" />
            </div>

            
      
      <div>
      <div className='flex gap-4 '>
            <p className='text-[#0EA106] bg-green-100 px-3  rounded-xl'><small>{singlecard.availability}</small></p>

            <p className='text-blue-400 bg-blue-100 px-3 rounded-xl'><small>{singlecard.experience}</small></p>
            </div>

        <h3 className='font-bold text-xl mt-2'>{singlecard.name}</h3>
        <p className='text-[#0F0F0F80]'><small>{singlecard.speciality}</small></p>
        <p className='text-[#0F0F0F80] mb-2'><small>{singlecard.licenseNumber}</small></p>

       <Link to={`personal/details/${singlecard.licenseNumber}`}><button  className='btn text-blue-400 rounded-2xl w-70'>View Details</button></Link>
      </div>

      </div>
            
            
        </div>
    );
};

export default Singlecard;
