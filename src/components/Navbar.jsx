import React,{useState} from 'react';
import Logo from '../assets/images/Triplogz new logo.png';
import Navlinks from './Navlinks';
import Hamburger from '../assets/icons/Hamburger.svg';
import Mobilenav from './Mobilenav';
import Closesymbol from '../assets/icons/closesymbol.svg';

const Navbar = ()=>{
    const [isOpen,setOpen] = useState(false);
    return(
        <>
            <div className='w-full flex items-center px-5 justify-between bg-white/70'>
                <div className='flex items-center'>
                    <img src={Logo} alt="Triplogz logo" className='h-[4rem] md:h-[5rem]'/>
                    <p className='font-bold text-2xl md:text-3xl'>Trip<span className='text-[#2273C3]'>logz</span></p>
                </div>
                <Navlinks/>
                <div className='md:flex items-center gap-5 hidden'>
                    <a href="" className='text-[1.1rem] font-medium'>Login</a>
                    <button className='px-4 py-1.5 bg-[#42A7F0] text-white rounded-[7px]'>SignUp</button>
                </div>
                <img className="h-[2rem] md:hidden" src={isOpen?Closesymbol:Hamburger} alt='Hamburger' onClick={()=>{setOpen(!isOpen)}}/>
            </div>
            <Mobilenav displayNav={isOpen}/>
        </>
    )
}

export default Navbar;