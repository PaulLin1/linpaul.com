import Link from 'next/link';

export default function NavBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
      <Link className="no-underline" href="/">
        Paul Lin
      </Link>

      <ul className="flex list-none flex-wrap items-center gap-x-5 gap-y-1 pl-0">
        <li>
          <Link className="no-underline" href="/portfolio">
            Portfolio
          </Link>
        </li>
        <li>
          <Link className="no-underline" href="/experiences">
            Experiences
          </Link>
        </li>
        <li>
          <Link className="no-underline" href="/blog">
            Blog
          </Link>
        </li>
        <li>
          <Link className="no-underline" href="/links">
            Links
          </Link>
        </li>
        <li>
          <Link className="no-underline" href="/about">
            About
          </Link>
        </li>
        <li>
          <Link className="no-underline" href="/silk">
            Silk
          </Link>
        </li>
      </ul>
    </div>
  );
}
