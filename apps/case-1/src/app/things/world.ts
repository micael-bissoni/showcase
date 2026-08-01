import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import Thing from './thing';
import DeviceOrientationControls from '../controls/device-orientation';
import FullScreen from './fullscreen';

export default class World {
    private scene?: THREE.Scene;
    private camera?: THREE.PerspectiveCamera;
    private renderer?: THREE.WebGLRenderer;
    private sceneElements: Thing[] = []
    controls?: OrbitControls | DeviceOrientationControls;
    private controlsTarget: HTMLElement | null = null;

    constructor(target: HTMLElement | null, refAside: HTMLElement | null, fullScreenTarget: HTMLElement | null, controlsTarget: HTMLElement | null) {
        if (fullScreenTarget) {
            const fullScreen = new FullScreen(refAside, fullScreenTarget);
            fullScreen.init();
        }
        if (controlsTarget) {
            this.controlsTarget = controlsTarget;
        }
        if (target) {
            this.scene = new THREE.Scene();
            this.scene.background = new THREE.Color('white');
            this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
            this.camera.position.set(400, 0, 0);
            this.renderer = new THREE.WebGLRenderer();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            target.innerHTML = '';
            target.appendChild(this.renderer.domElement);
        }
    }

    public init() {
        this.initControls();
        window.addEventListener('resize', () => {
            this.initControls();
            if (this.renderer && this.camera) {
                this.camera.aspect = window.innerWidth / window.innerHeight;
                this.camera.updateProjectionMatrix();
                this.renderer.setSize(window.innerWidth, window.innerHeight);
            }
        })
        this.renderer?.setAnimationLoop((time: number) => {
            this.live(time);
        });
    }

    public initControls() {
        if (this.camera && this.renderer) {
            if (window.innerWidth < 768) {
                this.camera.position.set(0, 0, 400);
                this.controls = new DeviceOrientationControls(this.camera, this.controlsTarget);
            } else {
                this.camera.position.set(400, 0, 0);
                this.controls = new OrbitControls(this.camera, this.renderer.domElement);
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
        this.sceneElements.push(thing);
        this.scene?.add(thing.scene);
    }

    public live(time: number) {
        if (this.controls) {
            this.controls.update();
        }
        if (this.renderer && this.scene && this.camera) {
            this.sceneElements.forEach((el) => el.live(time));
            this.renderer.render(this.scene, this.camera)
        }
    }
}