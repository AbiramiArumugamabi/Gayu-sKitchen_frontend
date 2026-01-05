import { useEffect, useState } from "react";
import axios from "axios";

function FoodList() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/food")
      .then(res => setFoods(res.data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (foodId) => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    if (!userId || !token) {
      alert("Please login first");
      return;
    }

    axios.post(
      `http://localhost:8080/api/cart/${userId}`,
      { foodId, quantity: 1 },
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(() => alert("Added to cart"))
    .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Food Menu</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {foods.map(food => (
          <div key={food.id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
            <img
              src={food.imageUrl}
              alt={food.name}
              style={{ width: "100%", height: "120px", objectFit: "cover" }}
            />
            <h4>{food.name}</h4>
            <p>₹ {food.price}</p>
            <button onClick={() => addToCart(food.id)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FoodList;
