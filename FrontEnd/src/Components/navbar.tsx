import { Link, NavLink } from "react-router";
import { Menu, Phone } from "lucide-react";

const links = [
  { to: "/signin", label: "Sign In" },
  { to: "/jobs", label: "Job Board" },
  { to: "/blog", label: "Blog" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "font-semibold text-brand" : "hover:text-brand";

const Navbar = () => {
  return (
    <header>
      <div className="bg-brand text-sm text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-1.5">
          <Phone size={14} />
          <span>01956-154190</span>
        </div>
      </div>

      <nav className="bg-base-100 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-2xl font-bold text-brand">
            Tuition<span className="text-base-content">Hub</span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            <Link to="/signup" className="btn border-none bg-brand text-white">
              Become a Tutor
            </Link>
          </div>

          <div className="dropdown dropdown-end md:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-square">
              <Menu />
            </div>
            <ul
              tabIndex={0}
              className="menu dropdown-content z-10 mt-3 w-48 rounded-box bg-base-100 p-2 shadow"
            >
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className={linkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <Link to="/signup">Become a Tutor</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;