import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

function Booking() {
  const navigate = useNavigate();
  const location = useLocation();

  // booking data from BookingList (edit mode)
  const editBooking = location.state?.booking;
  const isEditMode = !!editBooking;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bookingDate: "",
    bookingTime: "",
    orderItem: "",
    guests: 1,
    location: "",
    message: ""
  });

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    if (isEditMode) {
      setFormData(editBooking); // ✅ PREFILL
    } else {
      setFormData((prev) => ({
        ...prev,
        email: localStorage.getItem("userEmail")
      }));
    }
  }, [editBooking, isEditMode, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "guests" ? Number(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditMode) {
        await axios.put(
          `http://localhost:8080/api/bookings/${editBooking.id}`,
          formData
        );
        alert("✏️ Booking Updated");
        navigate("/bookingList"); // ✅ FIX
      } else {
        await axios.post(
          "http://localhost:8080/api/bookings/create",
          formData
        );
        alert("✅ Booking Successful");
        navigate("/BookingSuccess"); // ✅ FIX (NO HOME REDIRECT)
      }
    } catch (error) {
      console.error(error);
      alert("❌ Failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">

          <div className="card shadow-lg border-0">
            <div className="card-header bg-dark text-white text-center">
              <h4 className="mb-0">
                {isEditMode ? "✏️ Edit Booking" : "🍽️ Table Booking"}
              </h4>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>

                {/* Name & Email */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                      className="form-control"
                      name="email"
                      value={formData.email}
                      readOnly
                    />
                  </div>
                </div>

                {/* Phone & Guests */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input
                      className="form-control"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Guests</label>
                    <input
                      type="number"
                      min="1"
                      className="form-control"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Date & Time */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Booking Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="bookingDate"
                      value={formData.bookingDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Booking Time</label>
                    <input
                      type="time"
                      className="form-control"
                      name="bookingTime"
                      value={formData.bookingTime}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Order Item */}
                <div className="mb-3">
                  <label className="form-label">Order Item</label>
                  <input
                    className="form-control"
                    name="orderItem"
                    value={formData.orderItem}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Location */}
                <div className="mb-3">
                  <label className="form-label">Location</label>
                  <input
                    className="form-control"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Message */}
                <div className="mb-4">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <div className="text-center">
                  <button className="btn btn-success px-5 py-2">
                    {isEditMode ? "Update Booking" : "Book Now"}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Booking;
