// device-motion.ts

interface DeviceOrientationEventConstructor {
    requestPermission?: () => Promise<PermissionState>;
}

declare var DeviceOrientationEvent: DeviceOrientationEventConstructor;

export class DeviceMotionHandler {
    private _isListening = false;
    public get isListening(): boolean {
        return this._isListening;
    }

    async startListening(): Promise<void> {
        try {
            // iOS Safari requires explicit permission
            if (typeof DeviceOrientationEvent !== "undefined" &&
                typeof DeviceOrientationEvent.requestPermission === "function") {

                const permission = await DeviceOrientationEvent.requestPermission();
                if (permission !== "granted") {
                    console.warn("Device motion permission denied.");
                    return;
                }
            }

            this._isListening = true;
        } catch (err) {
            console.error("Error starting device orientation:", err);
        }
    }

    stopListening(): void {
        this._isListening = false;
    }
}
