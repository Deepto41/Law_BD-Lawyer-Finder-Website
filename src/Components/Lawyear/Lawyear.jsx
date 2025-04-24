

import { use } from "react";
import LawyearCard from "../LawyearCard/LawyearCard";




const Lawyear = ({fetchdata}) => {

 const lawyeardata =use(fetchdata);
  
;

  
    return (

        <div className='mx-auto w-11/12 mt-10 mb-4'>

            <div className='text-center mb-8'>
                <h1 className=' font-bold text-4xl'>Our Best Lawyers</h1>
                <p className='font-normal  text-[#0F0F0F80] mt-3 mb-16 text-lg'><small>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine <br /> checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</small></p>  

         

             </div>

             <div className="">
               <LawyearCard lawyeardata={lawyeardata}></LawyearCard>
             </div>
         

           
        </div>
    );
};

export default Lawyear;
