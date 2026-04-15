import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import PageNotFound from "./lib/PageNotFound";
import { AuthProvider, useAuth } from "@/lib/AuthContext";
import UserNotRegisteredError from "@/components/UserNotRegisteredError";
import DashboardLayout from "./components/DashboardLayout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Services from "./pages/Services";
import NewOrder from "./pages/NewOrder";
import MassOrder from "./pages/MassOrder";
import Orders from "./pages/Orders";
import AddFunds from "./pages/AddFunds";
import Tickets from "./pages/Tickets";
import APIAccess from "./pages/APIAccess";
import Affiliates from "./pages/Affiliates";
import ChildPanel from "./pages/ChildPanel";
import Refunds from "./pages/Refunds";
import Updates from "./pages/Updates";
import AccountSettings from "./pages/AccountSettings";
import AdminPanel from "./pages/AdminPanel";
import Auth from "./pages/Auth";

function AppSpinner() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-background">
      <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
    </div>
  );
}

function ProtectedLayout() {
  const location = useLocation();
  const { isLoadingAuth, isLoadingPublicSettings, isAuthenticated, authError, navigateToLogin } = useAuth();

  useEffect(() => {
    if (!isLoadingAuth && !isLoadingPublicSettings && !isAuthenticated) {
      navigateToLogin(location.pathname);
    }
  }, [isAuthenticated, isLoadingAuth, isLoadingPublicSettings, location.pathname, navigateToLogin]);

  if (isLoadingAuth || isLoadingPublicSettings) {
    return <AppSpinner />;
  }

  if (authError?.type === "user_not_registered") {
    return <UserNotRegisteredError />;
  }

  if (!isAuthenticated) {
    return <AppSpinner />;
  }

  return <DashboardLayout />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />

      <Route element={<DashboardLayout />}>
        <Route path="/services" element={<Services />} />
      </Route>

      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/order" element={<NewOrder />} />
        <Route path="/dashboard/mass-order" element={<MassOrder />} />
        <Route path="/dashboard/orders" element={<Orders />} />
        <Route path="/dashboard/funds" element={<AddFunds />} />
        <Route path="/dashboard/tickets" element={<Tickets />} />
        <Route path="/dashboard/api" element={<APIAccess />} />
        <Route path="/dashboard/affiliates" element={<Affiliates />} />
        <Route path="/dashboard/child-panel" element={<ChildPanel />} />
        <Route path="/dashboard/refunds" element={<Refunds />} />
        <Route path="/dashboard/updates" element={<Updates />} />
        <Route path="/dashboard/settings" element={<AccountSettings />} />
        <Route path="/dashboard/admin" element={<AdminPanel />} />
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AppRoutes />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App