export const getMemoryInfo = () => {
  const memory = (
    performance as Performance & {
      memory?: {
        usedJSHeapSize: number;
        totalJSHeapSize: number;
        jsHeapSizeLimit: number;
      };
    }
  ).memory;

  if (!memory) {
    return null;
  }

  const toMB = (bytes: number) => (bytes / 1024 / 1024).toFixed(2);

  return {
    usedJSHeapSize: `${toMB(memory.usedJSHeapSize)} MB`,
    totalJSHeapSize: `${toMB(memory.totalJSHeapSize)} MB`,
    jsHeapSizeLimit: `${toMB(memory.jsHeapSizeLimit)} MB`,
  };
};
