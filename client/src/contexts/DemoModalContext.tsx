import { createContext, useContext, useState } from "react";

interface DemoModalContextValue {
  isOpen: boolean;
  openDemoModal: () => void;
  closeDemoModal: () => void;
}

const DemoModalContext = createContext<DemoModalContextValue>({
  isOpen: false,
  openDemoModal: () => {},
  closeDemoModal: () => {},
});

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <DemoModalContext.Provider
      value={{
        isOpen,
        openDemoModal: () => setIsOpen(true),
        closeDemoModal: () => setIsOpen(false),
      }}
    >
      {children}
    </DemoModalContext.Provider>
  );
}

export function useDemoModal() {
  return useContext(DemoModalContext);
}
