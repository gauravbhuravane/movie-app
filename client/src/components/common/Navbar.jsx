import React from "react";
import { AppBar, Toolbar, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";

export default function Navbar() {
  const { user, logout, authReady } = useAuth();

  if (!authReady) return null;

  const isUser = user?.role === "user";

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "#121212",
        borderBottom: "1px solid #2a2a2a",
      }}
    >
      <Toolbar className="flex justify-between">
        {/* LEFT */}
        <Box className="flex items-center gap-6">
          {/* IMDb Logo Style */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link
              to="/"
              className="no-underline font-extrabold text-xl px-2 py-1 rounded"
              style={{
                backgroundColor: "#F5C518",
                color: "#000",
                letterSpacing: "1px",
              }}
            >
              CineVault
            </Link>
          </motion.div>

          <Link
            to="/search"
            className="text-gray-300 hover:text-white no-underline transition"
          >
            Search
          </Link>
        </Box>

        {/* RIGHT */}
        <Box className="flex items-center gap-4">
          {/* GUEST */}
          {!user && (
            <>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  component={Link}
                  to="/login"
                  sx={{
                    color: "#fff",
                    textTransform: "none",
                  }}
                >
                  Sign In
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  component={Link}
                  to="/register"
                  sx={{
                    backgroundColor: "#F5C518",
                    color: "#000",
                    fontWeight: "bold",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#e6b800",
                    },
                  }}
                >
                  Register
                </Button>
              </motion.div>
            </>
          )}

          {/* USER */}
          {isUser && (
            <>
              <span className="hidden sm:inline text-gray-300">
                Hello, <strong className="text-white">{user.name}</strong>
              </span>

              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  onClick={logout}
                  sx={{
                    color: "#F5C518",
                    textTransform: "none",
                  }}
                >
                  Logout
                </Button>
              </motion.div>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
