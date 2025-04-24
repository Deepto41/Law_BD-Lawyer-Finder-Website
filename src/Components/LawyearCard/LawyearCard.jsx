import React, { useEffect, useState } from 'react';
import Singlecard from '../Singlecard/Singlecard';

const LawyearCard = ({lawyeardata}) => {
  

const [lawyearCard,setLawyearcard]=useState([]);
const [showall,setShowall]=useState(false);

useEffect( ()=>{
if(showall){
    setLawyearcard(lawyeardata)
} else{
    setLawyearcard(lawyeardata.slice(0,6))
}

}, [lawyeardata,showall])

    return (

         
        <div>
        <div className='grid lg:grid-cols-2 grid-cols-1'>
   
   {
    lawyearCard.map(singlecard=><Singlecard key={singlecard.name} singlecard={singlecard}></Singlecard>)
       }
   

        </div>
        <button className='btn bg-[#0EA106] text-white rounded-3xl lg:ml-140 md:ml-60 ml-40' onClick={()=>setShowall(!showall)}>Show All Lawyer</button>
        </div>
    );
}; 

export default LawyearCard;