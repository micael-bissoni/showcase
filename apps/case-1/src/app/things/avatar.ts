import * as THREE from 'three';
import Thing from './thing';
import RingSelector from './ring-selector';

export default class Avatar implements Thing {
    body = new THREE.Object3D();
    private _renderer?: THREE.WebGLRenderer
    private _elements: Thing[] = [];
    private _sceneElements: Thing[] = [];

    _distance = 0.15;

    get scene() {
        return this.body;
    }

    constructor(camera?: THREE.PerspectiveCamera, mainEl?: HTMLElement | null, renderer?: THREE.WebGLRenderer, sceneElements?: Thing[]) {
        if (camera) {
            camera.position.z = 10;
        }
        if (sceneElements) {
            this._sceneElements = sceneElements;
        }
        if (renderer) {
            this._renderer = renderer;
        }
        const mainMenu = new RingSelector();
        this.body.add(mainMenu.body)
        this._elements.push(mainMenu)
    }

    public live(time: number, camera?: THREE.Camera): void {
        this._elements.forEach((el) => el.live(time));

        if (camera) {
            const direction = new THREE.Vector3();
            camera.getWorldDirection(direction);
            this.body.position.copy(camera.position).add(direction.multiplyScalar(this._distance));
            this.body.lookAt(camera.position);
        }
    }
}