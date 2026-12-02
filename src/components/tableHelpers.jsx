import { GridActionsCellItem } from "@mui/x-data-grid";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { btnStyle, deleteBtnStyle } from "../styles/globalStyles";
import { colors } from "../styles/theme";

//* Gemeinsame Einstellungen fuer alle Tabellen (DataGrid).

export const euro = (value) =>
  value == null
    ? ""
    : Number(value).toLocaleString("de-DE", { style: "currency", currency: "EUR" });

//* Datum-Spalte: sortierbar als Datum, angezeigt kurz auf Deutsch.
export const dateColumn = {
  field: "createdAt",
  headerName: "Date",
  type: "dateTime",
  minWidth: 170,
  valueGetter: (value) => (value ? new Date(value) : null),
  valueFormatter: (value) =>
    value
      ? value.toLocaleString("de-DE", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "",
};

//* Spalte mit Namen aus einem verknuepften Objekt (z. B. row.brandId.name).
//* valueGetter statt renderCell: so funktionieren Sortieren, Filter und Export.
export const nameColumn = (field, headerName, extra = {}) => ({
  field,
  headerName,
  flex: 1,
  minWidth: 130,
  valueGetter: (value) => value?.name || "",
  ...extra,
});

export const numberColumn = (field, headerName, extra = {}) => ({
  field,
  headerName,
  type: "number",
  minWidth: 100,
  ...extra,
});

export const euroColumn = (field, headerName, extra = {}) => ({
  ...numberColumn(field, headerName),
  minWidth: 120,
  valueFormatter: (value) => euro(value),
  ...extra,
});

//* Aktions-Spalte mit Bearbeiten (optional) und Loeschen.
export const actionsColumn = ({ onEdit, onDelete, getName = () => "Eintrag" }) => ({
  field: "actions",
  type: "actions",
  headerName: "Actions",
  width: onEdit ? 110 : 80,
  getActions: ({ row }) => {
    const name = getName(row);
    const actions = [];
    if (onEdit) {
      actions.push(
        <GridActionsCellItem
          key="edit"
          icon={<EditOutlinedIcon />}
          label={`${name} bearbeiten`}
          onClick={() => onEdit(row)}
          sx={btnStyle}
        />
      );
    }
    actions.push(
      <GridActionsCellItem
        key="delete"
        icon={<DeleteOutlineIcon />}
        label={`${name} löschen`}
        onClick={() => onDelete(row)}
        sx={deleteBtnStyle}
      />
    );
    return actions;
  },
});

//* Gemeinsame DataGrid-Props:
export const gridProps = {
  initialState: {
    pagination: { paginationModel: { pageSize: 10 } },
    sorting: { sortModel: [{ field: "createdAt", sort: "desc" }] },
  },
  pageSizeOptions: [5, 10, 25, 50],
  disableRowSelectionOnClick: true,
  getRowId: (row) => row._id,
  autoHeight: true,
  slotProps: {
    toolbar: { printOptions: { disableToolbarButton: true } },
  },
  sx: {
    border: 0,
    "--DataGrid-rowBorderColor": colors.border,
    "& .MuiDataGrid-columnHeader": {
      backgroundColor: colors.background,
      color: "text.secondary",
      fontSize: "0.8rem",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.04em",
    },
    "& .MuiDataGrid-columnHeaderTitle": { fontWeight: 600 },
    "& .MuiDataGrid-cell": { fontSize: "0.95rem" },
    "& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus": {
      outline: "2px solid",
      outlineColor: "primary.main",
      outlineOffset: -2,
    },
    "& .MuiDataGrid-row:hover": { backgroundColor: colors.muted },
    "& .MuiDataGrid-toolbarContainer": { px: 1.5, pt: 1.5, gap: 1 },
  },
};
