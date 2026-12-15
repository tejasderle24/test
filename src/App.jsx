
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";

// import { AuthProvider } from "./context/AuthContext";

// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import ProtectedRoute from "./components/ProtectedRoute";

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Routes>

//           <Route path="/login" element={<Login />} />

//           <Route element={<ProtectedRoute />}>
//             <Route
//               path="/dashboard"
//               element={<Dashboard />}
//             />
//           </Route>

//           <Route
//             path="*"
//             element={<Navigate to="/dashboard" replace />}
//           />

//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { EnvelopeProvider } from "./context/EnvelopeContext";

import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import PrintPage from "./pages/PrintPage";
import AddressesPage from "./pages/AddressesPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <EnvelopeProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                  <Route index element={<Navigate to="print" replace />} />
                  <Route path="print" element={<PrintPage />} />
                  <Route path="addresses" element={<AddressesPage />} />
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="settings" element={<SettingsPage />} />
                </Route>
              </Route>

              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </BrowserRouter>
        </EnvelopeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;