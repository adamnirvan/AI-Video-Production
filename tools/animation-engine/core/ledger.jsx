var AEAnim = AEAnim || {};

AEAnim.stableString = function (value) {
    var keys, parts = [], i;
    if (value === null) { return "null"; }
    if (typeof value === "number" || typeof value === "boolean") { return String(value); }
    if (typeof value === "string") { return JSON.stringify(value); }
    if (value instanceof Array) {
        for (i = 0; i < value.length; i += 1) { parts.push(AEAnim.stableString(value[i])); }
        return "[" + parts.join(",") + "]";
    }
    keys = [];
    for (var key in value) { if (value.hasOwnProperty(key)) { keys.push(key); } }
    keys.sort();
    for (i = 0; i < keys.length; i += 1) { parts.push(JSON.stringify(keys[i]) + ":" + AEAnim.stableString(value[keys[i]])); }
    return "{" + parts.join(",") + "}";
};

AEAnim.ledgerPath = function (projectFile) {
    return projectFile.parent.fsName + "/animation-engine-ledger.json";
};
AEAnim.readLedger = function (projectFile) {
    if (typeof JSON === "undefined" || !JSON.parse || !JSON.stringify) { throw new Error("ExtendScript JSON support is unavailable; persistent idempotency cannot run safely."); }
    var file = new File(AEAnim.ledgerPath(projectFile));
    if (!file.exists) { return { file: file, data: { schemaVersion: 1, projectPath: projectFile.fsName, records: [] } }; }
    if (!file.open("r")) { throw new Error("Could not read the project-local animation ledger."); }
    var raw = file.read(); file.close();
    var data;
    try { data = JSON.parse(raw); } catch (e) { throw new Error("Animation ledger JSON is invalid; refusing to mutate: " + e.message); }
    if (!data || data.schemaVersion !== 1 || !(data.records instanceof Array) || AEAnim.canonicalPath(data.projectPath) !== AEAnim.canonicalPath(projectFile.fsName)) {
        throw new Error("Animation ledger identity or schema is stale; reconciliation is required.");
    }
    return { file: file, data: data };
};
AEAnim.writeLedger = function (ledger) {
    var file = ledger.file, temp = new File(file.fsName + ".tmp"), backup = new File(file.fsName + ".bak"), ok;
    if (temp.exists) { temp.remove(); }
    if (!temp.open("w")) { throw new Error("Could not create temporary animation ledger."); }
    temp.write(JSON.stringify(ledger.data, null, 2)); temp.close();
    if (file.exists) {
        if (backup.exists) { backup.remove(); }
        if (!file.copy(backup.fsName)) { temp.remove(); throw new Error("Could not make a ledger recovery copy."); }
        if (!file.remove()) { temp.remove(); throw new Error("Could not replace the animation ledger safely."); }
    }
    ok = temp.rename(file.name);
    if (!ok) {
        if (!file.exists && backup.exists) { backup.copy(file.fsName); }
        throw new Error("Could not promote the temporary ledger file.");
    }
    if (backup.exists) { backup.remove(); }
};
AEAnim.operationKey = function (request, normalized, target) {
    return AEAnim.stableString({
        schemaVersion: request.schemaVersion,
        engineVersion: AEAnim.VERSION,
        projectPath: AEAnim.canonicalPath(request.target.projectPath),
        compName: target.comp.name,
        layerName: target.layer.name,
        layerType: target.layer.nullLayer ? "null" : (target.layer.property("ADBE Text Properties") ? "text" : (target.layer.property("ADBE Root Vectors Group") ? "shape" : "av")),
        functionId: request.functionId,
        coordinateSpace: request.coordinateSpace || null,
        normalized: { from: normalized.from, to: normalized.to, startFrame: normalized.startFrame, endFrame: normalized.endFrame, frameDuration: normalized.frameDuration, holdFrames: normalized.holdFrames, profile: normalized.profile, influence: normalized.influence, policy: normalized.policy, replaceStart: normalized.replaceStart, replaceEnd: normalized.replaceEnd }
    });
};
AEAnim.findLedgerRecord = function (ledger, key) {
    var i;
    for (i = 0; i < ledger.data.records.length; i += 1) { if (ledger.data.records[i].idempotencyKey === key) { return ledger.data.records[i]; } }
    return null;
};
AEAnim.keyValueEqual = function (a, b) {
    var i;
    if (a instanceof Array || b instanceof Array) {
        if (!(a instanceof Array) || !(b instanceof Array) || a.length !== b.length) { return false; }
        for (i = 0; i < a.length; i += 1) { if (Math.abs(Number(a[i]) - Number(b[i])) > 0.00001) { return false; } }
        return true;
    }
    return Math.abs(Number(a) - Number(b)) <= 0.00001;
};
AEAnim.matchesPlan = function (property, beforeState, normalized) {
    var tol = normalized.frameDuration / 1000, kept = [], i, k, expectedCount, startIndex, endIndex, p = AEAnim.easing.types(normalized.profile), currentState = AEAnim.propertyState(property), currentKey;
    for (i = 0; i < beforeState.keys.length; i += 1) {
        var t = beforeState.keys[i].time;
        if (normalized.policy === "replaceRange" && t >= normalized.replaceStart - tol && t <= normalized.replaceEnd + tol) { continue; }
        kept.push(beforeState.keys[i]);
    }
    expectedCount = kept.length + 2;
    if (property.numKeys !== expectedCount || (property.expression || "") !== beforeState.expression || !!property.expressionEnabled !== !!beforeState.expressionEnabled) { return false; }
    startIndex = AEAnim.keyAtTime(property, normalized.startTime, tol);
    endIndex = AEAnim.keyAtTime(property, normalized.endTime, tol);
    if (!startIndex || !endIndex || !AEAnim.keyValueEqual(property.keyValue(startIndex), normalized.aeFrom) || !AEAnim.keyValueEqual(property.keyValue(endIndex), normalized.aeTo)) { return false; }
    if (property.keyInInterpolationType(startIndex) !== p.inType || property.keyOutInterpolationType(startIndex) !== p.outType || property.keyInInterpolationType(endIndex) !== p.inType || property.keyOutInterpolationType(endIndex) !== p.outType) { return false; }
    for (i = 0; i < kept.length; i += 1) {
        k = AEAnim.keyAtTime(property, kept[i].time, tol);
        if (!k || !AEAnim.keyValueEqual(property.keyValue(k), kept[i].value)) { return false; }
        currentKey = currentState.keys[k - 1];
        if (!currentKey || AEAnim.stableString(currentKey) !== AEAnim.stableString(kept[i])) { return false; }
    }
    return true;
};
AEAnim.prepareLedger = function (request, target, normalized, property) {
    var ledger = AEAnim.readLedger(target.projectFile), key = AEAnim.operationKey(request, normalized, target), record = AEAnim.findLedgerRecord(ledger, key), before = AEAnim.propertyState(property);
    if (record) {
        var current = AEAnim.propertyFingerprint(property);
        if (record.expectedAfterFingerprint && current === record.expectedAfterFingerprint && (record.status === "applied-unsaved" || record.status === "committed")) {
            if (record.status === "applied-unsaved" && app.project.dirty === false) {
                record.status = "committed";
                record.savedAt = new Date().getTime();
                record.savedFile = { path: target.projectFile.fsName, length: target.projectFile.length, modified: target.projectFile.modified ? target.projectFile.modified.getTime() : null };
                AEAnim.writeLedger(ledger);
            }
            return { ledger: ledger, record: record, key: key, noOp: true, currentFingerprint: current };
        }
        if (record.beforeFingerprint !== AEAnim.stableString(before)) {
            if (AEAnim.matchesPlan(property, before, normalized)) {
                record.expectedAfterFingerprint = current; record.status = "applied-unsaved"; record.recoveredAt = new Date().getTime();
                AEAnim.writeLedger(ledger);
                return { ledger: ledger, record: record, key: key, noOp: true, recovered: true, currentFingerprint: current };
            }
            record.status = "needs-reconciliation"; record.lastReadback = current; AEAnim.writeLedger(ledger);
            throw new Error("Ledger state conflicts with live property readback; operation requires reconciliation.");
        }
        record.status = "prepared"; record.attempts = (record.attempts || 1) + 1; record.lastReadback = current;
    } else {
        record = { idempotencyKey: key, operationId: request.operationId, functionId: request.functionId, target: { projectPath: target.projectFile.fsName, compId: Number(request.target.compId), layerId: Number(request.target.layerId), compName: target.comp.name, layerName: target.layer.name }, status: "prepared", beforeFingerprint: AEAnim.stableString(before), expectedAfterFingerprint: null, expectedAfterPlan: { startTime: normalized.startTime, endTime: normalized.endTime, from: normalized.from, to: normalized.to, easing: normalized.profile }, attempts: 1, createdAt: new Date().getTime() };
        ledger.data.records.push(record);
    }
    AEAnim.writeLedger(ledger);
    return { ledger: ledger, record: record, key: key, noOp: false, beforeState: before };
};
