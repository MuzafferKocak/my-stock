import { Box, Card, Link, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import image from "../assets/stack.jpg";
import Logo from "../assets/mek.png";
import { colors } from "../styles/theme";

//* Gemeinsamer Rahmen fuer Login und Registrieren:
//* links Bildflaeche (nur Desktop), rechts das Formular.
const AuthLayout = ({ title, subtitle, children, footerText, footerLink, footerTo }) => {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex" }}>
      {/* Bildflaeche */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flex: "1 1 50%",
          flexDirection: "column",
          justifyContent: "flex-end",
          p: 6,
          color: "#FFFFFF",
          backgroundColor: colors.sidebar,
          backgroundImage: `linear-gradient(180deg, rgba(15,23,42,0.35) 0%, rgba(15,23,42,0.92) 75%), url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Typography variant="h3" component="p" sx={{ mb: 1.5 }}>
          My Stock
        </Typography>
        <Typography sx={{ maxWidth: 440, color: "#CBD5E1", fontSize: "1.1rem" }}>
          Einkäufe, Verkäufe und Lagerbestand an einem Ort – immer auf dem
          aktuellen Stand.
        </Typography>
      </Box>

      {/* Formular */}
      <Box
        sx={{
          flex: "1 1 50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, sm: 4 },
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 440 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
            <Box
              component="img"
              src={Logo}
              alt=""
              sx={{ width: 40, height: 40, borderRadius: "50%" }}
            />
            <Typography sx={{ fontWeight: 700, fontSize: "1.1rem" }}>My Stock</Typography>
          </Box>

          <Card sx={{ p: { xs: 3, sm: 4 } }}>
            <Typography variant="h4" component="h1">
              {title}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
              {subtitle}
            </Typography>
            {children}
          </Card>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: "center" }}>
            {footerText}{" "}
            <Link component={RouterLink} to={footerTo} sx={{ fontWeight: 600 }}>
              {footerLink}
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default AuthLayout;
