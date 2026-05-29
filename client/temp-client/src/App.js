import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>QDC Orders Dashboard</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px",
            borderRadius: "8px",
            textAlign: "left",
          }}
        >
          <h2>Order ID: {order.id}</h2>
          <p><b>Customer:</b> {order.customerName}</p>

          <h3>Garments:</h3>
          <ul>
            {order.garments.map((g) => (
              <li key={g.id}>
                {g.description} — <b>{g.status}</b>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default App;