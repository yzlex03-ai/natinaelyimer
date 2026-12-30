import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { NotFound } from './components/NotFound';
import './index.css';

const root = document.getElementById('root')!;
// The host serves one prerendered 404.html for every unknown address, in either language.
const notFound = root.firstElementChild?.id === 'not-found';
const lang = !notFound && /^\/am(?:\/|$)/.test(location.pathname) ? 'am' : 'en';
document.documentElement.lang = lang;
const page = notFound ? <NotFound /> : <App lang={lang} />;
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
