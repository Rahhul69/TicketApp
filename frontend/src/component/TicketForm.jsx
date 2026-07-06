import { useState } from "react";
import axios from "axios";

function TicketForm() {
    const [form, setform] = useState({
        title: '',
        description: '',
        priority: 'medium', 
        createdBy: '', 
    });

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/tickets', form);
            alert("Ticket Created");
            setform({ title: '', description: '', priority: 'medium', createdBy: '' });
            window.dispatchEvent(new Event('ticketCreated'));
        } catch (error) {
            alert('Error creating Ticket');
            console.log(error);
        }
    };

    return (
        <>
            <h1>Ticket Form</h1>
            <form onSubmit={handleSubmit}>
                Title: <input type="text" id="title" name="title" value={form.title} onChange={handleChange} /><br />
                Description: <input type="text" id="description" name="description" value={form.description} onChange={handleChange} /><br />
                Priority: 
                <select name="priority" value={form.priority} onChange={handleChange}>
                    <option value="low">low</option>
                    <option value="medium">medium</option>
                    <option value="high">high</option>
                </select><br />
                Created By: <input type="text" id="createdBy" name="createdBy" value={form.createdBy} onChange={handleChange} /><br />
                <button type="submit">Create ticket</button>
            </form>
        </>
    );
}

export default TicketForm;