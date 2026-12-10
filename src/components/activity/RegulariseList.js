import React, { useState, useEffect } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Snackbar,
    TablePagination,
    TableFooter,
    IconButton,
    Menu,
    MenuItem,
    Typography,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import axios from 'axios';
import { useAuth } from '../auth/AuthContext';
import { SRC_BASE_URL } from "../../routes/apiClient";
import PaginationBar from "../common/PaginationBar";
import TableSkeleton from "../common/TableSkeleton";

const RegulariseList = () => {
    const { user } = useAuth();
    const [regularisations, setRegularisations] = useState([]);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedReg, setSelectedReg] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRegularisations();
    }, [page, rowsPerPage]);

    const fetchRegularisations = async () => {
        try {
            setLoading(true);
            const params = { role: user.role, EmpId: user.emp_id };
            const response = await axios.get(`${SRC_BASE_URL}/attendance/get_regularise.php`, { params });
            if (response.data.success) {
                setRegularisations(response.data.data);
            } else {
                setSnackbarMessage(response.data.message);
                setOpenSnackbar(true);
            }
        } catch (error) {
            setSnackbarMessage('Error fetching regularisations.');
            setOpenSnackbar(true);
        } finally {
            setLoading(false);
        }
    };

    const handleMenuClick = (event, reg) => {
        setAnchorEl(event.currentTarget);
        setSelectedReg(reg);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleStatusChange = async (status) => {
        if (!selectedReg) return;

        try {
            const updateDate = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
            const updatedBy = user.emp_id; // Get EmpId from user object

            const response = await axios.post(`${SRC_BASE_URL}/attendance/update_regularise.php`, {
                RegID: selectedReg.RegID,
                Status: status,
                UpdateDate: updateDate,
                UpdatedBy: updatedBy,
                InActivityId: selectedReg.InActivityId,
                OutActivityId: selectedReg.OutActivityId,
                InTime: selectedReg.InTime,
                OutTime: selectedReg.OutTime,
                Date: selectedReg.Date
            });

            if (response.data.success) {
                setSnackbarMessage('Status updated successfully.');
                fetchRegularisations(); // Refresh the list
            } else {
                setSnackbarMessage(response.data.message);
            }
        } catch (error) {
            setSnackbarMessage('Error updating status.');
        } finally {
            setOpenSnackbar(true);
            handleMenuClose();
        }
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    return (
        <div>
            <Typography variant="h5">Regularisation Requests</Typography>
            <TableContainer component={Paper} style={{ marginTop: '10px' }}>
                <Table>
                    <TableHead style={{ backgroundColor: '#344C7D' }}>
                        <TableRow>
                            <TableCell style={{ color: 'white' }}>Employee</TableCell>
                            <TableCell style={{ color: 'white' }}>Date</TableCell>
                            <TableCell style={{ color: 'white' }}>In Time</TableCell>
                            <TableCell style={{ color: 'white' }}>Out Time</TableCell>
                            <TableCell style={{ color: 'white' }}>Reason</TableCell>
                            <TableCell style={{ color: 'white' }}>Status</TableCell>
                            {user.role === 'HR' && <TableCell style={{ color: 'white' }}>Actions</TableCell>}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableSkeleton
                                rows={rowsPerPage}
                                columns={user.role === 'HR' ? 7 : 6}
                                variant="mui"
                            />
                        ) : (
                            regularisations.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((reg) => (
                            <TableRow key={reg.RegID}>
                                <TableCell>{reg.EmpId}</TableCell>
                                <TableCell>{new Date(reg.Date).toLocaleDateString()}</TableCell>
                                <TableCell>{reg.InTime}</TableCell>
                                <TableCell>{reg.OutTime}</TableCell>
                                <TableCell>{reg.Reason}</TableCell>
                                <TableCell>{reg.Status}</TableCell>
                                {user.role === 'HR' && (
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuClick(e, reg)}>
                                            <MoreVertIcon />
                                        </IconButton>
                                        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                                            <MenuItem onClick={() => handleStatusChange('Approved')}>Approve</MenuItem>
                                            <MenuItem onClick={() => handleStatusChange('Rejected')}>Reject</MenuItem>
                                        </Menu>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <PaginationBar
                page={page}
                totalRecords={regularisations.length}
                rowsPerPage={rowsPerPage}
                loading={loading}
                onPageChange={(newPage) => handleChangePage(null, newPage)}
                onRowsPerPageChange={(newLimit) =>
                    handleChangeRowsPerPage({ target: { value: newLimit } })
                }
                rowsPerPageOptions={[5, 10, 25]}
            />
            <Snackbar
                open={openSnackbar}
                autoHideDuration={6000}
                onClose={() => setOpenSnackbar(false)}
                message={snackbarMessage}
            />
        </div>
    );
};

export default RegulariseList;
