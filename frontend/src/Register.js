import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // State for error messages

  const navigate = useNavigate(); // Initialize useNavigate

  const register = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        username, email, password
      });
      navigate("/"); // Navigate to the home page
    } catch (err) {
      setError("Registration failed. Please try again."); // Set error message
    }
  };

  return (
    <div className="container">
      <h2>Student Registration</h2>

      {error && <p style={{ color: "red" }}>{error}</p>} {/* Display error message */}

      <table>
        <tbody>
          <tr>
            <td>Username</td>
            <td><input onChange={e => setUsername(e.target.value)} /></td>
          </tr>
          <tr>
            <td>Email</td>
            <td><input onChange={e => setEmail(e.target.value)} /></td>
          </tr>
          <tr>
            <td>Password</td>
            <td><input type="password" onChange={e => setPassword(e.target.value)} /></td>
          </tr>
        </tbody>
      </table>

      <button onClick={register}>Register</button>
    </div>
  );
}
