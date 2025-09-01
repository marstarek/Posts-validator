import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 dark:bg-gray-500">
      <div className="container mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-2xl font-bold text-gray-800 dark:text-white">
          Posts validator  
        </div>

        <nav className="flex flex-wrap gap-4 text-base font-medium">
            <Link
            to="/"
            className={`transition px-4 py-2 rounded-lg ${
              isActive("/")
              ? "bg-blue-600 text-white shadow-md"
              : "bg-gray-200 text-gray-800 hover:bg-blue-500 hover:text-white dark:bg-gray-700 dark:text-white"
            }`}
            >
            Home
            </Link>
        
        </nav>

      
      </div>
    </header>
  );
};

export default Header;
