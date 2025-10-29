import React, { createContext, useState } from 'react';

export const InvokeFunctionContext = createContext<{
  handlers: Record<string, any>;
  addHandlers: (id: string, fn: any) => void;
  resetHandlers: () => void;
}>({
  handlers: {},
  addHandlers: (id: string, fn: any) => {},
  resetHandlers: () => {},
});

export const InvokeFunctionProvider = ({
  children,
}: {
  children: React.ReactElement;
}) => {
  const [handlers, setHandlers] = useState<Record<string, any>>({});
  const addHandlers = (id: string, fn: any) => {
    setHandlers((e) => {
      return {
        ...e,
        [id]: fn,
      };
    });
  };
  const resetHandlers = () => {
    setHandlers({});
  };

  return (
    <InvokeFunctionContext.Provider
      value={{
        handlers,
        resetHandlers,
        addHandlers,
      }}
    >
      {children}
    </InvokeFunctionContext.Provider>
  );
};
