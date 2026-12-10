import React from 'react';
import ResponsiveLayout from '../components/ResponsiveLayout';
import ViewLeave from '../components/leave/ViewLeave';
import { useAuth } from '../components/auth/AuthContext';

function Leave() {
    const { user } = useAuth();

    return (
        <ResponsiveLayout>
            {user && user.emp_id && <ViewLeave EmpId={user.emp_id} />}
        </ResponsiveLayout>
    );
}

export default Leave;
