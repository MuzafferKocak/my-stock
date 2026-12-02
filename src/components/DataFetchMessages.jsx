import { Box, Card, Skeleton, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

//* Leere Liste: freundlicher Hinweis statt Warnung.
export const ErrorMessage = ({ text = "Noch keine Einträge vorhanden." }) => {
  return (
    <Card
      sx={{
        mt: 2,
        py: 6,
        px: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
        textAlign: "center",
        borderStyle: "dashed",
      }}
    >
      <Inventory2OutlinedIcon aria-hidden="true" sx={{ fontSize: 40, color: "text.secondary" }} />
      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
        {text}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Lege den ersten Eintrag über den Knopf oben rechts an.
      </Typography>
    </Card>
  );
};

//* Platzhalter-Karten waehrend des Ladens:
export const CardSkeleton = () => {
  return (
    <Grid container spacing={2} sx={{ mt: 1 }} aria-busy="true" aria-label="Wird geladen">
      {[1, 2, 3].map((i) => (
        <Grid key={i} size={{ xs: 12, sm: 6, lg: 4 }}>
          <Card>
            <Skeleton variant="rectangular" height={150} />
            <Box sx={{ p: 2 }}>
              <Skeleton width="60%" height={28} />
              <Skeleton width="80%" />
              <Skeleton width="40%" />
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export const TableSkeleton = () => {
  return (
    <Card sx={{ mt: 1, p: 2 }} aria-busy="true" aria-label="Wird geladen">
      <Skeleton variant="rounded" height={44} sx={{ mb: 1 }} />
      {[1, 2, 3, 4, 5].map((i) => (
        <Skeleton key={i} height={40} />
      ))}
    </Card>
  );
};
