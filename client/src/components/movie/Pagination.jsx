import React from "react";
import { Pagination as MuiPagination } from "@mui/material";

export default function Pagination({ page, onChange }) {
  return (
    <MuiPagination
      count={10}
      page={page}
      onChange={onChange}
      shape="rounded"
      size="medium"
      sx={{
        "& .MuiPaginationItem-root": {
          color: "#555",
          borderRadius: "8px",
        },
        "& .Mui-selected": {
          backgroundColor: "#F5C518",
          color: "#000",
          fontWeight: "bold",
        },
        "& .MuiPaginationItem-root:hover": {
          backgroundColor: "#f0f0f0",
        },
      }}
    />
  );
}
