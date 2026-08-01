
interface documentConstructor {
    createElement(tag: string): HTMLElement;
    exitFullscreen?: () => void;
    webkitExitFullscreen?: () => void;
    mozCancelFullScreen?: () => void;
    msExitFullscreen?: () => void;

    fullscreenEnabled: boolean;
    webkitFullscreenEnabled: boolean;
    mozFullScreenEnabled: boolean;
    msFullscreenEnabled: boolean;

    getElementById: (id: string) => HlTMLFullscreenElement | null;
    fullscreenElement: Element | null;
    webkitFullscreenElement: Element | null;
    mozFullScreenElement: Element | null;
    msFullscreenElement: Element | null;
    onfullscreenchange: ((this: Document, ev: Event) => any) | null;
    onwebkitfullscreenchange: ((this: Document, ev: Event) => any) | null;
    onmozfullscreenchange: ((this: Document, ev: Event) => any) | null;
    onmsfullscreenchange: ((this: Document, ev: Event) => any) | null;
}

declare var document: documentConstructor;

type HlTMLFullscreenElement = HTMLElement & {
    requestFullscreen?: () => void;
    webkitRequestFullscreen?: () => void;
    mozRequestFullScreen?: () => void;
    msRequestFullscreen?: () => void;
};

export default class FullScreen {
    private fullScreenTarget: HlTMLFullscreenElement | null = null;
    private fsButton: HlTMLFullscreenElement | null = null;
    private target: HlTMLFullscreenElement | null = null;

    constructor(target: HlTMLFullscreenElement | null, fullScreenTarget: HlTMLFullscreenElement | null) {
        if (fullScreenTarget && target) {
            this.target = target;
            this.fullScreenTarget = fullScreenTarget;
            this.fsButton = document.createElement('button');
            this.fsButton.id = 'fullscreen-button';
            this.fsButton.textContent = 'Fullscreen';
            this.fullScreenTarget.innerHTML = '';
            this.fullScreenTarget.appendChild(this.fsButton);
        }
    }

    init() {
        this.fsButton?.addEventListener('click', () => {
            const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
            if (this.fsButton) {
                this.fsButton.textContent = isFullscreen ? 'Fullscreen' : 'Close';
            }
            if (isFullscreen) {
                window.scrollTo(0, 1);
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.mozCancelFullScreen) {
                    document.mozCancelFullScreen();
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                } else if (document.msExitFullscreen) {
                    document.msExitFullscreen();
                }

            } else {
                if (this.target?.requestFullscreen) {
                    this.target.requestFullscreen();
                } else if (this.target?.mozRequestFullScreen) {
                    this.target.mozRequestFullScreen();
                } else if (this.target?.webkitRequestFullscreen) {
                    this.target.webkitRequestFullscreen();
                } else if (this.target?.msRequestFullscreen) {
                    this.target.msRequestFullscreen();
                }
            }
        });
    }
}