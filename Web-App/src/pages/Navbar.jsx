import { useNavigate } from "react-router-dom";

function Navbar() {
  const nav = useNavigate();

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
      {/* Logo */}
      <h1 className="text-xl font-bold cursor-pointer" onClick={() => nav("/")}>
        My App
      </h1>

      {/* Links */}
      <div className="space-x-4">
        <button onClick={() => nav("/")} className="hover:underline">
          Home
        </button>

        <button onClick={() => nav("/about")} className="hover:underline">
          About
        </button>

        <button onClick={() => nav("/login")} className="hover:underline">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
