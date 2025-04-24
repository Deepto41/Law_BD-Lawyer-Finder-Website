import React, { Suspense } from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';
import { useLocation } from 'react-router';


const Root = () => {

    const location =useLocation();
   const hideFooter =['/contact%20us'];

   const hideFooterFromContact=hideFooter.includes(location.pathname);
    

   
    return (
        <div>
            <Header></Header>
            <Suspense fallback={<span className="loading loading-bars loading-xl "></span>}>
            <Outlet></Outlet>
            </Suspense>
          {!hideFooterFromContact && <Footer></Footer>}
   
        </div>
    );
};

export default Root;