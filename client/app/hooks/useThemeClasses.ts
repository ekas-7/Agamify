"use client";

import { useTheme } from "../contexts/ThemeContext";

export const useThemeClasses = () => {
  const { theme } = useTheme();

  return {
    // Background classes
    bg: theme === "dark" ? "bg-black" : "bg-white",
    bgOpposite: theme === "dark" ? "bg-white" : "bg-black",
    bgGlass: theme === "dark" ? "bg-white/10" : "bg-black/10",
    bgGlassHover: theme === "dark" ? "hover:bg-white/15" : "hover:bg-black/15",
    bgGlassStrong: theme === "dark" ? "bg-white/20" : "bg-black/20",
    bgOverlay: theme === "dark" ? "bg-black/60" : "bg-white/60",
    
    // Text classes
    text: theme === "dark" ? "text-white" : "text-black",
    textOpposite: theme === "dark" ? "text-black" : "text-white",
    textMuted: theme === "dark" ? "text-white/70" : "text-black/70",
    textMutedStrong: theme === "dark" ? "text-white/80" : "text-black/80",
    
    // Border classes
    border: theme === "dark" ? "border-white/10" : "border-black/10",
    borderStrong: theme === "dark" ? "border-white/20" : "border-black/20",
    borderHover: theme === "dark" ? "hover:border-white/25" : "hover:border-black/25",
    
    // Combined classes for common patterns
    glassCard: theme === "dark" 
      ? "bg-white/10 backdrop-blur-sm border border-white/10" 
      : "bg-black/10 backdrop-blur-sm border border-black/10",
    glassCardHover: theme === "dark"
      ? "hover:bg-white/15 hover:border-white/20"
      : "hover:bg-black/15 hover:border-black/20",
    
    // Button classes
    buttonPrimary: theme === "dark"
      ? "bg-white text-black hover:bg-gray-200"
      : "bg-black text-white hover:bg-gray-800",
    buttonSecondary: theme === "dark"
      ? "bg-white/10 text-white hover:bg-white/20"
      : "bg-black/10 text-black hover:bg-black/20",
    
    // Specific hover states for text
    textHover: theme === "dark" ? "hover:text-white" : "hover:text-black",
    textMutedHover: theme === "dark" ? "hover:text-white/90" : "hover:text-black/90",
  };
};
