import React from 'react';
import ResponsiveLayout from '../components/ResponsiveLayout';
import PolicyList from '../components/policy/PolicyList';
import AddPolicy from '../components/policy/AddPolicy';

function Policy() {
    return (
        <ResponsiveLayout>
            <AddPolicy />
            <PolicyList />
        </ResponsiveLayout>
    );
}

export default Policy;
