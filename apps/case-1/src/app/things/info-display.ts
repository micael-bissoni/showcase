import * as THREE from 'three';
import Thing from "./thing";

export default class InfoDisplay implements Thing {
    body = new THREE.Object3D();
    get scene() {
        return this.body
    }

    webElement?: HTMLElement | undefined;

    constructor() {
        this.webElement = document.createElement('div');
        this.webElement.textContent = 'test 1';
        const geometry = new THREE.BoxGeometry(1, 1, .1);
        const material = new THREE.MeshPhongMaterial({ color: 'red' });

        const mesh = new THREE.Mesh(geometry, material);
        this.body.name = 'info-display'
        this.body.add(mesh);
    }

    live(time: number, camera?: THREE.Camera, renderer?: THREE.WebGLRenderer): void {
    }
}