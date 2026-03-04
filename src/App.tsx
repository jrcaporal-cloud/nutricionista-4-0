import { AnimatePresence } from 'framer-motion';
import { usePresentationStore } from './store/presentationStore';
import { AnimatedBackground } from './components/ui/AnimatedBackground';
import { GlobalUI } from './components/ui/GlobalUI';

// Import all slides
import { Slide01Hook } from './components/slides/Slide01Hook';
import { Slide02CrimeScene } from './components/slides/Slide02CrimeScene';
import { Slide02bEmagrecimento } from './components/slides/Slide02bEmagrecimento';
import { Slide03WorldChanged } from './components/slides/Slide03WorldChanged';
import { Slide04Metaphor } from './components/slides/Slide04Metaphor';
import { Slide05MegaSequence } from './components/slides/Slide05MegaSequence';
import { Slide11Responsibility } from './components/slides/Slide11Responsibility';
import { Slide12Action } from './components/slides/Slide12Action';
import { Slide13Closing } from './components/slides/Slide13Closing';
import { Slide14QA } from './components/slides/Slide14QA';
import { Slide15DataOverload } from './components/slides/Slide15DataOverload';
import { Slide16Judgment } from './components/slides/Slide16Judgment';
import { Slide17Precision } from './components/slides/Slide17Precision';
import { Slide18CGM } from './components/slides/Slide18CGM';
import { Slide19Microbiome } from './components/slides/Slide19Microbiome';
import { Slide20Habits } from './components/slides/Slide20Habits';
import { Slide21CaseStudy } from './components/slides/Slide21CaseStudy';
import { Slide22Epigenetics } from './components/slides/Slide22Epigenetics';
import { Slide23Ethics } from './components/slides/Slide23Ethics';
import { Slide24Ecosystem } from './components/slides/Slide24Ecosystem';
import { Slide25CaseA } from './components/slides/Slide25CaseA';
import { Slide26CaseB } from './components/slides/Slide26CaseB';
import { Slide27CaseC } from './components/slides/Slide27CaseC';
import { Slide28CaseD } from './components/slides/Slide28CaseD';

const slideThemes: Record<number, string> = {
    0: 'lime',     // Slide01Hook
    1: 'default',  // Slide03WorldChanged
    2: 'red',      // Slide15DataOverload
    3: 'red',      // Slide02CrimeScene
    4: 'violet',   // Slide04Metaphor
    5: 'violet',   // Slide05MegaSequence (Dynamically handles its own theme, but 'violet' is a good default)
    6: 'violet',   // Slide17Precision
    7: 'blue',     // Slide18CGM
    8: 'teal',     // Slide19Microbiome
    9: 'blue',     // Slide22Epigenetics
    10: 'violet',  // Slide20Habits
    11: 'blue',    // Slide25CaseA
    12: 'accent',  // Slide26CaseB
    13: 'red',     // Slide27CaseC
    14: 'lime',    // Slide28CaseD
    15: 'lime',    // Slide24Ecosystem
    16: 'teal',    // Slide02bEmagrecimento
    17: 'red',     // Slide21CaseStudy
    18: 'accent',  // Slide16Judgment
    19: 'red',     // Slide23Ethics
    20: 'red',     // Slide11Responsibility
    21: 'default', // Slide12Action
    22: 'violet',  // Slide13Closing
    23: 'teal',    // Slide14QA
};

import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';

function App() {
    const currentSlide = usePresentationStore((state) => state.currentSlide);
    const currentTheme = slideThemes[currentSlide] || 'default';

    useKeyboardNavigation();

    return (
        <div className="relative w-screen h-screen overflow-hidden bg-bg text-fg font-sans antialiased selection:bg-accent selection:text-black">
            <AnimatedBackground theme={currentTheme} />
            <GlobalUI />

            <main className="relative w-full h-full">
                <AnimatePresence>
                    {currentSlide === 0 && <Slide01Hook key="s0" />}
                    {currentSlide === 1 && <Slide03WorldChanged key="s3" />}
                    {currentSlide === 2 && <Slide15DataOverload key="s15" />}
                    {currentSlide === 3 && <Slide02CrimeScene key="s1" />}
                    {currentSlide === 4 && <Slide04Metaphor key="s4" />}

                    {/* The massive 7-in-1 multi-stage Superpowers arc */}
                    {currentSlide === 5 && <Slide05MegaSequence key="s5_mega" />}

                    {/* Deep Tech flow pushed down */}
                    {currentSlide === 6 && <Slide17Precision key="s17" />}
                    {currentSlide === 7 && <Slide18CGM key="s18" />}
                    {currentSlide === 8 && <Slide19Microbiome key="s19" />}
                    {currentSlide === 9 && <Slide22Epigenetics key="s22" />}
                    {currentSlide === 10 && <Slide20Habits key="s20" />}

                    {/* The Practical Uses Arcs */}
                    {currentSlide === 11 && <Slide25CaseA key="s25" />}
                    {currentSlide === 12 && <Slide26CaseB key="s26" />}
                    {currentSlide === 13 && <Slide27CaseC key="s27" />}
                    {currentSlide === 14 && <Slide28CaseD key="s28" />}

                    {currentSlide === 15 && <Slide24Ecosystem key="s24" />}
                    {currentSlide === 16 && <Slide02bEmagrecimento key="s2b" />}
                    {currentSlide === 17 && <Slide21CaseStudy key="s21" />}

                    {currentSlide === 18 && <Slide16Judgment key="s16" />}
                    {currentSlide === 19 && <Slide23Ethics key="s23" />}
                    {currentSlide === 20 && <Slide11Responsibility key="s11" />}

                    {currentSlide === 21 && <Slide12Action key="s12" />}
                    {currentSlide === 22 && <Slide13Closing key="s13" />}
                    {currentSlide === 23 && <Slide14QA key="s14" />}
                </AnimatePresence>
            </main>
        </div>
    );
}

export default App;
