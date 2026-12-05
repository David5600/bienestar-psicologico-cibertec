import Pagina from "../../components/layout/Pagina";
import BannerInicio from "./secciones/BannerInicio";
import AreaBienestar from "./secciones/AreaBienestar";
import CintaPalabras from "./secciones/CintaPalabras";
import EquipoDestacado from "./secciones/EquipoDestacado";
import FranjaCifras from "./secciones/FranjaCifras";
import LlamadoFinal from "./secciones/LlamadoFinal";
import Modalidades from "./secciones/Modalidades";
import Pasos from "./secciones/Pasos";
import Pausa from "./secciones/Pausa";
import Preguntas from "./secciones/Preguntas";
import ReservaRapida from "./secciones/ReservaRapida";
import Sentimientos from "./secciones/Sentimientos";
import SeccionAyuda from "./secciones/SeccionAyuda";
import Testimonios from "./secciones/Testimonios";
import Ubicacion from "./secciones/Ubicacion";
import ProgresoLectura from "./ProgresoLectura";
import "./inicio.css";

export default function Inicio() {
  return (
    <Pagina
      nombre="inicio"
      titulo="Inicio"
      descripcion="Bienestar Psicológico de Cibertec Lima Centro: orientación y acompañamiento psicológico para nuestros estudiantes."
    >
      <ProgresoLectura />
      <BannerInicio />

      <main>
        <ReservaRapida />
        <CintaPalabras />
        <SeccionAyuda />
        <Sentimientos />
        <EquipoDestacado />
        <FranjaCifras />
        <Pasos />
        <Modalidades />
        <AreaBienestar />
        <Pausa />
        <Testimonios />
        <Preguntas />
        <Ubicacion />
        <LlamadoFinal />
      </main>
    </Pagina>
  );
}
