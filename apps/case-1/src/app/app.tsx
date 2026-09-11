import { useEffect, useRef } from 'react';
import World from './things/world';
import InfoDisplay from './things/info-display';

export function App() {
  const refContainer = useRef(null);
  const refMain = useRef(null);
  const refControls = useRef(null);

  useEffect(() => {
    const init = () => {
      const world = new World(
        refContainer.current,
        refMain.current,
        refControls.current,
      );
      world.init();

      const display1 = new InfoDisplay(
        'Matsumotoya',
        'Aizuwakamatsu, Fukushima',
        'Mon-Fri 9:00-18:00',
        'contact@matsumotoya.com',
        5,
        2.1,
        0.1,
      );
      world.add(display1);
      display1.body.position.set(-2.5, 0, 0);

      const display2 = new InfoDisplay(
        'Large business association',
        'Tokyo, Japan',
        'Mon-Sun 10:00-20:00',
        'info@lba.org',
        6,
        1.75,
        0.1,
      );
      world.add(display2);
      display2.body.position.set(8.5, -0.5, 0);

      const display3 = new InfoDisplay(
        'Tokyo Tower',
        'Minato City, Tokyo',
        'Mon-Sun 09:00-22:30',
        'info@tokyotower.co.jp',
        80,
        400,
        0.1,
      );
      world.add(display3);
      display3.body.rotation.set(0, (90 * Math.PI) / 180, 0);
      display3.body.position.set(-280, 180, 0);
    };
    window.addEventListener('resize', init);

    init();
    return () => {
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <section id="container" ref={refContainer}>
      <main ref={refMain}>
        <canvas id="c"></canvas>
      </main>
      <div id="labels"></div>
      <aside ref={refControls}></aside>
    </section>
  );
}

export default App;
