import 'xrblocks/addons/simulator/SimulatorAddons.js';
import * as xb from 'xrblocks';
import { MVS } from './MVS.js';

document.addEventListener('DOMContentLoaded', async () => {
  const modelViewerScene = new MVS();
  xb.add(modelViewerScene);
  const options = new xb.Options();
  await xb.init(options);
});
