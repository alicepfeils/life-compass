import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import { AppProvider, useAppContext } from "./context/AppContext";
import Login from "./pages/Login";
import OnboardingWizard from "./components/onboarding/OnboardingWizard";

// Real pages
import MyDay from "./pages/MyDay";
import MyJourney from "./pages/MyJourney";
import LifeWheelPage from "./pages/LifeWheelPage";
import Settings from "./pages/Settings";

const Index = () => {
  const { state } = useAppContext();
  if (state.onboardingComplete) return <Navigate to="/my-day" replace />;
  return <OnboardingWizard />;
};

const NotFound = () => <div className="p-8 text-center"><h1 className="text-4xl text-destructive font-bold">404</h1><p className="mt-2 text-muted-foreground">This page does not exist.</p></div>;

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
          <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="my-day" element={<MyDay />} />
            <Route path="my-journey" element={<MyJourney />} />
            <Route path="life-wheel" element={<LifeWheelPage />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
