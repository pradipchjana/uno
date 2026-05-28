import React from "react";
import "./SettingsButton.css";

interface Props {
  onClick?: () => void;
}

export function SettingsButton({ onClick }: Props) {
  return (
    <button className="settings-btn" onClick={onClick} aria-label="Settings">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"
          stroke="#cfe6ff"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06A2 2 0 1 1 2.29 16.88l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82L4.27 3.7A2 2 0 1 1 7.1.87l.06.06A1.65 1.65 0 0 0 8.98 1.26 1.65 1.65 0 0 0 10 0H10a2 2 0 0 1 4 0h.09c.45 0 .88.17 1.21.48.3.29.5.66.55 1.07.05.45.2.89.47 1.28.25.36.58.66.96.85.47.24.98.35 1.5.3.47-.04.92.07 1.29.32.36.24.66.58.85.96.25.47.35.99.3 1.5-.05.47.07.92.32 1.29.24.36.58.66.96.85.39.27.83.42 1.28.47.41.05.78.25 1.07.55.31.33.48.76.48 1.21v.09c0 .98-.63 1.82-1.5 2.12z"
          stroke="#cfe6ff"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default SettingsButton;
