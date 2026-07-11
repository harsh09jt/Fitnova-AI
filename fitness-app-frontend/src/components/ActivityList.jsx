import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import DirectionsRunRoundedIcon from "@mui/icons-material/DirectionsRunRounded";
import DirectionsWalkRoundedIcon from "@mui/icons-material/DirectionsWalkRounded";
import DirectionsBikeRoundedIcon from "@mui/icons-material/DirectionsBikeRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import SelfImprovementRoundedIcon from "@mui/icons-material/SelfImprovementRounded";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import TimerRoundedIcon from "@mui/icons-material/TimerRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import { getActivities } from "../services/api";
import { colors, activityPalette } from "../theme/tokens";

const glassCard = {
  position: "relative",
  borderRadius: "28px",
  border: "1px solid rgba(0,0,0,0.08)",
  background: "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.90) 100%)",
  backdropFilter: "blur(18px)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.03), inset 0 1px 0 rgba(255,255,255,0.8)",
  overflow: "hidden",
};

const sectionGlow = (color) => ({
  "&::before": {
    content: '""',
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: "50%",
    background: color,
    filter: "blur(70px)",
    opacity: 0.12,
    top: -60,
    right: -40,
    pointerEvents: "none",
  },
});

function activityIcon(type) {
  const { key, color } = activityPalette(type);
  const sx = { fontSize: 24, color };
  switch (key) {
    case "run": return <DirectionsRunRoundedIcon sx={sx} />;
    case "walk": return <DirectionsWalkRoundedIcon sx={sx} />;
    case "cycle": return <DirectionsBikeRoundedIcon sx={sx} />;
    case "gym": return <FitnessCenterRoundedIcon sx={sx} />;
    case "yoga": return <SelfImprovementRoundedIcon sx={sx} />;
    default: return <FitnessCenterRoundedIcon sx={sx} />;
  }
}

function formatWhen(iso) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();
  const time = date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (isToday) return `Today, ${time}`;
  if (isYesterday) return `Yesterday, ${time}`;
  return `${date.toLocaleDateString([], { month: "short", day: "numeric" })}, ${time}`;
}

function labelFor(type) {
  const t = String(type || "").toUpperCase();
  const map = {
    RUNNING: "Running",
    WALKING: "Walking",
    CYCLING: "Cycling",
    WEIGHT_TRAINING: "Gym Workout",
    YOGA: "Yoga",
    HIT: "HIIT",
    CARDIO: "Cardio",
    STRETCHING: "Stretching",
    OTHER: "Workout",
  };
  return map[t] || (type || "Workout");
}

function StatCard({ label, value, unit, icon, color }) {
  return (
    <Box sx={{ ...glassCard, ...sectionGlow(color), p: 2.4, minHeight: 138, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
        <Typography sx={{ color: colors.textSecondary, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em" }}>
          {label}
        </Typography>
        <Box sx={{ width: 40, height: 40, borderRadius: "14px", display: "grid", placeItems: "center", bgcolor: `${color}15`, border: `1px solid ${color}22` }}>
          {React.cloneElement(icon, { sx: { fontSize: 18, color } })}
        </Box>
      </Box>
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Typography sx={{ color: colors.textPrimary, fontSize: "2rem", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1 }}>
          {value}
        </Typography>
        {unit ? <Typography sx={{ mt: 0.8, color: colors.textMuted, fontSize: "0.82rem" }}>{unit}</Typography> : null}
      </Box>
    </Box>
  );
}

function ActivityRow({ activity, onOpen }) {
  const type = activity.type || activity.activityType;
  const { color, bg } = activityPalette(type);
  const duration = activity.duration ?? activity.durationMinutes ?? 0;

  return (
    <Box sx={{ ...glassCard, p: 2, display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap", transition: "all 0.22s ease", "&:hover": { transform: "translateY(-3px)", borderColor: `${color}44`, boxShadow: "0 12px 30px rgba(0,0,0,0.05)" } }}>
      <Box sx={{ width: 56, height: 56, borderRadius: "18px", background: bg, display: "grid", placeItems: "center", flexShrink: 0 }}>
        {activityIcon(type)}
      </Box>
      <Box sx={{ minWidth: 150, flex: "1 1 220px" }}>
        <Typography sx={{ color: colors.textPrimary, fontWeight: 800, fontSize: "1rem" }}>{labelFor(type)}</Typography>
        <Typography sx={{ color: colors.textMuted, fontSize: "0.82rem", mt: 0.4 }}>{formatWhen(activity.startTime)}</Typography>
      </Box>
      <Box sx={{ minWidth: 110, px: 1.5, py: 1.2, borderRadius: "18px", bgcolor: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.04)" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 0.4 }}>
          <TimerRoundedIcon sx={{ fontSize: 16, color: "#4DA3FF" }} />
          <Typography sx={{ color: colors.textPrimary, fontWeight: 700, fontSize: "0.92rem" }}>{duration} min</Typography>
        </Box>
        <Typography sx={{ color: colors.textMuted, fontSize: "0.72rem" }}>Duration</Typography>
      </Box>
      <Box sx={{ minWidth: 110, px: 1.5, py: 1.2, borderRadius: "18px", bgcolor: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.04)" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 0.4 }}>
          <LocalFireDepartmentRoundedIcon sx={{ fontSize: 16, color: "#FF8A3D" }} />
          <Typography sx={{ color: colors.textPrimary, fontWeight: 700, fontSize: "0.92rem" }}>{activity.calorieBurned || 0} kcal</Typography>
        </Box>
        <Typography sx={{ color: colors.textMuted, fontSize: "0.72rem" }}>Burned</Typography>
      </Box>
      <Chip label={String(type || "Workout").replaceAll("_", " ")} size="small" sx={{ color: color, bgcolor: bg, fontWeight: 700, textTransform: "capitalize" }} />
      <Button onClick={() => onOpen(activity.id)} endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />} sx={{ ml: "auto", color: "#fff", textTransform: "none", fontWeight: 800, borderRadius: "16px", px: 2.2, py: 1, background: "linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #2563EB 100%)" }}>
        View Details
      </Button>
    </Box>
  );
}

export default function ActivityList({ variant = "full" }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    getActivities().then((res) => { if (!cancelled) setActivities(res.data || []); }).catch(console.error).finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const sorted = useMemo(() => [...activities].sort((a, b) => new Date(b.startTime || 0) - new Date(a.startTime || 0)), [activities]);
  const totalWorkouts = activities.length;
  const totalCalories = activities.reduce((sum, a) => sum + Number(a.calorieBurned || 0), 0);
  const totalMinutes = activities.reduce((sum, a) => sum + Number(a.duration ?? a.durationMinutes ?? 0), 0);
  const avgCalories = totalWorkouts ? Math.round(totalCalories / totalWorkouts) : 0;

  const filtered = useMemo(() => {
    if (variant !== "full" || !searchTerm.trim()) return sorted;
    return sorted.filter((a) => labelFor(a.type || a.activityType).toLowerCase().includes(searchTerm.toLowerCase()));
  }, [sorted, searchTerm, variant]);

  const visible = variant === "dashboard" ? filtered.slice(0, 4) : filtered;

  return (
    <Box sx={{ minHeight: "100%", p: { xs: 2, md: 3 }, borderRadius: "32px", background: colors.bg }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 2, mb: 3.5 }}>
        <Box>
          <Typography sx={{ color: colors.textPrimary, fontWeight: 900, fontSize: { xs: "1.7rem", md: "2.1rem" }, letterSpacing: "-0.04em" }}>
            {variant === "dashboard" ? "Your Activities" : "All Activities"}
          </Typography>
          <Typography sx={{ color: colors.textSecondary, mt: 0.8, fontSize: "0.95rem" }}>
            {variant === "dashboard" ? "Track workouts, monitor progress, and unlock AI-powered insights." : "Search, review, and manage every workout you've logged."}
          </Typography>
        </Box>
        {variant === "dashboard" && (
          <Button onClick={() => navigate("/activities/new")} startIcon={<AddRoundedIcon />} sx={{ color: "#fff", textTransform: "none", fontWeight: 800, borderRadius: "18px", px: 2.4, py: 1.2, background: "linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)" }}>
            Add Activity
          </Button>
        )}
      </Box>

      {variant === "dashboard" && (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2,1fr)", xl: "repeat(4,1fr)" }, gap: 2, mb: 4 }}>
          <StatCard label="TOTAL WORKOUTS" value={totalWorkouts} unit="sessions" icon={<TrendingUpRoundedIcon />} color="#8B5CF6" />
          <StatCard label="TOTAL CALORIES" value={totalCalories} unit="kcal burned" icon={<LocalFireDepartmentRoundedIcon />} color="#F97316" />
          <StatCard label="TOTAL DURATION" value={`${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`} unit="tracked time" icon={<TimerRoundedIcon />} color="#3B82F6" />
          <StatCard label="AVG CAL / WORKOUT" value={avgCalories} unit="kcal average" icon={<BoltRoundedIcon />} color="#22C55E" />
        </Box>
      )}

      {variant === "full" && (
        <TextField placeholder="Search activity type..." size="small" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon sx={{ color: colors.textMuted, fontSize: 20 }} /></InputAdornment> }} sx={{ maxWidth: 360, width: "100%", mb: 3, "& .MuiOutlinedInput-root": { color: colors.textPrimary, borderRadius: "18px", background: "rgba(0,0,0,0.02)", "& fieldset": { borderColor: "rgba(0,0,0,0.08)" } } }} />
      )}

      {variant === "dashboard" && <Typography sx={{ color: colors.textPrimary, fontWeight: 800, fontSize: "1.12rem", mb: 2, letterSpacing: "-0.02em" }}>Recent Activities</Typography>}

      {loading ? (
        <Box sx={{ ...glassCard, p: 4 }}><Typography sx={{ color: colors.textSecondary }}>Loading activities...</Typography></Box>
      ) : visible.length === 0 ? (
        <Box sx={{ ...glassCard, p: 5, textAlign: "center" }}>
          <Typography sx={{ color: colors.textPrimary, fontWeight: 800, fontSize: "1.15rem", mb: 1 }}>No activities yet</Typography>
          <Button onClick={() => navigate("/activities/new")} sx={{ color: "#fff", textTransform: "none", fontWeight: 800, borderRadius: "16px", px: 3, py: 1.1, background: "linear-gradient(135deg, #7C3AED 0%, #2563EB 100%)" }}>Add Activity</Button>
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.6 }}>{visible.map((activity) => <ActivityRow key={activity.id} activity={activity} onOpen={(id) => navigate(`/activities/${id}`)} />)}</Box>
      )}

      {variant === "dashboard" && filtered.length > 4 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Button onClick={() => navigate("/activities")} endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />} sx={{ color: colors.textPrimary, border: "1px solid rgba(0,0,0,0.1)", bgcolor: "rgba(0,0,0,0.02)", borderRadius: "18px", px: 3, py: 1.1, fontWeight: 700, textTransform: "none" }}>View All Activities</Button>
        </Box>
      )}
    </Box>
  );
}