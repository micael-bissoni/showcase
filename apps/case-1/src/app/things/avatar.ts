import * as THREE from 'three';
import Thing from './thing';
import MainMenu from './main-menu';

export default class Avatar implements Thing {
    body = new THREE.Object3D();
    private _renderer?: THREE.WebGLRenderer
    private _elements: Thing[] = [];
    private _sceneElements: Thing[] = [];
    private _raycaster = new THREE.Raycaster();
    private _tempV = new THREE.Vector3();


    _distance = 0.3;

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
        const mainMenu = new MainMenu();
        if (mainEl && mainMenu.webElement) {
            const labelsContainer = mainEl.querySelector('#labels') ?? document.createElement('div');
            labelsContainer.innerHTML = '';
            labelsContainer.id = "labels";
            mainEl.appendChild(labelsContainer)
            labelsContainer.appendChild(mainMenu.webElement)
        }
        this._raycaster.near = .45;
        this.body.name = 'avatar';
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

            if (this.scene.parent?.children) {
                this._sceneElements.forEach((sceneEl: Thing) => {
                    if (sceneEl.webElement) {
                        this._tempV.project(camera);
                        const tempV2 = new THREE.Vector2(this._tempV.x, this._tempV.y);
                        this._raycaster.setFromCamera(tempV2, camera);

                        const intersectedObjects = this._raycaster.intersectObjects(this.scene.parent?.children ?? []);
                        console.log(intersectedObjects)
                        const show = intersectedObjects.length && this.body === intersectedObjects[0].object;
                        debugger
                        if (!show || Math.abs(this._tempV.z) > 1) {
                            sceneEl.webElement.style.display = 'none';
                        } else {
                            sceneEl.webElement.style.display = '';
                            const canvas = this._renderer?.domElement;
                            const clientWidth = canvas?.clientWidth || 0;
                            const clientHeight = canvas?.clientHeight || 0;
                            const x = (this._tempV.x * .5 + .5) * clientWidth;
                            const y = (this._tempV.y * - .5 + .5) * clientHeight;
                            sceneEl.webElement.style.transform = `translate(-50%, -50%) translate(${x}px,${y}px)`;

                        }
                    }
                })
            }

        }
    }
}