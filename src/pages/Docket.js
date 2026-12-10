import React from 'react';
import ResponsiveLayout from '../components/ResponsiveLayout';
import DocketList from '../components/docket/DocketList';

function Docket() {
    return (
        <ResponsiveLayout>
            <DocketList />
        </ResponsiveLayout>
    );
}

export default Docket;
