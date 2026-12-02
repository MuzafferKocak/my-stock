import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Box, Divider } from "@mui/material";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import useStockRequest from "../../services/useStockRequest";
import CardActionsBar from "../CardActionsBar";
import { colors } from "../../styles/theme";

const InfoRow = ({ icon, children }) => (
  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, color: "text.secondary" }}>
    <Box aria-hidden="true" sx={{ display: "flex", mt: "1px", "& svg": { fontSize: 18 } }}>
      {icon}
    </Box>
    <Typography variant="body2" sx={{ wordBreak: "break-word" }}>
      {children || "—"}
    </Typography>
  </Box>
);

export default function FirmCard({ firm, handleOpen, setInfo }) {
  const { deleteStock } = useStockRequest();

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardMedia
        component="img"
        image={firm?.image}
        alt={firm?.name ? `Logo von ${firm.name}` : ""}
        sx={{
          height: 160,
          objectFit: "contain",
          bgcolor: colors.muted,
          p: 2,
        }}
      />
      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 1 }}>
        <Typography variant="h6" component="h3" sx={{ lineHeight: 1.3 }}>
          {firm?.name}
        </Typography>
        <InfoRow icon={<PlaceOutlinedIcon />}>{firm?.address}</InfoRow>
        <InfoRow icon={<PhoneOutlinedIcon />}>{firm?.phone}</InfoRow>
      </CardContent>
      <Divider />
      <Box sx={{ px: 1, py: 0.5 }}>
        <CardActionsBar
          name={firm?.name}
          onEdit={() => {
            setInfo(firm);
            handleOpen();
          }}
          onDelete={() => deleteStock("firms", firm?._id)}
        />
      </Box>
    </Card>
  );
}
