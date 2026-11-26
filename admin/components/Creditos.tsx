// Pie del panel: quién hizo la herramienta. Va al final de la barra lateral y
// debajo del formulario de ingreso (ver admin.components en payload.config.ts).
export const Creditos = () => (
  <p className="cero-creditos">
    <span>Con la tecnología de</span>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/plata.svg" alt="Plata Studio" width={58} height={18} />
    <span>y</span>
    <a href="https://colonia.cloud" target="_blank" rel="noopener">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/colonia-cloud.svg" alt="Colonia Cloud" width={83} height={18} />
    </a>
  </p>
);
