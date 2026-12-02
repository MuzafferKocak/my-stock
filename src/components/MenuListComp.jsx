import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import InventoryIcon from "@mui/icons-material/Inventory";
import StoreIcon from "@mui/icons-material/Store";
import StarsIcon from "@mui/icons-material/Stars";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link as RouterLink, useLocation } from "react-router-dom";
import Logo from "../assets/mek.png";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { colors } from "../styles/theme";

export const menuItems = [
  { title: "Dashboard", icon: <DashboardCustomizeIcon />, path: "/stock" },
  { title: "Purchases", icon: <ShoppingCartIcon />, path: "/stock/purchases" },
  { title: "Sales", icon: <AttachMoneyIcon />, path: "/stock/sales" },
  { title: "Firms", icon: <StoreIcon />, path: "/stock/firms" },
  { title: "Brands", icon: <StarsIcon />, path: "/stock/brands" },
  { title: "Products", icon: <InventoryIcon />, path: "/stock/products" },
];

//* Ist dieser Menuepunkt die aktuelle Seite?
export const isActivePath = (pathname, path) =>
  path === "/stock"
    ? pathname.replace(/\/$/, "") === "/stock"
    : pathname.startsWith(path);

const socialBtnStyle = {
  color: colors.sidebarText,
  "&:hover": { color: "#FFFFFF", backgroundColor: "rgba(255,255,255,0.08)" },
};

const MenuListComp = ({ onNavigate }) => {
  const { pathname } = useLocation();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        px: 1.5,
        py: 2,
      }}
    >
      {/* Logo + Name */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 1, mb: 3 }}>
        <Box
          component="img"
          src={Logo}
          alt=""
          sx={{
            height: 40,
            width: 40,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.2)",
          }}
        />
        <Typography sx={{ color: "#FFFFFF", fontWeight: 700, fontSize: "1.1rem" }}>
          My Stock
        </Typography>
      </Box>

      <Typography
        sx={{
          px: 1.5,
          mb: 1,
          fontSize: "0.75rem",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#94A3B8",
        }}
      >
        Menu
      </Typography>

      <List disablePadding sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        {menuItems.map((item) => {
          const active = isActivePath(pathname, item.path);
          return (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                component={RouterLink}
                to={item.path}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                sx={{
                  borderRadius: 2,
                  minHeight: 44,
                  color: active ? "#FFFFFF" : colors.sidebarText,
                  backgroundColor: active ? "primary.main" : "transparent",
                  transition: "background-color 150ms ease, color 150ms ease",
                  "& .MuiListItemIcon-root": {
                    color: "inherit",
                    minWidth: 40,
                  },
                  "&:hover": {
                    backgroundColor: active ? "primary.dark" : "rgba(255,255,255,0.08)",
                    color: "#FFFFFF",
                  },
                  "&.Mui-focusVisible": {
                    outline: "2px solid #6EE7B7",
                    outlineOffset: 2,
                  },
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText
                  primary={item.title}
                  primaryTypographyProps={{ fontWeight: active ? 600 : 500 }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Social-Links unten */}
      <Box sx={{ mt: "auto", pt: 3, display: "flex", gap: 1, px: 1 }}>
        <Tooltip title="GitHub">
          <IconButton
            component="a"
            href="https://github.com/MuzafferKocak"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub-Profil"
            sx={socialBtnStyle}
          >
            <GitHubIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="LinkedIn">
          <IconButton
            component="a"
            href="https://www.linkedin.com/in/muzaffer-kocak/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn-Profil"
            sx={socialBtnStyle}
          >
            <LinkedInIcon />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default MenuListComp;
