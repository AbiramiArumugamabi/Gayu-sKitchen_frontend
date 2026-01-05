import React from "react";
import { useNavigate } from "react-router-dom";

function BookingSuccess() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow-lg border-0 text-center">
            <div className="card-body p-5">

              <h2 className="text-success mb-3">🎉 Booking Successful!</h2>

              <p className="text-muted">
                Thank you for your booking.  
                Your reservation has been successfully submitted.
              </p>

              <div>
                <button
                  className="btn btn-outline-dark"
                  onClick={() => navigate("/Home")}
                >
                  Go Home
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default BookingSuccess;
