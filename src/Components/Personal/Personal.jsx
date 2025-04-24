import React from 'react';
import { Link, useLoaderData, useParams, } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';



const Personal = () => {
     const notify = () => toast("lawyer added !");
    const data=useLoaderData();
   
const {licenseNumber}= useParams();
   
    const singledata= data.find(single=>single.licenseNumber=== licenseNumber)


 const{name,image,speciality, experience,availableDays}=singledata;
    return (
        <div className='mx-auto w-11/12'>
            <div className='bg-[#d2cbcb] rounded-xl  p-4 mb-4'>
                <h2 className='font-bold text-2xl text-center'>Lawyer's Profile Details</h2>
                <p className='text-center text-[#0F0F0F80] text-lg mb-4'><small>Here are the all details of Lawyer's</small></p>
            </div>
           
 <div className='flex  items-center justify-items-start border-1 rounded-lg p-4 mb-4'>
            <div>
   
               <img className='w-50 h-50 mr-5 rounded-lg' src={image} alt="" />
            
            </div>


            <div>
                
            <p className='text-blue-400 w-30 text-center bg-blue-100 px-2 rounded-xl'><small>{experience}</small></p>
            <h3 className='font-bold text-xl mt-2'>{name}</h3>

           <div className='flex gap-4'>
           <p className='text-[#0F0F0F80]'><small>{speciality}</small></p>
           <p className='text-[#0F0F0F80] mb-2'><small>{licenseNumber}</small></p> <br />
           {
            availableDays.map(days=> <p>{days}</p>)
           }
           </div>

            </div>
            </div>


            <div className='bg-[#fffafa] shadow-lg rounded-md mb-4'>
                <h3 className='text-center font-bold text-2xl mb-4'>Book an Appointment</h3>
                <div className='flex justify-between'>
                    <p className='text-md font-bold'><small>Availability</small></p>
                    <p className='text-md font-bold text-green-400'><small>Lawyer  Available Today</small></p>
                </div>
                <p className='text-md text-center text-amber-400 bg-amber-100 rounded-xl mb-4'><small>Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</small></p>
                
                <Link to={'/mybookings'}><button onClick={notify} className='bg-[#0EA106] cursor-pointer text-white rounded-3xl w-full p-1 mb-4'>Book Appointment Now</button></Link>
                       <ToastContainer />
            </div>
            
            
        </div>
    );
};

export default Personal;