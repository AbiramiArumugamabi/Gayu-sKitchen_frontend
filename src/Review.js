import React, { useState } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([
    { name: "John Doe", review: "Amazing food and excellent service!", rating: 5 },
    { name: "Emma Watson", review: "Loved the desserts. Cozy place!", rating: 4 },
  ]);

  const [form, setForm] = useState({ name: "", review: "", rating: 5 });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.review) {
      setReviews([...reviews, form]);
      setForm({ name: "", review: "", rating: 5 });
    }
  };

  return (
    <section style={{ padding: "50px 20px", background: "#f9f9f9", textAlign: "center" }}>
      <h2 style={{ marginBottom: "30px", color: "#000" }}>Customer Reviews</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          maxWidth: "1000px",
          margin: "auto",
          marginBottom: "40px",
        }}
      >
        {reviews.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ marginBottom: "10px", color: "#000" }}>{item.name}</h3>
            <p style={{ fontStyle: "italic", marginBottom: "10px" }}>
              "{item.review}"
            </p>
            <p style={{ color: "#000" }}>
              {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
            </p>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "600px",
          margin: "auto",
          padding: "20px",
          background: "#fff",
          borderRadius: "10px",
          boxShadow: "0 4px 8px #000",
          textAlign: "left",
        }}
      >
        <h3 style={{ marginBottom: "15px", textAlign: "center" }}>
          Write a Review
        </h3>

        <label>Your Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <label>Your Review:</label>
        <textarea
          name="review"
          value={form.review}
          onChange={handleChange}
          required
          rows="3"
          style={{
            width: "100%",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        ></textarea>

        <label>Rating:</label>
        <select
          name="rating"
          value={form.rating}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        >
          <option value={5}>★★★★★ (5)</option>
          <option value={4}>★★★★☆ (4)</option>
          <option value={3}>★★★☆☆ (3)</option>
          <option value={2}>★★☆☆☆ (2)</option>
          <option value={1}>★☆☆☆☆ (1)</option>
        </select>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#000",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Submit Review
        </button>
      </form>
    </section>
  );
}

export default Reviews;
