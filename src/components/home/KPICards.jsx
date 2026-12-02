import { Box, Card, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import EuroIcon from "@mui/icons-material/Euro";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useSelector } from "react-redux";
import { colors } from "../../styles/theme";

export const formatEuro = (value) =>
  (value || 0).toLocaleString("de-DE", { style: "currency", currency: "EUR" });

const KPICards = () => {
  const { sales, purchases } = useSelector((state) => state.stock);

  const totalSales = sales?.reduce((acc, sale) => acc + sale.amount, 0) || 0;
  const totalPurchases =
    purchases?.reduce((acc, purchase) => acc + purchase.amount, 0) || 0;
  const profit = totalSales - totalPurchases;

  const kpiData = [
    {
      title: "Sales",
      caption: `${sales?.length || 0} Verkäufe`,
      icon: <EuroIcon />,
      amount: totalSales,
      color: colors.sales,
      bgColor: "#D1FAE5",
    },
    {
      title: "Profit",
      caption: profit < 0 ? "Verlust (Verkäufe − Einkäufe)" : "Verkäufe − Einkäufe",
      icon: profit < 0 ? <TrendingDownIcon /> : <TrendingUpIcon />,
      amount: profit,
      color: colors.profit,
      bgColor: "#FEF3C7",
    },
    {
      title: "Purchases",
      caption: `${purchases?.length || 0} Einkäufe`,
      icon: <ShoppingCartIcon />,
      amount: totalPurchases,
      color: colors.purchases,
      bgColor: "#E0E7FF",
    },
  ];

  return (
    <Grid container spacing={2}>
      {kpiData.map((data) => (
        <Grid key={data.title} size={{ xs: 12, sm: 4 }}>
          <Card sx={{ p: 2.5, height: "100%" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1.5,
              }}
            >
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                {data.title}
              </Typography>
              <Box
                aria-hidden="true"
                sx={{
                  display: "grid",
                  placeItems: "center",
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  bgcolor: data.bgColor,
                  color: data.color,
                }}
              >
                {data.icon}
              </Box>
            </Box>
            <Typography
              variant="h5"
              component="p"
              sx={{ fontVariantNumeric: "tabular-nums" }}
            >
              {formatEuro(data.amount)}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {data.caption}
            </Typography>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default KPICards;
