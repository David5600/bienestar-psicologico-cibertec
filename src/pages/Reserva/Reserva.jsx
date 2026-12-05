import { useState } from "react";
import { useSearchParams } from "react-router";
import Pagina from "../../components/layout/Pagina";
import Banner from "../../components/ui/Banner";
import { Burbujas, Ondas, Orbita } from "../../components/ui/Decoracion";
import Ventana from "../../components/ui/Ventana";
import {
  AREAS,
  psicologoPorId,
  psicologosDeServicio,
} from "../../data/psicologos";
import { esDomingo, fechaCorta, hoyISO } from "../../utils/fechas";
import { ICONO_APRETON, ICONO_PERSONA } from "../../utils/iconos";
import Campo from "./Campo";
import {
  ESTADO_INICIAL,
  LIMITE_INFORMACION,
  ORDEN_CAMPOS,
  estadoDesdeEnlace,
  horasPara,
  sinCampo,
  validar,
} from "./logicaReserva";
import ResumenCita from "./ResumenCita";
import UbicacionSede from "./UbicacionSede";
import "./reserva.css";

const MODALIDADES = [
  { valor: "Virtual", detalle: "Atención por videollamada" },
  { valor: "Presencial", detalle: "Atención en la sede Lima Centro" },
];

/* Número de casillas del calendario decorativo y cuál aparece elegida. */
const DIAS_CALENDARIO = 21;
const DIA_ELEGIDO = 10;

const lleno = (valor) => (valor.trim() !== "" ? "lleno" : undefined);

/* Lleva la vista hasta un campo con error y le da el foco. */
function enfocarCampo(campo) {
  const control = document.getElementById(
    campo === "modalidad" ? "modalidad-virtual" : campo,
  );
  control?.closest(".campo, .modalidad, .aceptacion")?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
  if (control && control.type !== "radio")
    control.focus({ preventScroll: true });
}

export default function Reserva() {
  const [parametros] = useSearchParams();
  const [form, setForm] = useState(() => estadoDesdeEnlace(parametros));
  const [errores, setErrores] = useState({});
  const [horas, setHoras] = useState(() => horasPara(""));
  const [confirmacion, setConfirmacion] = useState(null);
  const [fechaMinima] = useState(hoyISO);

  const psicologos = psicologosDeServicio(form.servicio);
  const psicologo = psicologoPorId(form.psicologo);

  const quitarError = (campo) =>
    setErrores((actuales) =>
      actuales[campo] ? sinCampo(actuales, campo) : actuales,
    );

  const cambiar = (campo, valor) => {
    setForm((actual) => ({ ...actual, [campo]: valor }));
    quitarError(campo);
  };

  const alEscribir = (campo) => (evento) => cambiar(campo, evento.target.value);

  const cambiarTelefono = (evento) =>
    cambiar("telefono", evento.target.value.replace(/\D/g, "").slice(0, 9));

  const cambiarServicio = (evento) => {
    setForm((actual) => ({
      ...actual,
      servicio: evento.target.value,
      psicologo: "",
    }));
    quitarError("servicio");
  };

  const cambiarFecha = (evento) => {
    const valor = evento.target.value;
    let aviso = "";

    if (valor && valor < hoyISO())
      aviso = "Elige una fecha desde hoy en adelante.";
    else if (valor && esDomingo(valor))
      aviso = "Las citas no están disponibles los domingos.";

    const fecha = aviso ? "" : valor;
    setForm((actual) => ({ ...actual, fecha, hora: "" }));
    setHoras(horasPara(fecha));
    setErrores((actuales) =>
      aviso ? { ...actuales, fecha: aviso } : sinCampo(actuales, "fecha"),
    );
  };

  const enviar = (evento) => {
    evento.preventDefault();

    const nuevos = validar(form);
    setErrores(nuevos);

    const primero = ORDEN_CAMPOS.find((campo) => nuevos[campo]);
    if (primero) {
      requestAnimationFrame(() => enfocarCampo(primero));
      return;
    }

    setConfirmacion({
      servicio: form.servicio,
      psicologo: psicologo.nombre,
      detalle: `${form.modalidad} · ${fechaCorta(form.fecha)} · ${form.hora}`,
    });
  };

  const aceptar = () => {
    setConfirmacion(null);
    setForm(ESTADO_INICIAL);
    setErrores({});
    setHoras(horasPara(""));
  };

  let infoPsicologo = {
    icono: "♙",
    titulo: "Selecciona un servicio",
    texto: "Aquí aparecerán los profesionales disponibles.",
  };
  if (form.servicio) {
    infoPsicologo = {
      icono: ICONO_PERSONA,
      titulo: "Selecciona un profesional",
      texto: "Aquí aparecerá información del especialista.",
    };
  }
  if (psicologo) {
    infoPsicologo = {
      icono: ICONO_PERSONA,
      titulo: `Lic. ${psicologo.nombre} · ${psicologo.rolEnReserva ?? psicologo.rol}`,
      texto: psicologo.resumen,
    };
  }

  return (
    <Pagina
      nombre="reserva"
      titulo="Reserva"
      descripcion="Agenda una cita con Bienestar Psicológico de Cibertec Lima Centro."
    >
      <Banner
        titulo={
          <>
            Solicita tu cita
            <br />
            ahora
          </>
        }
        texto="Da el primer paso hacia una mejor versión de ti. Estamos aquí para escucharte y apoyarte."
        extra={
          <div className="beneficios">
            <div>
              <i>{ICONO_PERSONA}</i>
              <span>
                Profesionales
                <br />
                especializados
              </span>
            </div>
            <div>
              <i>{ICONO_APRETON}</i>
              <span>
                Atención
                <br />
                personalizada
              </span>
            </div>
            <div>
              <i>♥</i>
              <span>
                Tu salud mental
                <br />
                importa
              </span>
            </div>
          </div>
        }
      >
        <div className="ilustracion" aria-hidden="true">
          <Ondas />
          <Orbita />

          <div className="calendario">
            <div className="calendario-cabecera">Tu cita</div>
            <div className="calendario-dias">
              {Array.from({ length: DIAS_CALENDARIO }, (_, i) => (
                <i
                  key={i}
                  className={i === DIA_ELEGIDO ? "elegido" : undefined}
                />
              ))}
            </div>
            <div className="calendario-ok">✓</div>
          </div>

          <Burbujas
            textos={[
              "Elige tu servicio",
              "Escoge fecha y hora",
              "Confirma tu cita",
            ]}
          />
        </div>
      </Banner>

      <main className="contenido" id="contacto">
        <section
          className="tarjeta formulario"
          aria-labelledby="titulo-formulario"
        >
          <div className="encabezado">
            <div className="icono">☑</div>
            <div>
              <h2 id="titulo-formulario">Agenda tu cita</h2>
              <p>
                Completa el formulario para programar tu sesión con uno de
                nuestros psicólogos de Cibertec.
              </p>
            </div>
          </div>

          <form id="formulario" noValidate onSubmit={enviar}>
            <div className="fila">
              <Campo
                id="nombre"
                etiqueta={
                  <>
                    Nombres <b>*</b>
                  </>
                }
                error={errores.nombre}
              >
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  autoComplete="given-name"
                  placeholder="Ingresa tu nombre"
                  minLength={2}
                  required
                  className={lleno(form.nombre)}
                  aria-invalid={errores.nombre ? "true" : undefined}
                  value={form.nombre}
                  onChange={alEscribir("nombre")}
                />
              </Campo>
              <Campo
                id="apellido"
                etiqueta={
                  <>
                    Apellidos <b>*</b>
                  </>
                }
                error={errores.apellido}
              >
                <input
                  id="apellido"
                  name="apellido"
                  type="text"
                  autoComplete="family-name"
                  placeholder="Ingresa tu apellido"
                  minLength={2}
                  required
                  className={lleno(form.apellido)}
                  aria-invalid={errores.apellido ? "true" : undefined}
                  value={form.apellido}
                  onChange={alEscribir("apellido")}
                />
              </Campo>
            </div>

            <div className="fila">
              <Campo
                id="correo"
                etiqueta={
                  <>
                    Correo electrónico <b>*</b>
                  </>
                }
                error={errores.correo}
              >
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  autoComplete="email"
                  placeholder="ejemplo@correo.com"
                  required
                  className={lleno(form.correo)}
                  aria-invalid={errores.correo ? "true" : undefined}
                  value={form.correo}
                  onChange={alEscribir("correo")}
                />
              </Campo>
              <Campo
                id="telefono"
                etiqueta={
                  <>
                    Número de teléfono <b>*</b>
                  </>
                }
                error={errores.telefono}
              >
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={9}
                  placeholder="999123456"
                  pattern="[0-9]{9}"
                  required
                  className={lleno(form.telefono)}
                  aria-invalid={errores.telefono ? "true" : undefined}
                  value={form.telefono}
                  onChange={cambiarTelefono}
                />
              </Campo>
            </div>

            <div className="fila">
              <Campo
                id="servicio"
                etiqueta={
                  <>
                    Servicio psicológico <b>*</b>
                  </>
                }
                error={errores.servicio}
              >
                <select
                  id="servicio"
                  name="servicio"
                  required
                  className={lleno(form.servicio)}
                  aria-invalid={errores.servicio ? "true" : undefined}
                  value={form.servicio}
                  onChange={cambiarServicio}
                >
                  <option value="">Selecciona un servicio</option>
                  {AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </Campo>

              <Campo
                id="psicologo"
                etiqueta={
                  <>
                    Psicólogo(a) <b>*</b>
                  </>
                }
                error={errores.psicologo}
              >
                <select
                  id="psicologo"
                  name="psicologo"
                  required
                  disabled={!form.servicio}
                  className={lleno(form.psicologo)}
                  aria-invalid={errores.psicologo ? "true" : undefined}
                  value={form.psicologo}
                  onChange={alEscribir("psicologo")}
                >
                  <option value="">
                    {form.servicio
                      ? "Selecciona un profesional"
                      : "Primero selecciona un servicio"}
                  </option>
                  {psicologos.map((persona) => (
                    <option key={persona.id} value={persona.id}>
                      Lic. {persona.nombre}
                    </option>
                  ))}
                </select>
              </Campo>
            </div>

            <div className="psicologo-info" aria-live="polite">
              <div className="icono-psicologo">{infoPsicologo.icono}</div>
              <div>
                <strong>{infoPsicologo.titulo}</strong>
                <span>{infoPsicologo.texto}</span>
              </div>
            </div>

            <Campo
              como="fieldset"
              className="modalidad"
              error={errores.modalidad}
            >
              <legend>
                Modalidad de la cita <b>*</b>
              </legend>
              <div className="opciones">
                {MODALIDADES.map(({ valor, detalle }, i) => (
                  <label key={valor} className="opcion">
                    <input
                      id={i === 0 ? "modalidad-virtual" : undefined}
                      type="radio"
                      name="modalidad"
                      value={valor}
                      required
                      aria-invalid={
                        i === 0 && errores.modalidad ? "true" : undefined
                      }
                      checked={form.modalidad === valor}
                      onChange={alEscribir("modalidad")}
                    />
                    <span>
                      <strong>{valor}</strong>
                      <small>{detalle}</small>
                    </span>
                  </label>
                ))}
              </div>
            </Campo>

            <div className="fila">
              <Campo
                id="fecha"
                etiqueta={
                  <>
                    Fecha de la cita <b>*</b>
                  </>
                }
                error={errores.fecha}
              >
                <input
                  id="fecha"
                  name="fecha"
                  type="date"
                  autoComplete="off"
                  min={fechaMinima}
                  required
                  className={lleno(form.fecha)}
                  aria-invalid={errores.fecha ? "true" : undefined}
                  value={form.fecha}
                  onChange={cambiarFecha}
                />
                <small className="ayuda">Atendemos de lunes a sábado.</small>
              </Campo>
              <Campo
                id="hora"
                etiqueta={
                  <>
                    Hora <b>*</b>
                  </>
                }
                error={errores.hora}
              >
                <select
                  id="hora"
                  name="hora"
                  required
                  disabled={!horas.opciones.length}
                  className={lleno(form.hora)}
                  aria-invalid={errores.hora ? "true" : undefined}
                  value={form.hora}
                  onChange={alEscribir("hora")}
                >
                  <option value="">{horas.mensaje}</option>
                  {horas.opciones.map((hora) => (
                    <option key={hora} value={hora}>
                      {hora}
                    </option>
                  ))}
                </select>
              </Campo>
            </div>

            <div className="campo">
              <label htmlFor="informacion">
                Información adicional <span>(opcional)</span>
              </label>
              <textarea
                id="informacion"
                name="informacion"
                rows={4}
                maxLength={LIMITE_INFORMACION}
                autoComplete="off"
                placeholder="Escribe algún detalle adicional..."
                className={lleno(form.informacion)}
                value={form.informacion}
                onChange={alEscribir("informacion")}
              />
              <small className="contador">
                <span>{form.informacion.length}</span>/{LIMITE_INFORMACION}
              </small>
            </div>

            <Campo como="label" className="aceptacion" error={errores.acepto}>
              <input
                id="acepto"
                name="acepto"
                type="checkbox"
                required
                aria-invalid={errores.acepto ? "true" : undefined}
                checked={form.acepto}
                onChange={(evento) => cambiar("acepto", evento.target.checked)}
              />
              <span>
                Acepto que mis datos sean utilizados únicamente para gestionar
                mi solicitud de cita.
              </span>
            </Campo>

            <button className="boton" type="submit">
              Agendar cita
            </button>
            <small className="seguro">
              {" "}
              Tus datos están seguros con nosotros
            </small>
          </form>
        </section>

        <ResumenCita form={form} />
        <UbicacionSede />
      </main>

      {confirmacion && (
        <Ventana
          idTitulo="titulo-ventana"
          onCerrar={() => setConfirmacion(null)}
        >
          <div className="exito-icono">✓</div>
          <h2 id="titulo-ventana">Solicitud registrada</h2>
          <p id="texto-ventana">
            La solicitud ha sido enviada con éxito. En breve te llegará un
            correo de confirmación.
          </p>
          <div className="detalle" id="detalle-ventana">
            <strong>{confirmacion.servicio}</strong>
            <span>Lic. {confirmacion.psicologo}</span>
            <span>{confirmacion.detalle}</span>
          </div>
          <button
            className="boton"
            id="aceptar"
            type="button"
            onClick={aceptar}
          >
            Aceptar
          </button>
        </Ventana>
      )}
    </Pagina>
  );
}
