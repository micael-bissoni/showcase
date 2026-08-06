import * as THREE from 'three';

export default interface Thing {
    body: THREE.Object3D;
    webElement?: HTMLElement;

    readonly scene: THREE.Object3D

    live(time: number, camera?: THREE.Camera, renderer?: THREE.WebGLRenderer): void;
}