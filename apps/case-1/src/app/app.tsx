// Uncomment this line to use CSS modules
import styles from './app.module.scss';

import { useEffect, useRef } from 'react';
import World from './things/world';
import Avatar from './things/avatar';

export function App() {
  const refContainer = useRef(null);

  useEffect(() => {
    const world = new World(refContainer.current);
    world.init();

    const avatar = new Avatar();
    world.add(avatar);
  }, []);

  return <section ref={refContainer}></section>;
}

export default App;
