import React from 'react'
const Navigation =({setView})=>{
    return(
        <nav>
            <button onClick={()=>setView('Dashboard')}>Dashboard</button>
            <button onClick={()=>setView('Items')}>Items</button>
            <button onClick={()=>setView('Records')}>Records</button>
            </nav>
    )
}
export default Navigation;