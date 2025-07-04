import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaClipboardList, FaPlusCircle, FaUserCircle } from 'react-icons/fa';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <FaTachometerAlt /> },
    { path: '/tickets', label: 'Tickets', icon: <FaClipboardList /> },
    { path: '/tickets/new', label: 'Raise Ticket', icon: <FaPlusCircle /> },
    { path: '/profile', label: 'Profile', icon: <FaUserCircle /> },
  ];

  return (
    <div className="w-64 h-screen bg-gradient-to-b from-blue-950 to-[#00B1B9] text-white p-6 flex flex-col">
      <h2 className="text-3xl font-extrabold mb-10 text-center tracking-wide">
        Admin Panel
      </h2>

      <nav className="flex flex-col space-y-4">
        {navItems.map(({ path, label, icon }) => (
          <Link
            key={path}
            to={path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition 
              ${location.pathname === path ? 'bg-white text-blue-950' : 'hover:bg-blue-800'}`}
          >
            <span className="text-lg">{icon}</span>
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto text-sm text-center text-blue-100 pt-8">
        © {new Date().getFullYear()} TicketSys
      </div>
    </div>
  );
};

export default Sidebar;
