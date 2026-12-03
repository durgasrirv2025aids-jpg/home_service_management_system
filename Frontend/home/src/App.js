import React, { useState, useEffect } from 'react';
import './App.css';
import {BrowserRouter,Link,Route,Routes} from 'react-router-dom';
import Home from './Home';
import NewBooking from './New_booking';
import Search from './Search';
import axios from 'axios';
function App()
{
    const API_URL = "http://localhost:3500";
    const [services, setServices] = useState([]);
    const fetchServices = async () =>
    {
        try
        {
            const res = await axios.get(`${API_URL}/services`);
            setServices(res.data);
        }
        catch(err)
        {
            console.log("Fetch Error:", err);
        }
    };
    useEffect(() =>
    {
        fetchServices();
    }, []);
    const addBooking = async (booking) =>
    {
        try
        {
            const res = await axios.post(`${API_URL}/services`, booking);
            await fetchServices();
            return res.data;
        }
        catch(err)
        {
            console.log("Booking Error:", err);
            throw err;
        }
    };
    const updateBooking = async (id, booking) =>
    {
        try
        {
            const res = await axios.put(`${API_URL}/services/${id}`, booking);
            await fetchServices();
            return res.data;
        }
        catch(err)
        {
            console.log("Update Error:", err);
            throw err;
        }
    };
    const deleteBooking = async (id) =>
    {
        try
        {
            await axios.delete(`${API_URL}/services/${id}`);
            await fetchServices();
            alert("Booking Deleted Successfully!");
        }
        catch(err)
        {
            console.log("Delete Error:", err);
            alert("Delete Failed!");
        }
    };
    return (
        <div className="App">
            <h1>Home Service Management System</h1>
            <BrowserRouter>
                <nav>
                    <Link to="/">Home</Link> {" | "}
                    <Link to="/newbooking">New Booking</Link> {" | "}
                    <Link to="/search">Search</Link>
                </nav>
                <Routes>
                    <Route
                        path="/" element={<Home />}
                    />
                    <Route
                        path="/newbooking"
                        element={
                            <NewBooking
                                services={services}
                                addBooking={addBooking}
                                updateBooking={updateBooking}
                                deleteBooking={deleteBooking}
                            />
                        }
                    />
                    <Route
                        path="/search" element={<Search />}
                    />
                </Routes></BrowserRouter>
        </div>
    );
}
export default App;
