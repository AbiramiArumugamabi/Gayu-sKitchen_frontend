import React from "react";
import AddService from "./AddService";
import BookingList from "./BookingList";

function AdminDashboard() {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      
      {/* LEFT SIDE – ADD SERVICE */}
      <div
        style={{
          width: "40%",
          borderRight: "2px solid #ddd",
          padding: "20px",
          overflowY: "auto",
        }}
      >
        <AddService />
      </div>

      {/* RIGHT SIDE – BOOKING LIST (SMALLER + SAFE) */}
      <div
        style={{
          width: "62%",
          padding: "10px",
          overflowX: "auto",
        }}
      >
        <div style={{ transform: "scale(0.9)", transformOrigin: "top left" }}>
          <BookingList />
        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;
