import * as THREE from 'three';
import { Controls } from 'three';
import { DeviceMotionHandler } from './device-motion';

export default class DeviceOrientationControls extends Controls<{}> {
    private camera: THREE.Camera;
    override enabled: boolean = true;
    private deviceOrientation: DeviceOrientationEvent | null = null;
    private screenOrientation: number = 0;

    constructor(camera: THREE.PerspectiveCamera, domElement: HTMLElement | SVGElement | null) {
        super(camera);
        this.camera = camera;
        this.domElement = domElement;
        this.connect();
    }

    public override connect() {
        if (this.domElement) {
            const motionHandler = new DeviceMotionHandler();
            const startBtn = document.createElement("button");

            startBtn.textContent = motionHandler.isListening ? "Stop Motion" : "Start Motion";
            startBtn.addEventListener("click", () => {
                if (motionHandler.isListening) {
                    motionHandler.stopListening();
                    startBtn.textContent = "Start Motion";
                    this.disconnect();
                } else {
                    startBtn.textContent = "Stop Motion";
                    motionHandler.startListening().then(() => {
                        window.addEventListener('deviceorientation', this.onDeviceOrientationChangeEvent.bind(this), false);
                        window.addEventListener('orientationchange', this.onScreenOrientationChangeEvent.bind(this), false);
                        this.onScreenOrientationChangeEvent();
                    });
                }
            });

            this.domElement.innerHTML = '';
            this.domElement.appendChild(startBtn);
            this.enabled = true;
        }
    }

    public override disconnect() {
        window.removeEventListener('deviceorientation', this.onDeviceOrientationChangeEvent.bind(this), false);
        window.removeEventListener('orientationchange', this.onScreenOrientationChangeEvent.bind(this), false);
        this.enabled = false;
    }

    public override update() {
        if (!this.enabled || !this.deviceOrientation) return;

        const alpha = this.deviceOrientation.alpha ? THREE.MathUtils.degToRad(this.deviceOrientation.alpha) : 0;
        const beta = this.deviceOrientation.beta ? THREE.MathUtils.degToRad(this.deviceOrientation.beta) : 0;
        const gamma = this.deviceOrientation.gamma ? THREE.MathUtils.degToRad(this.deviceOrientation.gamma) : 0;

        const euler = new THREE.Euler(beta, alpha, -gamma, 'YXZ');
        const worldAlign = new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5));

        const screenResolutionAngle = this.screenOrientation ? THREE.MathUtils.degToRad(this.screenOrientation) : 0;
        const screenTransform = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -screenResolutionAngle);

        this.camera.quaternion.setFromEuler(euler);
        this.camera.quaternion.multiply(worldAlign)
            .multiply(screenTransform);

    }

    private onDeviceOrientationChangeEvent(event: DeviceOrientationEvent) {
        this.deviceOrientation = event;
    }

    private onScreenOrientationChangeEvent() {
        this.screenOrientation = window.orientation || 0;
    }
}