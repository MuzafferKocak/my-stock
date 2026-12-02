import { useEffect, useState } from "react";
import useStockRequest from "../services/useStockRequest";
import { useSelector } from "react-redux";
import Grid from "@mui/material/Grid2";
import FirmCard from "../components/firms/FirmCard";
import FirmModal from "../components/firms/FirmModal";
import { CardSkeleton, ErrorMessage } from "../components/DataFetchMessages";
import PageHeader from "../components/PageHeader";

const Firms = () => {
  const { getStock } = useStockRequest();
  const { firms, error, loading } = useSelector((state) => state.stock);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);

  const [info, setInfo] = useState({
    name: "",
    phone: "",
    image: "",
    address: "",
  });

  const handleClose = () => {
    setOpen(false);
    setInfo({
      name: "",
      phone: "",
      image: "",
      address: "",
    });
  };

  useEffect(() => {
    getStock("firms");
  }, []); // eslint-disable-line

  return (
    <div>
      <PageHeader
        title="Firms"
        description="Lieferanten, bei denen du einkaufst."
        buttonText="New Firm"
        onButtonClick={handleOpen}
        disabled={error}
      />

      <FirmModal
        open={open}
        handleClose={handleClose}
        info={info}
        setInfo={setInfo}
      />

      {loading && (
        <CardSkeleton />
      )}

      {!loading && !firms?.length && <ErrorMessage />}

      {!loading && firms?.length > 0 && (
        <Grid container spacing={2}>
          {firms.map((firm) => (
            <Grid key={firm._id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <FirmCard firm={firm} handleOpen={handleOpen} setInfo={setInfo} />
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  );
};

export default Firms;
