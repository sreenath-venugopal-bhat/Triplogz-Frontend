import React from 'react';

const Homefeature = (props)=>{
    return(
        <div className="bg-[#FBFCFC] rounded-[15px] p-5 flex flex-col items-start w-[18rem] gap-[.5rem] border border-[#dfe1e2] cursor-pointer hover:scale-103 hover:shadow-md transition-all duration-600 ease-in-out">
            <img src={props.imgurl} alt="" className="h-[2rem]"/>
            <h3 className='font-semibold text-[1.1rem]'>{props.title}</h3>
            <p className="text-[#728195]">{props.description}</p>
        </div>
    )
}

export default Homefeature