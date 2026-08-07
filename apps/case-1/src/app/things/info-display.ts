import * as THREE from 'three';
import Thing from "./thing";

export default class InfoDisplay implements Thing {
    body = new THREE.Object3D();
    get scene() {
        return this.body
    }

    webElement?: HTMLElement | undefined;

    constructor(name = '', place = '', workHours = '', contact = '', width?: number | undefined, height?: number | undefined, depth?: number | undefined) {
        this.webElement = document.createElement('div');
        this.webElement.className = 'info-display';

        const nameEl = document.createElement('div');
        nameEl.className = 'info-name';
        nameEl.textContent = name;
        this.webElement.appendChild(nameEl);

        const createRow = (icon: string, text: string) => {
            const el = document.createElement('div');
            el.innerHTML = `<span>${icon}</span> <span>${text}</span>`;
            return el;
        };

        if (place) {
            const placeEl = createRow('📍', place);
            placeEl.className = 'info-place';
            this.webElement.appendChild(placeEl);
        }

        if (workHours) {
            const workHoursEl = createRow('🕒', workHours);
            workHoursEl.className = 'info-work-hours';
            this.webElement.appendChild(workHoursEl);
        }

        if (contact) {
            const contactEl = createRow('✉️', contact);
            contactEl.className = 'info-contact';
            this.webElement.appendChild(contactEl);
        }

        const geometry = new THREE.BoxGeometry(width, height, depth);
        const material = new THREE.MeshBasicMaterial({
            color: '#f958a8',
            transparent: true,
            opacity: 0
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.name = 'info-display'
        this.body.add(mesh);
    }

    live(time: number, camera?: THREE.Camera, renderer?: THREE.WebGLRenderer): void {
    }
}