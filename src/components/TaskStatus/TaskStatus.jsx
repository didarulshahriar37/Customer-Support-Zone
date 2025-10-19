import ResolvedTask from '../ResolvedTask/ResolvedTask';
import { toast } from 'react-toastify';

const TaskStatus = ({ tasks, removeTask, handleAddToResolved }) => {

    const handleRemoveTask = (task) => {
        removeTask(task);
        toast(`Task: ${task.title} is resolved !`);
        handleAddToResolved(task);
    }

    return (
        <div>
            <div>
                <div className=''>
                    <h1 className='text-[#34485A] font-semibold text-2xl mb-4'>Task Status</h1>
                </div>

                {
                    tasks.length === 0 ? <p className='text-[#627382]'>Select a ticket to add to Task Status</p> :
                        tasks.map(task => <div className='p-4 bg-white shadow-md rounded-md md:w-[270px] mx-3 md:mx-0 mb-4'>
                            <h3 className='text-black font-semibold mb-4'>{task.title}</h3>
                            <button onClick={() => handleRemoveTask(task)} className='btn text-white text-center w-full bg-[#02A53B] py-3 border-none shadow-none'>Complete</button>
                        </div>)
                }
            </div>
        </div>
    );
};

export default TaskStatus;