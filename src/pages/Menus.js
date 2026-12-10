import React from 'react';
import ResponsiveLayout from '../components/ResponsiveLayout';
import { useAuth } from '../components/auth/AuthContext';
import MenuList from '../components/menus/MenuList';
import AddMenuForm from '../components/menus/AddMenuForm';

function Menus() {
    const { user } = useAuth();
    const path = typeof window !== 'undefined' ? window.location.pathname : '';

    return (
        <ResponsiveLayout>
            {user && user.emp_id && path.includes('/menus') && <MenuList />}
            {user && user.emp_id && path.includes('/add-menu') && <AddMenuForm />}
        </ResponsiveLayout>
    );
}

export default Menus;
