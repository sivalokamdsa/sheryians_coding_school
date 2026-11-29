import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const MyStore = createContext();

export const ContextProvider = ({ children }) => {
  const [centralData] = useState("Some common central data");

  return <MyStore.Provider value={centralData}>{children} </MyStore.Provider>;
};
