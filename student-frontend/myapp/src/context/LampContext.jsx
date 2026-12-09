import { createContext, useContext, useState } from "react";

const LampContext = createContext();

export function LampProvider({ children }) {
  const [lampOn, setLampOn] = useState(false);

  return (
    <LampContext.Provider value={{ lampOn, setLampOn }}>
      {children}
    </LampContext.Provider>
  );
}

export function useLamp() {
  return useContext(LampContext);
}