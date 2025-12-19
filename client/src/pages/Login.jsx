import React, { useState } from "react";
import { TextField, Button, Paper } from "@mui/material";
import toast from "react-hot-toast";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await api.post("/api/auth/login", {
        email,
        password,
      });

      login(data.token);
      toast.success("Login successful");
      navigate("/");
    } catch (error) {
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Paper elevation={4} className="w-full max-w-md p-8 rounded-xl">
        {/* HEADER */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            User Login
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to explore movies
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <TextField
            label="Email Address"
            type="email"
            fullWidth
            required
            size="small"
            margin="normal"   // ✅ spacing
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            required
            size="small"
            margin="normal"   // ✅ spacing
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            sx={{
              mt: 3,           // ✅ gap from inputs
              backgroundColor: "#F5C518",
              color: "#000",
              fontWeight: "bold",
              py: 1.2,
              "&:hover": {
                backgroundColor: "#e6b800",
              },
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>
      </Paper>
    </div>
  );
}
