import calenderImg from '../../assets/calender.png';
import { toast } from 'react-toastify';

const Ticket = ({ ticket, removeTicket, handleAddToTask }) => {
    const { id, title, description, customer, priority, status, createdAt } = ticket;

    const handleRemoveTicket = () => {
        removeTicket(ticket);
        toast(`Task: ${ticket.title} is in Progress!`);
        handleAddToTask(ticket);

        // console.log('add to task, ', ticket);
    }

    return (
        <div onClick={handleRemoveTicket} className='rounded-md bg-white shadow-md text-left mb-4 hover:cursor-pointer'>
            <div className='flex justify-between p-4'>
                <h3 className='text-black font-semibold'>{title}</h3>
                <div className={status === "Open" ? "flex items-center gap-1 bg-[#B9F8CF] px-3 py-1 rounded-3xl" : "flex items-center gap-1 bg-[#F8F3B9] px-3 py-1 rounded-3xl"}>
                    <div className={status === "Open" ? "w-4 h-4 bg-[#02A53B] rounded-3xl" : "w-4 h-4 bg-[#FEBB0C] rounded-3xl"}>

                    </div>
                    <p className={status === "Open" ? "text-sm font-semibold text-[#0B5E06]" : "text-sm font-semibold text-[#9C7700]"}>{status}</p>
                </div>
            </div>
            <div>
                <p className='px-4 text-[#627382] mb-4'>{description}</p>
            </div>
            <div className='px-4 flex justify-between items-center text-sm mb-4'>
                <div className='flex flex-col md:flex-row gap-1 md:gap-4'>
                    <p className='text-[#627382]'>{id}</p>
                    <p className={
                        priority === "HIGH PRIORITY" ? "text-[#F83044] font-semibold" : priority === "MEDIUM PRIORITY" ? "text-[#FEBB0C] font-semibold" : "text-[#02A53B] font-semibold"
                    }>{priority}</p>
                </div>
                <div className='flex flex-col md:flex-row gap-1 md:gap-4'>
                    <p className='text-[#627382]'>{customer}</p>
                    <div className='flex gap-1'>
                        <img src={calenderImg} alt="" />
                        <p className='text-[#627382]'>{createdAt}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Ticket;