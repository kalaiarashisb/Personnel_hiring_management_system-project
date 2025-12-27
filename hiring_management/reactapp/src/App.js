import React,{useState} from 'react';
import { SystemProvider } from './api/api';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';

function App()
{
    const[view,setView]=useState('Dashboard');
    return(
        <SystemProvider>
            <div className="App">
                <header>
                    <h1>Management System</h1>
                    </header>
                    <Navigation setView ={setView}/>
                    <main>
                        {view ==='Dashboard' && <Dashboard/>}
                        {
                            view=='Items' &&<div>Items Section</div>
                        }
                        {view ==='Records' && <div>Records Section</div>}
                    </main>
                    </div>
                    </SystemProvider>
    )
}
export default App;