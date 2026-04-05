"use strict";
console.log(1);
class TakePhoto {
    constructor(cameraMode, filter) {
        this.cameraMode = cameraMode;
        this.filter = filter;
    }
    getCameraMode() {
        return this.cameraMode;
    }
    getReelTime() {
        return 8;
    }
}
class Instagramabs extends TakePhoto {
    constructor(cameraMode, filter, brust) {
        super(cameraMode, filter);
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.brust = brust;
    }
    getFilteMode() {
        console.log(this.filter);
    }
}
// const Bpn = new TakePhoto("test","test");  abstract class object cannot be created
const bn = new Instagramabs("test", "fil", 1);
let t = bn.getReelTime();
console.log(t);
console.log(bn.getFilteMode());
