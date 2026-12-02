import { useEffect, useState } from "react";
import useStockRequest from "../services/useStockRequest";
import ProductTable from "../components/products/ProductTable";
import ProductModal from "../components/products/ProductModal";
import { useSelector } from "react-redux";
import { ErrorMessage, TableSkeleton } from "../components/DataFetchMessages";
import PageHeader from "../components/PageHeader";

const Products = () => {
  const { getStock } = useStockRequest();
  const { products, loading, error } = useSelector((state) => state.stock);

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);

  const initialState = { categoryId: "", brandId: "", name: "" };

  const [info, setInfo] = useState(initialState);

  const handleClose = () => {
    setOpen(false);
    setInfo(initialState);
  };

  useEffect(() => {
    getStock("products");
    getStock("categories");
    getStock("brands");
  }, []); // eslint-disable-line

  return (
    <div>
      <PageHeader
        title="Products"
        description="Alle Produkte mit aktuellem Lagerbestand."
        buttonText="New Product"
        onButtonClick={handleOpen}
        disabled={error}
      />

      {loading && (
        <TableSkeleton>
          <ProductTable />
        </TableSkeleton>
      )}

      {!loading && !products?.length && <ErrorMessage />}

      {!loading && products?.length > 0 && <ProductTable />}
      <ProductModal
        open={open}
        handleClose={handleClose}
        info={info}
        setInfo={setInfo}
      />
    </div>
  );
};

export default Products;
