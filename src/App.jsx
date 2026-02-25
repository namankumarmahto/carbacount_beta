import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import SolutionsPage from './pages/SolutionsPage';
import AboutPage from './pages/AboutPage';
import PartnersPage from './pages/PartnersPage';
import ResourcesPage from './pages/ResourcesPage';
import ContactPage from './pages/ContactPage';
import BookDemoPage from './pages/BookDemoPage';
import SignUpPage from './pages/SignUpPage';
import SignInPage from './pages/SignInPage';
import DashboardPage from './pages/DashboardPage';
import { useEffect, useState } from 'react';

const routes = {
  '': HomePage,
  '/': HomePage,
  '/solutions': SolutionsPage,
  '/about': AboutPage,
  '/partners': PartnersPage,
  '/resources': ResourcesPage,
  '/contact': ContactPage,
  '/book-demo': BookDemoPage,
  '/signup': SignUpPage,
  '/signin': SignInPage,
  '/dashboard': DashboardPage
};

export default function App() {
  const getHashPath = () => window.location.hash.replace(/^#/, '') || '/';
  const [hashPath, setHashPath] = useState(getHashPath);

  useEffect(() => {
    const onHashChange = () => setHashPath(getHashPath());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const Page = routes[hashPath] || HomePage;
  const isDashboard = hashPath === '/dashboard';

  return (
    <>
      {!isDashboard && <NavBar />}
      <Page />
    </>
  );
}
