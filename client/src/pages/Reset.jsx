import { useParams } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";

export default function Reset() {
  const { token } = useParams();
  const [password, setPassword] = useState("");

  const handleReset = async () => {
    await api.post(`/auth/reset/${token}`, {
      password,
    });

    alert("Password updated");
  };

  return (
    <div>
      <h2>Reset Password</h2>

      <input
        placeholder="New password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}