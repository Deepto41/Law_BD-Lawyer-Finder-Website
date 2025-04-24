import React from 'react';
import CountUp from 'react-countup';

const Animation = () => {
    return (
        <div className='w-11/12 mx-auto mt-20 mb-10'>
         
         <div>
             <h2 className='font-extrabold text-4xl text-center mb-4'>We Provide Best Law Services</h2>
         <p className='text-center font-regular text-lg text-[#0F0F0F90] mb-6'><small>Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience. </small></p>
         </div>
           
           <div className='grid lg:grid-cols-4 gap-3 grid-cols-1  md:grid-cols-2'>

            
                <div className='bg-[#0F0F0F20] rounded-lg p-6 flex flex-col gap-2'>

                    <div><img src="/C002-assets/success-doctor.png" alt="" /></div>

                  <div>  <div className='text-4xl font-bold'>  <CountUp className=''
  start={0}
  end={199}
  delay={0.5}
  duration={2}
  suffix="+"
  enableScrollSpy
  scrollSpyOnce
></CountUp></div></div>
<div><p className='text-[#0F0F0F80] text-regular]'><small>Total Lawyer</small></p></div>

                </div>
           


          
                <div className='bg-[#0F0F0F20] rounded-lg p-6 flex flex-col gap-2'>
                    <div><img src="/C002-assets/success-review.png" alt="" /></div>
                  <div className='text-4xl font-bold'>  <CountUp className=''
  start={0}
  end={467}
  delay={0.5}
  duration={2}
  suffix="+"
  enableScrollSpy
  scrollSpyOnce
></CountUp></div>
<div><p className='text-[#0F0F0F80] text-regular]'><small>Total Reviews</small></p></div>

                </div>
            



            
                <div className='bg-[#0F0F0F20] rounded-lg p-6 flex flex-col gap-2'>
                    <div><img src="/C002-assets/icons8-judge-hammer-96 1.png" alt="" /></div>
                  <div>   <div className='text-4xl font-bold'>  <CountUp className=''
  start={0}
  end={1900}
  delay={0.5}
  duration={2}
  suffix="+"
  enableScrollSpy
  scrollSpyOnce
></CountUp></div>
</div>
<div><p className='text-[#0F0F0F80] text-regular]'><small>Cases Initiated</small></p></div>

                </div>
           



            
                <div className='bg-[#0F0F0F20] rounded-lg p-6 flex flex-col gap-2'>
                    <div><img src="/C002-assets/success-staffs.png" alt="" /></div>
                  <div>   <div className='text-4xl font-bold'>  <CountUp className=''
  start={0}
  end={300}
  delay={0.5}
  duration={2}
  suffix="+"
  enableScrollSpy
  scrollSpyOnce
></CountUp></div></div>
<div><p className='text-[#0F0F0F80] text-regular]'><small>Total Stuffs</small></p></div>

                </div>
            

           

            

            </div>

            
            
        </div>
    );
};

export default Animation;
