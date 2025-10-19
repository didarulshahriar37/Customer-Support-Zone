import React from 'react';
import vectorImg1 from '../../assets/vector1.png';

const ProgressResovled = ({tasksCount, resolvedCount}) => {
    return (
        <div className='md:ml-7 p-7 md:flex md:justify-between md:gap-4 md:p-20 md:w-[1440px]'>
            <div className='md:w-[710px] p-2 md:p-10 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-center text-white mb-6 md:mb-0 relative rounded-2xl'>
                <img src={vectorImg1} className='md:h-[305px] h-[210px] md:w-[300px] w-[150px] absolute left-0 top-0' alt="" />
                <div className='py-12 md:py-16'>
                    <h1 className='text-2xl mb-4'>In-Progress</h1>
                    <span className='text-5xl font-bold'>{tasksCount}</span>
                </div>
                <img src={vectorImg1} className='md:h-[305px] h-[210px] md:w-[300px] w-[150px] absolute right-0 transform rotate-y-180 top-0' alt="" />
            </div>
            <div className='md:w-[640px] p-2 md:p-6 bg-gradient-to-r from-[#54CF68] to-[#00827A] text-center text-white relative rounded-2xl'>
                <img src={vectorImg1} className='md:h-[305px] h-[210px] md:w-[300px] w-[150px] absolute left-0 top-0' alt="" />
                <div className='py-12 md:py-16 md:w-[600px]'>
                    <h1 className='text-2xl mb-4 md:mt-4'>Resolved</h1>
                    <span className='text-5xl font-bold'>{resolvedCount}</span>
                </div>
                <img src={vectorImg1} className='md:h-[305px] h-[210px] md:w-[300px] w-[150px] absolute right-0 transform rotate-y-180 top-0' alt="" />
            </div>
        </div>
    );
};

export default ProgressResovled;