import React, { Suspense } from 'react';
import Banner from '../Banner/Banner';
import Animation from '../Animation/Animation';
import Lawyear from '../Lawyear/Lawyear';




const Home = () => {
const fetchdata =fetch('/lawyear.json')
.then(res=>res.json())




    return (
        <div>
        
          <Banner></Banner>
           <Suspense fallback={<span className="loading loading-bars loading-xl justify-center items-centerml lg:ml-150 "></span>}>
           <Lawyear fetchdata={fetchdata} ></Lawyear>
           </Suspense>
           <Animation></Animation>
          
           
        </div>
    );
};

export default Home;