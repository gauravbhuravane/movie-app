import React, { useState } from "react";
import toast from "react-hot-toast";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { TextField, Button, Paper } from "@mui/material";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log("Backend URL:", import.meta.env.VITE_BACKEND_URL);
    console.log("Full URL:", `${import.meta.env.VITE_BACKEND_URL}/api/auth/admin/login`);
    
    setLoading(true);

    try {
      const response = await api.post("/api/auth/admin/login", {
        email,
        password,
      });

      const data = response?.data || response;

      if (!data.success) {
        toast.error(data.message || "Login failed");
        return;
      }

      login(data.token);
      toast.success("Admin logged in successfully");
      navigate("/admin");
    } catch (err) {
      const message =
        err?.message ||
        err?.error ||
        err?.data?.message ||
        err?.response?.data?.message ||
        "Invalid admin credentials";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Paper elevation={4} className="w-full max-w-md p-8 rounded-xl">
        {/* HEADER */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Admin Login
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to manage movies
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
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            required
            size="small"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            sx={{
              mt: 3,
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
};

export default AdminLogin;