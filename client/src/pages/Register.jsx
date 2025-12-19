import React, { useState } from "react";
import { TextField, Button, Paper } from "@mui/material";
import api from "../services/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async () => {
    try {
      await api.post("/api/auth/register", {
        ...form,
        role: "user",
      });
      alert("Registration successful. Please login.");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Paper elevation={4} className="w-full max-w-md p-8 rounded-xl">
        {/* HEADER */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Create Account
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Register to explore movies
          </p>
        </div>

        {/* FORM */}
        <div>
          <TextField
            label="Full Name"
            fullWidth
            required
            size="small"
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <TextField
            label="Email Address"
            type="email"
            fullWidth
            required
            size="small"
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            required
            size="small"
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <Button
            fullWidth
            variant="contained"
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
            onClick={handleSubmit}
          >
            Register
          </Button>
        </div>
      </Paper>
    </div>
  );
}
