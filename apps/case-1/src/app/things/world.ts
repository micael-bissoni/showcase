import * as THREE from 'three';
import Thing from './thing';

export default class World {
    private scene?: THREE.Scene;
    private camera?: THREE.PerspectiveCamera;
    private renderer?: THREE.WebGLRenderer;
    private sceneElements: Thing[] = []

    constructor(target: HTMLElement | null) {
        if (target) {
            this.scene = new THREE.Scene();
            this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            this.camera.position.z = 5;
            this.renderer = new THREE.WebGLRenderer();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            target.innerHTML = '';
            target.appendChild(this.renderer.domElement);
        }
    }

    public init() {
        window.addEventListener('resize', () => {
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

    public add(thing: Thing) {
        this.sceneElements.push(thing);
        this.scene?.add(thing.scene);
    }

    public live(time: number) {
        if (this.renderer && this.scene && this.camera) {
            this.sceneElements.forEach((el) => el.live(time));
            this.renderer.render(this.scene, this.camera)
        }
    }
}