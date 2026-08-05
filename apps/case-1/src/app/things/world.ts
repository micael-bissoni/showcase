import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import Thing from './thing';
import DeviceOrientationControls from '../controls/device-orientation';
import FullScreen from './fullscreen';
import XRPanorama from './xr_panorama';
import Avatar from './avatar';

export default class World {
    private _scene?: THREE.Scene;
    private _camera?: THREE.PerspectiveCamera;
    private _renderer?: THREE.WebGLRenderer;
    private _sceneElements: Thing[] = []
    controls?: OrbitControls | DeviceOrientationControls;
    private _controlsTarget: HTMLElement | null = null;

    constructor(target: HTMLElement | null, refAside: HTMLElement | null, fullScreenTarget: HTMLElement | null, controlsTarget: HTMLElement | null) {
        if (fullScreenTarget) {
            const fullScreen = new FullScreen(refAside, fullScreenTarget);
            fullScreen.init();
        }
        if (controlsTarget) {
            this._controlsTarget = controlsTarget;
        }
        if (target) {
            this._scene = new THREE.Scene();
            this._scene.background = new THREE.Color('white');
            this._camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, .1, 1000);

            this._renderer = new THREE.WebGLRenderer();
            this._renderer.setSize(window.innerWidth, window.innerHeight);
            target.innerHTML = '';
            target.appendChild(this._renderer.domElement);
        }
    }

    public init() {
        const panorama = new XRPanorama();
        const avatar = new Avatar(this._camera);
        this.add(panorama);
        this.add(avatar);

        this.initControls();
        window.addEventListener('resize', () => {
            this.initControls();
            if (this._renderer && this._camera) {
                this._camera.aspect = window.innerWidth / window.innerHeight;
                this._camera.updateProjectionMatrix();
                this._renderer.setSize(window.innerWidth, window.innerHeight);
            }
        })
        this._renderer?.setAnimationLoop((time: number) => {
            this.live(time);
        });
    }

    public initControls() {
        if (this._camera && this._renderer) {
            if (window.innerWidth < 768) {
                this.controls = new DeviceOrientationControls(this._camera, this._controlsTarget);
            } else {
                this.controls = new OrbitControls(this._camera, this._renderer.domElement);
                this.controls.listenToKeyEvents(window);
                this.controls.enableDamping = true;
                this.controls.dampingFactor = 0.05;
                this.controls.screenSpacePanning = false;
                this.controls.minDistance = 100;
                this.controls.maxDistance = 500;

                this.controls.cursorStyle = 'grab';

                this.controls.maxPolarAngle = Math.PI / 2;
            }
        }
    }

    public add(thing: Thing) {
        this._sceneElements.push(thing);
        this._scene?.add(thing.scene);
    }

    public live(time: number) {
        if (this.controls) {
            this.controls.update();
        }
        if (this._renderer && this._scene && this._camera) {
            this._sceneElements.forEach((el) => el.live(time));
            this._renderer.render(this._scene, this._camera)
        }
    }
}