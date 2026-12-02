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

export default function PurchasesTable({ handleOpen, setInfo }) {
  const { deleteStock } = useStockRequest();
  const { purchases } = useSelector((state) => state.stock);

  const columns = [
    dateColumn,
    nameColumn("firmId", "Firm"),
    nameColumn("brandId", "Brand"),
    nameColumn("productId", "Product"),
    numberColumn("quantity", "Quantity"),
    euroColumn("price", "Price"),
    euroColumn("amount", "Amount"),
    actionsColumn({
      getName: (row) => `Einkauf ${row.productId?.name || ""}`.trim(),
      onEdit: ({ firmId, brandId, productId, quantity, price, _id }) => {
        setInfo({
          firmId: firmId ? firmId._id : "",
          brandId: brandId ? brandId._id : "",
          productId: productId ? productId._id : "",
          quantity,
          price,
          _id,
        });
        handleOpen();
      },
      onDelete: (row) => deleteStock("purchases", row._id),
    }),
  ];

  return (
    <Card>
      <DataGrid
        {...gridProps}
        rows={purchases}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
      />
    </Card>
  );
}
