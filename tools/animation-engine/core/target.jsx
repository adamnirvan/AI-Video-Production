var AEAnim = AEAnim || {};

AEAnim.canonicalPath = function (path) {
    return String(path || "").replace(/\\/g, "/").replace(/\/$/, "").toLowerCase();
};

AEAnim.resolveTarget = function (request) {
    var projectFile = app.project ? app.project.file : null, comp, layer, i, compMatches = 0, layerMatches = 0;
    if (!projectFile) { throw new Error("The active After Effects project has no saved file path."); }
    if (!request || !request.target || !request.target.projectPath) {
        throw new Error("target.projectPath is required to verify project identity.");
    }
    if (AEAnim.canonicalPath(projectFile.fsName) !== AEAnim.canonicalPath(request.target.projectPath)) {
        throw new Error("Active project path does not match target.projectPath.");
    }
    comp = compById(Number(request.target.compId));
    if (!comp || !(comp instanceof CompItem)) { throw new Error("Target compId does not resolve to a composition."); }
    for (i = 1; i <= app.project.numItems; i += 1) { if (app.project.item(i) instanceof CompItem && app.project.item(i).name === comp.name) { compMatches += 1; } }
    if (compMatches !== 1) { throw new Error("Composition name is ambiguous; use a unique target comp before running the engine."); }
    layer = layerById(comp, Number(request.target.layerId));
    if (!layer) { throw new Error("Target layerId does not belong to the requested composition."); }
    for (i = 1; i <= comp.numLayers; i += 1) { if (comp.layer(i).name === layer.name) { layerMatches += 1; } }
    if (layerMatches !== 1) { throw new Error("Layer name is ambiguous in the target composition; rename it uniquely before running the engine."); }
    if (request.target.expectedLayerType && String(request.target.expectedLayerType) !== String(layer.nullLayer ? "null" : (layer.property("ADBE Text Properties") ? "text" : (layer.property("ADBE Root Vectors Group") ? "shape" : "av")))) {
        throw new Error("Target layer type does not match expectedLayerType.");
    }
    return { projectFile: projectFile, comp: comp, layer: layer };
};
