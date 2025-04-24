import React from 'react';
import { NavLink } from 'react-router';
import './Navber.css'

const Navber = () => {
    const links=<>
   
   <li className='font-medium text-md text-[#0F0F0F70] mr-2'><NavLink  to='/'>Home</NavLink></li>
    <li className='font-medium text-md text-[#0F0F0F70] mr-2'><NavLink to='/mybookings'>My-Bookings</NavLink></li>
    <li className='font-medium text-md text-[#0F0F0F70] mr-2'><NavLink to='/blogs'>Blogs</NavLink></li>
    <li className='font-medium text-md text-[#0F0F0F70] mr-2'><NavLink to='/contact us'>Contact Us</NavLink></li>
   
    </>
    
    return (
        <div>
            <div className="navbar bg-base-100  w-11/12 mx-auto">
  <div className="navbar-start">
    
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <img className='w-10' src="/C002-assets/logo.png" alt="" />
    <h2 className='font-extrabold text-2xl text-[#0F0F0F]'>Law.BD</h2>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn bg-[#0EA106] text-white rounded-3xl">Contact Now</a>
  </div>
</div>
        </div>
    );
};
<a className="btn bg-[#0EA106] text-white rounded-3xl">Contact Now</a>

export default Navber;