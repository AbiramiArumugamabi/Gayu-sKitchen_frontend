import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// Components
import Navbar from "./Navbar";

// Pages
import Home from "./Home";
import About from "./About";
import Service from "./Service";
import Booking from "./Booking";
import Gallery from "./Gallery";
import Review from "./Review";
import Contact from "./Contact";
import Landing from "./Landing";
import Register from "./Register";
import Login from "./Login"; 
import BookingList from "./BookingList";
import Userlogin from "./Userlogin";
import AddService from "./AddService";
import AdminDashboard from "./AdminDashboard";
import BookingSuccess from "./BookingSuccess";




function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/review" element={<Review />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/" element={<Landing />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Userlogin" element={<Userlogin/>} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/bookinglist" element={<BookingList />} />
        <Route path="/AddService" element={<AddService/>}/>
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/BookingSuccess" element={<BookingSuccess />} />


      

      </Routes>
      <Service/>
      <About/>
      <Gallery/>
      <Review/>
      <Contact/>
    </Router>
  );
}

export default App;
