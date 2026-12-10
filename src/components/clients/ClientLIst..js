import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Paper,
  Typography,
} from "@mui/material";
import {
  Search as SearchIcon,
  Close as CloseIcon,
  Add as AddIcon,
} from "@mui/icons-material";
import { clientsApi } from "../../routes/clients/clientsApi";
import PaginationBar from "../common/PaginationBar";
import TableSkeleton from "../common/TableSkeleton";
import "./ClientList.css";

function ClientList() {
  const [clients, setClients] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(15);

  // dialog states
  const [openDialog, setOpenDialog] = useState(false);
  const [editClientData, setEditClientData] = useState(null);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const fetchClients = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const response = await clientsApi.getClients({
        page: page + 1,
        limit: rowsPerPage,
        search: searchTerm,
      });

      if (response.data.success) {
        const list = response.data.data || [];
        setClients(list);
        if (response.data.pagination) {
          setTotalRecords(response.data.pagination.total || 0);
          setTotalPages(response.data.pagination.totalPages || 1);
        } else {
          setTotalRecords(list.length);
          setTotalPages(Math.max(1, Math.ceil(list.length / rowsPerPage)));
        }
      } else {
        setError("No clients found.");
      }
    } catch (err) {
      setError("Failed to fetch client data.");
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, searchTerm]);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      fetchClients();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchClients]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  const handleChangePage = (newPage) => setPage(newPage);

  const currentRecords = clients;

  const handleEdit = (client) => {
    console.log("Editing client:", client); // Debug log
    setEditClientData({ ...client });
    setOpenDialog(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditClientData({ ...editClientData, [name]: value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // Validate that ClientID exists
      if (!editClientData.ClientID) {
        alert("Error: Client ID is missing!");
        setSaving(false);
        return;
      }

      // Create update data with ClientID explicitly included
      const updateData = {
        ClientID: editClientData.ClientID,
        FirstName: editClientData.FirstName,
        LastName: editClientData.LastName,
        Email: editClientData.Email,
        PhoneNumber: editClientData.PhoneNumber,
        CompanyName: editClientData.CompanyName,
        Address: editClientData.Address,
        City: editClientData.City,
        State: editClientData.State,
        Country: editClientData.Country,
        PostalCode: editClientData.PostalCode,
        action: 'update' // Add action parameter for backend
      };

      console.log("Sending update data:", updateData); // Debug log

      const response = await clientsApi.saveClient(updateData);

      console.log("Server response:", response.data); // Debug log

      if (response.data.success) {
        alert("Client updated successfully");
        setOpenDialog(false);
        fetchClients();
      } else {
        alert(response.data.message || "Update failed!");
      }
    } catch (e) {
      console.error("Update error:", e);
      alert("Failed to update client: " + (e.response?.data?.message || e.message));
    }
    setSaving(false);
  };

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
            Client List
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Manage client accounts and contact details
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
            placeholder="Search clients by name, email, or company..."
            value={searchTerm}
            onChange={handleSearch}
            sx={{ minWidth: { sm: 280 } }}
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
            onClick={() => navigate("/add-client")}
            sx={{ bgcolor: "#F69320", "&:hover": { bgcolor: "#D4770E" }, whiteSpace: "nowrap" }}
          >
            Add Client
          </Button>
        </Box>
      </Paper>

      {error && <div className="error-message">{error}</div>}

      <div className="table-container">
        <table className="tender-table">
          <thead>
            <tr>
              <th>Client ID</th>
              <th>Client Name</th>
              <th>Email</th>
              <th>Company</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <TableSkeleton rows={rowsPerPage} columns={6} variant="html" />
            ) : currentRecords.length > 0 ? (
              currentRecords.map((client) => (
                <tr key={client.ClientID}>
                  <td>{client.ClientID}</td>
                  <td>{client.FirstName} {client.LastName}</td>
                  <td>{client.Email}</td>
                  <td>{client.CompanyName || "-"}</td>
                  <td>{client.PhoneNumber || "-"}</td>
                  <td>
                    <button
                      className="edit-button"
                      onClick={() => handleEdit(client)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-records">No Clients Found</td>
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
        loading={loading}
        onPageChange={(newPage) => handleChangePage(newPage)}
        onRowsPerPageChange={(newLimit) => {
          setRowsPerPage(newLimit);
          setPage(0);
        }}
      />

      {/* Edit Dialog */}
      {openDialog && editClientData && (
        <div className="dialog-overlay">
          <div className="dialog-box">
            <h3 className="dialog-title">Edit Client (ID: {editClientData.ClientID})</h3>

            {/* Hidden ClientID field to ensure it's preserved */}
            <input 
              type="hidden"
              name="ClientID" 
              value={editClientData.ClientID || ''} 
            />

            <div className="dialog-grid">
              <div className="form-group">
                <label>First Name *</label>
                <input 
                  name="FirstName" 
                  value={editClientData.FirstName || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input 
                  name="LastName" 
                  value={editClientData.LastName || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input 
                  name="Email" 
                  type="email"
                  value={editClientData.Email || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input 
                  name="PhoneNumber" 
                  value={editClientData.PhoneNumber || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                />
              </div>
              <div className="form-group">
                <label>Company Name</label>
                <input 
                  name="CompanyName" 
                  value={editClientData.CompanyName || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                />
              </div>
              <div className="form-group full-width">
                <label>Address</label>
                <input 
                  name="Address" 
                  value={editClientData.Address || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                />
              </div>
              <div className="form-group">
                <label>City</label>
                <input 
                  name="City" 
                  value={editClientData.City || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                />
              </div>
              <div className="form-group">
                <label>State</label>
                <input 
                  name="State" 
                  value={editClientData.State || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                />
              </div>
              <div className="form-group">
                <label>Country</label>
                <input 
                  name="Country" 
                  value={editClientData.Country || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                />
              </div>
              <div className="form-group">
                <label>Postal Code</label>
                <input 
                  name="PostalCode" 
                  value={editClientData.PostalCode || ''} 
                  onChange={handleEditChange}
                  className="dialog-input"
                />
              </div>
            </div>

            <div className="dialog-actions">
              <button 
                className="cancel-button" 
                onClick={() => setOpenDialog(false)}
                disabled={saving}
              >
                Cancel
              </button>
              <button 
                className="save-button" 
                onClick={handleSave} 
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </Box>
  );
}

export default ClientList;