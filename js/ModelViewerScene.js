import * as THREE from 'three';
import * as xb from 'xrblocks';

const kLightX = xb.getUrlParamFloat('lightX', 0);
const kLightY = xb.getUrlParamFloat('lightY', 500);
const kLightZ = xb.getUrlParamFloat('lightZ', -10);

export class ModelViewerScene extends xb.Script {
  constructor() {
    super();
  }

  async init() {
    xb.core.input.addReticles();
    this.addLights();
    await Promise.all([
      this.createModelFromGLTF("suzanne.glb",
        "./models/",
        { x: 0.5, y: 0.5, z: 0.5 },
        { x: 0, y: 1, z: -1 }
      ),
    ]).catch(console.log);
  }

  addLights() {
    this.add(new THREE.HemisphereLight(0xbbbbbb, 0x888888, 3));
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(kLightX, kLightY, kLightZ);
    this.add(light);
  }

  async createModelFromGLTF(localModel = 'suzanne.glb',
    path = "./models/",
    scale = { x: 1, y: 1, z: 1 },
    position = { x: 0, y: 0, z: 0 }) {
    const model = new xb.ModelViewer({});
    this.add(model);
    await model.loadGLTFModel({
      data: {
        scale: scale,
        path: path,
        model: localModel,
      },
      renderer: xb.core.renderer,
    });
    model.position.set(position.x, position.y, position.z);

    const panel = new xb.SpatialPanel({ backgroundColor: '#2b2b2baa' });
    this.add(panel);

    const grid = panel.addGrid();
    grid.addRow({ weight: 0.7 }).addText({
      text: 'Hello World',
      fontColor: '#ffffff',
      fontSize: 0.08,
    });
    grid.addRow({ weight: 0.3 }).addTextButton({
      text: 'Hello World',
      backgroundColor: '#0000ff',
      fontColor: '#0000ff',
      fontSize: 0.5,
      height: 1,
      width: 2
    });
    model.add(panel);

    let poiMeshGroups = model.children[0].children.filter(mesh => mesh.name.includes("POI"))
    console.log(poiMeshGroups[0])
    // this.createLabel(poiMeshGroups[0].position, poiMeshGroups[0].rotation);
    this.createSettingsPanel(poiMeshGroups[0].position, poiMeshGroups[0].rotation, poiMeshGroups[0], poiMeshGroups[0].name);
    this.createSettingsPanel(poiMeshGroups[1].position, poiMeshGroups[1].rotation, poiMeshGroups[1], poiMeshGroups[1].name);
  }

  createSettingsPanel(position, rotation, model, text = "POI") {
    // Panel 3: Settings Menu (Top-Right)
    const settingsPanel = new xb.SpatialPanel({
      width: 2,
      height: 1.5,
      backgroundColor: '#282c3488',
    });

    text = text.slice(4)

    console.log(settingsPanel);

    // settingsPanel.parent = model;
    settingsPanel.position.set(...position);
    settingsPanel.rotation.set(...rotation);

    settingsPanel.position.z += 1;

    model.add(settingsPanel);
    const settingsGrid = settingsPanel.addGrid();
    settingsGrid.addRow({ weight: 0.15 }).addText({
      text: text,
      fontSize: 0.15,
      fontColor: '#61dafb',
    });

    const addSettingRow = (grid, label, type) => {
      const row = grid.addRow({ weight: 0.2 });
      row.addCol({ weight: 0.6 }).addText({
        text: label,
        anchorX: 'left',
        textAlign: 'left',
        fontSize: 0.07,
      });
      const controlCol = row.addCol({ weight: 0.4 });
      if (type === 'toggle') {
        const toggleBg = controlCol.addPanel({
          backgroundColor: '#61dafb',
          width: 0.3,
          height: 0.06,
        });
        toggleBg.addGrid().addPanel({
          backgroundColor: '#ffffff',
          width: 0.05,
          height: 0.05,
          x: 0.04,
        });
      } else if (type === 'slider') {
        const sliderBg = controlCol.addPanel({
          backgroundColor: '#3a3f4b',
          width: 0.35,
          height: 0.02,
        });
        sliderBg.addGrid().addPanel({
          backgroundColor: '#61dafb',
          width: 0.04,
          height: 0.04,
          x: 0.05,
        });
      }
    };

    // addSettingRow(settingsGrid, 'Enable Hand Tracking', 'toggle');
    // addSettingRow(settingsGrid, 'Show Notifications', 'toggle');
    // addSettingRow(settingsGrid, 'Master Volume', 'slider');
    // addSettingRow(settingsGrid, 'UI Scale', 'slider');
  }
}
