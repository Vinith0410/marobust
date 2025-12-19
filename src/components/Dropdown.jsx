import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from 'react-router-dom';

export function Dropdown({ title, links }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="group inline-flex h-10 w-max items-center justify-center rounded-none-md px-4 py-2 hover:bg-white hover:text-black text-sm font-medium text-white hover:opacity-80 transition-colors duration-300 bg-transparent"
      >
        {title}
        <ChevronDown
          className={`ml-1 h-3 w-3 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-0 w-64 rounded-none-md bg-black border border-neutral-700 shadow-lg z-50">
          <ul className="flex flex-col">
            {links.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <Link
                  to={href}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-white hover:bg-neutral-800 transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Dropdown;