import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { NAV_LINKS } from "../utils/constants.ts";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: "220px",
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          bgcolor: "#393939",
          p: 2,
        },
      }}
    >
      <Box>
        <img src="/reco-logo.png" alt="RECO" />
      </Box>

      <List>
        {NAV_LINKS?.map((linkItem) => (
          <ListItem key={linkItem.label} disablePadding>
            <ListItemButton
              component={Link}
              to={linkItem.path}
              sx={{
                borderLeft: "3px solid",
                p: "4px 16px",
                borderColor:
                  location.pathname === linkItem.path
                    ? "#B5E600"
                    : "transparent",
              }}
            >
              <ListItemText
                sx={{
                  color: "#FFF",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                {linkItem.label}
              </ListItemText>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
