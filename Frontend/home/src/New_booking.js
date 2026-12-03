
import React, { useState } from 'react';

function New_booking({ services, addBooking, updateBooking, deleteBooking })
{
    const [userName, setUserName] = useState('');
    const [serviceName, setServiceName] = useState('');
    const [contact, setContact] = useState('');
    const [address, setAddress] = useState('');
    const [description, setDescription] = useState('');

    const [editId, setEditId] = useState(null);

    const handleSubmit = async (e) =>
    {
        e.preventDefault();

        const booking = {
            userName,
            serviceName,
            contact,
            address,
            description
        };

        try
        {
            if (editId)
            {
                await updateBooking(editId, booking);
                alert("Booking Updated Successfully!");
                setEditId(null);
            }
            else
            {
                await addBooking(booking);
                alert("Booking Added Successfully!");
            }

            setUserName('');
            setServiceName('');
            setContact('');
            setAddress('');
            setDescription('');
        }
        catch(err)
        {
            alert("Operation Failed!");
        }
    };

    const handleEdit = (booking) =>
    {
        setEditId(booking._id);
        setUserName(booking.userName);
        setServiceName(booking.serviceName);
        setContact(booking.contact);
        setAddress(booking.address);
        setDescription(booking.description);
    };

    const handleCancel = () =>
    {
        setEditId(null);
        setUserName('');
        setServiceName('');
        setContact('');
        setAddress('');
        setDescription('');
    };

    return (
        <div>

            <h2>{editId ? "Update Booking" : "New Booking"}</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                />

                <br /><br />

                <select
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    required
                >
                    <option value="">Select Service</option>
                    <option value="Plumbing">Plumbing</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Cleaning">Cleaning</option>
                </select>

                <br /><br />

                <input
                    type="text"
                    placeholder="Enter Contact Number"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Enter Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                />

                <br /><br />

                <textarea
                    placeholder="Enter Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">
                    {editId ? "Update Booking" : "Book Now"}
                </button>

                {editId && (
                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>
                )}

            </form>

            <hr />

            <h2>My Bookings</h2>

            {services.length === 0 && <p>No Bookings Found</p>}

            {services.map((booking) => (

                <div key={booking._id} className="booking-card">

                    <h3>{booking.serviceName}</h3>

                    <p>Name: {booking.userName}</p>
                    <p>Contact: {booking.contact}</p>
                    <p>Address: {booking.address}</p>
                    <p>Description: {booking.description}</p>

                    <button onClick={() => handleEdit(booking)}>
                        Edit
                    </button>

                    <button onClick={() =>
                    {
                        if (window.confirm("Delete this booking?"))
                        {
                            deleteBooking(booking._id);
                        }
                    }}>
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );
}

export default New_booking;
