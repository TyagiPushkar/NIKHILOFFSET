"use client"

import React from "react"
import { useState, useEffect } from "react"
import {
  Alert,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  useMediaQuery,
  Autocomplete,
  TextField,
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  IconButton,
  Tooltip,
  CircularProgress,
  Grid,
  Divider,
  useTheme,
  Stack,
  Avatar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Badge,
  Tabs,
  Tab,
} from "@mui/material"
import {
  Download,
  Settings,
  LocationOn,
  AccessTime,
  CalendarToday,
  Person,
  Schedule,
  TrendingUp,
  Refresh,
  FilterList,
  DateRange,
  Weekend,
  Event,
  BeachAccess,
  Info,
  Today,
  Groups,
} from "@mui/icons-material"
import { Calendar, dateFnsLocalizer } from "react-big-calendar"
import {
  format,
  parse,
  startOfWeek,
  getDay,
  isWithinInterval,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  parseISO,
  isToday,
} from "date-fns"
import "react-big-calendar/lib/css/react-big-calendar.css"
import { useAuth } from "../auth/AuthContext"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { DatePicker } from "@mui/x-date-pickers/DatePicker"
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns"
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider"
import { SRC_BASE_URL } from "../../routes/apiClient";
import PaginationBar from "../common/PaginationBar";
const locales = {
  "en-US": require("date-fns/locale/en-US"),
}

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date()),
  getDay,
  locales,
})

// Mock auth context and navigate for demo
const mockUseAuth = () => ({
  user: {
    role: "HR",
    emp_id: "NI003",
    tenent_id: "1",
    shift: "10:00 AM - 7:00 PM",
    name: "Yash Jain",
    weekOff: "Saturday,Sunday",
  },
})

const mockUseNavigate = () => (path) => console.log(`Navigate to: ${path}`)

const generateMapUrl = (geoLocation) => {
  if (!geoLocation || geoLocation === "N/A") {
    return "#"
  }

  const [latitude, longitude] = geoLocation.split(",")

  if (!latitude || !longitude) {
    return "#"
  }

  const lat = Number.parseFloat(latitude)
  const lon = Number.parseFloat(longitude)

  if (isNaN(lat) || isNaN(lon)) {
    return "#"
  }

  return `https://www.google.com/maps/search/?api=1&query=${lat},${lon}&zoom=15&basemap=satellite&markercolor=red`
}

const AttendanceStatusChip = ({ status, time }) => {
  const getStatusProps = () => {
    switch (status) {
      case "on-time":
        return { color: "success", label: "On Time" }
      case "late":
        return { color: "error", label: "Late" }
      case "early":
        return { color: "info", label: "Early" }
      case "holiday":
        return { color: "warning", label: "Holiday" }
      case "weekoff":
        return { color: "secondary", label: "Week Off" }
      case "leave":
        return { color: "info", label: "Leave" }
      case "present":
        return { color: "success", label: "Present" }
      case "absent":
        return { color: "error", label: "Absent" }
      default:
        return { color: "default", label: "N/A" }
    }
  }

  const { color, label } = getStatusProps()

  return (
    <Chip
      size="small"
      color={color}
      label={`${label} ${time !== "N/A" && time ? `(${time})` : ""}`}
      sx={{ fontSize: "0.75rem" }}
    />
  )
}

const AttendanceCard = ({ activity, isMobile }) => {
  const theme = useTheme()

  const getCardColor = () => {
    switch (activity.type) {
      case "attendance":
        return activity.color === "green" ? theme.palette.success.main : theme.palette.error.main
      case "holiday":
        return theme.palette.warning.main
      case "weekoff":
        return theme.palette.secondary.main
      case "leave":
        return theme.palette.info.main
      default:
        return theme.palette.grey[500]
    }
  }

  return (
    <Card
      sx={{
        mb: 2,
        borderLeft: `4px solid ${getCardColor()}`,
        "&:hover": {
          boxShadow: theme.shadows[4],
          transform: "translateY(-2px)",
          transition: "all 0.2s ease-in-out",
        },
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={3}>
            <Box display="flex" alignItems="center" gap={1}>
              <CalendarToday fontSize="small" sx={{ color: "#8d0638ff" }} />
              <Typography variant="body2" fontWeight="medium">
                {activity.start ? format(activity.start, "dd/MM/yyyy") : "N/A"}
              </Typography>
            </Box>
          </Grid>

          {activity.type === "attendance" ? (
            <>
              <Grid item xs={6} sm={2}>
                <Box display="flex" alignItems="center" gap={1}>
                  <AccessTime fontSize="small" color="success" />
                  <Tooltip title={`Check-in location: ${activity.firstInLocation || "N/A"}`}>
                    <Typography
                      variant="body2"
                      component="a"
                      href={generateMapUrl(activity.firstInLocation)}
                      target="_blank"
                      sx={{
                        textDecoration: "none",
                        color: "primary.main",
                        "&:hover": { textDecoration: "underline" },
                      }}
                    >
                      {activity.firstIn}
                    </Typography>
                  </Tooltip>
                </Box>
              </Grid>

              <Grid item xs={6} sm={2}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Schedule fontSize="small" color="warning" />
                  {activity.lastOutLocation !== "N/A" ? (
                    <Tooltip title={`Check-out location: ${activity.lastOutLocation}`}>
                      <Typography
                        variant="body2"
                        component="a"
                        href={generateMapUrl(activity.lastOutLocation)}
                        target="_blank"
                        sx={{
                          textDecoration: "none",
                          color: "primary.main",
                          "&:hover": { textDecoration: "underline" },
                        }}
                      >
                        {activity.lastOut}
                      </Typography>
                    </Tooltip>
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      {activity.lastOut}
                    </Typography>
                  )}
                </Box>
              </Grid>

              <Grid item xs={6} sm={2}>
                <Box display="flex" alignItems="center" gap={1}>
                  <TrendingUp fontSize="small" color="info" />
                  <Typography variant="body2" fontWeight="medium">
                    {activity.workingHours}
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={6} sm={3}>
                <AttendanceStatusChip
                  status={activity.color === "green" ? "on-time" : "late"}
                  time={activity.firstIn}
                />
              </Grid>
            </>
          ) : (
            <Grid item xs={12} sm={9}>
              <Box display="flex" alignItems="center" gap={2}>
                {activity.type === "holiday" && <Event fontSize="small" color="warning" />}
                {activity.type === "weekoff" && <Weekend fontSize="small" color="secondary" />}
                {activity.type === "leave" && <BeachAccess fontSize="small" color="info" />}
                <Typography variant="body2" fontWeight="medium">
                  {activity.title}
                </Typography>
                <AttendanceStatusChip status={activity.type} />
              </Box>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </Card>
  )
}

// Legend Component
const CalendarLegend = () => {
  const theme = useTheme();

  const legendItems = [
    { color: theme.palette.success.main, label: "On Time", icon: <AccessTime /> },
    { color: theme.palette.error.main, label: "Late", icon: <Schedule /> },
    { color: theme.palette.warning.main, label: "Holiday", icon: <Event /> },
    { color: theme.palette.secondary.main, label: "Week Off", icon: <Weekend /> },
    { color: theme.palette.info.main, label: "Leave", icon: <BeachAccess /> },
  ];

  return (
    <Paper
      sx={{
        px: 1.5,
        py: 1,
        mb: 1.25,
        borderRadius: 2,
        boxShadow: 1,
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 1.5,
      }}
    >
      <Typography
        variant="caption"
        sx={{ display: "flex", alignItems: "center", gap: 0.5, fontWeight: 600, color: "text.secondary" }}
      >
        <Info sx={{ fontSize: 16 }} />
        Legend:
      </Typography>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {legendItems.map((item, index) => (
          <Box
            key={index}
            display="flex"
            alignItems="center"
            gap={0.75}
            sx={{
              px: 1,
              py: 0.25,
              borderRadius: 1,
              backgroundColor: "#f9f9f9",
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Box
              sx={{
                width: 16,
                height: 16,
                backgroundColor: item.color,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {React.cloneElement(item.icon, { sx: { fontSize: 11, color: "#fff" } })}
            </Box>
            <Typography variant="caption" sx={{ fontWeight: 500, fontSize: "0.75rem" }}>
              {item.label}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
};

// Today's Attendance Card Component
const TodayAttendanceCard = ({ attendance, isMobile, employees }) => {
  const theme = useTheme()
  const employee = employees.find(emp => emp.EmpId === attendance.EmpId) || {}
  
  const getStatus = () => {
    if (attendance.FirstIn === "N/A" || !attendance.FirstIn) {
      return "absent"
    }
    return "present"
  }

  const status = getStatus()

  return (
    <Card
      sx={{
        mb: 2,
        borderLeft: `4px solid ${
          status === "present" ? theme.palette.success.main : theme.palette.error.main
        }`,
        "&:hover": {
          boxShadow: theme.shadows[4],
          transform: "translateY(-2px)",
          transition: "all 0.2s ease-in-out",
        },
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={3}>
            <Box display="flex" alignItems="center" gap={1}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: theme.palette.primary.main }}>
                {employee.Name ? employee.Name.charAt(0).toUpperCase() : attendance.EmpId.charAt(0)}
              </Avatar>
              <Box>
                <Typography variant="body2" fontWeight="medium">
                  {employee.Name || attendance.EmpId}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {attendance.EmpId}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={6} sm={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <AccessTime fontSize="small" color="success" />
              <Tooltip title={`Check-in location: ${attendance.FirstInLocation || "N/A"}`}>
                <Typography
                  variant="body2"
                  component="a"
                  href={generateMapUrl(attendance.FirstInLocation)}
                  target="_blank"
                  sx={{
                    textDecoration: "none",
                    color: "primary.main",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  {attendance.FirstIn}
                </Typography>
              </Tooltip>
            </Box>
          </Grid>

          <Grid item xs={6} sm={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <Schedule fontSize="small" color="warning" />
              {attendance.LastOutLocation !== "N/A" ? (
                <Tooltip title={`Check-out location: ${attendance.LastOutLocation}`}>
                  <Typography
                    variant="body2"
                    component="a"
                    href={generateMapUrl(attendance.LastOutLocation)}
                    target="_blank"
                    sx={{
                      textDecoration: "none",
                      color: "primary.main",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    {attendance.LastOut}
                  </Typography>
                </Tooltip>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  {attendance.LastOut}
                </Typography>
              )}
            </Box>
          </Grid>

          <Grid item xs={6} sm={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <TrendingUp fontSize="small" color="info" />
              <Typography variant="body2" fontWeight="medium">
                {attendance.WorkingHours}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={6} sm={3}>
            <AttendanceStatusChip
              status={status}
              time={attendance.FirstIn !== "N/A" ? attendance.FirstIn : ""}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

const AttendanceList = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const theme = useTheme()
  const [employees, setEmployees] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [selectedEmpId, setSelectedEmpId] = useState(user.role === "Admin" ? "" : user.emp_id)
  const [allActivities, setAllActivities] = useState([])
  const [filteredActivities, setFilteredActivities] = useState([])
  const [todayAttendance, setTodayAttendance] = useState([])
  const [holidays, setHolidays] = useState([])
  const [leaves, setLeaves] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [todayLoading, setTodayLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [todayPage, setTodayPage] = useState(0)
  const [todayRowsPerPage, setTodayRowsPerPage] = useState(10)
  const [viewMode, setViewMode] = useState("calendar")
  const [activeTab, setActiveTab] = useState(0)
const [selectedDate, setSelectedDate] = useState(new Date())

  // Date filtering states
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

  const isMobile = useMediaQuery(theme.breakpoints.down("md"))

  // Generate month and year options
  const months = [
    { value: 0, label: "January" },
    { value: 1, label: "February" },
    { value: 2, label: "March" },
    { value: 3, label: "April" },
    { value: 4, label: "May" },
    { value: 5, label: "June" },
    { value: 6, label: "July" },
    { value: 7, label: "August" },
    { value: 8, label: "September" },
    { value: 9, label: "October" },
    { value: 10, label: "November" },
    { value: 11, label: "December" },
  ]

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i)

  // Generate week off events
  const generateWeekOffEvents = (employee, startDate, endDate) => {
    if (!employee?.WeekOff) return []

    const weekOffDays = employee.WeekOff.split(",").map((day) => day.trim().toLowerCase())
    const dayMap = {
      sunday: 0,
      monday: 1,
      tuesday: 2,
      wednesday: 3,
      thursday: 4,
      friday: 5,
      saturday: 6,
    }

    const weekOffNumbers = weekOffDays.map((day) => dayMap[day]).filter((num) => num !== undefined)
    const events = []

    const days = eachDayOfInterval({ start: startDate, end: endDate })

    days.forEach((day) => {
      if (weekOffNumbers.includes(day.getDay())) {
        events.push({
          title: "Week Off",
          start: day,
          end: day,
          allDay: true,
          type: "weekoff",
          color: theme.palette.secondary.main,
        })
      }
    })

    return events
  }

  // Generate holiday events
  const generateHolidayEvents = () => {
    return holidays.map((holiday) => ({
      title: holiday.title,
      start: parseISO(holiday.date),
      end: parseISO(holiday.date),
      allDay: true,
      type: "holiday",
      color: theme.palette.warning.main,
    }))
  }

  // Generate leave events
  const generateLeaveEvents = (empId) => {
    return leaves
      .filter((leave) => leave.EmpId === empId && leave.Status === "Approved")
      .flatMap((leave) => {
        const startDate = parseISO(leave.StartDate)
        const endDate = parseISO(leave.EndDate)
        const days = eachDayOfInterval({ start: startDate, end: endDate })

        return days.map((day) => ({
          title: `Leave (${leave.Category}) - ${leave.Reason}`,
          start: day,
          end: day,
          allDay: true,
          type: "leave",
          color: theme.palette.info.main,
          category: leave.Category,
          reason: leave.Reason,
        }))
      })
  }

  // Filter activities based on selected month and year
  useEffect(() => {
    const startDate = startOfMonth(new Date(selectedYear, selectedMonth))
    const endDate = endOfMonth(new Date(selectedYear, selectedMonth))

    let filtered = []

    // Add attendance data
    const attendanceEvents = allActivities.filter((activity) => {
      if (!activity.start || activity.type !== "attendance") return false
      return isWithinInterval(activity.start, { start: startDate, end: endDate })
    })

    // Add week off events
    const weekOffEvents = selectedEmployee ? generateWeekOffEvents(selectedEmployee, startDate, endDate) : []

    // Add holiday events
    const holidayEvents = generateHolidayEvents().filter((holiday) =>
      isWithinInterval(holiday.start, { start: startDate, end: endDate }),
    )

    // Add leave events
    const leaveEvents = selectedEmpId
      ? generateLeaveEvents(selectedEmpId).filter((leave) =>
          isWithinInterval(leave.start, { start: startDate, end: endDate }),
        )
      : []

    filtered = [...attendanceEvents, ...weekOffEvents, ...holidayEvents, ...leaveEvents]

    setFilteredActivities(filtered)
    setPage(0)
  }, [allActivities, selectedMonth, selectedYear, selectedEmployee, selectedEmpId, holidays, leaves])

  // Fetch today's attendance
const fetchTodayAttendance = async (date = new Date()) => {
  if (!date || isNaN(new Date(date).getTime())) return;
  setTodayLoading(true)
  try {
    console.log("Fetching attendance for date:", format(date, "yyyy-MM-dd"))
    
    const response = await axios.get(
      `${SRC_BASE_URL}/attendance/get_today_attendance.php`,
      { 
        params: { 
          date: format(date, "yyyy-MM-dd")
        },
        timeout: 10000 
      }
    )

    console.log("Attendance API Response:", response.data)

    if (response.data.success && response.data.data) {
      setTodayAttendance(response.data.data)
    } else {
      setTodayAttendance([])
    }
  } catch (error) {
    console.error("Error fetching attendance:", error)
    setTodayAttendance([])
  } finally {
    setTodayLoading(false)
  }
}

  const fetchAttendance = async () => {
    if (!selectedEmpId) return;

    setError(null);
    setLoading(true);

    try {
      console.log("Fetching attendance for EmpId:", selectedEmpId);

      const response = await axios.get(
        `${SRC_BASE_URL}/attendance/view_attendance.php`,
        {
          params: { EmpId: selectedEmpId },
          timeout: 10000,
        }
      );

      console.log("Attendance API Response:", response.data);

      if (response.data.success && response.data.data) {
        const attendanceData = response.data.data
          .map((activity) => {
            if (!activity.date) {
              console.warn("Activity missing date:", activity);
              return null;
            }

            let formattedDate;
            try {
              formattedDate = parse(activity.date, "dd/MM/yyyy", new Date());
              if (isNaN(formattedDate)) {
                formattedDate = parseISO(activity.date);
                if (isNaN(formattedDate)) {
                  console.error("Invalid date format:", activity.date);
                  return null;
                }
              }
            } catch (error) {
              console.error("Date parsing error:", error, activity.date);
              return null;
            }

            const employeeShift =
              selectedEmployee?.Shift || user.shift || "9:00 AM - 6:00 PM";

            return {
              title: `In: ${activity.firstIn || "N/A"}\nOut: ${
                activity.lastOut || "N/A"
              }`,
              start: formattedDate,
              end: formattedDate,
              firstIn: activity.firstIn || "N/A",
              lastOut: activity.lastOut || "N/A",
              firstInLocation: activity.firstInLocation || "N/A",
              lastOutLocation: activity.lastOutLocation || "N/A",
              workingHours: activity.workingHours || "0h 0m",
              allDay: true,
              color: compareTimes(activity.firstIn, employeeShift),
              firstEvent: activity.firstEvent || "Unknown",
              lastEvent: activity.lastEvent || "Unknown",
              type: "attendance",
              inImage: activity.inImage || null,
              outImage: activity.outImage || null,
            };
          })
          .filter(Boolean);

        console.log("Processed attendance data:", attendanceData);
        setAllActivities(attendanceData);
      } else {
        console.log(
          "No attendance data found or API returned error:",
          response.data
        );
        setAllActivities([]);
        if (!response.data.success) {
          setError(
            response.data.message ||
              "No attendance data found for the selected employee"
          );
        }
      }
    } catch (error) {
      console.error("Error fetching attendance:", error);
      setError(
        "Error fetching attendance: " +
          (error.response?.data?.message || error.message)
      );
      setAllActivities([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchHolidays = async () => {
    try {
      console.log("Fetching holidays for Tenent_Id:", user.tenent_id);

      const response = await axios.get(
        `${SRC_BASE_URL}/holiday/view_holiday.php?Tenent_Id=${user.tenent_id}`,
        { timeout: 10000 }
      );

      console.log("Holidays API Response:", response.data);

      if (response.data.success && response.data.data) {
        setHolidays(response.data.data);
      } else {
        setHolidays([]);
      }
    } catch (error) {
      console.error("Error fetching holidays:", error);
      setHolidays([]);
    }
  };

  const fetchLeaves = async (empId) => {
    if (!empId) return;

    try {
      console.log("Fetching leaves for empId:", empId);

      const response = await axios.get(
        `${SRC_BASE_URL}/leave/get_leave.php?empId=${empId}`,
        { timeout: 10000 }
      );

      console.log("Leaves API Response:", response.data);

      if (response.data.success && response.data.data) {
        setLeaves(response.data.data);
      } else {
        setLeaves([]);
      }
    } catch (error) {
      console.error("Error fetching leaves:", error);
      setLeaves([]);
    }
  };

  useEffect(() => {
    if (user.role === "Admin") {
      const fetchEmployees = async () => {
        try {
          setLoading(true);
          console.log("Fetching employees for Tenent_Id:", user.tenent_id);

          const response = await axios.get(
            `${SRC_BASE_URL}/employee/list_employee.php?Tenent_Id=${user.tenent_id}`,
            { timeout: 10000 }
          );

          console.log("Employees API Response:", response.data);

          if (response.data.success && response.data.data) {
            setEmployees(response.data.data);
          } else {
            setEmployees([]);
            setError(
              "Error fetching employee list: " +
                (response.data.message || "Unknown error")
            );
          }
        } catch (error) {
          console.error("Error fetching employees:", error);
          setError("Error fetching employee list: " + error.message);
          setEmployees([]);
        } finally {
          setLoading(false);
        }
      };
      fetchEmployees();
    } else {
      const currentUserEmployee = {
        EmpId: user.emp_id,
        Name: user.name,
        WeekOff: user.weekOff || "Saturday,Sunday",
        Shift: user.shift || "9:00 AM - 6:00 PM",
      };
      setSelectedEmployee(currentUserEmployee);
      setEmployees([currentUserEmployee]);
    }

    fetchHolidays();
    fetchTodayAttendance(selectedDate); // Pass selected date instead of today
  }, [user.role, user.tenent_id]);

  useEffect(() => {
    if (selectedEmpId) {
      console.log("Selected EmpId changed to:", selectedEmpId);
      fetchAttendance();
      fetchLeaves(selectedEmpId);
    }
  }, [selectedEmpId]);

  const parseTime = (timeString) => {
    if (!timeString || timeString === "N/A") return null;

    const [time, modifier] = timeString.split(" ");
    if (!time || !modifier) return null;

    let [hours, minutes] = time.split(":");
    if (!hours || !minutes) return null;

    hours = String(hours);

    if (hours === "12") {
      hours = "00";
    }
    if (modifier === "PM" && hours !== "12") {
      hours = String(Number.parseInt(hours, 10) + 12);
    } else if (modifier === "AM" && hours === "12") {
      hours = "00";
    }

    return `${hours.padStart(2, "0")}:${minutes}`;
  };

  const compareTimes = (attendanceTime, shiftTime) => {
    if (!attendanceTime || attendanceTime === "N/A" || !shiftTime) {
      return "red";
    }

    try {
      const shiftStartTime = parseTime(shiftTime.split(" - ")[0]);
      const attendanceTime24 = parseTime(attendanceTime);

      if (!shiftStartTime || !attendanceTime24) {
        return "red";
      }

      const shiftStart = new Date(`1970-01-01T${shiftStartTime}:00`);
      const attendance = new Date(`1970-01-01T${attendanceTime24}:00`);

      const diffInMinutes = (attendance - shiftStart) / (1000 * 60);

      if (diffInMinutes <= 5) {
        return "green";
      } else {
        return "green";
      }
    } catch (error) {
      console.error("Error comparing times:", error);
      return "green";
    }
  };

  const exportToCsv = () => {
    const csvRows = [
      [
        "Date",
        "Type",
        "Check In",
        "Check In Event",
        "Check Out",
        "Check Out Event",
        "Working Hours",
        "Status",
        "Notes",
      ],
    ];

    filteredActivities.forEach((activity) => {
      if (activity.type === "attendance") {
        csvRows.push([
          activity.start ? format(activity.start, "dd/MM/yyyy") : "N/A",
          "Attendance",
          activity.firstIn,
          activity.firstEvent || "N/A",
          activity.lastOut,
          activity.lastEvent || "N/A",
          activity.workingHours,
          activity.color === "green" ? "On Time" : "Late",
          activity.inImage,
          activity.outImage || "N/A",
          "",
        ]);
      } else {
        csvRows.push([
          activity.start ? format(activity.start, "dd/MM/yyyy") : "N/A",
          activity.type.charAt(0).toUpperCase() + activity.type.slice(1),
          "-",
          "-",
          "-",
          "-",
          "-",
          activity.type.charAt(0).toUpperCase() + activity.type.slice(1),
          activity.title,
        ]);
      }
    });

    const csvContent = csvRows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute(
      "download",
      `attendance_${selectedEmpId}_${months[selectedMonth].label}_${selectedYear}.csv`
    );
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportTodayToCsv = () => {
    const csvRows = [
      [
        "Employee ID",
        "Employee Name",
        "Date",
        "Check In",
        "Check In Location",
        "Check Out",
        "Check Out Location",
        "Working Hours",
        "Status",
      ],
    ];

    todayAttendance.forEach((attendance) => {
      const employee =
        employees.find((emp) => emp.EmpId === attendance.EmpId) || {};
      const status =
        attendance.FirstIn === "N/A" || !attendance.FirstIn
          ? "Absent"
          : "Present";

      csvRows.push([
        attendance.EmpId,
        employee.Name || "N/A",
        attendance.Date,
        attendance.FirstIn,
        attendance.FirstInLocation,
        attendance.LastOut,
        attendance.LastOutLocation,
        attendance.WorkingHours,
        status,
      ]);
    });

    const csvContent = csvRows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute(
      "download",
      `attendance_${format(selectedDate, "dd_MM_yyyy")}.csv`
    );
    link.click();
    URL.revokeObjectURL(url);
  };

  const refreshData = () => {
    console.log("Refreshing data...");
    if (selectedEmpId) {
      fetchAttendance();
      fetchLeaves(selectedEmpId);
    }
    fetchHolidays();
    fetchTodayAttendance(selectedDate); // Pass selected date
  };

  const regularise = () => {
    navigate("/regularise");
  };

  // Calculate statistics for filtered data (only attendance records)
  const attendanceRecords = filteredActivities.filter(
    (a) => a.type === "attendance"
  );
  const totalDays = attendanceRecords.length;
  const onTimeDays = attendanceRecords.filter(
    (a) => a.color === "green"
  ).length;
  const lateDays = attendanceRecords.filter((a) => a.color === "grren").length;
  const avgHours =
    attendanceRecords.length > 0
      ? attendanceRecords.reduce((acc, activity) => {
          const hours =
            Number.parseFloat(activity.workingHours.replace(/[^\d.]/g, "")) ||
            0;
          return acc + hours;
        }, 0) / attendanceRecords.length
      : 0;

  // Count other types
  const holidayCount = filteredActivities.filter(
    (a) => a.type === "holiday"
  ).length;
  const weekOffCount = filteredActivities.filter(
    (a) => a.type === "weekoff"
  ).length;
  const leaveCount = filteredActivities.filter(
    (a) => a.type === "leave"
  ).length;

  // Today's attendance statistics
  const presentCount = todayAttendance.filter(
    (att) => att.FirstIn !== "N/A" && att.FirstIn
  ).length;
  const absentCount = todayAttendance.length - presentCount;

  const eventStyleGetter = (event) => {
    let backgroundColor = "#3174ad";

    switch (event.type) {
      case "attendance":
        backgroundColor =
          event.color === "green"
            ? theme.palette.success.main
            : theme.palette.error.main;
        break;
      case "holiday":
        backgroundColor = theme.palette.warning.main;
        break;
      case "weekoff":
        backgroundColor = theme.palette.secondary.main;
        break;
      case "leave":
        backgroundColor = theme.palette.info.main;
        break;
    }

    return {
      style: {
        backgroundColor,
        color: "#fff",
        fontSize: "12px",
        borderRadius: "4px",
        border: "none",
        padding: "4px",
      },
    };
  };

  // Tab change handler
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box
      sx={{
        px: { xs: 1, md: 2 },
        py: { xs: 1, md: 1 },
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 1800 }}>
        <Paper
          elevation={1}
          sx={{
            p: { xs: 1.25, sm: 1.5 },
            mb: 1.25,
            borderRadius: 2,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.25,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: "#0F172A",
              fontSize: { xs: "1rem", sm: "1.1rem" },
              whiteSpace: "nowrap",
            }}
          >
            Attendance Management
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 1,
              flex: { xs: "1 1 100%", lg: "1 1 auto" },
              justifyContent: { xs: "flex-start", lg: "flex-end" },
            }}
          >
            {user.role === "Admin" && (
              <Autocomplete
                size="small"
                sx={{ minWidth: { xs: "100%", sm: 230 }, maxWidth: { sm: 260 } }}
                options={employees}
                getOptionLabel={(option) =>
                  `${option.Name} (${option.EmpId})`
                }
                value={
                  employees.find((emp) => emp.EmpId === selectedEmpId) || null
                }
                onChange={(e, newValue) => {
                  setSelectedEmpId(newValue ? newValue.EmpId : "");
                  setSelectedEmployee(newValue);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Select Employee"
                    variant="outlined"
                    size="small"
                    InputProps={{
                      ...params.InputProps,
                      startAdornment: (
                        <Person sx={{ mr: 0.5, color: "text.secondary", fontSize: 18 }} />
                      ),
                    }}
                  />
                )}
                loading={loading}
              />
            )}

            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Month</InputLabel>
              <Select
                value={selectedMonth}
                label="Month"
                onChange={(e) => setSelectedMonth(e.target.value)}
              >
                {months.map((month) => (
                  <MenuItem key={month.value} value={month.value}>
                    {month.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 90 }}>
              <InputLabel>Year</InputLabel>
              <Select
                value={selectedYear}
                label="Year"
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                {years.map((year) => (
                  <MenuItem key={year} value={year}>
                    {year}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Tooltip title="Calendar View">
              <Button
                variant={viewMode === "calendar" ? "contained" : "outlined"}
                onClick={() => {
                  setActiveTab(0);
                  setViewMode("calendar");
                }}
                size="small"
                startIcon={<CalendarToday fontSize="small" />}
                sx={{
                  height: 38,
                  bgcolor: viewMode === "calendar" ? "#344C7D" : "transparent",
                  borderColor: "#CBD5E1",
                  color: viewMode === "calendar" ? "#fff" : "#334155",
                }}
              >
                Calendar
              </Button>
            </Tooltip>

            <Tooltip title="List View">
              <Button
                variant={viewMode === "list" ? "contained" : "outlined"}
                onClick={() => {
                  setActiveTab(0);
                  setViewMode("list");
                }}
                size="small"
                startIcon={<FilterList fontSize="small" />}
                sx={{
                  height: 38,
                  bgcolor: viewMode === "list" ? "#344C7D" : "transparent",
                  borderColor: "#CBD5E1",
                  color: viewMode === "list" ? "#fff" : "#334155",
                }}
              >
                List
              </Button>
            </Tooltip>

            {user.role === "Admin" && (
              <Tooltip title="Regularise Attendance">
                <Button
                  variant="outlined"
                  onClick={regularise}
                  size="small"
                  startIcon={<Settings fontSize="small" />}
                  sx={{
                    height: 38,
                    borderColor: "#CBD5E1",
                    color: "#334155",
                  }}
                >
                  Regularise
                </Button>
              </Tooltip>
            )}

            <Button
              variant="contained"
              onClick={activeTab === 0 ? exportToCsv : exportTodayToCsv}
              disabled={
                activeTab === 0
                  ? filteredActivities.length === 0
                  : todayAttendance.length === 0
              }
              size="small"
              startIcon={<Download fontSize="small" />}
              sx={{
                height: 38,
                bgcolor: "#F69320",
                "&:hover": { bgcolor: "#D4770E" },
              }}
            >
              Export
            </Button>

            <Tooltip title="Refresh Data">
              <IconButton
                onClick={refreshData}
                disabled={loading || todayLoading}
                size="small"
                sx={{
                  border: "1px solid #E2E8F0",
                  borderRadius: 1.5,
                  width: 38,
                  height: 38,
                }}
              >
                {loading || todayLoading ? (
                  <CircularProgress size={18} />
                ) : (
                  <Refresh fontSize="small" />
                )}
              </IconButton>
            </Tooltip>
          </Box>
        </Paper>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {/* Loading Alert */}
        {(loading || todayLoading) && (
          <Alert severity="info" sx={{ mb: 3 }}>
            <Box display="flex" alignItems="center" gap={2}>
              <CircularProgress size={20} />
              {activeTab === 0
                ? "Loading attendance data..."
                : "Loading today's attendance..."}
            </Box>
          </Alert>
        )}

        {/* Tabs for switching between views */}
        <Paper sx={{ mb: 1.25, borderRadius: 2, boxShadow: 1, overflow: "hidden" }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{
              minHeight: 40,
              "& .MuiTab-root": {
                minHeight: 40,
                py: 0.5,
              },
              "& .MuiTabs-indicator": {
                height: 3,
                borderRadius: "3px 3px 0 0",
              },
            }}
          >
            <Tab
              icon={<CalendarToday />}
              label="Attendance History"
              iconPosition="start"
            />
            <Tab
              icon={<Today />}
              label="Daily Attendance" // Changed from "Today's Attendance"
              iconPosition="start"
            />
          </Tabs>
        </Paper>

        {activeTab === 0 ? (
          <>
            {/* Summary Cards for History View */}
            <Grid container spacing={1} sx={{ mb: 1.25 }}>
              <Grid item xs={6} sm={3}>
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
                    p: 0.5,
                    borderRadius: 1.5,
                    boxShadow: 0.5,
                  }}
                >
                  <CardContent sx={{ p: 0.5, "&:last-child": { pb: 0.5 } }}>
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Working Days
                        </Typography>
                        <Typography
                          variant="subtitle2"
                          fontWeight="bold"
                          lineHeight={1}
                        >
                          {totalDays}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Records
                        </Typography>
                      </Box>
                      <CalendarToday
                        sx={{ fontSize: 18, color: "#8d0638ff" }}
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={6} sm={3}>
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)",
                    p: 0.5,
                    borderRadius: 1.5,
                    boxShadow: 0.5,
                  }}
                >
                  <CardContent sx={{ p: 0.5, "&:last-child": { pb: 0.5 } }}>
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          On Time
                        </Typography>
                        <Typography
                          variant="subtitle2"
                          fontWeight="bold"
                          color="success.main"
                          lineHeight={1}
                        >
                          {onTimeDays}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {totalDays > 0
                            ? `${((onTimeDays / totalDays) * 100).toFixed(1)}%`
                            : "0%"}
                        </Typography>
                      </Box>
                      <AccessTime
                        sx={{ fontSize: 18, color: "success.main" }}
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={6} sm={3}>
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)",
                    p: 0.5,
                    borderRadius: 1.5,
                    boxShadow: 0.5,
                  }}
                >
                  <CardContent sx={{ p: 0.5, "&:last-child": { pb: 0.5 } }}>
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Late Arrivals
                        </Typography>
                        <Typography
                          variant="subtitle2"
                          fontWeight="bold"
                          color="error.main"
                          lineHeight={1}
                        >
                          {lateDays}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {totalDays > 0
                            ? `${((lateDays / totalDays) * 100).toFixed(1)}%`
                            : "0%"}
                        </Typography>
                      </Box>
                      <Schedule sx={{ fontSize: 18, color: "error.main" }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={6} sm={3}>
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #fff3e0 0%, #ffcc80 100%)",
                    p: 0.5,
                    borderRadius: 1.5,
                    boxShadow: 0.5,
                  }}
                >
                  <CardContent sx={{ p: 0.5, "&:last-child": { pb: 0.5 } }}>
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Non-Working
                        </Typography>
                        <Typography
                          variant="subtitle2"
                          fontWeight="bold"
                          color="warning.main"
                          lineHeight={1}
                        >
                          {holidayCount + weekOffCount + leaveCount}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Holidays / Leaves
                        </Typography>
                      </Box>
                      <Event sx={{ fontSize: 18, color: "warning.main" }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Calendar Legend */}
            <CalendarLegend />

            {/* Main Content for History View */}
            {viewMode === "calendar" ? (
              <Paper
                sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2, boxShadow: 1 }}
              >
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 500 }}>
                  Attendance Calendar - {months[selectedMonth].label}{" "}
                  {selectedYear}
                </Typography>

                <Calendar
                  localizer={localizer}
                  events={filteredActivities}
                  startAccessor="start"
                  endAccessor="end"
                  style={{
                    height: 450,
                    backgroundColor: "#fff",
                    borderRadius: 8,
                    padding: 4,
                  }}
                  eventPropGetter={eventStyleGetter}
                  views={["month", "week", "day"]}
                  popup
                  date={new Date(selectedYear, selectedMonth, 1)}
                  onNavigate={(date) => {
                    setSelectedMonth(date.getMonth());
                    setSelectedYear(date.getFullYear());
                  }}
                  tooltipAccessor={(event) =>
                    event.type === "attendance"
                      ? `${event.title}\nWorking Hours: ${event.workingHours}`
                      : event.title
                  }
                />
              </Paper>
            ) : (
              <Paper sx={{ borderRadius: 2, boxShadow: 1 }}>
                <Box sx={{ p: { xs: 1.5, md: 2 } }}>
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ fontWeight: 500 }}
                  >
                    All Records - {months[selectedMonth].label} {selectedYear}
                  </Typography>
                  <Divider sx={{ mb: 2 }} />

                  {filteredActivities.length === 0 ? (
                    <Box sx={{ textAlign: "center", py: 6 }}>
                      <CalendarToday
                        sx={{ fontSize: 60, color: "text.secondary", mb: 2 }}
                      />
                      <Typography
                        variant="subtitle1"
                        color="text.secondary"
                        gutterBottom
                      >
                        No records found
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {selectedEmpId
                          ? `No data available for ${months[selectedMonth].label} ${selectedYear}`
                          : "Please select an employee to view attendance data"}
                      </Typography>
                    </Box>
                  ) : isMobile ? (
                    <Stack spacing={1}>
                      {filteredActivities
                        .slice(
                          page * rowsPerPage,
                          page * rowsPerPage + rowsPerPage
                        )
                        .map((activity, index) => (
                          <AttendanceCard
                            key={index}
                            activity={activity}
                            isMobile={isMobile}
                          />
                        ))}
                    </Stack>
                  ) : (
                    <TableContainer sx={{ borderRadius: 2 }}>
                      <Table>
                        <TableHead>
                          <TableRow
                            sx={{ backgroundColor: theme.palette.primary.main }}
                          >
                            {[
                              "Date",
                              "Type",
                              "Check In",
                              "In Image",
                              "Check Out",
                              "Out Image",
                              "Working Hours",
                              "Status",
                            ].map((head) => (
                              <TableCell
                                key={head}
                                sx={{ color: "#fff", fontWeight: 600, py: 1.2 }}
                              >
                                {head}
                              </TableCell>
                            ))}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {filteredActivities
                            .slice(
                              page * rowsPerPage,
                              page * rowsPerPage + rowsPerPage
                            )
                            .map((activity, index) => (
                              <TableRow
                                key={index}
                                sx={{
                                  "&:hover": {
                                    backgroundColor: theme.palette.action.hover,
                                  },
                                  borderLeft: `4px solid ${
                                    activity.type === "attendance"
                                      ? activity.color === "green"
                                        ? theme.palette.success.main
                                        : theme.palette.error.main
                                      : activity.type === "holiday"
                                      ? theme.palette.warning.main
                                      : activity.type === "weekoff"
                                      ? theme.palette.secondary.main
                                      : theme.palette.info.main
                                  }`,
                                  transition: "background 0.3s",
                                }}
                              >
                                <TableCell sx={{ py: 1 }}>
                                  <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                  >
                                    <CalendarToday
                                      fontSize="small"
                                      sx={{ color: "#8d0638ff" }}
                                    />
                                    {activity.start
                                      ? format(activity.start, "dd/MM/yyyy")
                                      : "N/A"}
                                  </Box>
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                  >
                                    {activity.type === "attendance" && (
                                      <Person fontSize="small" />
                                    )}
                                    {activity.type === "holiday" && (
                                      <Event fontSize="small" />
                                    )}
                                    {activity.type === "weekoff" && (
                                      <Weekend fontSize="small" />
                                    )}
                                    {activity.type === "leave" && (
                                      <BeachAccess fontSize="small" />
                                    )}
                                    <Typography
                                      variant="body2"
                                      sx={{ textTransform: "capitalize" }}
                                    >
                                      {activity.type}
                                    </Typography>
                                  </Box>
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  {activity.type === "attendance" ? (
                                    <Tooltip
                                      title={`Location: ${
                                        activity.firstInLocation || "N/A"
                                      }`}
                                    >
                                      <Box
                                        component="a"
                                        href={generateMapUrl(
                                          activity.firstInLocation
                                        )}
                                        target="_blank"
                                        sx={{
                                          textDecoration: "none",
                                          color: "primary.main",
                                          display: "flex",
                                          alignItems: "center",
                                          gap: 1,
                                          "&:hover": {
                                            textDecoration: "underline",
                                          },
                                        }}
                                      >
                                        <LocationOn fontSize="small" />
                                        {activity.firstIn} (
                                        {activity.firstEvent})
                                      </Box>
                                    </Tooltip>
                                  ) : (
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      -
                                    </Typography>
                                  )}
                                </TableCell>
                                {/* In Image */}
                                <TableCell sx={{ py: 1 }}>
                                  {activity.type === "attendance" && (
                                    <Box
                                      component="a"
                                      href={activity.inImage}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      sx={{ display: "inline-block" }}
                                    >
                                      <Box
                                        component="img"
                                        src={activity.inImage}
                                        alt="In"
                                        sx={{
                                          width: 45,
                                          height: 45,
                                          objectFit: "cover",
                                          borderRadius: 1,
                                          border: "1px solid #ddd",
                                          cursor: "pointer",
                                        }}
                                      />
                                    </Box>
                                  )}
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  {activity.type === "attendance" ? (
                                    activity.lastOutLocation !== "N/A" ? (
                                      <Tooltip
                                        title={`Location: ${activity.lastOutLocation}`}
                                      >
                                        <Box
                                          component="a"
                                          href={generateMapUrl(
                                            activity.lastOutLocation
                                          )}
                                          target="_blank"
                                          sx={{
                                            textDecoration: "none",
                                            color: "primary.main",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1,
                                            "&:hover": {
                                              textDecoration: "underline",
                                            },
                                          }}
                                        >
                                          <LocationOn fontSize="small" />
                                          {activity.lastOut} (
                                          {activity.lastEvent})
                                        </Box>
                                      </Tooltip>
                                    ) : (
                                      <Box
                                        display="flex"
                                        alignItems="center"
                                        gap={1}
                                      >
                                        <Schedule
                                          fontSize="small"
                                          color="disabled"
                                        />
                                        {activity.lastOut}
                                      </Box>
                                    )
                                  ) : (
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      -
                                    </Typography>
                                  )}
                                </TableCell>
                                {/* Out Image */}
                                <TableCell sx={{ py: 1 }}>
                                  {activity.type === "attendance" &&
                                  activity.outImage ? (
                                    <Box
                                      component="a"
                                      href={activity.outImage}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      sx={{ display: "inline-block" }}
                                    >
                                      <Box
                                        component="img"
                                        src={activity.outImage}
                                        alt="Out"
                                        sx={{
                                          width: 45,
                                          height: 45,
                                          objectFit: "cover",
                                          borderRadius: 1,
                                          border: "1px solid #ddd",
                                          cursor: "pointer",
                                        }}
                                      />
                                    </Box>
                                  ) : (
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      -
                                    </Typography>
                                  )}
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  {activity.type === "attendance" ? (
                                    <Box
                                      display="flex"
                                      alignItems="center"
                                      gap={1}
                                    >
                                      <AccessTime
                                        fontSize="small"
                                        color="info"
                                      />
                                      <Typography fontWeight={500}>
                                        {activity.workingHours}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      -
                                    </Typography>
                                  )}
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  {activity.type === "attendance" ? (
                                    <AttendanceStatusChip
                                      status={
                                        activity.color === "green"
                                          ? "on-time"
                                          : "late"
                                      }
                                      time=""
                                    />
                                  ) : (
                                    <AttendanceStatusChip
                                      status={activity.type}
                                    />
                                  )}
                                </TableCell>
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}

                  {filteredActivities.length > 0 && (
                    <PaginationBar
                      page={page}
                      totalRecords={filteredActivities.length}
                      rowsPerPage={rowsPerPage}
                      onPageChange={(newPage) => setPage(newPage)}
                      onRowsPerPageChange={(newLimit) => {
                        setRowsPerPage(newLimit);
                        setPage(0);
                      }}
                      rowsPerPageOptions={[5, 10, 25]}
                    />
                  )}
                </Box>
              </Paper>
            )}
          </>
        ) : (
          <>
            {/* Today's Attendance View */}
            <Paper sx={{ borderRadius: 2, boxShadow: 1 }}>
              <Box sx={{ p: { xs: 1.5, md: 2 } }}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={2}
                  flexWrap="wrap"
                  gap={2}
                >
                  <Typography variant="h6" sx={{ fontWeight: 500 }}>
                    Daily Attendance - {format(selectedDate, "dd/MM/yyyy")}
                  </Typography>

                  <Box
                    display="flex"
                    alignItems="center"
                    gap={2}
                    flexWrap="wrap"
                  >
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                      <DatePicker
                        label="Select Date"
                        value={selectedDate}
                        onChange={(newDate) => {
                          setSelectedDate(newDate);
                          fetchTodayAttendance(newDate);
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            size="small"
                            sx={{ width: 150 }}
                          />
                        )}
                      />
                    </LocalizationProvider>

                    <Button
                      variant={isToday(selectedDate) ? "contained" : "outlined"}
                      size="small"
                      onClick={() => {
                        const today = new Date();
                        setSelectedDate(today);
                        fetchTodayAttendance(today);
                      }}
                      startIcon={<Today />}
                    >
                      Today
                    </Button>

                    <Box display="flex" alignItems="center" gap={1}>
                      <Groups color="primary" />
                      <Typography variant="body2" color="text.secondary">
                        Total: {todayAttendance.length} employees
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Today's Summary Cards */}
                <Grid container spacing={1} sx={{ mb: 3 }}>
                  <Grid item xs={6} sm={3}>
                    <Card
                      sx={{
                        background:
                          "linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)",
                        p: 1,
                        borderRadius: 2,
                        boxShadow: 1,
                      }}
                    >
                      <CardContent sx={{ p: 1, "&:last-child": { pb: 1 } }}>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="space-between"
                        >
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Present
                            </Typography>
                            <Typography
                              variant="h6"
                              fontWeight="bold"
                              color="success.main"
                            >
                              {presentCount}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {todayAttendance.length > 0
                                ? `${(
                                    (presentCount / todayAttendance.length) *
                                    100
                                  ).toFixed(1)}%`
                                : "0%"}
                            </Typography>
                          </Box>
                          <AccessTime
                            sx={{ fontSize: 24, color: "success.main" }}
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>

                  <Grid item xs={6} sm={3}>
                    <Card
                      sx={{
                        background:
                          "linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)",
                        p: 1,
                        borderRadius: 2,
                        boxShadow: 1,
                      }}
                    >
                      <CardContent sx={{ p: 1, "&:last-child": { pb: 1 } }}>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="space-between"
                        >
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Absent
                            </Typography>
                            <Typography
                              variant="h6"
                              fontWeight="bold"
                              color="error.main"
                            >
                              {absentCount}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {todayAttendance.length > 0
                                ? `${(
                                    (absentCount / todayAttendance.length) *
                                    100
                                  ).toFixed(1)}%`
                                : "0%"}
                            </Typography>
                          </Box>
                          <Schedule
                            sx={{ fontSize: 24, color: "error.main" }}
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>

                  <Grid item xs={6} sm={3}>
                    <Card
                      sx={{
                        background:
                          "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
                        p: 1,
                        borderRadius: 2,
                        boxShadow: 1,
                      }}
                    >
                      <CardContent sx={{ p: 1, "&:last-child": { pb: 1 } }}>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="space-between"
                        >
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Checked In
                            </Typography>
                            <Typography variant="h6" fontWeight="bold">
                              {presentCount}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Employees
                            </Typography>
                          </Box>
                          <Person
                            sx={{ fontSize: 24, color: "primary.main" }}
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>

                  <Grid item xs={6} sm={3}>
                    <Card
                      sx={{
                        background:
                          "linear-gradient(135deg, #fff3e0 0%, #ffcc80 100%)",
                        p: 1,
                        borderRadius: 2,
                        boxShadow: 1,
                      }}
                    >
                      <CardContent sx={{ p: 1, "&:last-child": { pb: 1 } }}>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="space-between"
                        >
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Pending
                            </Typography>
                            <Typography
                              variant="h6"
                              fontWeight="bold"
                              color="warning.main"
                            >
                              {absentCount}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              To Check In
                            </Typography>
                          </Box>
                          <Today sx={{ fontSize: 24, color: "warning.main" }} />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>

                <Divider sx={{ mb: 2 }} />

                {todayAttendance.length === 0 ? (
                  <Box sx={{ textAlign: "center", py: 6 }}>
                    <Today
                      sx={{ fontSize: 60, color: "text.secondary", mb: 2 }}
                    />
                    <Typography
                      variant="subtitle1"
                      color="text.secondary"
                      gutterBottom
                    >
                      No attendance records for today
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      No employees have checked in yet or data is not available.
                    </Typography>
                  </Box>
                ) : isMobile ? (
                  <Stack spacing={1}>
                    {todayAttendance
                      .slice(
                        todayPage * todayRowsPerPage,
                        todayPage * todayRowsPerPage + todayRowsPerPage
                      )
                      .map((attendance, index) => (
                        <TodayAttendanceCard
                          key={index}
                          attendance={attendance}
                          isMobile={isMobile}
                          employees={employees}
                        />
                      ))}
                  </Stack>
                ) : (
                  <TableContainer sx={{ borderRadius: 2 }}>
                    <Table>
                      <TableHead>
                        <TableRow
                          sx={{ backgroundColor: theme.palette.primary.main }}
                        >
                          {[
                            "Employee",
                            "Check In",
                            "Check Out",
                            "Working Hours",
                            "Status",
                            "Actions",
                          ].map((head) => (
                            <TableCell
                              key={head}
                              sx={{ color: "#fff", fontWeight: 600, py: 1.2 }}
                            >
                              {head}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {todayAttendance
                          .slice(
                            todayPage * todayRowsPerPage,
                            todayPage * todayRowsPerPage + todayRowsPerPage
                          )
                          .map((attendance, index) => {
                            const employee =
                              employees.find(
                                (emp) => emp.EmpId === attendance.EmpId
                              ) || {};
                            const status =
                              attendance.FirstIn === "N/A" ||
                              !attendance.FirstIn
                                ? "absent"
                                : "present";

                            return (
                              <TableRow
                                key={index}
                                sx={{
                                  "&:hover": {
                                    backgroundColor: theme.palette.action.hover,
                                  },
                                  borderLeft: `4px solid ${
                                    status === "present"
                                      ? theme.palette.success.main
                                      : theme.palette.error.main
                                  }`,
                                  transition: "background 0.3s",
                                }}
                              >
                                <TableCell sx={{ py: 1 }}>
                                  <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                  >
                                    <Avatar
                                      sx={{
                                        width: 32,
                                        height: 32,
                                        bgcolor: theme.palette.primary.main,
                                      }}
                                    >
                                      {employee.Name
                                        ? employee.Name.charAt(0).toUpperCase()
                                        : attendance.EmpId.charAt(0)}
                                    </Avatar>
                                    <Box>
                                      <Typography
                                        variant="body2"
                                        fontWeight="medium"
                                      >
                                        {employee.Name || attendance.EmpId}
                                      </Typography>
                                      <Typography
                                        variant="caption"
                                        color="text.secondary"
                                      >
                                        {attendance.EmpId}
                                      </Typography>
                                    </Box>
                                  </Box>
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  <Tooltip
                                    title={`Location: ${
                                      attendance.FirstInLocation || "N/A"
                                    }`}
                                  >
                                    <Box
                                      component="a"
                                      href={generateMapUrl(
                                        attendance.FirstInLocation
                                      )}
                                      target="_blank"
                                      sx={{
                                        textDecoration: "none",
                                        color: "primary.main",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        "&:hover": {
                                          textDecoration: "underline",
                                        },
                                      }}
                                    >
                                      <LocationOn fontSize="small" />
                                      {attendance.FirstIn} (
                                      {attendance.FirstEvent})
                                    </Box>
                                  </Tooltip>
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  {attendance.LastOutLocation !== "N/A" ? (
                                    <Tooltip
                                      title={`Location: ${attendance.LastOutLocation}`}
                                    >
                                      <Box
                                        component="a"
                                        href={generateMapUrl(
                                          attendance.LastOutLocation
                                        )}
                                        target="_blank"
                                        sx={{
                                          textDecoration: "none",
                                          color: "primary.main",
                                          display: "flex",
                                          alignItems: "center",
                                          gap: 1,
                                          "&:hover": {
                                            textDecoration: "underline",
                                          },
                                        }}
                                      >
                                        <LocationOn fontSize="small" />
                                        {attendance.LastOut} (
                                        {attendance.LastEvent})
                                      </Box>
                                    </Tooltip>
                                  ) : (
                                    <Box
                                      display="flex"
                                      alignItems="center"
                                      gap={1}
                                    >
                                      <Schedule
                                        fontSize="small"
                                        color="disabled"
                                      />
                                      {attendance.LastOut}
                                    </Box>
                                  )}
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                  >
                                    <AccessTime fontSize="small" color="info" />
                                    <Typography fontWeight={500}>
                                      {attendance.WorkingHours}
                                    </Typography>
                                  </Box>
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  <AttendanceStatusChip
                                    status={status}
                                    time={
                                      attendance.FirstIn !== "N/A"
                                        ? attendance.FirstIn
                                        : ""
                                    }
                                  />
                                </TableCell>

                                <TableCell sx={{ py: 1 }}>
                                  <Tooltip title="View Location">
                                    <IconButton
                                      size="small"
                                      component="a"
                                      href={generateMapUrl(
                                        attendance.FirstInLocation
                                      )}
                                      target="_blank"
                                      disabled={
                                        attendance.FirstInLocation === "N/A"
                                      }
                                    >
                                      <LocationOn fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}

                {todayAttendance.length > 0 && (
                  <PaginationBar
                    page={todayPage}
                    totalRecords={todayAttendance.length}
                    rowsPerPage={todayRowsPerPage}
                    onPageChange={(newPage) => setTodayPage(newPage)}
                    onRowsPerPageChange={(newLimit) => {
                      setTodayRowsPerPage(newLimit);
                      setTodayPage(0);
                    }}
                    rowsPerPageOptions={[5, 10, 25]}
                  />
                )}
              </Box>
            </Paper>
          </>
        )}
      </Box>
    </Box>
  );
}

export default AttendanceList