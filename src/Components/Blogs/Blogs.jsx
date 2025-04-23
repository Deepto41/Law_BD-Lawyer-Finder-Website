import React from 'react';

const Blogs = () => {
    return (
        <div className='w-11/12 mx-auto'>
           <div>
             <h2 className='font-bold text-2xl text-center mt-4'>Blogs</h2>
            <p className='font-normal text-md text-[#0F0F0F80] mt-3 text-center mb-8'><small>Let's explore some basic concept that will make you a good developer</small></p>
           </div>



           <div className='bg-[#e4e4e4] p-6 rounded-lg mb-6'>
             <h4 className='mb-2 pb-2 border-b-1 border-dashed font-bold text-md'>What is useState and how does it work in React?</h4>
             <p className='text-blue-700'><small>Answer:</small></p>
             <p className='border-b-1 border-dashed pb-2 mb-2 text-md'>useState is a React hook that helps you add state to functional components. It returns a state variable and a function to update it, causing the component to re-render on change.</p>
             <p className='font-semibold text-sm text-[#0F0F0F80]     '><small>Added at 2023-11-12</small></p>
           </div>

           <div className='bg-[#e4e4e4] p-6 rounded-lg mb-6'>
             <h4 className='mb-2 pb-2 border-b-1 border-dashed font-bold text-md'>What is the purpose of useEffect in React?</h4>
             <p className='text-blue-700'><small>Answer:</small></p>
             <p className='border-b-1 border-dashed pb-2 mb-2 text-md'>useeffect is a React hook that runs side effects in functional components like fetching data or updating the DOM. It executes after render and can re-render when specified dependencies change.</p>
             <p className='font-semibold text-sm text-[#0F0F0F80]     '><small>Added at 2023-11-12</small></p>
           </div>

           <div className='bg-[#e4e4e4] p-6 rounded-lg mb-6'>
             <h4 className='mb-2 pb-2 border-b-1 border-dashed font-bold text-md'>What is a custom hook in React and when should you use one?</h4>
             <p className='text-blue-700'><small>Answer:</small></p>
             <p className='border-b-1 border-dashed pb-2 mb-2 text-md'>A custom hook in React is a function that starts with use and lets  reuse stateful logic across components. Use it when need  repeating the same logic in multiple components.</p>
             <p className='font-semibold text-sm text-[#0F0F0F80]    '><small>Added at 2023-11-12</small></p>
           </div>

           <div className='bg-[#e4e4e4] p-6 rounded-lg mb-6'>
             <h4 className='mb-2 pb-2 border-b-1 border-dashed font-bold text-md'>Difference between controlled and uncontrolled components. Which one is better?</h4>
             <p className='text-blue-700'><small>Answer:</small></p>
             <p className='border-b-1 border-dashed pb-2 mb-2 text-md'> Controlled components : Controlled components use React state to manage input values and 
                it is better for validation, real-time updates, and dynamic forms. <br /> <br />
                Uncontrolled components : Uncontrolled components rely on the DOM and refs to manage input and it is simpler and better for basic, static forms.

                </p>
             <p className='font-semibold text-sm text-[#0F0F0F80]     '><small>Added at 2023-11-12</small></p>
           </div>

           <div className='bg-[#e4e4e4] p-6 rounded-lg mb-6'>
             <h4 className='mb-2 pb-2 border-b-1 border-dashed font-bold text-md'>Tell us something about useFormStatus() in React.</h4>
             <p className='text-blue-700'><small>Answer:</small></p>
             <p className='border-b-1 border-dashed pb-2 mb-2 text-md'>useFormStatus() is a React hook used with React Server Components (RSC) for managing form submission state.
             It gives access to pending, data, and error states while a form is submitting.
             
             It is useful for showing loading indicators or disabling buttons during async form actions.</p>
             <p className='font-semibold text-sm text-[#0F0F0F80]     '><small>Added at 2023-11-12</small></p>
           </div>
        </div>
    );
};

export default Blogs;