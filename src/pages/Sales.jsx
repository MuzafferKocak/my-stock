import { useEffect, useState } from "react";
import useStockRequest from "../services/useStockRequest";
import { useSelector } from "react-redux";
import { ErrorMessage, TableSkeleton } from "../components/DataFetchMessages";

import SalesTable from "../components/sales/SalesTable";
import SalesModal from "../components/sales/SalesModal";
import PageHeader from "../components/PageHeader";

const Sales = () => {
  const { getStock } = useStockRequest();
  const { sales, loading, error } = useSelector((state) => state.stock);

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);

  const initialState = {
    brandId: "",
    productId: "",
    quantity: "",
    price: "",
  };

  const [info, setInfo] = useState(initialState);

  const handleClose = () => {
    setOpen(false);
    setInfo(initialState);
  };

  useEffect(() => {
    getStock("products");
    getStock("sales");
    getStock("brands");
  }, []); // eslint-disable-line

  return (
    <div>
      <PageHeader
        title="Sales"
        description="Verkäufe senken den Lagerbestand."
        buttonText="New Sale"
        onButtonClick={handleOpen}
        disabled={error}
      />

      {loading && (
        <TableSkeleton>
          <SalesTable />
        </TableSkeleton>
      )}

      {!loading && !sales?.length && <ErrorMessage />}

      {!loading && sales?.length > 0 && (
        <SalesTable setInfo={setInfo} handleOpen={handleOpen} />
      )}
      <SalesModal
        open={open}
        handleClose={handleClose}
        info={info}
        setInfo={setInfo}
      />
    </div>
  );
};

export default Sales;
