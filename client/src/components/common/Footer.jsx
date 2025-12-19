import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="mt-20"
    >
      <div className="bg-[#121212] text-gray-400 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">
          
          {/* BRAND */}
          <div>
            <span
              className="font-extrabold text-lg px-2 py-1 rounded"
              style={{ backgroundColor: "#F5C518", color: "#000" }}
            >
              CineVault
            </span>
            <p className="text-sm mt-3 text-gray-400">
              Ratings, reviews, and everything movies.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="text-white font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-white transition">
                  Search Movies
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* COPYRIGHT */}
          <div className="text-sm">
            <p>
              © {new Date().getFullYear()} MovieApp
            </p>
            <p className="mt-1 text-gray-500">
              Inspired by IMDb UI
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
