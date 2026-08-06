import { useEffect, useRef } from 'react';
import World from './things/world';
import InfoDisplay from './things/info-display';

export function App() {
  const refContainer = useRef(null);
  const refMain = useRef(null);
  const refFullScreen = useRef(null);
  const refControls = useRef(null);

  useEffect(() => {
    const world = new World(
      refContainer.current,
      refMain.current,
      refFullScreen.current,
      refControls.current,
    );
    world.init();

    const display1 = new InfoDisplay();
    world.add(display1);
  }, []);

  return (
    <section id="container" ref={refContainer}>
      <main ref={refMain}>
        <canvas id="c"></canvas>
      </main>
      <div id="labels"></div>
      <aside>
        <div ref={refFullScreen}></div>
        <div ref={refControls}></div>
      </aside>
    </section>
  );
}

export default App;
