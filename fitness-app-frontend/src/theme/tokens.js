export const colors = {
  bg: "#f8fafc",             // Clean off-white background
  surface: "#ffffff",        // Pure white cards
  surfaceRaised: "#f1f5f9",  // Muted light grey items
  sidebar: "#ffffff",        // Clean white navigation panel
  border: "#e2e8f0",         // Subtle border divider
  
  textPrimary: "#0f172a",    // Deep dark slate for primary text
  textSecondary: "#475569",  // Muted grey for descriptions
  textMuted: "#94a3b8",      // Light grey for small timestamps
  
  brandPrimary: "#2E0E6D",   // Deep signature royal purple
  brandAccent: "#E11D48",    // Neon rose / red accent
  
  blue: "#2563EB",
  orange: "#EA580C",
  green: "#16A34A",
  red: "#DC2626",
  purple: "#7C3AED"
};

export const gradients = {
  brand: "linear-gradient(135deg, #2E0E6D 0%, #4C1D95 100%)",
  action: "linear-gradient(135deg, #E11D48 0%, #BE123C 100%)",
  brandHover: "linear-gradient(135deg, #1a0847 0%, #3b1175 100%)",
  sunset: "linear-gradient(135deg, #FFEDD5 0%, #FEE2E2 100%)", 
};

export const cardSx = {
  position: "relative",
  borderRadius: "20px",
  border: "1px solid #e2e8f0",
  background: "#ffffff",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03), 0 1px 3px rgba(0, 0, 0, 0.01)",
  overflow: "hidden",
  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
};

export const inputSx = {
  "& .MuiOutlinedInput-root": {
    color: colors.textPrimary,
    borderRadius: "12px",
    background: "#ffffff",
    "& fieldset": {
      borderColor: "#cbd5e1",
    },
    "&:hover fieldset": {
      borderColor: "#94a3b8",
    },
    "&.Mui-focused fieldset": {
      borderColor: colors.brandPrimary,
      borderWidth: "1.5px",
    },
  },
  "& .MuiInputLabel-root": {
    color: colors.textSecondary,
    "&.Mui-focused": {
      color: colors.brandPrimary,
    },
  },
};

export const activityPalette = (type) => {
  const t = String(type || "").toUpperCase();
  const map = {
    RUNNING: { key: "run", color: "#E11D48", bg: "#FFE4E6" },
    WALKING: { key: "walk", color: "#2563EB", bg: "#DBEAFE" },
    CYCLING: { key: "cycle", color: "#16A34A", bg: "#DCFCE7" },
    WEIGHT_TRAINING: { key: "gym", color: "#EA580C", bg: "#FFEDD5" },
    YOGA: { key: "yoga", color: "#7C3AED", bg: "#F3E8FF" },
  };
  return map[t] || { key: "workout", color: "#475569", bg: "#F1f5f9" };
};