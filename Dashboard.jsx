Dashboard.jsx
import React, { useState, useEffect } from "react";

const initialData = [
  { id: 1, category: "Sales", region: "North", value: 500, month: "Jan" },
  { id: 2, category: "Sales", region: "South", value: 300, month: "Feb" },
  { id: 3, category: "Marketing", region: "North", value: 200, month: "Jan" },
  { id: 4, category: "Marketing", region: "South", value: 400, month: "Feb" }
];

function Dashboard() {
  const [data, setData] = useState(initialData);
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [role, setRole] = useState("User");
  const [darkMode, setDarkMode] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [alert, setAlert] = useState("");

  const filteredData = data.filter((item) => {
    return (
      (category === "All" || item.category === category) &&
      (region === "All" || item.region === region)
    );
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) =>
        prev.map((item) => ({
          ...item,
          value: item.value + Math.floor(Math.random() * 50)
        }))
      );
      setAlert("Data Updated!");
      setTimeout(() => setAlert(""), 2000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const janTotal = data
    .filter((d) => d.month === "Jan")
    .reduce((sum, d) => sum + d.value, 0);

  const febTotal = data
    .filter((d) => d.month === "Feb")
    .reduce((sum, d) => sum + d.value, 0);

  return (
    <div className={darkMode ? "dark container" : "container"}>
      <h2>Dashboard</h2>

      <div className="top-bar">
        <select onChange={(e) => setRole(e.target.value)}>
          <option>User</option>
          <option>Admin</option>
        </select>

        <button onClick={() => setDarkMode(!darkMode)}>
          Toggle Mode
        </button>
      </div>

      <div className="filters">
        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option>Sales</option>
          <option>Marketing</option>
        </select>

        <select onChange={(e) => setRegion(e.target.value)}>
          <option value="All">All Regions</option>
          <option>North</option>
          <option>South</option>
        </select>
      </div>

      {alert && <div className="alert">{alert}</div>}

      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Region</th>
            <th>Value</th>
            {role === "Admin" && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id} onClick={() => setSelectedItem(item)}>
              <td>{item.category}</td>
              <td>{item.region}</td>
              <td>{item.value}</td>
              {role === "Admin" && <td>Edit</td>}
            </tr>
          ))}
        </tbody>
      </table>

      {selectedItem && (
        <div className="details">
          <h3>Details</h3>
          <p>{selectedItem.category}</p>
          <p>{selectedItem.region}</p>
          <p>{selectedItem.value}</p>
        </div>
      )}

      <div className="comparison">
        <h3>Comparison</h3>
        <p>January: {janTotal}</p>
        <p>February: {febTotal}</p>
      </div>
    </div>
  );
}

export default Dashboard;