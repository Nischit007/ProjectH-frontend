import { useContext, useEffect } from 'react';
import { InvokeFunctionContext } from '@/context';

export default function useInvokeFunctionContext() {
  const { addHandlers, handlers, resetHandlers } = useContext(
    InvokeFunctionContext
  );
  const applyAllHandlers = async () => {
    await Promise.all(Object.values(handlers).map((e) => e()));
    resetHandlers();
  };

  useEffect(() => {
    return () => {
      resetHandlers();
    };
  }, []);

  return {
    addCacheHandlers: addHandlers,
    applyCacheHandler: applyAllHandlers,
    cacheHandlers: handlers,
    haveCacheHandlers: !!Object.values(handlers).length,
  };
}
