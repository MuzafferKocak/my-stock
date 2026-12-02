//* Liest die Fehlermeldung aus einer axios-Antwort des Backends.
export const getErrorMessage = (error) => {
  //* Backend hat geantwortet: { error: true, message: "..." }
  const backendMessage = error?.response?.data?.message;
  if (backendMessage) return backendMessage;

  //* Keine Antwort: Backend aus oder kein Internet
  if (error?.request) return "Server nicht erreichbar.";

  return error?.message || "Unbekannter Fehler.";
};
