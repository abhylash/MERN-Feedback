import axios from "axios";
import { useState } from "react";

export default function Feedback() {
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");

  const submit = async () => {
    await axios.post(
      "http://localhost:5000/api/feedback",
      { category, message },
      { headers: { Authorization: localStorage.getItem("token") } }
    );
    alert("Feedback submitted anonymously");
    setMessage("");
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location = "/";
  };

  return (
    <div className="container">
      <h2>Anonymous Feedback</h2>

      <button onClick={logout} style={{ marginBottom: "10px" }}>
        Logout
      </button>

      <table>
        <tbody>
          <tr>
            <td>Category</td>
            <td>
              <input onChange={e => setCategory(e.target.value)} />
            </td>
          </tr>
          <tr>
            <td>Feedback</td>
            <td>
              <textarea rows="4" onChange={e => setMessage(e.target.value)} />
            </td>
          </tr>
        </tbody>
      </table>

      <button onClick={submit}>Submit</button>
    </div>
  );
}
