import React from 'react';

import {
  createBrowserRouter,

} from "react-router";
import Root from '../Root/Root';
import Errorelement from '../Errorelement/Errorelement';
import Home from '../Home/Home';
import MyBookings from '../My-Bookings/MyBookings';
import Blogs from '../Blogs/Blogs';
import Contact from '../Contact/Contact';
import Personal from '../Personal/Personal';





export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
   
    errorElement: <Errorelement></Errorelement>,
    children:[
        {
            index:true,
            path: '/',
            Component: Home,
            
        },
        {
         path:'mybookings',
         loader:()=> fetch('/lawyear.json'),
         Component: MyBookings,
         HydrateFallback:<span className="loading loading-bars loading-xl justify-center items-centerml lg:ml-150 "></span>
         
        },
        {
            path:'blogs',
            Component:Blogs,
        },
        {
            path: 'contact us',
            errorElement:<Contact></Contact>,
          Component: Contact,

        },
        {
          path:'personal/details/:licenseNumber',
          loader: ()=> fetch('/lawyear.json'),
         HydrateFallback:<span className="loading loading-bars loading-xl justify-center items-centerml lg:ml-150 "></span>,
          Component: Personal,
         
        }
       
    ]
  },
]);
