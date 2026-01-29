import axios from "axios";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email, password
    });
    localStorage.setItem("token", res.data.token);
    window.location = "/feedback";
  };

  return (
    <div className="container">
      <h2>Student Login</h2>

      <table>
        <tbody>
          <tr>
            <td>Email</td>
            <td>
              <input onChange={e => setEmail(e.target.value)} />
            </td>
          </tr>
          <tr>
            <td>Password</td>
            <td>
              <input type="password" onChange={e => setPassword(e.target.value)} />
            </td>
          </tr>
        </tbody>
      </table>

      <button onClick={login}>Login</button>

      <div className="link" onClick={() => window.location="/register"}>
        New user? Register
      </div>
    </div>
  );
}
