import * as THREE from 'three';
import * as xb from 'xrblocks';

const kLightX = xb.getUrlParamFloat('lightX', 0);
const kLightY = xb.getUrlParamFloat('lightY', 500);
const kLightZ = xb.getUrlParamFloat('lightZ', -10);

export class MVS extends xb.Script {
    constructor() {
        super();
    }

    async init() {
        xb.core.input.addReticles();
        this.addLights();
        let model = this.createModelFromObject();
        this.createGUI(model);
    }

    addLights() {
        this.add(new THREE.HemisphereLight(0xbbbbbb, 0x888888, 3));
        const light = new THREE.DirectionalLight(0xffffff, 2);
        light.position.set(kLightX, kLightY, kLightZ);
        this.add(light);
    }

    createGUI(model) {
        const panel = new xb.SpatialPanel();
        this.add(panel);

        const grid = panel.addGrid();
        grid.addRow({ weight: 1 }).addTextButton({
            text: 'Hello World',
            backgroundColor: '#0000ff',
            fontColor: '#ffffff',
            fontSize: 0.3
        });
        model.add(panel);
    }

    createModelFromObject() {
        const model = new xb.ModelViewer({});
        model.add(
            new THREE.Mesh(
                new THREE.CylinderGeometry(0.15, 0.15, 0.4),
                new THREE.MeshPhongMaterial({ color: 0xdb5461 })
            )
        );
        model.setupBoundingBox();
        model.setupRaycastCylinder();
        model.setupPlatform();
        model.position.set(-0.15, 0, -1.65);
        this.add(model);
        return model;
    }
}
