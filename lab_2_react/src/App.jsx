import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Interests from './components/Interests';
import Footer from './components/Footer';

function App() {
    return (
        <>
            <Header />

            <main>
                <About />
                <Education />
                <Skills />
                <Experience />
                <Interests />
            </main>

            <Footer />
        </>
    );
}

export default App;
