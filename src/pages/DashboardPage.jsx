import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function DashboardPage() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [sortField, setSortField] = useState("name"); // name or company
  const [sortOrder, setSortOrder] = useState("asc"); // asc or desc

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // SEARCH
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // SORT
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const fieldA = sortField === "name" ? a.name : a.company.name;
    const fieldB = sortField === "name" ? b.name : b.company.name;

    return sortOrder === "asc"
      ? fieldA.localeCompare(fieldB)
      : fieldB.localeCompare(fieldA);
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Dashboard</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search by name or email"
        onChange={e => setSearchTerm(e.target.value)}
        style={{ padding: "5px", marginBottom: "10px", width: "250px" }}
      />

      <br />

      {/* SORT BUTTONS */}
      <button onClick={() => setSortField("name")}>
        Sort by Name
      </button>

      <button onClick={() => setSortField("company")} style={{ marginLeft: "10px" }}>
        Sort by Company
      </button>

      <button
        onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
        style={{ marginLeft: "10px" }}
      >
        Order: {sortOrder}
      </button>

      {/* TABLE */}
      <table border="1" cellPadding="5" cellSpacing="0" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
          </tr>
        </thead>

        <tbody>
          {sortedUsers.map(user => (
            <tr
              key={user.id}
              onClick={() => navigate(`/user/${user.id}`)}
              style={{ cursor: "pointer" }}
            >
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DashboardPage;