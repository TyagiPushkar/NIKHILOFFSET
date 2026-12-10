import React, { useState } from 'react';
import { Box, Button } from '@mui/material';
import ResponsiveLayout from '../components/ResponsiveLayout';
import ApplyExpense from '../components/expense/ApplyExpense';
import { useAuth } from '../components/auth/AuthContext';
import ViewExpense from '../components/expense/ViewExpense';

function Expense() {
    const { user } = useAuth();
    const [openApplyExpenseDialog, setOpenApplyExpenseDialog] = useState(false);

    const handleOpenApplyExpenseDialog = () => setOpenApplyExpenseDialog(true);
    const handleCloseApplyExpenseDialog = () => setOpenApplyExpenseDialog(false);

    const handleExpenseApplied = () => {
        handleCloseApplyExpenseDialog();
    };

    return (
        <ResponsiveLayout>
            <Box sx={{ mb: 2 }}>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleOpenApplyExpenseDialog}
                    sx={{ backgroundColor: '#344C7D' }}
                >
                    Apply for Expense
                </Button>
            </Box>

            <ApplyExpense
                open={openApplyExpenseDialog}
                onClose={handleCloseApplyExpenseDialog}
                onExpenseApplied={handleExpenseApplied}
            />

            {user && user.emp_id && <ViewExpense EmpId={user.emp_id} />}
        </ResponsiveLayout>
    );
}

export default Expense;
