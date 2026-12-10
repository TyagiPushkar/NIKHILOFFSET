import React from 'react';
import ResponsiveLayout from '../components/ResponsiveLayout';
import { useAuth } from '../components/auth/AuthContext';
import CheckpointList from '../components/checkpoints/CheckpointList';
import AddCheckpointForm from '../components/checkpoints/AddCheckpointForm';

function Checkpoints() {
    const { user } = useAuth();
    const path = typeof window !== 'undefined' ? window.location.pathname : '';

    return (
        <ResponsiveLayout>
            {user && user.emp_id && path.includes('/checkpoints') && <CheckpointList />}
            {user && user.emp_id && path.includes('/add-checkpoint') && <AddCheckpointForm />}
        </ResponsiveLayout>
    );
}

export default Checkpoints;
