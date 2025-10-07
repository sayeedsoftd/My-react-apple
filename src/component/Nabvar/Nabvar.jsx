import React from 'react';
import logo from '../../assets/images.png'

const Nabvar = () => {
    return (
        <div className='flex justify-between items-center p-5 bg-gray-200'>
            <div>
                <h1 className='text-amber-950'>Abu Sayeed</h1>

            </div>
            <div className='flex gap-5 text-black'>
                <h2>Contract</h2>
                <h2>Email</h2> 
                <h2>Location</h2>
                <h2>Office</h2>
            </div>
            <div>
                <img className='w-8 h-8' src={logo} alt="" />
            </div>
        </div>
    );
};

export default Nabvar;