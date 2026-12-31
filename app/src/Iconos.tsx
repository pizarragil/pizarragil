const trazos = {
  mover: <path d="M6 3l12 9-5.5 1.2L9.6 19z" />,
  postit: <path d="M5 4h14v10l-5 6H5zM19 14h-5v6" />,
  plantillas: <path d="M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 11h4v9H4zM10 11h4v6h-4zM16 11h4v7h-4z" />,
  borrar: <path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5" />,
  mas: <path d="M12 5v14M5 12h14" />,
  menos: <path d="M5 12h14" />,
  todo: <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />,
};

export function Icono({ nombre }: { nombre: keyof typeof trazos }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {trazos[nombre]}
    </svg>
  );
}
