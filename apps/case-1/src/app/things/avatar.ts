import * as THREE from 'three';
import Thing from './thing';
import MainMenu from './main-menu';

export default class Avatar implements Thing {
    body = new THREE.Object3D();
    private _elements: Thing[] = [];

    private _camera?: THREE.PerspectiveCamera;
    _distance = 2;

    get scene() {
        return this.body;
    }

    constructor(camera: THREE.PerspectiveCamera | undefined) {
        const mainMenu = new MainMenu()
        this.body.add(mainMenu.body)
        this._elements.push(mainMenu)
        if (camera) {
            this._camera = camera;
            this._camera.position.z = 10;
        }
    }

    public live(time: number): void {
        this._elements.forEach((el) => el.live(time));
        if (this._camera) {
            const direction = new THREE.Vector3();
            this._camera.getWorldDirection(direction);
            this.body.position.copy(this._camera.position).add(direction.multiplyScalar(this._distance));
            this.body.lookAt(this._camera.position);
        }
    }
}