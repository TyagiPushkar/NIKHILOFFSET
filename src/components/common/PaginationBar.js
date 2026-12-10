import React from "react";
import {
  Box,
  IconButton,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import {
  FirstPage as FirstPageIcon,
  LastPage as LastPageIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from "@mui/icons-material";

function PaginationBar({
  page = 0, // 0-based
  totalPages,
  totalRecords = 0,
  rowsPerPage = 15,
  onPageChange,
  onRowsPerPageChange,
  rowsPerPageOptions = [10, 15, 25, 50],
  loading = false,
}) {
  const computedTotalPages =
    totalPages !== undefined
      ? totalPages
      : Math.ceil((totalRecords || 0) / Math.max(1, rowsPerPage || 15));
  const safeTotalPages = Math.max(1, computedTotalPages || 1);
  const start = totalRecords === 0 ? 0 : page * rowsPerPage + 1;
  const end = Math.min((page + 1) * rowsPerPage, totalRecords);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(0, page - Math.floor(maxVisible / 2));
    let endPage = Math.min(safeTotalPages - 1, startPage + maxVisible - 1);
    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(0, endPage - maxVisible + 1);
    }
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1.5,
        mt: 2,
        px: 2,
        py: 1.5,
        bgcolor: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: 2.5,
        boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap">
        {loading ? (
          <Skeleton variant="text" width={170} height={22} animation="wave" />
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            Showing <strong>{start}</strong>–<strong>{end}</strong> of{" "}
            <strong>{totalRecords}</strong> records
          </Typography>
        )}

        {onRowsPerPageChange && (
          <Stack direction="row" alignItems="center" spacing={0.8}>
            <Typography variant="caption" color="text.secondary">
              Rows:
            </Typography>
            <Select
              size="small"
              value={rowsPerPage}
              disabled={loading}
              onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
              sx={{ fontSize: "0.82rem", height: 32 }}
            >
              {rowsPerPageOptions.map((opt) => (
                <MenuItem key={opt} value={opt}>
                  {opt}
                </MenuItem>
              ))}
            </Select>
          </Stack>
        )}
      </Stack>

      <Stack direction="row" alignItems="center" spacing={0.5} flexWrap="wrap">
        <IconButton
          size="small"
          disabled={loading || page <= 0}
          onClick={() => onPageChange(0)}
          aria-label="First page"
        >
          <FirstPageIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          disabled={loading || page <= 0}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeftIcon fontSize="small" />
        </IconButton>

        {getPageNumbers().map((p) => {
          const isActive = p === page;
          return (
            <Box
              key={p}
              component="button"
              type="button"
              disabled={loading}
              onClick={() => onPageChange(p)}
              sx={{
                minWidth: 32,
                height: 32,
                px: 1,
                border: "1px solid",
                borderColor: isActive ? "#344C7D" : "#E2E8F0",
                borderRadius: 1.5,
                bgcolor: isActive ? "#344C7D" : "#FFFFFF",
                color: isActive ? "#FFFFFF" : "#334155",
                fontWeight: isActive ? 700 : 500,
                fontSize: "0.82rem",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.6 : 1,
                transition: "all 0.15s ease",
                "&:hover": {
                  bgcolor: isActive ? "#233559" : "#F1F5F9",
                },
              }}
            >
              {p + 1}
            </Box>
          );
        })}

        <IconButton
          size="small"
          disabled={loading || page >= safeTotalPages - 1}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRightIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          disabled={loading || page >= safeTotalPages - 1}
          onClick={() => onPageChange(safeTotalPages - 1)}
          aria-label="Last page"
        >
          <LastPageIcon fontSize="small" />
        </IconButton>
      </Stack>
    </Box>
  );
}

export default PaginationBar;
