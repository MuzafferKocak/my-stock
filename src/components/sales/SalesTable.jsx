import * as React from "react";
import Card from "@mui/material/Card";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import useStockRequest from "../../services/useStockRequest";
import { useSelector } from "react-redux";
import {
  actionsColumn,
  dateColumn,
  euroColumn,
  gridProps,
  nameColumn,
  numberColumn,
} from "../tableHelpers";

export default function SalesTable({ handleOpen, setInfo }) {
  const { deleteStock } = useStockRequest();
  const { sales } = useSelector((state) => state.stock);

  const columns = [
    dateColumn,
    nameColumn("brandId", "Brand"),
    nameColumn("productId", "Product"),
    numberColumn("quantity", "Quantity"),
    euroColumn("price", "Price"),
    euroColumn("amount", "Amount"),
    actionsColumn({
      getName: (row) => `Verkauf ${row.productId?.name || ""}`.trim(),
      onEdit: ({ brandId, productId, quantity, price, _id }) => {
        setInfo({
          brandId: brandId ? brandId._id : "",
          productId: productId ? productId._id : "",
          quantity,
          price,
          _id,
        });
        handleOpen();
      },
      onDelete: (row) => deleteStock("sales", row._id),
    }),
  ];

  return (
    <Card>
      <DataGrid
        {...gridProps}
        rows={sales}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
      />
    </Card>
  );
}
