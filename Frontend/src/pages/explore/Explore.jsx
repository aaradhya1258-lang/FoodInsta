import React, { useEffect, useState } from "react";
import api from "../../api";
import "../../styles/upgrade.css";
import { Link } from "react-router-dom";

export default function Explore() {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const load = async () => {
    try {
      const [f, c] = await Promise.all([
        api.get("/food", { params: { search, category } }),
        api.get("/food/categories"),
      ]);

      setFoods(f.data.foodItems || []);
      setCategories(c.data.categories || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    load();
  }, [search, category]);

  return (
    <div className="upgrade-page">
      {/* Header */}
      <div className="upgrade-head">
        <h1>Explore Food</h1>
        <input
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search food or category..."
        />
      </div>

      {/* Category Chips */}
      <div className="chips">
        {categories.map((c) => (
          <button
            key={c}
            className={category === c ? "selected" : ""}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Food Grid */}
      <div className="food-grid">
        {foods.map((f) => (
          <div className="food-card" key={f._id}>
            <video src={f.video} muted loop autoPlay playsInline />
            <div>
              <h3>{f.name}</h3>
              <p>{f.foodPartner?.name}</p>
              <b>₹{f.price}</b>
              <Link to={`/food-partner/${f.foodPartner?._id}`}>
                Visit store
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
