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
    requestFullscreen?: () => void;
    webkitRequestFullscreen?: () => void;
    mozRequestFullScreen?: () => void;
    msRequestFullscreen?: () => void;
}

declare var document: documentConstructor;

type HlTMLFullscreenElement = HTMLElement & {
    requestFullscreen?: () => void;
    webkitRequestFullscreen?: () => void;
    mozRequestFullScreen?: () => void;
    msRequestFullscreen?: () => void;
};

export default class FullScreen {
    private fullScreenControls: HlTMLFullscreenElement | null = null;
    private fsButton: HlTMLFullscreenElement | null = null;
    private target: HlTMLFullscreenElement | null = null;
    isFullscreen = false;

    constructor(target: HlTMLFullscreenElement | null, fullScreenControls: HlTMLFullscreenElement | null) {
        if (fullScreenControls && target) {
            this.target = target;
            this.fullScreenControls = fullScreenControls;
            this.fsButton = document.createElement('button');
            this.fsButton.id = 'fullscreen-button';
            this.fsButton.textContent = 'Fullscreen';
            this.fullScreenControls.innerHTML = '';
            this.fullScreenControls.appendChild(this.fsButton);
        }
    }

    private onFullscreenChange() {
        const element = this.fullScreenControls;
        this.isFullscreen = element != null
            ? document.fullscreenElement === element
            : document.fullscreenElement != null;
        if (this.fsButton) {
            this.fsButton.textContent = this.isFullscreen ? 'Fullscreen' : 'Close';
        }
    }

    init() {
        if (document.requestFullscreen) {
            this.fullScreenControls?.addEventListener("fullscreenchange", this.onFullscreenChange.bind(this));
        } else if (document.mozRequestFullScreen) {
            this.fullScreenControls?.addEventListener("mozfullscreenchange", this.onFullscreenChange.bind(this));
        } else if (document.webkitRequestFullscreen) {
            this.fullScreenControls?.addEventListener("webkitfullscreenchange", this.onFullscreenChange.bind(this));
        } else if (document.msRequestFullscreen) {
            this.fullScreenControls?.addEventListener("msfullscreenchange", this.onFullscreenChange.bind(this));
        }

        this.fsButton?.addEventListener('click', () => {
            const isFullscreenEnabled = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
            if (this.fsButton) {
                this.fsButton.textContent = 'Fullscreen';
            }
            if (isFullscreenEnabled) {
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

    show() {
        if (this.fsButton) {
            this.fsButton.style.scale = '1';
        }
    }

    hide() {
        if (this.fsButton) {
            this.fsButton.style.scale = '0';
        }
    }
}