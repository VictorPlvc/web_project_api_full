import { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Header from "./Header/Header.jsx";
import Gallery from "./Gallery.jsx";
import Login from "./Auth/Login.jsx";
import Register from "./Auth/Register.jsx";
import ProtectedRoute from "./Auth/ProtectedRoute.jsx";
import InfoTooltip from "./Auth/InfoTooltip.jsx";
import { authorize, checkToken, register } from "../utils/auth.js";
import createApi from "../utils/api.js";

const tokenKey = "around.jwt";

export default function App() {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(() => Boolean(localStorage.getItem(tokenKey)));
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();
  const api = useMemo(() => session && createApi(session.token), [session]);

  useEffect(() => {
    const token = localStorage.getItem(tokenKey);
    if (!token) return;
    const controller = new AbortController();

    checkToken(token, controller.signal)
      .then((user) => {
        if (!controller.signal.aborted) setSession({ token, user });
      })
      .catch((error) => {
        if (!controller.signal.aborted && [400, 401, 403].includes(error.status)) {
          localStorage.removeItem(tokenKey);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setChecking(false);
      });

    return () => controller.abort();
  }, []);

  const handleSignOut = useCallback(() => {
    localStorage.removeItem(tokenKey);
    setSession(null);
    navigate("/signin", { replace: true });
  }, [navigate]);

  async function handleRegister(credentials) {
    setSubmitting(true);
    try {
      await register(credentials);
      navigate("/signin", { replace: true });
      setNotification({ success: true });
    } catch {
      setNotification({ success: false });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignIn(credentials) {
    setSubmitting(true);
    try {
      const { token } = await authorize(credentials);
      if (typeof token !== "string" || !token) throw new Error("La API no devolvió un token.");
      const user = await checkToken(token);
      localStorage.setItem(tokenKey, token);
      setSession({ token, user });
      navigate("/", { replace: true });
    } catch {
      setNotification({ success: false });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page__content">
      <Header email={session?.user.email} checking={checking} onSignOut={handleSignOut} />
      {checking ? (
        <p className="auth__status" role="status">Comprobando la sesión…</p>
      ) : (
        <Routes>
          <Route path="/" element={
            <ProtectedRoute session={session}>
              {session && <Gallery api={api} user={session.user} />}
            </ProtectedRoute>
          } />
          <Route path="/signin" element={session ? <Navigate to="/" replace />
            : <Login onSubmit={handleSignIn} submitting={submitting} />} />
          <Route path="/signup" element={session ? <Navigate to="/" replace />
            : <Register onSubmit={handleRegister} submitting={submitting} />} />
          <Route path="*" element={<Navigate to={session ? "/" : "/signin"} replace />} />
        </Routes>
      )}
      {notification && <InfoTooltip success={notification.success} onClose={() => setNotification(null)} />}
    </div>
  );
}
