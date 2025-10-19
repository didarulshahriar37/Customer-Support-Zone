import React from 'react';

const ResolvedTask = ({ resolved }) => {
    return (
        <div>
            <div className='mt-10 mb-10'>
                <h1 className='text-[#34485A] font-semibold text-2xl mb-2'>Resolved Task</h1>
                {
                    resolved.length === 0 ? <p className='text-[#627382]'>No resolved tasks yet.</p> :
                        resolved.map(resolve => <div className='p-4 bg-white shadow-md rounded-md md:w-[270px] mx-3 md:mx-0 mb-4'>
                            <h3 className='text-black font-semibold mb-4'>{resolve.title}</h3>
                            <div className='text-white font-semibold text-center w-full rounded-xl bg-blue-300 py-3 border-none shadow-none'>Completed</div></div>)
                }

            </div>
        </div>
    );
};

export default ResolvedTask;