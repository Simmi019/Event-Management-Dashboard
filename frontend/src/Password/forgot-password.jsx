import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { NavLink } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setIsLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage(
        `Password reset link has been sent to ${email}. Please check your inbox.`
      );
      setEmail("");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-20">
      <section className="min-h-screen flex items-center justify-center bg-gray-100 py-10">
        <div className="bg-white p-8 shadow-md rounded-lg max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">
            Forgot Password
          </h2>

          {message && (
            <p className="text-green-600 text-sm text-center mb-4">{message}</p>
          )}
          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Enter your email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 font-medium"
            >
              {isLoading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-600">
            Remembered your password?{" "}
            <NavLink
              to="/login"
              className="font-medium text-purple-600 hover:text-purple-500"
            >
              Log in
            </NavLink>
          </p>
        </div>
      </section>
    </div>
  );
};

export default ForgotPassword;
