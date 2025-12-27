import React,{createContext,useState} from 'react';
export const SystemContext = createContext();
export const SystemProvider=({children})=>
{
    const[metrics]=useState({
        totalItems:10,
        active:7,
        pending:3
    });
    return(
        <SystemContext.Provider value={{metrics}}>
            {children}
        </SystemContext.Provider>
    )

}