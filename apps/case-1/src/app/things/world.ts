import * as THREE from 'three';

import Thing from './thing';
import CustomControls from '../controls/custom-controls';
import FullScreen from './fullscreen';
import XRPanorama from './xr_panorama';
import Avatar from './avatar';

export default class World {
    private _scene?: THREE.Scene;
    private _camera?: THREE.PerspectiveCamera;
    private _renderer?: THREE.WebGLRenderer;
    private _sceneElements: Thing[] = []
    controls?: CustomControls;
    private _controlsTarget: HTMLElement | null = null;
    private _refMain: HTMLElement | null = null;
    private _raycaster?: THREE.Raycaster;
    private _tempV?: THREE.Vector3;


    constructor(main: HTMLElement | null, target: HTMLElement | null, fullScreenTarget: HTMLElement | null, controlsTarget: HTMLElement | null) {
        if (main) {
            this._refMain = main;
        }
        if (fullScreenTarget && target) {
            const fullScreen = new FullScreen(main, fullScreenTarget);
            fullScreen.init();
            //@TODO fix fullscreen
            // fullScreen.show(); 
        }
        if (controlsTarget) {
            this._controlsTarget = controlsTarget;
        }
        if (target) {
            this._camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, .1, 1000);

            this._renderer = new THREE.WebGLRenderer();
            this._renderer.setSize(window.innerWidth, window.innerHeight);
            target.innerHTML = '';
            target.appendChild(this._renderer.domElement);
        }
    }

    public init() {
        this._scene = new THREE.Scene();
        this._scene.background = new THREE.Color('white');
        this.initControls();
        window.addEventListener('resize', () => {
            this.initControls();
            if (this._renderer && this._camera) {
                this._camera.aspect = window.innerWidth / window.innerHeight;
                this._camera.updateProjectionMatrix();
                this._renderer.setSize(window.innerWidth, window.innerHeight);
            }
        })
        const panorama = new XRPanorama();
        const avatar = new Avatar(this._camera, this._refMain, this._renderer, this._sceneElements);
        this.add(panorama);
        this.add(avatar);
        this._scene.add(new THREE.HemisphereLight(0x808080, 0x606060));

        const light = new THREE.DirectionalLight(0xffffff);
        light.position.set(0, 6, 0);
        light.castShadow = true;
        light.shadow.camera.top = 2;
        light.shadow.camera.bottom = -2;
        light.shadow.camera.right = 2;
        light.shadow.camera.left = -2;
        light.shadow.mapSize.set(4096, 4096);
        this._scene.add(light);

        this._raycaster = new THREE.Raycaster();
        this._raycaster.near = .45;
        this._tempV = new THREE.Vector3();
        if (this._refMain) {
            const labelsContainer = this._refMain.querySelector('#labels') ?? document.createElement('div');
            labelsContainer.innerHTML = '';
            labelsContainer.id = "labels";
            this._refMain.appendChild(labelsContainer)
        }

        this._renderer?.setAnimationLoop((time: number) => {
            this.live(time);
        });
    }

    public initControls() {
        if (this._camera && this._renderer) {
            this.controls = new CustomControls(this._camera, this._controlsTarget, this._refMain);
        }
    }

    public add(thing: Thing) {
        this._sceneElements.push(thing);
        this._scene?.add(thing.scene);
        if (thing.webElement && this._refMain) {
            const labelsContainer = this._refMain.querySelector('#labels') ?? document.createElement('div');
            labelsContainer.appendChild(thing.webElement);
        }
    }

    public live(time: number) {
        if (this.controls) {
            this.controls.update();
        }
        if (this._renderer && this._scene && this._camera) {
            this._sceneElements.forEach((sceneEl) => {
                sceneEl.live(time, this._camera);
                if (sceneEl.webElement && this._camera && this._tempV && this._raycaster && this._scene) {
                    sceneEl.body.updateWorldMatrix(true, false);
                    sceneEl.body.getWorldPosition(this._tempV);
                    this._tempV.project(this._camera);
                    const centerV2 = new THREE.Vector2(0, 0);
                    this._raycaster.setFromCamera(centerV2, this._camera);

                    const intersectedObjects = this._raycaster.intersectObjects(this._scene.children, true);
                    const show = intersectedObjects.length && sceneEl.body.children[0] === intersectedObjects[0].object;
                    if (!show) {
                        sceneEl.webElement.classList.remove('show');
                        sceneEl.body.traverse((child) => {
                            if (child instanceof THREE.Mesh) {
                                if (child.isMesh && child.material) {
                                    child.material.opacity = 0;
                                }
                            }
                        });
                    } else {
                        sceneEl.body.traverse((child) => {
                            if (child instanceof THREE.Mesh) {
                                if (child.isMesh && child.material) {
                                    child.material.opacity = .25;
                                }
                            }
                        });
                        sceneEl.webElement.classList.add('show');
                        const canvas = this._renderer?.domElement;
                        const clientWidth = canvas?.clientWidth || 0;
                        const clientHeight = canvas?.clientHeight || 0;
                        const x = (this._tempV.x * .5 + .5) * clientWidth;
                        const y = (this._tempV.y * - .5 + .5) * clientHeight;
                        sceneEl.webElement.style.transform = `translate(-50%, -50%) translate(${x}px,${y}px)`;

                    }
                }
            });
            this._renderer.render(this._scene, this._camera)
        }
    }
}