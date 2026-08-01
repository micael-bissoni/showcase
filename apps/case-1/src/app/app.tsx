import { useEffect, useRef } from 'react';
import World from './things/world';
import Avatar from './things/avatar';
import XRPanorama from './things/xr_panorama';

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

    const panorama = new XRPanorama();
    const avatar = new Avatar();
    world.add(panorama);
    world.add(avatar);
  }, []);

  return (
    <section ref={refMain}>
      <aside>
        <div ref={refFullScreen}></div>
        <div ref={refControls}></div>
      </aside>
      <main ref={refContainer}></main>
    </section>
  );
}

export default App;
