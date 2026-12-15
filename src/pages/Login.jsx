
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const Login = () => {
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("admin@example.com");
//   const [password, setPassword] = useState("admin123");
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     const result = await login(email, password);

//     if (result.success) {
//       navigate("/dashboard", { replace: true });
//     } else {
//       setError(result.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-8">

//       <form
//         onSubmit={handleLogin}
//         className="w-full max-w-md p-6 sm:p-8 rounded-2xl bg-white shadow-xl space-y-6"
//       >
//         {/* Government Logos */}
//         <div className="flex items-center justify-center gap-8">
//           <img
//             src="/em.png"
//             alt="सत्यमेव जयते"
//             className="h-12 sm:h-14 w-auto object-contain"
//             onError={(e) => {
//               e.currentTarget.style.display = "none";
//             }}
//           />

//           <img
//             src="/maharashtra.png"
//             alt="महाराष्ट्र शासन"
//             className="h-12 sm:h-16 w-auto object-contain"
//             onError={(e) => {
//               e.currentTarget.style.display = "none";
//             }}
//           />
//         </div>

//         {/* Login Heading */}
//         <div className="text-center space-y-2">
//           <h1 className="text-2xl font-bold text-slate-900">
//             Welcome Back
//           </h1>

//           <p className="text-sm text-slate-500">
//             Sign in to access your dashboard
//           </p>
//         </div>

//         {/* Error */}
//         {error && (
//           <p className="text-sm text-red-500 bg-red-50 p-3 rounded-lg">
//             {error}
//           </p>
//         )}

//         {/* Email */}
//         <div className="space-y-2">
//           <label className="text-sm font-medium text-slate-700">
//             Email Address
//           </label>

//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full p-3 rounded-lg border border-slate-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
//             required
//           />
//         </div>

//         {/* Password */}
//         <div className="space-y-2">
//           <label className="text-sm font-medium text-slate-700">
//             Password
//           </label>

//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full p-3 rounded-lg border border-slate-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
//             required
//           />
//         </div>

//         {/* Login Button */}
//         <button
//           type="submit"
//           className="w-full p-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
//         >
//           Sign In
//         </button>

//         {/* Footer */}
//         <p className="text-center text-xs text-slate-400">
//           © 2026 All Rights Reserved.
//         </p>

//       </form>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const result = await login(email, password);
    if (result.success) {
      navigate("/dashboard", { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 dark:bg-gray-950">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md space-y-6 rounded-2xl bg-white p-6 shadow-xl dark:border dark:border-gray-800 dark:bg-gray-900 sm:p-8"
      >
        <div className="flex items-center justify-center gap-8">
          <img
            src="/em.png"
            alt="सत्यमेव जयते"
            className="h-12 w-auto object-contain sm:h-14"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <img
            src="/maharashtra.png"
            alt="महाराष्ट्र शासन"
            className="h-12 w-auto object-contain sm:h-16"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </div>

        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Welcome Back
          </h1>
          <p className="text-sm text-slate-500 dark:text-gray-400">
            Sign in to access your dashboard
          </p>
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-500 dark:bg-red-950/50">
            {error}
          </p>
        )}

        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11"
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-11"
          required
        />

        <Button type="submit" className="h-11 w-full">
          Sign In
        </Button>

        <p className="text-center text-xs text-slate-400">
          © 2026 All Rights Reserved.
        </p>
      </form>
    </div>
  );
};

export default Login;