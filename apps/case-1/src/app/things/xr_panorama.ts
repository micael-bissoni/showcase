import * as THREE from 'three';
import Thing from './thing';

export default class XRPanorama implements Thing {
    body = new THREE.Object3D();

    get scene() {
        return this.body;
    }

    constructor() {
        const geometry = new THREE.SphereGeometry(500, 60, 40);
        geometry.scale(- 1, 1, 1);

        const texture = new THREE.TextureLoader().load('webxr_vr_panorama.png');
        texture.colorSpace = THREE.SRGBColorSpace;
        const material = new THREE.MeshBasicMaterial({ map: texture });
        const mesh = new THREE.Mesh(geometry, material);
        this.body.name = 'skybox';
        this.body.add(mesh)
    }


    public live(time: number): void {
    }
}