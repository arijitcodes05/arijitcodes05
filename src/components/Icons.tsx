export function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="icon"><path d="M4 12 12 4M5 4h7v7" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="icon"><path d="M2.5 8h10m-4-4 4 4-4 4" /></svg>
  );
}

export type MarkKind = 'mail' | 'menu' | 'close' | 'github' | 'linkedin' | 'search' | 'copy';

export function MarkIcon({ kind }: { kind: MarkKind }) {
  const shared = { viewBox: '0 0 24 24', className: 'icon', 'aria-hidden': true as const };
  switch (kind) {
    case 'search': return <svg {...shared}><circle cx="10.8" cy="10.8" r="6.4" /><path d="m16 16 4.5 4.5" /></svg>;
    case 'copy': return <svg {...shared}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>;
    case 'mail': return <svg {...shared}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
    case 'menu': return <svg {...shared}><path d="M4 8h16M4 16h16" /></svg>;
    case 'close': return <svg {...shared}><path d="m6 6 12 12M18 6 6 18" /></svg>;
    case 'github': return <svg {...shared} className="icon icon-fill"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.75-.24.75-.53v-2.08c-3.05.67-3.7-1.3-3.7-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.68.08-.68 1.12.08 1.71 1.14 1.71 1.14.99 1.7 2.6 1.2 3.24.92.1-.72.39-1.2.7-1.48-2.43-.28-4.99-1.22-4.99-5.42 0-1.2.43-2.17 1.14-2.94-.12-.28-.49-1.4.11-2.91 0 0 .93-.3 3.05 1.12a10.6 10.6 0 0 1 5.55 0c2.12-1.43 3.05-1.12 3.05-1.12.6 1.51.23 2.63.11 2.91.71.77 1.14 1.74 1.14 2.94 0 4.21-2.57 5.13-5.02 5.4.4.35.75 1.01.75 2.04v3.04c0 .3.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" /></svg>;
    case 'linkedin': return <svg {...shared} className="icon icon-fill"><path d="M20.4 3H3.6c-.4 0-.6.3-.6.6v16.8c0 .3.2.6.6.6h16.8c.4 0 .6-.3.6-.6V3.6c0-.3-.2-.6-.6-.6ZM8.1 18H5.2V9.3h2.9V18ZM6.65 8.1a1.67 1.67 0 1 1 0-3.34 1.67 1.67 0 0 1 0 3.34ZM18 18h-2.9v-4.24c0-1.01-.02-2.31-1.4-2.31-1.4 0-1.61 1.09-1.61 2.24V18H9.2V9.3H12v1.19h.04c.39-.7 1.34-1.4 2.76-1.4 2.95 0 3.5 1.94 3.5 4.46V18Z" /></svg>;
  }
}
