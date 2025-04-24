import React from 'react';
import { NavLink } from 'react-router';

const Footer = () => {
  
   
   
    return (
   
           <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10 mx-auto w-11/12 flex flex-col justify-center items-center">

         <div className='flex items-center justify-center mr-12'>
         <img className='w-10' src="/C002-assets/logo.png" alt="" />
         <h2 className='font-extrabold text-2xl text-[#FFFFFF]'>Law.BD</h2>
         </div>

         <div className='' >
             <ul className='flex justify-between items-center'>
             <li className='font-medium text-md text-[#FFFFFF] mr-6'><NavLink  to='/'>Home</NavLink></li>
                <li className='font-medium text-md text-[#FFFFFF] mr-6'><NavLink to='/mybookings'>My-Bookings</NavLink></li>
                <li className='font-medium text-md text-[#FFFFFF] mr-6'><NavLink to='/blogs'>Blogs</NavLink></li>
                <li className='font-medium text-md text-[#0FFFFFF] mr-6'><NavLink to='/contact us'>Contact Us</NavLink></li>
             </ul>
            
         </div>
        
         
         <div className='flex justify-between items-center mr-2  '>
            <a href="https://www.facebook.com/share/16DsAGWHhJ/" target='blank'><img className='mr-2 w-6' src="/C002-assets/fb.png" alt="" /></a>

            <a href="https://www.youtube.com/@ProgrammingHeroCommunity" target='blank'><img className='w-6 mr-2' src="/C002-assets/utube.png" alt="" /></a>

            <a href="https://bd.linkedin.com/in/deeptodutta" target='blank'><img className='w-6' src="/C002-assets/Group 1171275148.png" alt="" /></a>
            
         </div>
          
</footer>
        
    );
};

export default Footer;