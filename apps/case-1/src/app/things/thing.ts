import * as THREE from 'three';

export default interface Thing {
    body: THREE.Object3D;
    readonly scene: THREE.Object3D

    live(time: number): void;
}