import React from "react";
import { CircularProgress } from "@mui/material";
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="flex flex-col justify-center items-center h-64">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <CircularProgress
          size={50}
          thickness={4}
          sx={{ color: "#F5C518" }} // CineVault accent
        />
      </motion.div>

      <motion.p
        className="mt-4 text-sm text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Loading content...
      </motion.p>
    </div>
  );
}
