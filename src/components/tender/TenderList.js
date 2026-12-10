import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Typography,
  Paper,
  Alert,
  CircularProgress,
} from "@mui/material";
import {
  Search as SearchIcon,
  Close as CloseIcon,
  Add as AddIcon,
} from "@mui/icons-material";
import "./TenderList.css";
import { menuApi } from "../../routes/menu/menuApi";
import { taskApi } from "../../routes/task/taskApi";
import PaginationBar from "../common/PaginationBar";

function TenderList() {
  const [records, setRecords] = useState([]);
  const [taskStatus, setTaskStatus] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const navigate = useNavigate();

  const processTaskData = (taskData) => {
    const statusMap = {};
    (taskData || []).forEach((task) => {
      const { activityId, status, milestone, update_date } = task;
      if (
        !statusMap[activityId] ||
        new Date(update_date) > new Date(statusMap[activityId].update_date)
      ) {
        statusMap[activityId] = { status, milestone, update_date };
      }
    });
    return statusMap;
  };

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const tempResponse = await menuApi.getTemp({
        menuId: 1,
        page: page + 1,
        limit: rowsPerPage,
        search: searchTerm,
      });

      if (tempResponse.data.success) {
        const list = tempResponse.data.data || [];
        setRecords(list);
        if (tempResponse.data.pagination) {
          setTotalPages(tempResponse.data.pagination.totalPages || 1);
          setTotalRecords(tempResponse.data.pagination.total || list.length);
        } else {
          setTotalPages(Math.max(1, Math.ceil(list.length / rowsPerPage)));
          setTotalRecords(list.length);
        }

        const activityIds = list.map((r) => r.ActivityId).filter(Boolean);
        if (activityIds.length > 0) {
          try {
            const taskResponse = await taskApi.getTask({ activityIds });
            if (taskResponse.data.success) {
              setTaskStatus(processTaskData(taskResponse.data.data));
            } else {
              setTaskStatus({});
            }
          } catch (taskErr) {
            console.warn("Task fetch warning:", taskErr);
          }
        } else {
          setTaskStatus({});
        }
      } else {
        setRecords([]);
        setTotalPages(1);
        setTotalRecords(0);
        setError(tempResponse.data.message || "No records found.");
      }
    } catch (err) {
      setError("Failed to fetch data.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, searchTerm]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchData]);

  const getStatusDisplay = (record) => {
    const taskInfo = taskStatus[record.ActivityId];

    if (!taskInfo) {
      return { text: "Not Started", className: "status-not-started" };
    }

    const { status, milestone } = taskInfo;

    switch (status) {
      case "Complete":
        return { text: `Completed`, className: "status-complete" };
      case "Pending":
        return { text: `WIP - ${milestone}`, className: "status-pending" };
      case "Hold":
        return { text: `On Hold - ${milestone}`, className: "status-hold" };
      default:
        return {
          text: `In Progress - ${milestone}`,
          className: "status-pending",
        };
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  if (loading && records.length === 0) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 300,
          gap: 1.5,
        }}
      >
        <CircularProgress color="primary" />
        <Typography variant="body2" color="text.secondary">
          Loading job cards...
        </Typography>
      </Box>
    );
  }

  return (
    <Box className="tender-list-container" sx={{ p: { xs: 1.5, sm: 2.5 } }}>
      <Paper
        elevation={1}
        sx={{
          p: { xs: 1.5, sm: 2 },
          mb: 2,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#0F172A" }}>
            Job Card List
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Manage and track all active job cards
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
            gap: 1.5,
          }}
        >
          <TextField
            size="small"
            placeholder="Search job cards..."
            value={searchTerm}
            onChange={handleSearch}
            sx={{ minWidth: { sm: 240 } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
              endAdornment: searchTerm ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => {
                      setSearchTerm("");
                      setPage(0);
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            }}
          />

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate("/create-job-card")}
            sx={{ bgcolor: "#344C7D", whiteSpace: "nowrap" }}
          >
            New Job Card
          </Button>
        </Box>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <div className="table-container">
        <table className="tender-table">
          <thead>
            <tr>
              <th>Job Name</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.length > 0 ? (
              records.map((record) => {
                const nameEntry = record.chkData?.find(
                  (chk) => chk.ChkId === "5"
                );
                const statusInfo = getStatusDisplay(record);

                return (
                  <tr
                    style={{ cursor: "pointer" }}
                    key={record.ID || record.ActivityId}
                    onClick={() =>
                      navigate(`/tender/view/${record.ActivityId}`, {
                        state: { tempId: record.TempId },
                      })
                    }
                  >
                    <td>{nameEntry?.Value || "-"}</td>
                    <td>
                      <span className={`status-badge ${statusInfo.className}`}>
                        {statusInfo.text}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="2" className="no-records">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <PaginationBar
        page={page}
        totalPages={totalPages}
        totalRecords={totalRecords}
        rowsPerPage={rowsPerPage}
        onPageChange={(newPage) => setPage(newPage)}
        onRowsPerPageChange={(newLimit) => {
          setRowsPerPage(newLimit);
          setPage(0);
        }}
      />
    </Box>
  );
}

export default TenderList;
