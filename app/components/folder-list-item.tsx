'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Project } from './folder-list';
import { sub } from 'motion/react-client';

export function FolderRow({
  href,
  title,
  description,
  date,
  numItems,
  onClick,
}: {
  href: string;
  title: React.ReactNode;
  description?: string;
  date?: string;
  numItems?: number;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  const numItemsString = numItems && numItems > 0 ? `${numItems} items` : undefined;

  const right = [description, date, numItemsString].filter(Boolean);

  const selected = usePathname() === href;
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={selected ? 'page' : undefined}
      className={`flex flex-col gap-0 px-1 py-1 md:flex-row md:items-center md:justify-between md:gap-1 md:py-0 no-underline outline outline-1 -outline-offset-1 ${
        selected ? 'outline-black' : 'outline-transparent'
      }`}
    >
      {/* <div className="flex min-w-0 items-baseline gap-2"> */}
        <h2 className="flex min-w-0 items-baseline gap-2">{title}</h2>
      {/* </div> */}
      {right.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-500 md:text-base md:text-inherit">
          {right.map((part, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <span>|</span>}
              <span>{part}</span>
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}

export default function FolderListItem({
  project,
  directory,
}: {
  project: Project;
  directory: string;
}) {
  const pathname = usePathname();
  const base = `/${directory.replace(/^content\//, '')}`;
  const subProjects = project.subProjects ?? [];

  const projectHref = `${base}/${project.slug}`;
  const open =
    pathname === projectHref || subProjects.some((s) => pathname === `${base}/${s.slug}`);

  return (
    <li>
      <FolderRow
        href={projectHref}
        title={project.title}
        description={project.description}
        date={project.date.slice(0, 4)}
        numItems={subProjects.length}
      />

      {open && subProjects.length > 0 && (
        <ul className="list-none">
          {subProjects.map((subProject) => (
            <li key={subProject.slug}>
              <FolderRow
                href={`${base}/${subProject.slug}`}
                title={subProject.title}
                description={subProject.description}
                date={subProject.date.slice(0, 4)}
              />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
