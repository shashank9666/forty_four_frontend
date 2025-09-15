// src/components/Header.jsx
import { NavLink } from 'react-router-dom';
import SearchBar from './SearchBar';
import { useUsers } from '../hooks/useUsers.js';

const Header = ({ showActions = true, onNewUserClick }) => {
  const { searchTerm, setSearchTerm } = useUsers();

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 rounded-lg shadow-md mb-6">
      <h1 className="text-3xl font-bold text-center mb-4">FortyFour</h1>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <nav aria-label="Primary">
          <NavLink 
            to="/" 
            end 
            className={({ isActive }) => 
              `px-4 py-2 rounded-md font-medium transition-colors ${
                isActive 
                  ? 'bg-white text-blue-700' 
                  : 'bg-blue-500 text-white hover:bg-blue-400'
              }`
            }
          >
            Dashboard
          </NavLink>
        </nav>

        <div className="flex-grow max-w-lg w-full">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={(val) => setSearchTerm(val)}
          />
        </div>

        {showActions && (
          <button
            type="button"
            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-md transition-colors shadow-sm hover:shadow-md"
            onClick={() => onNewUserClick && onNewUserClick()}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            New User
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;