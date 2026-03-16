import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhatWeBuilding } from './components/WhatWeBuilding';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { EditorProvider } from './context/EditorContext';
import { EditModeToggle } from './components/EditModeToggle';
import { EditorPanel } from './components/EditorPanel';

export default function App() {
  return (
    <EditorProvider>
      <div className="min-h-screen">
        <EditModeToggle />
        <EditorPanel />
        <Navigation />
        <div id="home">
          <Hero />
        </div>
        <About />
        <Services />
        <WhatWeBuilding />
        <Contact />
        <Footer />
      </div>
    </EditorProvider>
  );
}