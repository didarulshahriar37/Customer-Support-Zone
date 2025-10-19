import Ticket from '../Ticket/Ticket';
import TaskStatus from '../TaskStatus/TaskStatus';
import { useState } from 'react';
import ResolvedTask from '../ResolvedTask/ResolvedTask';
import ProgressResovled from '../ProgressResolved/ProgressResovled';

const Tickets = ({ removeTicket, tickets }) => {

    const [tasks, setTasks] = useState([]);

    const handleAddToTask = (ticket) => {
        const newTask = [...tasks, ticket];
        setTasks(newTask);
    }

    const removeTask = (task) => {
        const filteredTask = tasks.filter(tsk => tsk.id !== task.id);
        setTasks(filteredTask);
    }

    const [resolved, setResolved] = useState([]);

    const handleAddToResolved = (resolvedTask) => {
        const newResolved = [...resolved, resolvedTask];
        setResolved(newResolved);
    }

    return (
        <div>
            <div>
                <ProgressResovled tasksCount = {tasks.length} resolvedCount = {resolved.length}></ProgressResovled>
            </div>
            <div className='mt-5 flex flex-col md:flex-row text-center md:text-left gap-8'>
                <div className='md:w-[1050px] md:ml-20 px-3 md:px-0'>
                    <div className='text-center md:text-left text-2xl text-[#34485A] font-semibold mb-4'>
                        <h1>Customer Tickets</h1>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 md:gap-5 gap-3'>
                        {
                            tickets.map(ticket => <Ticket ticket={ticket} removeTicket={removeTicket} key={ticket.id} handleAddToTask={handleAddToTask}></Ticket>)
                        }
                    </div>
                </div>
                <div>
                    <TaskStatus tasks={tasks} removeTask={removeTask} handleAddToResolved={handleAddToResolved}></TaskStatus>
                    <ResolvedTask resolved={resolved}></ResolvedTask>
                </div>
            </div>
        </div>
    );
};

export default Tickets;