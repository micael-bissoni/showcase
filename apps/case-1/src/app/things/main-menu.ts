import * as THREE from 'three';
import Thing from './thing';

export default class MainMenu implements Thing {
    body = new THREE.Object3D();
    innerRing: THREE.Mesh;
    middleRing: THREE.Mesh;
    outerRing: THREE.Mesh;
    webElement?: HTMLElement | undefined;

    get scene() {
        return this.body;
    }

    private createRing(
        color: string,
        innerRadius: number,
        outerRadius: number,
        thetaSegments: number,
        phiSegments: number,
    ) {
        const thetaStart = Math.PI * 0.00;
        const thetaLength = Math.PI * 1.60;
        const innerRingGeometry = new THREE.RingGeometry(
            innerRadius,
            outerRadius,
            thetaSegments,
            phiSegments,
            thetaStart,
            thetaLength
        );

        const innerRingMaterial = new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity: .3
        });
        const mesh = new THREE.Mesh(innerRingGeometry, innerRingMaterial);
        return mesh;
    }

    constructor() {
        this.innerRing = this.createRing(
            '0x00ffff',
            .043,
            .045,
            30,
            1,
        )
        this.body.add(this.innerRing)
        this.innerRing.rotateZ(10)
        this.middleRing = this.createRing(
            '0x00ffff',
            .047,
            .052,
            40,
            1,
        )
        this.body.add(this.middleRing)
        this.middleRing.rotateZ(33)
        this.outerRing = this.createRing(
            '0x00ffff',
            .054,
            .055,
            30,
            1,
        )
        this.body.name = 'main-menu';
        this.body.add(this.outerRing)
    }


    public live(time: number): void {
        this.innerRing.rotation.z = time / 200;
        this.middleRing.rotation.z = (time / 100) * -1;
        this.outerRing.rotation.z = time / 500;
    }
}