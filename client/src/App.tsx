import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ScreenDesigner from "@/desineBoard/ScreenDesigner";
import SidePanel from "./ButtonForm/SidePanel";
import { ButtonConfig } from "./consts";
import ProtectedRoute from "./auth/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import AuthCallbackPage from "./pages/AuthCallbackPage";

// ─── Main authenticated app (existing design board) ──────────────────────────

const DesignApp = () => {
  const [buttons, setButtons] = useState<ButtonConfig[]>([]);
  const [selectedButtonId, setSelectedButtonId] = useState<string | null>(null);

  const activeButton = buttons.find((b) => b.id === selectedButtonId) || null;

  return (
    <div className="flex gap-3 justify-center mx-10 mt-10">
      <ScreenDesigner
        setSelectedButtonId={setSelectedButtonId}
        buttons={buttons}
        setButtons={setButtons}
      />
      <SidePanel
        selectedButton={activeButton}
        setButtons={setButtons}
        buttons={buttons}
      />
    </div>
  );
};

// ─── Root router ─────────────────────────────────────────────────────────────

const App = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/auth/callback" element={<AuthCallbackPage />} />

      {/* Protected: redirect to /login if not authenticated */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DesignApp />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;

