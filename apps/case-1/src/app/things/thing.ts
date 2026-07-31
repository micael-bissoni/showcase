import * as THREE from 'three';

export default interface Thing {
    height: number;
    width: number;
    deep: number;
    body: THREE.Object3D;
    readonly scene: THREE.Object3D

    live(time: number): void;
}