import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

/* ---------------- HOME ---------------- */
function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg">
      <motion.div
        className="glass container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="title">FindIt Campus 🔍</h1>
        <p className="subtitle">Lost & Found made simple for students</p>

        <div className="btn-group">
          <button className="btn" onClick={() => navigate("/report")}>
            Report Item
          </button>
          <button className="btn alt" onClick={() => navigate("/view")}>
            View Items
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------- VIEW ---------------- */
function View() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/items/")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="bg">
      <div className="container">
        <h2 className="title">Lost Items Feed</h2>

        {items.length === 0 ? (
          <p className="subtitle">No items found</p>
        ) : (
          items.map((item, index) => (
            <motion.div
              key={index}
              className="card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

/* ---------------- REPORT ---------------- */
function Report() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const submit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/items/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        description: desc,
      }),
    });

    setName("");
    setDesc("");
    alert("Item Reported 🚀");
  };

  return (
    <div className="bg">
      <div className="container glass">
        <h2 className="title">Report Lost Item</h2>

        <form onSubmit={submit}>
          <input
            placeholder="Item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />

          <button className="btn">Submit</button>
        </form>
      </div>
    </div>
  );
}

/* ---------------- APP ---------------- */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/view" element={<View />} />
        <Route path="/report" element={<Report />} />
      </Routes>
    </BrowserRouter>
  );
}