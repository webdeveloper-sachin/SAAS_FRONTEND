import { useState } from 'react';
import ListingPage from './pages/ListingPage';
import CreateListingPage from './pages/CreateListingPage';
import ImportPage from './pages/ImportPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { useAuth } from './hooks/useAuth';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('listings');
  const [refreshKey, setRefreshKey] = useState(0);
  const { user, loading, login, register, logout } = useAuth();

  const showAuthPage = !user;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center text-gray-700">Loading...</div>
      </div>
    );
  }

  if (showAuthPage) {
    return currentPage === 'register' ? (
      <RegisterPage
        onRegister={async (data) => {
          await register(data);
          setCurrentPage('listings');
        }}
        onSwitchToLogin={() => setCurrentPage('login')}
      />
    ) : (
      <LoginPage
        onLogin={async (data) => {
          await login(data);
          setCurrentPage('listings');
        }}
        onSwitchToRegister={() => setCurrentPage('register')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between h-16 items-center gap-3">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900">Listings</h1>
              <span className="text-sm text-gray-600">Logged in</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setCurrentPage('listings')}
                className={`px-4 py-2 rounded ${
                  currentPage === 'listings'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                }`}
              >
                All Listings
              </button>
              <button
                onClick={() => setCurrentPage('create')}
                className={`px-4 py-2 rounded ${
                  currentPage === 'create'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                }`}
              >
                Create Listing
              </button>
              <button
                onClick={() => setCurrentPage('import')}
                className={`px-4 py-2 rounded ${
                  currentPage === 'import'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                }`}
              >
                Bulk CSV Upload
              </button>
              <button
                onClick={async () => {
                  await logout();
                  setCurrentPage('login');
                }}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'listings' && <ListingPage refreshKey={refreshKey} />}
        {currentPage === 'create' && (
          <CreateListingPage
            onSuccess={() => {
              setRefreshKey((key) => key + 1);
              setCurrentPage('listings');
            }}
          />
        )}
        {currentPage === 'import' && (
          <ImportPage
            onSuccess={() => {
              setRefreshKey((key) => key + 1);
              setCurrentPage('listings');
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
