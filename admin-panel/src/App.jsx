import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import AdminLayout from "./components/layout/AdminLayout";

import LoginPage from "./pages/auth/LoginPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import ArticleListPage from "./pages/articles/ArticleListPage";
import ArticleFormPage from "./pages/articles/ArticleFormPage";
import CategoriesPage from "./pages/categories/CategoriesPage";
import UsersPage from "./pages/users/UsersPage";
import SettingsPage from "./pages/settings/SettingsPage";
import MediaLibraryPage from "./pages/media/MediaLibraryPage";
import ProfilePage from "./pages/profile/ProfilePage";
import ForbiddenPage from "./pages/ForbiddenPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#161923",
              color: "#F6F4EE",
              fontSize: "13px",
              borderRadius: "6px",
            },
          }}
        />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/403" element={<ForbiddenPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/articles" element={<ArticleListPage />} />
              <Route path="/articles/new" element={<ArticleFormPage />} />
              <Route path="/articles/:id" element={<ArticleFormPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/media" element={<MediaLibraryPage />} />
              <Route path="/profile" element={<ProfilePage />} />

              <Route element={<RoleRoute roles={["superAdmin"]} />}>
                <Route path="/users" element={<UsersPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
