"use client";

import { useEffect } from "react";

// Botón con un ojo para mostrar u ocultar la contraseña en la pantalla de
// ingreso. Payload no deja reemplazar el campo del login, así que se monta
// desde admin.components.afterLogin y se engancha al input ya dibujado.

const OJO =
  '<svg viewBox="0 0 256 256" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M247.31 124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57 61.26 162.88 48 128 48S61.43 61.26 36.34 86.35C17.51 105.18 9 124 8.69 124.76a8 8 0 0 0 0 6.5c.35.79 8.82 19.57 27.65 38.4C61.43 194.74 93.12 208 128 208s66.57-13.26 91.66-38.34c18.83-18.83 27.3-37.61 27.65-38.4a8 8 0 0 0 0-6.5ZM128 192c-30.78 0-57.67-11.19-79.93-33.25A133.47 133.47 0 0 1 25 128a133.33 133.33 0 0 1 23.07-30.75C70.33 75.19 97.22 64 128 64s57.67 11.19 79.93 33.25A133.46 133.46 0 0 1 231.05 128c-7.21 13.46-38.62 64-103.05 64Zm0-112a48 48 0 1 0 48 48 48.05 48.05 0 0 0-48-48Zm0 80a32 32 0 1 1 32-32 32 32 0 0 1-32 32Z"/></svg>';
const OJO_TACHADO =
  '<svg viewBox="0 0 256 256" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M53.92 34.62a8 8 0 1 0-11.84 10.76l19.24 21.17C25 88.84 9.38 123.2 8.69 124.76a8 8 0 0 0 0 6.5c.35.79 8.82 19.57 27.65 38.4C61.43 194.74 93.12 208 128 208a127.11 127.11 0 0 0 52.07-10.83l22 24.21a8 8 0 1 0 11.84-10.76Zm47.33 75.84 41.67 45.85a32 32 0 0 1-41.67-45.85ZM128 192c-30.78 0-57.67-11.19-79.93-33.25A133.16 133.16 0 0 1 25 128c4.69-8.79 19.66-33.39 47.35-49.38l18 19.75a48 48 0 0 0 63.66 70l14.73 16.2A112 112 0 0 1 128 192Zm6-95.43a8 8 0 0 1 3-15.72 48.16 48.16 0 0 1 38.77 42.64 8 8 0 0 1-7.22 8.71 6.39 6.39 0 0 1-.75 0 8 8 0 0 1-8-7.26A32.09 32.09 0 0 0 134 96.57Zm113.28 34.69c-.42.94-10.55 23.37-33.36 43.8a8 8 0 1 1-10.67-11.92A132.77 132.77 0 0 0 231.05 128a133.15 133.15 0 0 0-23.12-30.77C185.67 75.19 158.78 64 128 64a118.37 118.37 0 0 0-19.36 1.57A8 8 0 1 1 106 49.79 134 134 0 0 1 128 48c34.88 0 66.57 13.26 91.66 38.35 18.83 18.83 27.3 37.62 27.65 38.41a8 8 0 0 1 0 6.5Z"/></svg>';

const enganchar = () => {
  const campo = document.querySelector<HTMLInputElement>('.login input[name="password"]');
  const contenedor = campo?.parentElement;
  if (!campo || !contenedor || contenedor.querySelector(".cero-ver-contrasena")) return;

  contenedor.classList.add("cero-con-ojo");
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "cero-ver-contrasena";

  const pintar = () => {
    const visible = campo.type === "text";
    boton.innerHTML = visible ? OJO_TACHADO : OJO;
    boton.setAttribute("aria-label", visible ? "Ocultar contraseña" : "Mostrar contraseña");
    boton.setAttribute("aria-pressed", String(visible));
  };

  boton.addEventListener("click", () => {
    campo.type = campo.type === "password" ? "text" : "password";
    pintar();
    campo.focus();
  });

  pintar();
  contenedor.appendChild(boton);
};

export const VerContrasena = () => {
  useEffect(() => {
    enganchar();
    // Payload puede volver a dibujar el formulario (por ejemplo, tras un error).
    const observador = new MutationObserver(enganchar);
    observador.observe(document.body, { childList: true, subtree: true });
    return () => observador.disconnect();
  }, []);

  return null;
};
