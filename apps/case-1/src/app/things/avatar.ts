import * as THREE from 'three';
import Thing from './thing';

export default class Avatar implements Thing {
    height = 1;
    width = 1;
    deep = 1;
    body = new THREE.Object3D();
    get scene() {
        return this.body;
    }

    constructor() {
        const geometry = new THREE.BoxGeometry(this.height, this.width, this.deep);
        const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
        const cube = new THREE.Mesh(geometry, material);
        this.body.add(cube)
    }


    public live(time: number): void {
        this.body.rotation.x = time / 2000;
        this.body.rotation.y = time / 1000;
    }
}