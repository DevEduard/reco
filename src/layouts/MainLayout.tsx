import { Box } from "@mui/material";
import Sidebar from "./Sidebar.tsx";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <Box sx={{ display: "flex", height: "100vh", backgroundColor: "#2E2E2E" }}>
      <Sidebar />

      <Box component="main" sx={{ flexGrow: 1, p: 2 }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
