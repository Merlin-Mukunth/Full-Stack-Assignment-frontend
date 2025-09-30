import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, IconButton, Menu, MenuItem } from "@mui/material";
import AccountCircle from "@mui/icons-material/AccountCircle";
import TaskManager from "./components/Tasks/TaskManager";
import AuthPage from "./components/Auth/Authpage";
import { logout } from "./slices/authSlice";

function App() {
  const dispatch = useDispatch();
  const { token, user } = useSelector((s) => s.auth); 
  console.log('user---',user?.username)
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    dispatch(logout());
    handleMenuClose();
  };

  return (
    <Router>
      {token && (
        <AppBar position="static">
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

            <Typography variant="h6" component="div">
              ToDo App
            </Typography>

            {/* Center - Navigation */}
            <Typography variant="h6" component="div">
              <Link to="/tasks" style={{ color: "white", textDecoration: "none" }}>
                To-do List
              </Link>
            </Typography>

            {/* Right - Profile Menu */}
            <div>
              <IconButton size="large" color="inherit" onClick={handleMenuOpen}>
                <AccountCircle />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem disabled>Username: {user?.username}</MenuItem>
                <MenuItem disabled>Email: {user?.email}</MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </div>
          </Toolbar>
        </AppBar>
      )}

      {/* Routes */}
      <Routes>
        {!token ? (
          <Route path="*" element={<AuthPage />} />
        ) : (
          <>
            <Route path="/tasks" element={<TaskManager />} />
            <Route path="*" element={<Navigate to="/tasks" />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
