  
// import { useEffect } from "react"
// import { useNavigate } from "react-router-dom"
// import useAuthStore from "../store/authStore"
// import { signOut } from "firebase/auth"
// import { auth } from "../firebaseConfig"

// const AuthComponent = () => {
//   const { user, isAuthenticated, logout, init } = useAuthStore()
//   const navigate = useNavigate()

//   useEffect(() => {
//     init()
//   }, [init])

//   const handleLogout = async () => {
//     try {
//       await signOut(auth)
//       logout()
//       localStorage.setItem("isAuthenticated", "false")
//       navigate("/")
//     } catch (error) {
//       console.error("Error signing out: ", error)
//     }
//   }

//   return (
//     <div className="p-4">
//       {isAuthenticated ? (
//         <div className="flex flex-col items-center">
//           <h1 className="text-xl font-bold mb-4">Welcome, {user?.email || "User"}</h1>
//           <button
//             onClick={handleLogout}
//             className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition duration-300"
//           >
//             Logout
//           </button>
//         </div>
//       ) : (
//         <div className="flex flex-col items-center">
//           <h1 className="text-xl font-bold mb-4">Please log in</h1>
//           <button
//             onClick={() => navigate("/login")}
//             className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition duration-300"
//           >
//             Go to Login
//           </button>
//         </div>
//       )}
//     </div>
//   )
// }

// export default AuthComponent

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";

const AuthComponent = () => {
  const { user, isAuthenticated, logout, init } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    init();
  }, [init]);

  const handleLogout = async () => {
    try {
      setError(null);
      setLoading(true);
      await signOut(auth);
      logout();
      sessionStorage.setItem("isAuthenticated", "false");
      navigate("/");
    } catch (error) {
      setError(error.message);
      console.error("Error signing out: ", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      {error && (
        <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}
      
      {isAuthenticated ? (
        <div className="flex flex-col items-center">
          {user?.photoURL && (
            <img 
              src={user.photoURL} 
              alt="Profile" 
              className="w-12 h-12 rounded-full mb-2"
            />
          )}
          <h1 className="text-xl font-bold mb-4">Welcome, {user?.email || "User"}</h1>
          <button
            onClick={handleLogout}
            disabled={loading}
            className={`bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition duration-300 ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Logging out..." : "Logout"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <h1 className="text-xl font-bold mb-4">Please log in</h1>
          <button
            onClick={() => navigate("/login")}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition duration-300"
          >
            Go to Login
          </button>
        </div>
      )}
    </div>
  );
};

export default AuthComponent;