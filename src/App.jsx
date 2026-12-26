import { lazy, Suspense } from "react";
import { Provider } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import AvisoSesion from "./components/AvisoSesion.jsx";
import Cargando from "./components/Cargando.jsx";
import LayoutMesada from "./components/LayoutMesada.jsx";
import LimiteError from "./components/LimiteError.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import InicioPage from "./pages/InicioPage.jsx";
import { store } from "./store/store.js";

// La portada viaja con la aplicación; el resto se descarga al entrar a cada pantalla.
const CategoriasPage = lazy(() => import("./pages/CategoriasPage.jsx"));
const DashboardPage = lazy(() => import("./pages/DashboardPage.jsx"));
const DetalleRecetaPage = lazy(() => import("./pages/DetalleRecetaPage.jsx"));
const DetalleRecetaExternaPage = lazy(() => import("./pages/DetalleRecetaExternaPage.jsx"));
const EditarRecetaPage = lazy(() => import("./pages/EditarRecetaPage.jsx"));
const FavoritosPage = lazy(() => import("./pages/FavoritosPage.jsx"));
const IAPage = lazy(() => import("./pages/IAPage.jsx"));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx"));
const MisRecetasPage = lazy(() => import("./pages/MisRecetasPage.jsx"));
const NoEncontradoPage = lazy(() => import("./pages/NoEncontradoPage.jsx"));
const PerfilPage = lazy(() => import("./pages/PerfilPage.jsx"));
const RecetasPage = lazy(() => import("./pages/RecetasPage.jsx"));
const RecetasExternasPage = lazy(() => import("./pages/RecetasExternasPage.jsx"));
const RegistroPage = lazy(() => import("./pages/RegistroPage.jsx"));
// Muestrario de componentes: existe solo en desarrollo.
const SistemaPage = import.meta.env.DEV ? lazy(() => import("./pages/SistemaPage.jsx")) : null;

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <ScrollToTop />
        <AvisoSesion />
        <LimiteError>
          <Suspense fallback={<Cargando />}>
            <Routes>
              <Route element={<LayoutMesada />}>
                <Route path="/" element={<InicioPage />} />
                <Route path="/recetas" element={<RecetasPage />} />
                <Route path="/recetas/:id" element={<DetalleRecetaPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/registro" element={<RegistroPage />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/mis-recetas" element={<MisRecetasPage />} />
                  <Route path="/mis-recetas/nueva" element={<EditarRecetaPage />} />
                  <Route path="/mis-recetas/:id/editar" element={<EditarRecetaPage />} />
                  <Route path="/categorias" element={<CategoriasPage />} />
                  <Route path="/recetas-externas" element={<RecetasExternasPage />} />
                  <Route path="/recetas-externas/:id" element={<DetalleRecetaExternaPage />} />
                  <Route path="/favoritos" element={<FavoritosPage />} />
                  <Route path="/perfil" element={<PerfilPage />} />
                  <Route path="/ia" element={<IAPage />} />
                </Route>
                {SistemaPage && <Route path="/sistema" element={<SistemaPage />} />}
                <Route path="*" element={<NoEncontradoPage />} />
              </Route>
              <Route path="/inicio" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </LimiteError>
      </BrowserRouter>
      <ToastContainer position="bottom-center" autoClose={4000} hideProgressBar closeOnClick pauseOnHover theme="colored" />
    </Provider>
  );
}
