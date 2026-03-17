import { Box, Button, Stack } from "@mui/material";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation(); 
  const dispatch = useDispatch();

  const isActive = (path) => location.pathname === path;

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      
      <Box sx={{ width: 220, bgcolor: "#000", color: "#fff", p: 2 }}>
        <h3>Vault</h3>

        <Stack spacing={2} sx={{ pt: 2 }}>
          
          <Button
            onClick={() => navigate("/")}
            sx={{
              bgcolor: isActive("/") ? "#fff" : "transparent",
              color: isActive("/") ? "#000" : "#fff",
              "&:hover": {
                bgcolor: isActive("/") ? "#eee" : "#1565c0",
              },
            }}
          >
            All Credentials
          </Button>

          <Button
            onClick={() => navigate("/add")}
            sx={{
              bgcolor: isActive("/add") ? "#fff" : "transparent",
              color: isActive("/add") ? "#000" : "#fff",
              "&:hover": {
                bgcolor: isActive("/add") ? "#eee" : "#1565c0",
              },
            }}
          >
            Add Credential
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => dispatch(logout())}
          >
            Logout
          </Button>
        </Stack>
      </Box>

      <Box sx={{ flex: 1, p: 3 }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;