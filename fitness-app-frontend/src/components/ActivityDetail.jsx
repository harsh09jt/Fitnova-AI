import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, CircularProgress, Button, Chip } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import LightbulbRoundedIcon from "@mui/icons-material/LightbulbRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import TimerRoundedIcon from "@mui/icons-material/TimerRounded";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import { getActivityDetail } from "../services/api";
import { colors, cardSx, activityPalette } from "../theme/tokens";

function InsightColumn({ title, icon, iconColor, items, empty }) {
  return (
    <Box sx={{ ...cardSx, p: 3, height: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
        {React.cloneElement(icon, { sx: { color: iconColor, fontSize: 22 } })}
        <Typography sx={{ color: colors.textPrimary, fontWeight: 800 }}>{title}</Typography>
      </Box>
      {items && items.length > 0 ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {items.map((item, i) => <Typography key={i} sx={{ color: colors.textPrimary, fontSize: "0.88rem", lineHeight: 1.5, p: 1.2, bgcolor: "#f1f5f9", borderRadius: 2 }}>• {item}</Typography>)}
        </Box>
      ) : (
        <Typography sx={{ color: colors.textMuted, fontSize: "0.85rem" }}>{empty}</Typography>
      )}
    </Box>
  );
}

export default function ActivityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let interval, cancelled = false;
    const fetchActivityDetail = async () => {
      try {
        const response = await getActivityDetail(id);
        if (cancelled) return;
        setActivity(response.data);
        setLoading(false);
      } catch (error) {}
    };
    fetchActivityDetail();
    interval = setInterval(fetchActivityDetail, 3000);
    return () => { cancelled = true; clearInterval(interval); };
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ height: "60vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 3 }}>
        <CircularProgress sx={{ color: colors.purple }} size={54} />
        <Typography sx={{ color: colors.textPrimary, fontWeight: 700 }}>🤖 AI is analyzing your workout…</Typography>
      </Box>
    );
  }

  const type = activity.activityType || activity.type;
  const { color, bg } = activityPalette(type);

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto" }}>
      <Button onClick={() => navigate("/activities")} startIcon={<ArrowBackRoundedIcon />} sx={{ color: colors.textSecondary, mb: 3, textTransform: "none", fontWeight: 600 }}>Back to Activities</Button>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1.4fr" }, gap: 3, mb: 3 }}>
        <Box sx={{ ...cardSx, p: 3, display: "flex", flexDirection: "column", gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box sx={{ width: 56, height: 56, borderRadius: "50%", bgcolor: bg, display: "grid", placeItems: "center" }}><TrendingUpRoundedIcon sx={{ color, fontSize: 28 }} /></Box>
            <Box><Typography sx={{ color: colors.textPrimary, fontWeight: 900, fontSize: "1.3rem" }}>{type}</Typography><Typography sx={{ color: colors.textSecondary, fontSize: "0.85rem" }}>Today</Typography></Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            <Chip icon={<TimerRoundedIcon sx={{ fontSize: 16, color: `${colors.blue} !important` }} />} label={`${activity.duration} min`} sx={{ bgcolor: "rgba(59,130,246,0.15)", color: colors.textPrimary, fontWeight: 700 }} />
            <Chip icon={<LocalFireDepartmentRoundedIcon sx={{ fontSize: 16, color: `${colors.orange} !important` }} />} label={`${activity.calorieBurned} kcal`} sx={{ bgcolor: "rgba(245,158,11,0.15)", color: colors.textPrimary, fontWeight: 700 }} />
          </Box>
        </Box>
        <Box sx={{ ...cardSx, p: 3, display: "flex", gap: 2.5, alignItems: "flex-start", background: "linear-gradient(160deg, #f8fafc 0%, #f1f5f9 100%)" }}>
          <Box sx={{ width: 48, height: 48, borderRadius: 3, background: "linear-gradient(135deg, #7C3AED 0%, #2563EB 100%)", display: "grid", placeItems: "center", flexShrink: 0 }}><SmartToyRoundedIcon sx={{ color: "#fff", fontSize: 26 }} /></Box>
          <Box><Typography sx={{ color: colors.textPrimary, fontWeight: 800, mb: 0.5 }}>AI Analysis</Typography><Typography sx={{ color: colors.textSecondary, fontSize: "0.9rem", lineHeight: 1.6 }}>{activity.recommendation || "Analysis will appear here once it's ready."}</Typography></Box>
        </Box>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 3, mb: 3 }}>
        <InsightColumn title="Improvements" icon={<TrendingUpRoundedIcon />} iconColor={colors.green} items={activity.improvements} empty="No specific improvements noted." />
        <InsightColumn title="Suggestions" icon={<LightbulbRoundedIcon />} iconColor={colors.blue} items={activity.suggestion} empty="No workout suggestions yet." />
        <InsightColumn title="Safety Tips" icon={<ShieldRoundedIcon />} iconColor={colors.orange} items={activity.safety} empty="No safety notes yet." />
      </Box>

      <Box sx={{ ...cardSx, p: 4, display: "flex", alignItems: "center", gap: 2, background: "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)", border: "none" }}>
        <StarRoundedIcon sx={{ color: "#fff", fontSize: 32 }} />
        <Box><Typography sx={{ color: "#fff", fontWeight: 800, fontSize: "1.1rem" }}>You're doing amazing!</Typography><Typography sx={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9rem" }}>Consistency today leads to a stronger tomorrow.</Typography></Box>
      </Box>
    </Box>
  );
}