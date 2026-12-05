import { Navigate, Route, Routes } from "react-router";
import ScrollARuta from "./components/layout/ScrollARuta";
import { RUTAS } from "./data/contacto";
import Inicio from "./pages/Inicio/Inicio";
import Psicologos from "./pages/Psicologos/Psicologos";
import Reserva from "./pages/Reserva/Reserva";
import Servicios from "./pages/Servicios/Servicios";

export default function App() {
  return (
    <>
      <ScrollARuta />
      <Routes>
        <Route path={RUTAS.inicio} element={<Inicio />} />
        <Route path={RUTAS.servicios} element={<Servicios />} />
        <Route path={RUTAS.psicologos} element={<Psicologos />} />
        <Route path={RUTAS.reserva} element={<Reserva />} />
        <Route path="*" element={<Navigate to={RUTAS.inicio} replace />} />
      </Routes>
    </>
  );
}
