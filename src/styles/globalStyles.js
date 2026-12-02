//* Aktions-Knoepfe (Bearbeiten/Loeschen) in Karten und Tabellen:
export const btnStyle = {
  color: "text.secondary",
  "&:hover": { color: "primary.main", backgroundColor: "action.hover" },
};

export const deleteBtnStyle = {
  color: "text.secondary",
  "&:hover": { color: "error.main", backgroundColor: "#FEF2F2" },
};

export const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "min(440px, calc(100vw - 32px))",
  maxHeight: "calc(100vh - 32px)",
  overflowY: "auto",
  bgcolor: "background.paper",
  borderRadius: 3,
  boxShadow: 24,
  p: { xs: 3, sm: 4 },
};

export const backgroundStyle = {
  backgroundColor: "background.default",
  minHeight: "100vh",
  margin: 0,
};

export const background = {
  backgroundColor: "background.default",
  color: "text.primary",
  minHeight: "100vh",
  margin: 0,
};
