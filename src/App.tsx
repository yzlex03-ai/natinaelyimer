import { Skills } from './components/Skills';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Article } from './components/Article';
import { Insights } from './components/Insights';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import type { Insight } from './data/articles';
import { copy, type LocalProps } from './data/profile';

export default function App({ lang, article }: LocalProps & { article?: Insight }) {
  return (
    <>
      <a href="#main-content" className="skip">
        {copy[lang].skip}
      </a>
      <Navbar lang={lang} article={article} />
      <main id="main-content" tabIndex={-1}>
        {article ? (
          <Article lang={lang} post={article} />
        ) : (
          <>
            <Hero lang={lang} />
            <Projects lang={lang} />
            <About lang={lang} />
            <Skills lang={lang} />
            <Insights lang={lang} />
            <Contact lang={lang} />
          </>
        )}
      </main>
      <Footer lang={lang} article={article} />
    </>
  );
}
