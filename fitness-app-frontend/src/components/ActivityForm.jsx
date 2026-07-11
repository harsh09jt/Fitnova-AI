import React, { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import { addActivity } from "../services/api";
import { colors, cardSx, inputSx } from "../theme/tokens";

const ACTIVITY_TYPES = [
  { value: "RUNNING", label: "🏃 Running" },
  { value: "WALKING", label: "🚶 Walking" },
  { value: "CYCLING", label: "🚴 Cycling" },
  { value: "SWIMMING", label: "🏊 Swimming" },
  { value: "WEIGHT_TRAINING", label: "🏋️ Weight Training" },
  { value: "YOGA", label: "🧘 Yoga" },
  { value: "HIT", label: "⚡ HIIT" },
  { value: "CARDIO", label: "❤️ Cardio" },
  { value: "STRETCHING", label: "🤸 Stretching" },
  { value: "OTHER", label: "✨ Other" },
];

const TIPS = ["Stay consistent", "Drink plenty of water", "Warm up before exercise", "Cool down after workout"];

const emptyActivity = () => ({
  type: "RUNNING",
  duration: "",
  calorieBurned: "",
  startTime: new Date().toISOString(),
  additionalMetrics: "",
});

export default function ActivityForm() {
  const [activity, setActivity] = useState(emptyActivity());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await addActivity({
        ...activity,
        duration: Number(activity.duration) || 0,
        calorieBurned: Number(activity.calorieBurned) || 0,
      });
      navigate("/activities");
    } catch (err) {
      console.error(err);
      setError("Couldn't save this activity. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ color: colors.textPrimary, fontWeight: 900, fontSize: "2rem", letterSpacing: "-1px" }}>
          Add New Activity
        </Typography>
        <Typography sx={{ color: colors.textSecondary, mt: 0.5 }}>
          Track your workout to get AI-powered recommendations
        </Typography>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" }, gap: 3, alignItems: "start" }}>
        <Box component="form" onSubmit={handleSubmit} sx={{ ...cardSx, p: 4 }}>
          <Typography sx={{ color: colors.textPrimary, fontWeight: 800, fontSize: "1.1rem", mb: 3 }}>
            Workout Details
          </Typography>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2.5, mb: 2.5 }}>
            <FormControl fullWidth sx={inputSx}>
              <InputLabel>Activity Type</InputLabel>
              <Select value={activity.type} label="Activity Type" onChange={(e) => setActivity({ ...activity, type: e.target.value })}>
                {ACTIVITY_TYPES.map((t) => <MenuItem key={t.value} value={t.value}>{t.label}</MenuItem>)}
              </Select>
            </FormControl>

            <TextField fullWidth label="Duration (minutes)" type="number" inputProps={{ min: 0 }} sx={inputSx} value={activity.duration} onChange={(e) => setActivity({ ...activity, duration: e.target.value })} required />
          </Box>

          <Box sx={{ mb: 2.5 }}>
            <TextField fullWidth label="Calories Burned" type="number" inputProps={{ min: 0 }} sx={inputSx} value={activity.calorieBurned} onChange={(e) => setActivity({ ...activity, calorieBurned: e.target.value })} required />
          </Box>

          <Box sx={{ mb: 3 }}>
            <TextField fullWidth multiline minRows={3} label="Additional Notes (optional)" placeholder="How was your workout?" sx={inputSx} value={activity.additionalMetrics} onChange={(e) => setActivity({ ...activity, additionalMetrics: e.target.value })} />
          </Box>

          {error && <Typography sx={{ color: colors.red, fontWeight: 600, mb: 2, fontSize: "0.9rem" }}>{error}</Typography>}

          <Button type="submit" disabled={submitting} startIcon={<AddRoundedIcon />} sx={{ py: 1.6, px: 4, borderRadius: 3, fontWeight: 800, textTransform: "none", color: "#fff", background: "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)", boxShadow: "0 10px 25px rgba(124,58,237,0.3)" }}>
            {submitting ? "Saving…" : "Track Activity"}
          </Button>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <Box sx={{ ...cardSx, p: 4, textAlign: "center", background: "linear-gradient(160deg, #f8fafc 0%, #f1f5f9 100%)" }}>
            <EmojiEventsRoundedIcon sx={{ fontSize: 44, color: "#f59e0b", mb: 1 }} />
            <Typography sx={{ color: colors.textPrimary, fontWeight: 800, fontSize: "1.1rem", mb: 0.5 }}>Keep it up!</Typography>
            <Typography sx={{ color: colors.textSecondary, fontSize: "0.88rem" }}>You're one step closer to your fitness goals.</Typography>
          </Box>
          <Box sx={{ ...cardSx, p: 4 }}>
            <Typography sx={{ color: colors.textPrimary, fontWeight: 800, mb: 2 }}>Tips</Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {TIPS.map((tip) => (
                <Box key={tip} sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                  <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: colors.green, flexShrink: 0 }} />
                  <Typography sx={{ color: colors.textSecondary, fontSize: "0.88rem" }}>{tip}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}