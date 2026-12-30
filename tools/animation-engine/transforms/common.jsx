var AEAnim = AEAnim || {};

AEAnim.propertyPath = {
    position: ["Transform", "Position"],
    opacity: ["Transform", "Opacity"],
    scale: ["Transform", "Scale"]
};

AEAnim.valueCopy = function (value) {
    return value instanceof Array ? value.slice(0) : value;
};
AEAnim.serialValue = function (value) {
    var out = [], i;
    if (value instanceof Array) { for (i = 0; i < value.length; i += 1) { out.push(Number(value[i])); } return out; }
    return Number(value);
};
AEAnim.propertyState = function (property) {
    var keys = [], i, j, inEase, outEase, value;
    for (i = 1; i <= property.numKeys; i += 1) {
        value = AEAnim.serialValue(property.keyValue(i));
        inEase = property.keyInTemporalEase(i) || [];
        outEase = property.keyOutTemporalEase(i) || [];
        var ie = [], oe = [];
        for (j = 0; j < inEase.length; j += 1) { ie.push({ influence: inEase[j].influence, speed: inEase[j].speed }); }
        for (j = 0; j < outEase.length; j += 1) { oe.push({ influence: outEase[j].influence, speed: outEase[j].speed }); }
        keys.push({ time: property.keyTime(i), value: value, inType: String(property.keyInInterpolationType(i)), outType: String(property.keyOutInterpolationType(i)), inEase: ie, outEase: oe });
    }
    return { expression: property.expression || "", expressionEnabled: !!property.expressionEnabled, keys: keys };
};

AEAnim.propertyFingerprint = function (property) {
    return JSON.stringify(AEAnim.propertyState(property));
};
AEAnim.keyAtTime = function (property, time, tolerance) {
    var i;
    for (i = 1; i <= property.numKeys; i += 1) { if (Math.abs(property.keyTime(i) - time) <= tolerance) { return i; } }
    return 0;
};
AEAnim.removeRange = function (property, startTime, endTime, tolerance) {
    var i, removed = [];
    for (i = property.numKeys; i >= 1; i -= 1) {
        if (property.keyTime(i) >= startTime - tolerance && property.keyTime(i) <= endTime + tolerance) {
            removed.push({ time: property.keyTime(i), value: AEAnim.serialValue(property.keyValue(i)) });
            property.removeKey(i);
        }
    }
    return removed;
};
AEAnim.assertUnrelatedKeysPreserved = function (beforeState, afterState, normalized) {
    var i, j, found, oldKey, newKey, tol = normalized.frameDuration / 1000;
    for (i = 0; i < beforeState.keys.length; i += 1) {
        oldKey = beforeState.keys[i];
        if (normalized.policy === "replaceRange" && oldKey.time >= normalized.replaceStart - tol && oldKey.time <= normalized.replaceEnd + tol) { continue; }
        found = false;
        for (j = 0; j < afterState.keys.length; j += 1) {
            newKey = afterState.keys[j];
            if (Math.abs(oldKey.time - newKey.time) <= tol && AEAnim.stableString(oldKey) === AEAnim.stableString(newKey)) { found = true; break; }
        }
        if (!found) { throw new Error("Readback shows an unrelated pre-existing keyframe changed or disappeared."); }
    }
};
AEAnim.moveSpeed = function (from, to, duration) {
    var i, sum = 0;
    if (!(from instanceof Array)) { return (Number(to) - Number(from)) / duration; }
    for (i = 0; i < from.length; i += 1) { sum += Math.pow(Number(to[i]) - Number(from[i]), 2); }
    return Math.sqrt(sum) / duration;
};

AEAnim.applyKeyframes = function (request, normalized, property) {
    var tolerance = normalized.frameDuration / 1000, before = AEAnim.propertyFingerprint(property), beforeState = AEAnim.propertyState(property), removed = [], startConflict, endConflict, lastTime, startIndex, endIndex, afterState, after;
    if (normalized.policy === "preserve") {
        startConflict = AEAnim.keyAtTime(property, normalized.startTime, tolerance);
        endConflict = AEAnim.keyAtTime(property, normalized.endTime, tolerance);
        if (startConflict || endConflict) { throw new Error("A keyframe already occupies a planned time; preserve policy refused the write."); }
        if (property.numKeys > 0) { throw new Error("Preserve policy refuses an already-animated property because inserted keys can change its interpolation between existing keys."); }
    } else if (normalized.policy === "append") {
        lastTime = property.numKeys > 0 ? property.keyTime(property.numKeys) : -1;
        if (normalized.startTime <= lastTime + tolerance) { throw new Error("Append policy requires the new start time to follow the last existing keyframe by at least one frame."); }
    } else if (normalized.policy === "replaceRange") {
        removed = AEAnim.removeRange(property, normalized.replaceStart, normalized.replaceEnd, tolerance);
    }
    property.setValueAtTime(normalized.startTime, normalized.aeFrom);
    property.setValueAtTime(normalized.endTime, normalized.aeTo);
    startIndex = AEAnim.keyAtTime(property, normalized.startTime, tolerance);
    endIndex = AEAnim.keyAtTime(property, normalized.endTime, tolerance);
    if (!startIndex || !endIndex) { throw new Error("After Effects did not return both requested keyframes during readback."); }
    var duration = normalized.endTime - normalized.startTime;
    var speed = AEAnim.moveSpeed(normalized.from, normalized.to, duration);
    AEAnim.easing.applyMove(property, startIndex, endIndex, normalized.profile, normalized.influence, speed);
    afterState = AEAnim.propertyState(property);
    AEAnim.assertUnrelatedKeysPreserved(beforeState, afterState, normalized);
    after = AEAnim.propertyFingerprint(property);
    return { beforeFingerprint: before, afterFingerprint: after, removed: removed, startIndex: startIndex, endIndex: endIndex };
};

AEAnim.executeTransform = function (request, functionId, path) {
    var result = AEAnim.makeResult(request), target, property, validated, applied, ledgerAttempt = null, currentState;
    try {
        target = AEAnim.resolveTarget(request);
        property = walkProperty(target.layer, path);
        if (!property || property.propertyType !== PropertyType.PROPERTY || !property.canVaryOverTime) { throw new Error("Requested AE property is missing or cannot be keyframed."); }
        var expectedMatchName = functionId === "transform.position" ? "ADBE Position" : (functionId === "transform.opacity" ? "ADBE Opacity" : "ADBE Scale");
        if (property.matchName !== expectedMatchName) { throw new Error("Resolved property matchName does not match the requested transform."); }
        validated = AEAnim.normalizeRequest(request, target, property, functionId);
        result.validation = { ok: validated.ok, errors: validated.errors };
        if (!validated.ok) { result.errors = validated.errors; return result; }
        result.idempotencyKey = AEAnim.operationKey(request, validated.normalized, target);
        ledgerAttempt = AEAnim.prepareLedger(request, target, validated.normalized, property);
        if (ledgerAttempt.noOp) {
            result.ok = true;
            result.validation = { ok: true, errors: [] };
            result.recoveryStatus = ledgerAttempt.recovered ? "reconciled-already-applied" : "already-applied-no-op";
            result.readback = AEAnim.propertyState(property);
            if (ledgerAttempt.recovered) { result.warnings.push({ code: "ledger.recovered", message: "Live state matched the expected request; the ledger was reconciled without adding keys." }); }
            return result;
        }
        result.plannedChanges.push({ propertyPath: path, startTime: validated.normalized.startTime, endTime: validated.normalized.endTime, holdFrames: validated.normalized.holdFrames, from: validated.normalized.from, to: validated.normalized.to, policy: validated.normalized.policy });
        if (validated.normalized.policy === "replaceRange" && !request.checkpointId) { throw new Error("A checkpoint is required before replaceRange."); }
        ledgerAttempt.record.status = "applying";
        ledgerAttempt.record.expectedAfterPlan = { startTime: validated.normalized.startTime, endTime: validated.normalized.endTime, from: validated.normalized.from, to: validated.normalized.to, easing: validated.normalized.profile };
        AEAnim.writeLedger(ledgerAttempt.ledger);
        applied = AEAnim.applyKeyframes(request, validated.normalized, property);
        ledgerAttempt.record.expectedAfterFingerprint = applied.afterFingerprint;
        ledgerAttempt.record.status = "applied-unsaved";
        ledgerAttempt.record.appliedAt = new Date().getTime();
        AEAnim.writeLedger(ledgerAttempt.ledger);
        result.appliedChanges.push({ propertyPath: path, startTime: validated.normalized.startTime, endTime: validated.normalized.endTime, from: validated.normalized.from, to: validated.normalized.to });
        result.readback = AEAnim.propertyState(property);
        result.recoveryStatus = "applied-unsaved";
        result.ok = true;
    } catch (e) {
        result.ok = false;
        result.recoveryStatus = ledgerAttempt ? "needs-reconciliation" : "no-mutation";
        result.errors.push({ code: "execution.failed", message: String(e.message || e), path: null });
        try {
            if (property) {
                result.readback = AEAnim.propertyState(property);
                if (ledgerAttempt && !ledgerAttempt.noOp && ledgerAttempt.record) {
                    if (ledgerAttempt.beforeState && validated && AEAnim.matchesPlan(property, ledgerAttempt.beforeState, validated.normalized)) {
                        ledgerAttempt.record.expectedAfterFingerprint = AEAnim.propertyFingerprint(property);
                        ledgerAttempt.record.status = "applied-unsaved";
                        result.recoveryStatus = "readback-matched-expected-after";
                    } else if (ledgerAttempt.beforeState && AEAnim.stableString(result.readback) === AEAnim.stableString(ledgerAttempt.beforeState)) {
                        ledgerAttempt.record.status = "prepared";
                        result.recoveryStatus = "readback-matched-before";
                    } else {
                        ledgerAttempt.record.status = "needs-reconciliation";
                        result.recoveryStatus = "partial-or-unknown";
                    }
                    ledgerAttempt.record.lastReadback = AEAnim.propertyFingerprint(property);
                    ledgerAttempt.record.lastError = String(e.message || e);
                    AEAnim.writeLedger(ledgerAttempt.ledger);
                }
            }
        } catch (readError) { result.errors.push({ code: "readback.failed", message: String(readError.message || readError), path: null }); }
    }
    return result;
};
