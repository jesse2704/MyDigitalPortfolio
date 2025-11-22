import { Scroll, ScrollControls, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState, useMemo, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { Leva } from "leva";
import { framerMotionConfig } from './config';
import { Cursor } from "./components/Cursor";
import { LoadingScreen } from './components/LoadingScreen';
import ErrorBoundary from './components/ErrorBoundary';
import { Experience } from "./components/Experience";
import { Interface } from "./components/Interface";
import { Menu } from "./components/Menu";
import { ScrollManager } from "./components/ScrollManager";

function App() {
  const [section, setSection] = useState(0);
  const [started, setStarted] = useState(false);
  const [menuOpened, setMenuOpened] = useState(false);

  useEffect(() => {
    setMenuOpened(false);
  }, [section]);

  const handleSectionChange = useCallback((newSection) => {
    setSection(newSection);
  }, []);

  const memoizedExperience = useMemo(() => (
    <Experience section={section} menuOpened={menuOpened} />
  ), [section, menuOpened]);

  return (
    <ErrorBoundary>
      <LoadingScreen started={started} setStarted={setStarted} />
      <MotionConfig transition={framerMotionConfig}>
        <Canvas shadows camera={{ position: [0, 3, 10], fov: 42 }} dpr={[1, 2]} performance={{ min: 0.5 }}>
          <color attach="background" args={["#e6e7ff"]} />
          <ScrollControls pages={4} damping={0.1}>
            <ScrollManager section={section} onSectionChange={handleSectionChange} />
            <Scroll>
              <Suspense fallback={null}>
                {started && memoizedExperience}
              </Suspense>
            </Scroll>
            <Scroll html>
              {started && <Interface setSection={handleSectionChange} />}
            </Scroll>
          </ScrollControls>
          <Preload all />
        </Canvas>
        <Menu onSectionChange={handleSectionChange} menuOpened={menuOpened} setMenuOpened={setMenuOpened} />
        <Cursor />
      </MotionConfig>
      {import.meta.env.DEV && <Leva />}
    </ErrorBoundary>
  );
}

export default App;