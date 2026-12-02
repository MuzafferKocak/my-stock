import * as React from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import { Box, Divider, Typography } from "@mui/material";
import useStockRequest from "../../services/useStockRequest";
import CardActionsBar from "../CardActionsBar";
import { colors } from "../../styles/theme";

export default function BrandCard({ brand, handleOpen, setInfo }) {
  const { deleteStock } = useStockRequest();

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardMedia
        component="img"
        image={brand?.image}
        alt={brand?.name ? `Logo von ${brand.name}` : ""}
        sx={{
          height: 140,
          objectFit: "contain",
          bgcolor: colors.muted,
          p: 2,
        }}
      />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          pl: 2,
          pr: 1,
          py: 1,
          flexGrow: 1,
        }}
      >
        <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600 }} noWrap>
          {brand?.name}
        </Typography>
      </Box>
      <Divider />
      <Box sx={{ px: 1, py: 0.5 }}>
        <CardActionsBar
          name={brand?.name}
          onEdit={() => {
            setInfo(brand);
            handleOpen();
          }}
          onDelete={() => deleteStock("brands", brand?._id)}
        />
      </Box>
    </Card>
  );
}
