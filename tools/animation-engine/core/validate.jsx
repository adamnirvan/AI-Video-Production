var AEAnim = AEAnim || {};

AEAnim.isFiniteNumber = function (value) {
    return typeof value === "number" && isFinite(value);
};
AEAnim.vector = function (value, dimensions, scalarUniform) {
    var out = [], i;
    if (dimensions === 1 && typeof value === "number" && AEAnim.isFiniteNumber(value)) { return Number(value); }
    if (typeof value === "number" && scalarUniform) {
        for (i = 0; i < dimensions; i += 1) { out.push(value); }
        return out;
    }
    if (!(value instanceof Array) || value.length !== dimensions) { throw new Error("Expected exactly " + dimensions + " numeric components."); }
    for (i = 0; i < value.length; i += 1) {
        if (!AEAnim.isFiniteNumber(value[i])) { throw new Error("Vector components must be finite numbers."); }
        out.push(Number(value[i]));
    }
    return out;
};

AEAnim.normalizeRequest = function (request, target, property, functionId) {
    var errors = [], comp = target.comp, layer = target.layer, params, dims, from, to, startFrame, endFrame, frameDuration, policy, parented, holdFrames;
    function issue(code, message, path) { errors.push({ code: code, message: message, path: path || null }); }
    if (!request || typeof request !== "object") { return { ok: false, errors: [{ code: "request.type", message: "Request must be an object.", path: "request" }] }; }
    if (request.schemaVersion !== "1.0") { issue("schema.version", "schemaVersion must be 1.0.", "schemaVersion"); }
    if (request.functionId !== functionId) { issue("function.id", "functionId does not match the selected transform.", "functionId"); }
    if (!request.operationId || String(request.operationId).length > 128) { issue("operation.id", "operationId must be a non-empty string of at most 128 characters.", "operationId"); }
    if (!request.target || !request.target.projectPath || !(Number(request.target.compId) > 0) || !(Number(request.target.layerId) > 0)) { issue("target.required", "projectPath, positive compId and positive layerId are required.", "target"); }
    if (!request.timing || !AEAnim.isFiniteNumber(request.timing.startSeconds) || !AEAnim.isFiniteNumber(request.timing.durationSeconds)) { issue("timing.required", "Finite startSeconds and durationSeconds are required.", "timing"); }
    if (!request.parameters || typeof request.parameters !== "object") { issue("parameters.required", "parameters must be an object.", "parameters"); }
    if (!request.easing || !AEAnim.easing.profiles[request.easing.profile]) { issue("easing.profile", "easing.profile must be linear, easeIn, easeOut or easeInOut.", "easing.profile"); }
    if (request.easing && request.easing.influence !== undefined && (!AEAnim.isFiniteNumber(request.easing.influence) || request.easing.influence < 0.1 || request.easing.influence > 100)) { issue("easing.influence", "influence must be between 0.1 and 100 percent.", "easing.influence"); }
    policy = request.keyframePolicy || "preserve";
    if (policy !== "preserve" && policy !== "append" && policy !== "replaceRange") { issue("keyframe.policy", "keyframePolicy must be preserve, append or replaceRange.", "keyframePolicy"); }
    if (errors.length) { return { ok: false, errors: errors }; }
    if (request.timing.durationSeconds <= 0) { issue("timing.duration", "durationSeconds must be positive and at least one frame after quantization.", "timing.durationSeconds"); }
    if (comp.frameDuration <= 0 || comp.duration <= 0) { issue("comp.settings", "Composition duration or frame duration is invalid.", "target.compId"); }
    frameDuration = comp.frameDuration;
    if (request.timing.frameRate !== undefined && Math.abs(Number(request.timing.frameRate) - comp.frameRate) > 0.001) { issue("timing.frameRate", "Requested frame rate does not match the actual composition frame rate.", "timing.frameRate"); }
    startFrame = AEAnim.frameIndex(request.timing.startSeconds, frameDuration);
    var movementFrames = Math.max(1, AEAnim.ceilFrames(request.timing.durationSeconds, frameDuration));
    endFrame = startFrame + movementFrames;
    holdFrames = request.timing.holdSeconds === undefined ? 0 : AEAnim.ceilFrames(request.timing.holdSeconds, frameDuration);
    if (request.timing.holdSeconds !== undefined && (!AEAnim.isFiniteNumber(request.timing.holdSeconds) || request.timing.holdSeconds < 0)) { issue("timing.hold", "holdSeconds must be finite and non-negative.", "timing.holdSeconds"); }
    if (startFrame < 0 || (endFrame + holdFrames) * frameDuration > comp.duration + frameDuration / 1000) { issue("timing.range", "Resolved keyframe times and hold fall outside the composition.", "timing"); }
    dims = functionId === "transform.opacity" ? 1 : (layer.threeDLayer ? 3 : 2);
    parented = layer.parent !== null;
    if (functionId === "transform.position") {
        var expectedSpace = parented ? "parent" : "comp";
        if (request.coordinateSpace !== expectedSpace) { issue("space.position", "Position requires coordinateSpace '" + expectedSpace + "' for this target.", "coordinateSpace"); }
        if (dims !== 2 && dims !== 3) { issue("property.dimensions", "Position must be a 2D or 3D vector.", "parameters"); }
    } else if (request.coordinateSpace !== undefined && request.coordinateSpace !== "layer") {
        issue("space.transform", "Scale and Opacity use layer transform/property space; coordinateSpace must be omitted or 'layer'.", "coordinateSpace");
    }
    params = request.parameters;
    var allowedParameters = functionId === "transform.scale" ? { from: true, to: true, uniform: true } : { from: true, to: true };
    var parameterName;
    for (parameterName in params) { if (params.hasOwnProperty(parameterName) && !allowedParameters[parameterName]) { issue("parameters.unknown", "Unknown parameter: " + parameterName, "parameters." + parameterName); } }
    try {
        var rawFrom = params.from === undefined ? AEAnim.valueCopy(property.valueAtTime(startFrame * frameDuration, false)) : params.from;
        if (dims === 2 && rawFrom instanceof Array && rawFrom.length === 3) { rawFrom = [rawFrom[0], rawFrom[1]]; }
        from = params.from === undefined && dims === 1 ? Number(rawFrom) : AEAnim.vector(rawFrom, dims, functionId === "transform.scale" && params.uniform === true);
        to = AEAnim.vector(params.to, dims, functionId === "transform.scale" && params.uniform === true);
    } catch (e) { issue("parameters.dimensions", e.message, "parameters"); }
    if (functionId === "transform.opacity") {
        if (dims !== 1) { issue("property.type", "Opacity must be scalar.", "target.layerId"); }
        if (from && (from < 0 || from > 100)) { issue("parameters.range", "Opacity values must be in 0..100 percent.", "parameters.from"); }
        if (to !== undefined && (to < 0 || to > 100)) { issue("parameters.range", "Opacity values must be in 0..100 percent.", "parameters.to"); }
    }
    if (functionId === "transform.scale") {
        if (dims !== 2 && dims !== 3) { issue("property.type", "Scale must have 2 or 3 components.", "target.layerId"); }
        var si;
        if (from instanceof Array) { for (si = 0; si < from.length; si += 1) { if (from[si] < 0 || from[si] > 1000) { issue("parameters.range", "Scale values must be in 0..1000 percent.", "parameters.from"); break; } } }
        if (to instanceof Array) { for (si = 0; si < to.length; si += 1) { if (to[si] < 0 || to[si] > 1000) { issue("parameters.range", "Scale values must be in 0..1000 percent.", "parameters.to"); break; } } }
    }
    if (functionId === "transform.position") {
        var pi;
        if (from instanceof Array) { for (pi = 0; pi < from.length; pi += 1) { if (Math.abs(from[pi]) > 4 * Math.max(comp.width, comp.height)) { issue("parameters.range", "Position exceeds the default spatial guard.", "parameters.from"); break; } } }
        if (to instanceof Array) { for (pi = 0; pi < to.length; pi += 1) { if (Math.abs(to[pi]) > 4 * Math.max(comp.width, comp.height)) { issue("parameters.range", "Position exceeds the default spatial guard.", "parameters.to"); break; } } }
    }
    if (policy === "replaceRange") {
        var range = request.replaceRange;
        if (!range || !AEAnim.isFiniteNumber(range.startSeconds) || !AEAnim.isFiniteNumber(range.endSeconds) || range.startSeconds < 0 || range.startSeconds >= range.endSeconds || range.endSeconds > comp.duration) {
            issue("replaceRange.invalid", "replaceRange requires a finite non-empty interval inside the composition.", "replaceRange");
        }
        if (range && (range.startSeconds > startFrame * frameDuration || range.endSeconds < endFrame * frameDuration)) { issue("replaceRange.coverage", "replaceRange must contain both planned keyframe times.", "replaceRange"); }
        if (!request.checkpointId) { issue("replaceRange.checkpoint", "replaceRange requires a verified checkpointId.", "checkpointId"); }
        else {
            try {
                if (!OPS || !OPS.list_checkpoints) { issue("replaceRange.checkpoint", "The installed bridge cannot verify checkpoints.", "checkpointId"); }
                else {
                    var checkpointReply = OPS.list_checkpoints({ compId: Number(request.target.compId) });
                    var checkpointData = checkpointReply && checkpointReply.structuredContent ? checkpointReply.structuredContent : null;
                    if (!checkpointData && checkpointReply && checkpointReply.checkpoints instanceof Array) { checkpointData = checkpointReply; }
                    if (!checkpointData && checkpointReply && checkpointReply.content && checkpointReply.content.length && checkpointReply.content[0].text) { checkpointData = JSON.parse(checkpointReply.content[0].text); }
                    var checkpointFound = false, checkpointIndex;
                    if (checkpointData && checkpointData.checkpoints instanceof Array) {
                        for (checkpointIndex = 0; checkpointIndex < checkpointData.checkpoints.length; checkpointIndex += 1) {
                            if (Number(checkpointData.checkpoints[checkpointIndex].checkpointId) === Number(request.checkpointId) && Number(checkpointData.checkpoints[checkpointIndex].compId) === Number(request.target.compId)) { checkpointFound = true; }
                        }
                    }
                    if (!checkpointFound) { issue("replaceRange.checkpoint", "checkpointId was not found for the target composition.", "checkpointId"); }
                }
            } catch (checkpointError) { issue("replaceRange.checkpoint", "Could not verify checkpointId: " + checkpointError.message, "checkpointId"); }
        }
    }
    var keyTolerance = frameDuration / 1000;
    if (policy === "preserve" && property.numKeys > 0) { issue("keyframe.conflict", "Preserve policy refuses an already-keyed property before any ledger or AE write.", "keyframePolicy"); }
    if (policy === "append" && property.numKeys > 0 && startFrame * frameDuration <= property.keyTime(property.numKeys) + keyTolerance) {
        issue("keyframe.conflict", "Append policy start must follow the last existing key by at least one frame.", "timing.startSeconds");
    }
    if (property.expressionEnabled) { issue("property.expression", "Expressions are not supported by the initial transform functions.", "target.layerId"); }
    if (errors.length) { return { ok: false, errors: errors }; }
    return {
        ok: true,
        errors: [],
        normalized: {
            functionId: functionId,
            from: from,
            to: to,
            aeFrom: functionId === "transform.opacity" ? from : (dims === 2 ? [from[0], from[1], functionId === "transform.scale" ? Number(property.valueAtTime(startFrame * frameDuration, false)[2]) : 0] : from),
            aeTo: functionId === "transform.opacity" ? to : (dims === 2 ? [to[0], to[1], functionId === "transform.scale" ? Number(property.valueAtTime(startFrame * frameDuration, false)[2]) : 0] : to),
            startFrame: startFrame,
            endFrame: endFrame,
            startTime: startFrame * frameDuration,
            endTime: endFrame * frameDuration,
            holdFrames: holdFrames,
            frameDuration: frameDuration,
            policy: policy,
            influence: request.easing.influence === undefined ? 65 : Number(request.easing.influence),
            profile: request.easing.profile,
            replaceStart: policy === "replaceRange" ? AEAnim.frameIndex(request.replaceRange.startSeconds, frameDuration) * frameDuration : null,
            replaceEnd: policy === "replaceRange" ? AEAnim.frameIndex(request.replaceRange.endSeconds, frameDuration) * frameDuration : null
        }
    };
};
