import React from 'react';

const Banner = () => {
    return (
        <div className='w-11/12 mx-auto'>
           <div className='bg-[url("/C002-assets/banner-img-1.png")] bg-cover bg-center rounded-lg text-center justify-center items-center p-48 max-w-screen'>
           <h1 className='font-bold text-4xl text-white mb-12'>It avoids subjective claims or <br /> exaggeration that might raise red <br /> flags legally</h1>
           <p className='text-[#FFFFFF80] mb-20 font-regular text-sm'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
           </div>
        </div>
    );       
};

export default Banner;