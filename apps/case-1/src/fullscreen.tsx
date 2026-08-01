interface documentConstructor {
  exitFullscreen?: () => Promise<PermissionState>;
  webkitExitFullscreen?: () => Promise<PermissionState>;
  mozCancelFullScreen?: () => Promise<PermissionState>;
  msExitFullscreen?: () => Promise<PermissionState>;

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
  requestFullscreen?: () => Promise<PermissionState>;
  webkitRequestFullscreen?: () => Promise<PermissionState>;
  mozRequestFullScreen?: () => Promise<PermissionState>;
  msRequestFullscreen?: () => Promise<PermissionState>;
};

import { useState, useCallback, useEffect, useRef } from 'react';

export function FullScreen({ children }: { children: React.ReactNode }) {
  const isEventListenerConnected = useRef(false);
  const [isFullscreen, setFullScreen] = useState(false);

  const getFullScreenElement = () => {
    if (document.fullscreenEnabled) {
      return document.fullscreenElement;
    } else if (document.webkitFullscreenEnabled) {
      return document.webkitFullscreenElement;
    } else if (document.mozFullScreenEnabled) {
      return document.mozFullScreenElement;
    } else if (document.msFullscreenEnabled) {
      return document.msFullscreenElement;
    } else {
      return;
    }
  };

  const hasEvent = (contentElement: HTMLElement, eventName: string) => {
    for (const key in contentElement) {
      if (eventName === key) {
        return true;
      }
    }
    return false;
  };

  const getFullScreenChangeEvent = (contentElement: HTMLElement) => {
    if (
      document.fullscreenEnabled &&
      hasEvent(contentElement, 'onfullscreenchange')
    ) {
      return 'fullscreenchange';
    } else if (
      document.webkitFullscreenEnabled &&
      hasEvent(contentElement, 'onwebkitfullscreenchange')
    ) {
      return 'webkitfullscreenchange';
    } else if (
      document.mozFullScreenEnabled &&
      hasEvent(contentElement, 'onmozfullscreenchange')
    ) {
      return 'mozfullscreenchange';
    } else if (
      document.msFullscreenEnabled &&
      hasEvent(contentElement, 'onmsfullscreenchange')
    ) {
      return 'msfullscreenchange';
    } else {
      return;
    }
  };

  const getFullScreenCancelMethod = () => {
    if (document.fullscreenEnabled && document.exitFullscreen) {
      return document.exitFullscreen;
    } else if (
      document.webkitFullscreenEnabled &&
      document.webkitExitFullscreen
    ) {
      return document.webkitExitFullscreen;
    } else if (document.mozFullScreenEnabled && document.mozCancelFullScreen) {
      return document.mozCancelFullScreen;
    } else if (document.msFullscreenEnabled && document.msExitFullscreen) {
      return document.msExitFullscreen;
    } else {
      return;
    }
  };

  const getFullScreenRequestMethod = (
    contentElement: HlTMLFullscreenElement,
  ) => {
    if (document.fullscreenEnabled && contentElement.requestFullscreen) {
      return contentElement.requestFullscreen;
    } else if (
      document.webkitFullscreenEnabled &&
      contentElement.webkitRequestFullscreen
    ) {
      return contentElement.webkitRequestFullscreen;
    } else if (
      document.mozFullScreenEnabled &&
      contentElement.mozRequestFullScreen
    ) {
      return contentElement.mozRequestFullScreen;
    } else if (
      document.msFullscreenEnabled &&
      contentElement.msRequestFullscreen
    ) {
      return contentElement.msRequestFullscreen;
    } else {
      return;
    }
  };

  const fullScreenChangeListener = (
    setFullScreen: (isFullscreen: boolean) => void,
  ) => {
    const isFullscreenActive = getFullScreenElement() != null;
    setFullScreen(isFullscreenActive);
  };

  useEffect(() => {
    if (!isEventListenerConnected.current) {
      let contentElement = document.getElementById('app');
      if (contentElement) {
        let eventName = getFullScreenChangeEvent(contentElement);
        if (eventName) {
          contentElement.addEventListener(eventName, () =>
            fullScreenChangeListener(setFullScreen),
          );
        }

        isEventListenerConnected.current = true;
      }
    }
  }, [isEventListenerConnected, setFullScreen]);

  const toggleFullScreen = useCallback(() => {
    if (isFullscreen) {
      const requestMethod = getFullScreenCancelMethod();
      if (requestMethod) {
        requestMethod.call(document);
      }
    } else {
      const contentElement = document.getElementById('app');
      if (contentElement) {
        const requestMethod = getFullScreenRequestMethod(contentElement);
        if (requestMethod) {
          requestMethod.call(contentElement);
        }
      }
    }
  }, [isFullscreen]);

  return (
    <div>
      <button onClick={toggleFullScreen}>
        Click me to {isFullscreen ? 'exit' : 'enter'} FullScreen
      </button>
      {children}
    </div>
  );
}
