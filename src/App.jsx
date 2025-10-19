import './App.css'
import { ToastContainer } from 'react-toastify';
import Navbar from './components/Navbar/Navbar';
import ProgressResovled from './components/ProgressResolved/ProgressResovled';
import Footer from './components/Footer/Footer';
import { Suspense, useEffect, useState } from 'react';
import Tickets from './components/Tickets/Tickets';

const ticketsPromise = fetch('tickets.json').then(res => res.json());

function App() {

  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    ticketsPromise.then(ticketsData => {
      setTickets(ticketsData);
    })
  }, []);

  const removeTicket = (ticket) => {
    const filteredTicket = tickets.filter(t => t.id !== ticket.id);
    setTickets(filteredTicket);
  }

  return (
    <>
      <Navbar></Navbar>
      <div className='bg-gray-200'>
        <div className='mt-5 flex flex-col md:flex-row text-center md:text-left gap-8'>
          <div>
            <Tickets tickets={tickets} removeTicket={removeTicket}></Tickets>
          </div>
        </div>
        <Footer></Footer>
      </div>
      <ToastContainer></ToastContainer>
    </>
  )
}

export default App