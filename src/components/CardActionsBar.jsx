import { Box, IconButton, Tooltip } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { btnStyle, deleteBtnStyle } from "../styles/globalStyles";

//* Bearbeiten/Loeschen-Knoepfe fuer Karten (mit Tooltip und aria-label).
const CardActionsBar = ({ name, onEdit, onDelete }) => (
  <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 0.5 }}>
    <Tooltip title="Bearbeiten">
      <IconButton aria-label={`${name} bearbeiten`} onClick={onEdit} sx={btnStyle}>
        <EditOutlinedIcon />
      </IconButton>
    </Tooltip>
    <Tooltip title="Löschen">
      <IconButton aria-label={`${name} löschen`} onClick={onDelete} sx={deleteBtnStyle}>
        <DeleteOutlineIcon />
      </IconButton>
    </Tooltip>
  </Box>
);

export default CardActionsBar;
