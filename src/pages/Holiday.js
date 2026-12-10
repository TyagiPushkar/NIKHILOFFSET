import React from 'react';
import ResponsiveLayout from '../components/ResponsiveLayout';
import AddHoliday from '../components/holiday/AddHoliday';
import ViewHoliday from '../components/holiday/ViewHoliday';
import { useAuth } from '../components/auth/AuthContext';

function Holiday() {
    const { user } = useAuth();

    return (
        <ResponsiveLayout>
            {user && user.role === 'HR' ? <AddHoliday /> : null}
            <ViewHoliday />
        </ResponsiveLayout>
    );
}

export default Holiday;
