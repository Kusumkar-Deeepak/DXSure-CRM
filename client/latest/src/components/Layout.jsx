import { Link, Outlet, useNavigate } from "react-router-dom";

function Layout({ title, links }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-700 text-white px-4 py-3 flex justify-between items-center">
        <h1 className="text-lg font-semibold">DXSure CRM - {title}</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm">
            {user?.name} ({user?.role})
          </span>
          <button
            onClick={logout}
            className="bg-white text-blue-700 px-3 py-1 rounded text-sm"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="grid md:grid-cols-[240px_1fr] gap-4 p-4">
        <aside className="bg-white rounded shadow p-3 h-fit">
          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 rounded hover:bg-blue-50 text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="bg-white rounded shadow p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
