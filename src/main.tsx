import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { articleFromPath } from './data/articles';
import './index.css';

const root = document.getElementById('root')!;
const lang = /^\/am(?:\/|$)/.test(location.pathname) ? 'am' : 'en';
document.documentElement.lang = lang;
const page = <App lang={lang} article={articleFromPath(location.pathname)} />;
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
