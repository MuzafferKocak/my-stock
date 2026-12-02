import { Box } from "@mui/material";
import Grid from "@mui/material/Grid2";
import BrandCard from "../components/brand/BrandCard";
import { useEffect, useState } from "react";
import useStockRequest from "../services/useStockRequest";
import { useSelector } from "react-redux";
import BrandModal from "../components/brand/BrandModal";
import { CardSkeleton, ErrorMessage } from "../components/DataFetchMessages";
import PageHeader from "../components/PageHeader";

const Brands = () => {
  const { getStock } = useStockRequest();
  const { brands, loading, error } = useSelector((state) => state.stock);

  const [info, setInfo] = useState({ name: "", image: "" });
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setInfo({ name: "", image: "" });
  };

  useEffect(() => {
    getStock("brands");
  }, []); // eslint-disable-line

  return (
    <Box>
      <PageHeader
        title="Brands"
        description="Marken deiner Produkte."
        buttonText="New Brand"
        onButtonClick={handleOpen}
        disabled={error}
      />

      {loading && (
        <CardSkeleton />
      )}

      {!loading && !brands?.length && <ErrorMessage />}

      {!loading && brands?.length > 0 && (
        <Grid container spacing={2}>
          {brands.map((brand) => (
            <Grid key={brand._id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <BrandCard
                brand={brand}
                handleOpen={handleOpen}
                setInfo={setInfo}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <BrandModal
        open={open}
        handleClose={handleClose}
        info={info}
        setInfo={setInfo}
      />
    </Box>
  );
};

export default Brands;
