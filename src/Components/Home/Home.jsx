import React, { Suspense } from 'react';
import Banner from '../Banner/Banner';
import Animation from '../Animation/Animation';
import Lawyear from '../Lawyear/Lawyear';



const Home = () => {
    return (
        <div>
        
          <Banner></Banner>
           <Suspense fallback={<span className="loading loading-bars loading-xl "></span>}>
           <Lawyear ></Lawyear>
           </Suspense>
           <Animation></Animation>
           
        </div>
    );
};

export default Home;