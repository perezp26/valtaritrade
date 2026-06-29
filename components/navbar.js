import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Inicio", href: "/" },
    { name: "Nosotros", href: "/nosotros" },
    { name: "Servicios", href: "/servicios" },
    { name: "Herramientas y Equipo", href: "/herramientasequipo" },
    { name: "Clientes", href: "/clientes" },
    { name: "Contacto", href: "/contacto" },
  ];

  return (
    <nav className="bg-slate-900 text-white shadow-lg ">
      <div className="mx-auto flex  items-center justify-between px-20 py-4 w-full">

        {/* Logo */}
        {/* <h1 className="text-2xl font-bold">
          MiLogo
        </h1> */}

        {/* Menú escritorio */}
        <ul className="hidden gap-10 md:flex">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="transition hover:text-cyan-400"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón hamburguesa */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
        >
          {isOpen ? (
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Menú móvil */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="space-y-3 bg-slate-800 px-6 py-4">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="block hover:text-cyan-400"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}


export default Navbar