import * as THREE from 'three';
import { Controls } from 'three';
import { DeviceMotionHandler } from './device-motion';

export default class CustomControls extends Controls<{}> {
    private camera: THREE.Camera;
    override enabled: boolean = true;
    private deviceOrientation: DeviceOrientationEvent | null = null;
    private screenOrientation: number = 0;
    private controlElement: HTMLElement | null;
    private mainElement: HTMLElement | null = null;

    isDragging = false;
    previousMousePosition = { x: 0, y: 0 };
    rotationSpeed = 0.005;
    lastTime: number | null = null;
    minDistance = 50;
    motionHandler?: DeviceMotionHandler;

    constructor(camera: THREE.PerspectiveCamera, controlElement: HTMLElement | null, mainElement: HTMLElement | null) {
        super(camera);
        this.camera = camera;
        this.controlElement = controlElement;
        this.mainElement = mainElement;
        this.connect();
    }

    public override connect() {
        this.motionHandler = new DeviceMotionHandler(
            this.mainElement,
            this.onDeviceOrientationChangeEvent.bind(this),
            this.onScreenOrientationChangeEvent.bind(this),

            this.onMousePointerDown.bind(this),
            this.onTouchPointerDown.bind(this),
            this.onMousePointerMove.bind(this),
            this.onTouchPointerMove.bind(this),
            this.getTouchEventPosition.bind(this),
            this.getMouseEventPosition.bind(this),
            this.onPointerUp.bind(this),
            this.controlElement,
        );
    }

    onMousePointerDown(event: MouseEvent) {
        this.isDragging = true;
        this.previousMousePosition = this.getMouseEventPosition(event);
    }

    onTouchPointerDown(event: TouchEvent) {
        this.isDragging = true;
        this.previousMousePosition = this.getTouchEventPosition(event);
    }

    onMousePointerMove(event: MouseEvent) {
        if (!this.isDragging) return;

        const currentTime = performance.now(); // High-resolution timestamp in milliseconds
        const currentPosition = this.getMouseEventPosition(event);
        this.updateCamera(currentPosition, currentTime)
    }

    updateCamera(currentPosition: { x: number; y: number; }, currentTime: number) {
        if (this.previousMousePosition.x !== null && this.previousMousePosition.y !== null && this.lastTime !== null) {
            const deltaMove = {
                x: currentPosition.x - this.previousMousePosition.x,
                y: currentPosition.y - this.previousMousePosition.y
            };

            // Enforce YXZ rotation order to isolate Y (yaw) and X (pitch) from Z (roll)
            this.camera.rotation.order = 'YXZ';

            // Determine if swipe is horizontal or vertical
            if (Math.abs(deltaMove.x) > Math.abs(deltaMove.y)) {
                // Horizontal swipe (Unchanged)
                if (deltaMove.x < -this.minDistance) {
                    this.camera.rotation.y -= deltaMove.x * this.rotationSpeed;
                } else {
                    this.camera.rotation.y += deltaMove.x * this.rotationSpeed;
                }
            } else {
                const minPitch = -Math.PI / 2;
                const maxPitch = Math.PI / 2 - 0.1;

                if (deltaMove.y < -this.minDistance) {
                    const rotationX = this.camera.rotation.x - deltaMove.y * this.rotationSpeed;
                    this.camera.rotation.x = Math.max(minPitch, Math.min(maxPitch, rotationX));
                } else {
                    const rotationX = this.camera.rotation.x + deltaMove.y * this.rotationSpeed;
                    this.camera.rotation.x = Math.max(minPitch, Math.min(maxPitch, rotationX));
                }
            }

        }
        this.camera.rotation.z = 0;
        this.lastTime = currentTime;
        this.previousMousePosition = currentPosition;
    }

    getMouseEventPosition(event: MouseEvent) {
        return { x: event.clientX, y: event.clientY };
    }

    onTouchPointerMove(event: TouchEvent) {
        if (!this.isDragging) return;

        const currentTime = performance.now(); // High-resolution timestamp in milliseconds
        const currentPosition = this.getTouchEventPosition(event);
        this.updateCamera(currentPosition, currentTime)
    }

    getTouchEventPosition(event: TouchEvent) {
        return { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }

    onPointerUp() {
        this.isDragging = false;
    }

    public override disconnect() {
        this.motionHandler?.stopListening();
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