
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import HomePage from "./pages/HomePage";
import Events from "./components/Events/Event";
import About from "./components/About/About";
import Pricing from "./components/Pricing/pricing";
import LoginPage from "./pages/LoginPage";
import SignUp from "./pages/SignUp";
import BudgetPlanner from "./components/BudgetPlanner/BudgetPlanner";
import Dashboard from "./Dashboard/Dashboard";
import Vendor from "./components/VendorDirectory/Vendor";
import ProtectedRoute from "./ProtectedRoute";
import useAuthStore from "./store/authStore";
import LoadingSpinner from "./components/LoadingSpinner";
import SavingGoals from "./components/SavingGoals/savings-goals";
import Payments from "./components/Payments/Payments";
import Contact from "./components/Events/booking";
import Quote from "./components/Events/quote";
import ForgotPassword from "./Password/forgot-password";


// ✅ Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const { init } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await init();
      } catch (error) {
        console.error("Authentication initialization failed:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, [init]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/events" element={<Events />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/signup" element={<SignUp />} />

        <Route
          path="/budgetplanner"
          element={
            <ProtectedRoute>
              <BudgetPlanner />
            </ProtectedRoute>
          }
        />
        <Route path="/payments" element={<Payments />} />
        <Route path="/savings-goals" element={<SavingGoals />} />
        <Route path="/vendors" element={<Vendor />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/booking" element={<Contact />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="*"
          element={
            <h1 className="text-center text-2xl mt-10">404 Not Found</h1>
          }
        />
      </Routes>

      {/* ✅ Add ToastContainer once at root */}
      <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  );
};

export default App;
