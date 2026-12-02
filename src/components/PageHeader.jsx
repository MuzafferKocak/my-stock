import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

//* Einheitlicher Seitenkopf: Titel, Beschreibung und "Neu"-Knopf.
const PageHeader = ({ title, description, buttonText, onButtonClick, disabled }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        gap: 2,
        mb: 3,
      }}
    >
      <Box>
        <Typography variant="h4" component="h2">
          {title}
        </Typography>
        {description && (
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
            {description}
          </Typography>
        )}
      </Box>
      {buttonText && (
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onButtonClick}
          disabled={disabled}
          sx={{ flexShrink: 0 }}
        >
          {buttonText}
        </Button>
      )}
    </Box>
  );
};

export default PageHeader;
