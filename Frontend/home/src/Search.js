
import React, { useState } from 'react';
import axios from 'axios';

function Search()
{
    const [search, setSearch] = useState('');
    const [services, setServices] = useState([]);

    const handleSearch = async (value) =>
    {
        setSearch(value);

        if (value.trim() === '')
        {
            setServices([]);
            return;
        }

        try
        {
            const res = await axios.get(
                `http://localhost:3500/search/${encodeURIComponent(value)}`
            );

            setServices(res.data);
        }
        catch(err)
        {
            console.log("Search Error:", err);
        }
    };

    return (
        <div>

            <h2>Search Bookings</h2>

            <input
                type="text"
                placeholder="Search Name / Service / Description"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
            />

            <br /><br />

            {services.length > 0 ?

                services.map((service) => (

                    <div key={service._id} className="booking-card">

                        <h3>{service.serviceName}</h3>

                        <p>Name: {service.userName}</p>
                        <p>Contact: {service.contact}</p>
                        <p>Address: {service.address}</p>
                        <p>Description: {service.description}</p>

                    </div>

                ))

                :

                <p>{search ? "No Booking Found" : "Search Your Booking"}</p>

            }

        </div>
    );
}

export default Search;
