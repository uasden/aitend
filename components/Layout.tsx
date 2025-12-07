import Link from 'next/link';
import { useState, type ReactNode } from 'react';

const navItems = [
  { href: '#produto', label: 'Produto' },
  { href: '#solucoes', label: 'Soluções' },
  { href: '#planos', label: 'Planos & Preços' },
  { href: '#recursos', label: 'Recursos' },
  { href: '#empresa', label: 'Empresa' }
];

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-lg font-semibold text-white">
              A
            </div>
            <div className="text-xl font-semibold text-gray-900">Aitend</div>
          </div>

          <div className="flex items-center gap-4 lg:hidden">
            <Link
              href="/login"
              className="hidden text-sm font-semibold text-gray-900 sm:inline-block"
            >
              Login
            </Link>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Alternar menu"
              onClick={() => setMenuAberto((aberto) => !aberto)}
            >
              <span className="sr-only">Abrir menu</span>
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-gray-700 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-indigo-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/login" className="text-sm font-semibold text-gray-900">
              Login
            </Link>
            <Link
              href="#cta"
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Quero um diagnóstico gratuito das minhas dores
            </Link>
          </div>
        </div>

        {menuAberto && (
          <div className="border-t border-gray-200 bg-white lg:hidden">
            <div className="mx-auto flex max-w-6xl flex-col space-y-4 px-4 py-4 sm:px-6">
              <nav className="flex flex-col space-y-3 text-base font-medium text-gray-700">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="transition-colors hover:text-indigo-600"
                    onClick={() => setMenuAberto(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-col gap-3">
                <Link href="/login" className="text-sm font-semibold text-gray-900">
                  Login
                </Link>
                <Link
                  href="#cta"
                  className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                  onClick={() => setMenuAberto(false)}
                >
                  Quero um diagnóstico gratuito das minhas dores
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between px-4 py-6 text-sm text-gray-600 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="mb-2 sm:mb-0">© {new Date().getFullYear()} Aitend. Todos os direitos reservados.</div>
          <div className="flex gap-4">
            <Link href="#politica" className="hover:text-indigo-600">Política de Privacidade</Link>
            <Link href="#termos" className="hover:text-indigo-600">Termos</Link>
            <Link href="#contactos" className="hover:text-indigo-600">Contactos</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
