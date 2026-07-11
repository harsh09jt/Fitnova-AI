import { Box, Button, Typography, Paper, Avatar, Chip } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import { BrowserRouter as Router, Navigate, Route, Routes, Link, useLocation } from "react-router-dom";
import { setCredentials } from "./store/authSlice";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";
import { colors, gradients } from "./theme/tokens";

import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";
import FormatListBulletedRoundedIcon from "@mui/icons-material/FormatListBulletedRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const NAV_ITEMS = [
  { label: "Dashboard", to: "/dashboard", icon: DashboardRoundedIcon },
  { label: "Add Activity", to: "/activities/new", icon: AddCircleRoundedIcon },
  { label: "Activities", to: "/activities", icon: FormatListBulletedRoundedIcon },
  { label: "Profile", to: "/profile", icon: PersonRoundedIcon },
];

function Sidebar({ handleLogout, userEmail }) {
  const location = useLocation();
  return (
    <Box sx={{ width: 272, bgcolor: colors.sidebar, borderRight: `1px solid ${colors.border}`, display: { xs: "none", md: "flex" }, flexDirection: "column", justifyContent: "space-between", height: "100vh", position: "sticky", top: 0, p: 3.5 }}>
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 6 }}>
          <Box sx={{ width: 44, height: 44, borderRadius: 3, display: "grid", placeItems: "center", background: gradients.brand, flexShrink: 0 }}><FitnessCenterIcon sx={{ color: "#fff", fontSize: 24 }} /></Box>
          <Box>
            {/* यहाँ नाम चेंज कर दिया भाई */}
            <Typography sx={{ color: colors.textPrimary, fontWeight: 800, fontSize: "1.05rem", lineHeight: 1.1 }}>FitNova AI</Typography>
            {/* यहाँ सब-हेडिंग चेंज कर दी भाई */}
            <Typography sx={{ color: colors.textSecondary, fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.06em" }}>NEXT-GENERATION FITNESS</Typography>
          </Box>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {NAV_ITEMS.map(({ label, to, icon: Icon }) => {
            const active = location.pathname === to || (to !== "/dashboard" && location.pathname.startsWith(to));
            return (
              <Button key={to} component={Link} to={to} startIcon={<Icon sx={{ fontSize: 20 }} />} fullWidth sx={{ justifyContent: "flex-start", py: 1.4, px: 2, borderRadius: 3, textTransform: "none", fontWeight: 700, color: active ? colors.purple : colors.textSecondary, bgcolor: active ? "rgba(139,92,246,0.16)" : "transparent" }}>{label}</Button>
            );
          })}
          <Button onClick={handleLogout} startIcon={<LogoutRoundedIcon sx={{ fontSize: 20 }} />} fullWidth sx={{ justifyContent: "flex-start", py: 1.4, px: 2, mt: 1.5, borderRadius: 3, textTransform: "none", fontWeight: 700, color: colors.red }}>Logout</Button>
        </Box>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, pt: 3, borderTop: `1px solid ${colors.border}` }}>
        <Avatar sx={{ background: gradients.brand, width: 40, height: 40 }}>{(userEmail || "U")[0].toUpperCase()}</Avatar>
        <Box><Typography sx={{ color: colors.textPrimary, fontWeight: 700, fontSize: "0.85rem" }} noWrap>{userEmail ? userEmail.split("@")[0] : "Member"}</Typography><Typography sx={{ color: colors.textSecondary, fontSize: "0.75rem" }} noWrap>{userEmail || "signed in"}</Typography></Box>
      </Box>
    </Box>
  );
}

function LoginScreen({ onLogin }) {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", bgcolor: colors.bg }}>
      <Box sx={{ flex: 1, display: { xs: "none", md: "flex" }, flexDirection: "column", justifyContent: "center", px: 8 }}>
        <Typography sx={{ color: colors.textPrimary, fontWeight: 900, fontSize: "3.2rem" }}>Your Fitness.</Typography>
        <Typography sx={{ fontWeight: 900, fontSize: "3.2rem", mb: 3, color: colors.purple }}>AI Powered.</Typography>
        <Button size="large" onClick={onLogin} endIcon={<ArrowForwardRoundedIcon />} sx={{ py: 1.8, borderRadius: 3, fontWeight: 800, textTransform: "none", color: "#fff", background: gradients.brand }}>Continue with Keycloak</Button>
      </Box>
    </Box>
  );
}

export default function App() {
  const { token, tokenData, logIn, logOut } = useContext(AuthContext);
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => { if (token) { dispatch(setCredentials({ token, user: tokenData })); setAuthReady(true); } }, [token, tokenData, dispatch]);
  if (token && !authReady) return <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", bgcolor: colors.bg }}><Typography sx={{ color: colors.textPrimary }}>Loading your dashboard…</Typography></Box>;
  if (!token) return <LoginScreen onLogin={logIn} />;

  return (
    <Router>
      <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: colors.bg }}>
        <Sidebar handleLogout={logOut} userEmail={tokenData?.email} />
        <Box sx={{ flexGrow: 1, p: { xs: 3, md: 6 }, overflowX: "hidden" }}><Routes><Route path="/dashboard" element={<ActivityList variant="dashboard" />} /><Route path="/activities" element={<ActivityList variant="full" />} /><Route path="/activities/new" element={<ActivityForm />} /><Route path="/activities/:id" element={<ActivityDetail />} /><Route path="/" element={<Navigate to="/dashboard" replace />} /></Routes></Box>
      </Box>
    </Router>
  );
}