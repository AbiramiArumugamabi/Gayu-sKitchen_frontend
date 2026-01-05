import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BookingList() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Delete this booking?")) return;

    axios
      .delete(`http://localhost:8080/api/bookings/${id}`)
      .then(() => {
        setBookings(bookings.filter((b) => b.id !== id));
      });
  };

  const handleEdit = (booking) => {
    // ✅ PASS FULL OBJECT
    navigate("/booking", { state: { booking } });
  };

  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4">📋 Booking List</h3>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Date</th>
            <th>Guests</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.name}</td>
              <td>{b.email}</td>
              <td>{b.bookingDate}</td>
              <td>{b.guests}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(b)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(b.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookingList;
