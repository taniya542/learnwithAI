import { useState } from "react";
import api from "../services/api";

export default function Forgot() {
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    const res = await api.post("/auth/forgot", { email });
    alert(res.data.msg);
    console.log(res.data.resetLink);
  };

  return (
    <div>
      <h2>Forgot Password</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Send reset link
      </button>
    </div>
  );
}