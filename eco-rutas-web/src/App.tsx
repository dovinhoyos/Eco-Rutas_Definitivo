import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import Login from "@/pages/Login";
import Register from "@/pages/Register";

function Protected({ children }: { children: JSX.Element }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function Home() {
  const { user, logout } = useAuth();
  return (
    <div className="p-6">
      <h1 className="text-2xl">Hola {user?.fullName ?? user?.email}</h1>
      <p className="text-slate-600">Dashboard eco-rutas 👟🚲🚌</p>
      <button
        className="mt-4 bg-black text-white rounded px-3 py-2"
        onClick={logout}
      >
        Salir
      </button>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <Protected>
                <Home />
              </Protected>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
