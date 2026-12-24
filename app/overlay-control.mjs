import crypto from 'node:crypto';
import {panelAction} from './public/tile-catalog.js';
// Session-only visibility, never a claim about a telemetry-reported UI state.
export class OverlayControl {
 constructor(){this.value={epoch:crypto.randomUUID(),revision:0,recovery:0,hidden:false};}
 actionSucceeded(name){if(!panelAction(name))return false;this.value.hidden=!this.value.hidden;this.value.revision++;return true;}
 reactivate(){this.value.hidden=false;this.value.revision++;this.value.recovery++;}
 reset(){this.value.hidden=false;this.value.revision++;}
 snapshot(){return {...this.value};}
}
