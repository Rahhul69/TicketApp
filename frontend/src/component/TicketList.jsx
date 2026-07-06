import React, { useState, useEffect } from "react";
import axios from "axios";

function TicketList() {
    const [tickets, setTickets] = useState([]);

    const fetchTickets = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/tickets');
            setTickets(res.data);
        } catch (error) {
            alert("Error Fetching tickets");
            console.log(error);
        }
    };

    const deleteTickets = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/tickets/${id}`);
            setTickets(prevTickets => prevTickets.filter(ticket => ticket._id !== id));
        } catch (error) {
            alert("Error Deleting tickets");
            console.log(error);
        }
    };

    const updateStatus = async (id, newStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/tickets/${id}`, { status: newStatus });
            setTickets(prevTickets => prevTickets.map(ticket => ticket._id === id ? { ...ticket, status: newStatus } : ticket));
        } catch (error) {
            alert("Error Updating tickets");
            console.log(error);
        }
    };

    useEffect(() => {
        fetchTickets();

     
        const handleTicketCreated = () => fetchTickets();
        window.addEventListener('ticketCreated', handleTicketCreated);
        
        return () => window.removeEventListener('ticketCreated', handleTicketCreated);
    }, []);

    return (
        <div className="ticket-list">
            <h2>Tickets</h2>
            {tickets.length === 0 && <p>No Tickets Found</p>}
            {tickets.map((ticket) => (
                <div key={ticket._id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                    <h3>{ticket.title}</h3>
                    <p><b>Description:</b> {ticket.description}</p>
                    <p><b>Priority:</b> {ticket.priority}</p>
                    <p><b>Status:</b> {' '}
                        <span className={`status-badge ${
                            ticket.status === 'Open' ? 'status-open'
                            : ticket.status === 'In progress' ? 'status-in-progress' 
                            : 'status-resolved'}`}>
                            {ticket.status}
                        </span>
                    </p>
                    <p><b>Created By:</b> {ticket.createdBy}</p> {}
                    <p><b>Created At:</b> {ticket.createdAt ? new Date(ticket.createdAt).toLocaleTimeString() : 'N/A'}</p>
                    <div>
                        <button onClick={() => updateStatus(ticket._id, 'In progress')}>In Progress</button>
                        <button onClick={() => updateStatus(ticket._id, 'Resolved')}>Resolved</button>
                        <button onClick={() => deleteTickets(ticket._id)}>Delete</button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default TicketList;