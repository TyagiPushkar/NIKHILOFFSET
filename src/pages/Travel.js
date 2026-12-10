import React, { useState } from 'react';
import { Box, Button } from '@mui/material';
import ResponsiveLayout from '../components/ResponsiveLayout';
import { useAuth } from '../components/auth/AuthContext';
import ApplyTravel from '../components/travel/ApplyTravel';
import ViewTravel from '../components/travel/ViewTravel';

function Travel() {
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

            <ApplyTravel
                open={openApplyExpenseDialog}
                onClose={handleCloseApplyExpenseDialog}
                onExpenseApplied={handleExpenseApplied}
            />

            {user && user.emp_id && <ViewTravel EmpId={user.emp_id} />}
        </ResponsiveLayout>
    );
}

export default Travel;
