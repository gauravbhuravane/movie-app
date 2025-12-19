import React, { createContext, useContext } from "react";
import api from "../services/api";


const AppContext = createContext();


export const AppProvider = ({ children }) => {
return (
<AppContext.Provider value={{ api }}>
{children}
</AppContext.Provider>
);
};


export const useApp = () => useContext(AppContext);