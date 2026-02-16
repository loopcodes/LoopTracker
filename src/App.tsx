import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useStore } from "./store/useStore";
import Layout from "./components/Layout";
import DashboardPage from "./pages/Dashboard";
import TransactionsPage from "./pages/Transactions";
import AnalyticsPage from "./pages/Analytics";
import BudgetingPage from "./pages/Budgeting";
import SavingsPage from "./pages/Savings";
import OnboardingPage from "./pages/Onboarding";
import Loader from "./components/ui/Loader";

const App = () => {
  const onboarded = useStore((s) => s.user.onboarded);

  return (
<Router>
  <Routes>
    {/* Onboarding */}
    {!onboarded && (
      <>
        <Route path="/" element={<OnboardingPage />} />
        <Route path="/loader" element={<Loader />} />
      </>
    )}

    {/* App */}
    {onboarded && (
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/budgeting" element={<BudgetingPage />} />
        <Route path="/savings" element={<SavingsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
      </Route>
    )}

    <Route path="*" element={<Navigate to="/" />} />
  </Routes>
</Router>

  );
};

export default App;
