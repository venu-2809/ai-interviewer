import * as cocoSsd from "@tensorflow-models/coco-ssd";
import "@tensorflow/tfjs";

let model = null;

export async function loadObjectDetectionModel() {

    if (model) {
        return model;
    }

    console.log("Loading COCO SSD model...");

    model = await cocoSsd.load();

    console.log("COCO SSD model loaded.");

    return model;
}

export async function detectObjects(video) {

    if (!model) {
        await loadObjectDetectionModel();
    }

    return await model.detect(video);
}