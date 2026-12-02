import { useEffect, useState } from "react";
import useStockRequest from "../services/useStockRequest";
import { useSelector } from "react-redux";
import { ErrorMessage, TableSkeleton } from "../components/DataFetchMessages";
import PurchasesTable from "../components/purchases/PurchasesTable";
import PurchasesModal from "../components/purchases/PurchasesModal";
import PageHeader from "../components/PageHeader";

const Purchases = () => {
  const { getStockData } = useStockRequest();
  const { purchases, loading, error } = useSelector((state) => state.stock);

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);

  const initialState = {
    firmId: "",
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
    getStockData();
  }, []); // eslint-disable-line

  return (
    <div>
      <PageHeader
        title="Purchases"
        description="Einkäufe erhöhen den Lagerbestand."
        buttonText="New Purchase"
        onButtonClick={handleOpen}
        disabled={error}
      />

      {loading && (
        <TableSkeleton>
          <PurchasesTable />
        </TableSkeleton>
      )}

      {!loading && !purchases?.length && <ErrorMessage />}

      {!loading && purchases?.length > 0 && (
        <PurchasesTable setInfo={setInfo} handleOpen={handleOpen} />
      )}
      <PurchasesModal
        open={open}
        handleClose={handleClose}
        info={info}
        setInfo={setInfo}
      />
    </div>
  );
};

export default Purchases;
