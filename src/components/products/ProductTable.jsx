import * as React from "react";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import useStockRequest from "../../services/useStockRequest";
import { useSelector } from "react-redux";
import { actionsColumn, gridProps, nameColumn, numberColumn } from "../tableHelpers";

//* Bestand mit Status (Text + Farbe, nie nur Farbe):
const StockChip = ({ value }) => {
  if (!value) {
    return <Chip size="small" color="error" variant="outlined" label="Out of stock" />;
  }
  if (value < 5) {
    return <Chip size="small" color="warning" variant="outlined" label={`${value} · low`} />;
  }
  return <Chip size="small" color="success" variant="outlined" label={value} />;
};

export default function ProductTable() {
  const { deleteStock } = useStockRequest();
  const { products } = useSelector((state) => state.stock);

  const columns = [
    nameColumn("categoryId", "Category"),
    nameColumn("brandId", "Brand"),
    { field: "name", headerName: "Name", flex: 1.4, minWidth: 160 },
    numberColumn("quantity", "Stock", {
      minWidth: 130,
      renderCell: ({ value }) => <StockChip value={value} />,
    }),
    actionsColumn({
      getName: (row) => row.name,
      onDelete: (row) => deleteStock("products", row._id),
    }),
  ];

  return (
    <Card>
      <DataGrid
        {...gridProps}
        initialState={{
          ...gridProps.initialState,
          sorting: { sortModel: [{ field: "name", sort: "asc" }] },
        }}
        rows={products}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
      />
    </Card>
  );
}
