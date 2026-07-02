export const getCorsOrigin = (frontendUrl?: string) => {
  const origins = new Set<string>();

  if (frontendUrl) {
    const normalized = frontendUrl.trim();
    if (normalized) {
      origins.add(normalized);
    }
  }

  origins.add("http://localhost:5173");
  origins.add("http://127.0.0.1:5173");

  return Array.from(origins);
};
