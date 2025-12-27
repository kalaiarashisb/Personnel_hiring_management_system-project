import React,{useContext} from 'react';
import {SystemContext} from '../api/api';
const Dashboard=()=>
{
    const {metrics}=useContext(SystemContext)
    return(
        <div>
            <h2>Dashboard</h2>
            <div>
                <h3>Total Items</h3>
                <p>{metrics.totalItems}</p>
                </div>
                <div>
                    <h3>Active</h3>
                    <p>{metrics.active}</p>
                    </div>
                    <div>
                        <h3>Pending</h3>
                        <p>{metrics.pending}</p>
                        </div>
                        </div>
    )
}
export default Dashboard