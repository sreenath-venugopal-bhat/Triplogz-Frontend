import React from 'react';

const Mobilenav = (props)=>{
    return(
            <div className={`mt-2 mx-auto left-0 right-0 border border-white/20 font-semibold text-lg w-[96%] flex flex-col items-center gap-2 p-3 absolute bg-white/80 top-[4rem] z-[20] backdrop-blur-md rounded-b-[1rem] shadow-md rounded-tl-[1rem]  transition-all duration-300 ease-in-out
            ${props.displayNav ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-[15%] pointer-events-none'}`}>
                <p className="p-2 ">Features</p>
                <p className="p-2 ">About Us</p>
                <p className="p-2 ">Login</p>
                <p className="p-2 text-[#42A7F0]">SignUp</p>
            </div>
    )
}

export default Mobilenav;