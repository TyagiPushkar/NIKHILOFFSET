import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  Alert,
  LinearProgress,
  Chip,
  Stack,
} from "@mui/material";
import {
  Refresh as RefreshIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  PendingActions as PendingActionsIcon,
  PauseCircleOutline as HoldIcon,
  ListAlt as ListAltIcon,
} from "@mui/icons-material";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "./Dashboard.css";
import { dashboardApi } from "../../routes/dashboard/dashboardApi";

function DashboardData() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await dashboardApi.getDashboard();

      if (response.data.success) {
        setDashboardData(response.data.data);
      } else {
        setError("Failed to fetch dashboard data.");
      }
    } catch (err) {
      setError("Failed to connect to the server.");
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 320,
          gap: 2,
        }}
      >
        <CircularProgress color="primary" />
        <Typography variant="body2" color="text.secondary">
          Loading dashboard...
        </Typography>
      </Box>
    );
  }

  if (error || !dashboardData) {
    return (
      <Box sx={{ p: 2 }}>
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={fetchDashboardData}>
              Retry
            </Button>
          }
        >
          {error || "No data available"}
        </Alert>
      </Box>
    );
  }

  const { total_job_cards, total_tasks, status_summary, milestone_summary } =
    dashboardData;

  const completedCount = status_summary?.Complete || 0;
  const pendingCount = status_summary?.Pending || 0;
  const holdCount = status_summary?.Hold || 0;
  const computedTotalTasks =
    total_tasks ?? completedCount + pendingCount + holdCount;

  const kpiCards = [
    {
      label: "Total Job Cards",
      value: total_job_cards || 0,
      icon: <AssignmentIcon />,
      color: "#344C7D",
      bg: "rgba(52, 76, 125, 0.1)",
    },
    {
      label: "Total Tasks",
      value: computedTotalTasks,
      icon: <ListAltIcon />,
      color: "#0284C7",
      bg: "rgba(2, 132, 199, 0.1)",
    },
    {
      label: "Completed Tasks",
      value: completedCount,
      icon: <CheckCircleIcon />,
      color: "#16A34A",
      bg: "rgba(22, 163, 74, 0.1)",
    },
    {
      label: "Pending / In Progress",
      value: pendingCount,
      icon: <PendingActionsIcon />,
      color: "#F69320",
      bg: "rgba(246, 147, 32, 0.12)",
    },
    {
      label: "On Hold",
      value: holdCount,
      icon: <HoldIcon />,
      color: "#DC2626",
      bg: "rgba(220, 38, 38, 0.1)",
    },
  ];

  const milestoneChartData = Object.entries(milestone_summary || {}).map(
    ([milestone, data]) => ({
      name: milestone,
      Complete: data.Complete || 0,
      Pending: data.Pending || 0,
      Hold: data.Hold || 0,
    })
  );

  const statusPieData = [
    { name: "Complete", value: completedCount, color: "#16A34A" },
    { name: "Pending", value: pendingCount, color: "#F69320" },
    { name: "Hold", value: holdCount, color: "#DC2626" },
  ].filter((d) => d.value > 0);

  return (
    <Box className="dashboard-container" sx={{ p: { xs: 1.5, sm: 2.5, md: 3 } }}>
      {/* Header */}
      <Box
        className="dashboard-header"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 1.5,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#0F172A" }}>
            Dashboard Overview
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Real-time job card and milestone production summary
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<RefreshIcon />}
          onClick={fetchDashboardData}
          sx={{ bgcolor: "#344C7D" }}
        >
          Refresh
        </Button>
      </Box>

      {/* KPI Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {kpiCards.map((card) => (
          <Grid item xs={12} sm={6} md={4} lg={2.4} key={card.label}>
            <Card
              sx={{
                height: "100%",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 16px rgba(15, 23, 42, 0.08)",
                },
              }}
            >
              <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 2.2 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2.5,
                    bgcolor: card.bg,
                    color: card.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {card.icon}
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "#0F172A", lineHeight: 1.1 }}
                  >
                    {card.value}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "#64748B", fontWeight: 500, display: "block", mt: 0.5 }}
                  >
                    {card.label}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts Row */}
      {(milestoneChartData.length > 0 || statusPieData.length > 0) && (
        <Grid container spacing={2.5} sx={{ mb: 3 }}>
          {milestoneChartData.length > 0 && (
            <Grid item xs={12} lg={8}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Milestone Status Breakdown
                  </Typography>
                  <Box sx={{ width: "100%", height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={milestoneChartData}
                        margin={{ top: 10, right: 16, left: -10, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 12, fill: "#64748B" }}
                        />
                        <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="Complete" fill="#16A34A" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Pending" fill="#F69320" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Hold" fill="#DC2626" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          )}

          {statusPieData.length > 0 && (
            <Grid item xs={12} lg={4}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Task Status Share
                  </Typography>
                  <Box sx={{ width: "100%", height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusPieData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={90}
                          paddingAngle={3}
                        >
                          {statusPieData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          )}
        </Grid>
      )}

      {/* Milestone Progress Cards */}
      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Milestone Progress
          </Typography>
          <Grid container spacing={2}>
            {Object.entries(milestone_summary || {}).map(([milestone, data]) => {
              const total = data.total || 0;
              const pct = total > 0 ? Math.round(((data.Complete || 0) / total) * 100) : 0;

              return (
                <Grid item xs={12} sm={6} md={4} key={milestone}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2.5,
                      border: "1px solid #E2E8F0",
                      bgcolor: "#F8FAFC",
                      height: "100%",
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 1.5 }}
                    >
                      <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "#0F172A" }}>
                        {milestone}
                      </Typography>
                      <Chip
                        label={`Total: ${total}`}
                        size="small"
                        sx={{ bgcolor: "#E2E8F0", fontWeight: 600 }}
                      />
                    </Stack>

                    <LinearProgress
                      variant="determinate"
                      value={pct}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        mb: 1,
                        bgcolor: "#E2E8F0",
                        "& .MuiLinearProgress-bar": {
                          bgcolor: "#16A34A",
                          borderRadius: 4,
                        },
                      }}
                    />

                    <Typography
                      variant="caption"
                      sx={{ fontWeight: 600, color: "#475569", display: "block", mb: 1.5 }}
                    >
                      {pct}% Complete
                    </Typography>

                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Chip
                        size="small"
                        label={`Pending: ${data.Pending || 0}`}
                        sx={{ bgcolor: "#FEF3C7", color: "#92400E", fontWeight: 600 }}
                      />
                      <Chip
                        size="small"
                        label={`Hold: ${data.Hold || 0}`}
                        sx={{ bgcolor: "#FEE2E2", color: "#991B1B", fontWeight: 600 }}
                      />
                      <Chip
                        size="small"
                        label={`Complete: ${data.Complete || 0}`}
                        sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }}
                      />
                    </Stack>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}

export default DashboardData;
