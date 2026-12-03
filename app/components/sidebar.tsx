'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from './navigation';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark min-vh-100" style={{ width: 260 }}>
      <Link href="/" className="d-flex align-items-center mb-3 text-white text-decoration-none px-2">
        <span className="fs-4 fw-bold">Admin Panel</span>
      </Link>
      <hr className="my-3 border-secondary" />
      <ul className="nav nav-pills flex-column mb-auto gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href} className="nav-item">
              <Link href={item.href} aria-current={isActive ? 'page' : undefined} className={`nav-link text-white d-flex align-items-center gap-2 ${isActive ? 'active bg-primary' : 'hover-bg-secondary'}`}>
                <i className={`bi ${item.icon}`} aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <hr className="my-3 border-secondary" />
      <div className="dropdown px-2">
        <div className="d-flex align-items-center text-white">
          <div className="rounded-circle bg-primary text-white me-2 fw-bold" style={{ width: 32, height: 32, fontSize: 14, lineHeight: '32px', textAlign: 'center' }}>A</div>
          <div className="lh-1"><strong className="d-block fs-6">Admin Name</strong><small className="text-secondary" style={{ fontSize: 11 }}>Superadmin</small></div>
        </div>
      </div>
    </aside>
  );
}
