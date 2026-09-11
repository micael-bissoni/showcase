// device-motion.ts

interface DeviceOrientationEventConstructor {
    requestPermission: () => Promise<PermissionState>;
}

declare var DeviceMotionEvent: DeviceOrientationEventConstructor;

declare var DeviceOrientationEvent: DeviceOrientationEventConstructor;


export class DeviceMotionHandler {
    private _permissionGranted = false; // Track permission state
    public get permissionGranted() {
        return this._permissionGranted;
    }

    public get isSupported() {
        return typeof DeviceOrientationEvent !== "undefined" &&
            typeof DeviceOrientationEvent.requestPermission === "function";
    }

    private _controlElement?: HTMLElement | null;
    private _startBtn?: HTMLElement | null;

    private _onDeviceOrientationChangeEvent?: (event: DeviceOrientationEvent) => void;
    private _onScreenOrientationChangeEvent?: () => void;

    private _onMousePointerDown?: (event: MouseEvent) => void;
    private _onMousePointerMove?: (event: MouseEvent) => void;
    private _getMouseEventPosition?: (event: MouseEvent) => void;
    private _onMousePointerUp?: () => void;

    private _onTouchPointerMove?: (event: TouchEvent) => void;
    private _onTouchPointerDown?: (event: TouchEvent) => void;
    private _getTouchEventPosition?: (event: TouchEvent) => void;
    private _onTouchPointerUp?: () => void;

    constructor(
        onDeviceOrientationChangeEvent: typeof this._onDeviceOrientationChangeEvent,
        onScreenOrientationChangeEvent: typeof this._onScreenOrientationChangeEvent,
        onMousePointerDown: typeof this._onMousePointerDown,
        onTouchPointerDown: typeof this._onTouchPointerDown,
        onMousePointerMove: typeof this._onMousePointerMove,
        onTouchPointerMove: typeof this._onTouchPointerMove,
        getTouchEventPosition: typeof this._getTouchEventPosition,
        getMouseEventPosition: typeof this._getMouseEventPosition,
        onPointerUp: typeof this._onMousePointerUp,
        controlElement: HTMLElement | null) {


        if (controlElement && window.innerWidth < 768 && this.isSupported) {
            debugger;
            this._onDeviceOrientationChangeEvent = onDeviceOrientationChangeEvent;
            this._onScreenOrientationChangeEvent = onScreenOrientationChangeEvent;

            this._controlElement = controlElement;

            const startBtn = document.createElement("button");
            startBtn.textContent = 'Enable Motion';
            startBtn.id = 'motionBtn';
            controlElement.innerHTML = '';
            controlElement.appendChild(startBtn);

            this._startBtn = startBtn;
            if (typeof DeviceOrientationEvent !== 'undefined') {
                if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                    this._controlElement.style.height = '100%';
                    this._startBtn.style.scale = '1';
                    this._startBtn.addEventListener('click', this.requestAccess.bind(this));
                } else {
                    this.requestAccess();
                }
            } else {
                console.error('DeviceOrientationEvent is not supported on this device/browser.');
            }
        } else {
            this._onMousePointerDown = onMousePointerDown;
            this._onMousePointerMove = onMousePointerMove;
            this._onMousePointerUp = onPointerUp;
            this._getMouseEventPosition = getMouseEventPosition;

            this._onTouchPointerDown = onTouchPointerDown;
            this._onTouchPointerMove = onTouchPointerMove;
            this._getTouchEventPosition = getTouchEventPosition;
            this._onTouchPointerUp = onPointerUp;

            this.startListening()
        }
    }

    startListening() {
        if (this._onDeviceOrientationChangeEvent) {
            window.addEventListener('deviceorientation', this._onDeviceOrientationChangeEvent.bind(this), false);
        }
        if (this._onScreenOrientationChangeEvent) {
            window.addEventListener('orientationchange', this._onScreenOrientationChangeEvent.bind(this), false);
        }
        if (this._onMousePointerDown) {
            window.addEventListener('mousedown', this._onMousePointerDown.bind(this), false);
        }

        if (this._onMousePointerMove) {
            window.addEventListener('mousemove', this._onMousePointerMove.bind(this), false);
        }

        if (this._onMousePointerUp) {
            window.addEventListener('mouseup', this._onMousePointerUp.bind(this), false);
        }

        // Event listeners for touch
        if (this._onTouchPointerDown) {
            window.addEventListener('touchstart', this._onTouchPointerDown.bind(this), false);
        }
        if (this._onTouchPointerMove) {
            window.addEventListener('touchmove', this._onTouchPointerMove.bind(this), false);
        }
        if (this._onTouchPointerUp) {
            window.addEventListener('touchend', this._onTouchPointerUp.bind(this), false);
        }
    }

    async requestAccess() {
        if (this._startBtn && this._controlElement) {
            this._controlElement.style.height = '0';
            this._startBtn.style.scale = '0';
            this._startBtn.textContent = 'Enable Motion';
        }

        if (typeof DeviceOrientationEvent.requestPermission === "function") {
            try {
                const [motionPermission, orientationPermission] = await Promise.all([
                    DeviceMotionEvent.requestPermission(),
                    DeviceOrientationEvent.requestPermission(),
                ])
                if (
                    motionPermission === "granted" &&
                    orientationPermission === "granted"
                ) {
                    this.startListening()
                    this._permissionGranted = true;
                } else {
                    this._permissionGranted = false;
                    if (this._controlElement && this._startBtn) {
                        this._startBtn.textContent = 'Try again!';
                        this._controlElement.style.height = '100%';
                        this._startBtn.style.scale = '1';
                    }
                }
            } catch (error) {
                this._permissionGranted = false;
                console.error('Device orientaton Denied:', error);
                if (this._controlElement && this._startBtn) {
                    this._startBtn.textContent = 'Try again!';
                    this._controlElement.style.height = '100%';
                    this._startBtn.style.scale = '1';
                }
            }
        } else {
            this.startListening()
        }

    }

    stopListening() {
        if (this._onDeviceOrientationChangeEvent) {
            window.removeEventListener('deviceorientation', this._onDeviceOrientationChangeEvent.bind(this), false);
        }
        if (this._onScreenOrientationChangeEvent) {
            window.removeEventListener('orientationchange', this._onScreenOrientationChangeEvent.bind(this), false);
        }

        if (this._onMousePointerDown) {
            window.removeEventListener('mousedown', this._onMousePointerDown.bind(this), false);
        }

        if (this._onMousePointerMove) {
            window.removeEventListener('mousemove', this._onMousePointerMove.bind(this), false);
        }

        if (this._onTouchPointerDown) {
            window.removeEventListener('touchstart', this._onTouchPointerDown.bind(this), false);
        }
        if (this._onTouchPointerMove) {
            window.removeEventListener('touchmove', this._onTouchPointerMove.bind(this), false);
        }
    }
}
