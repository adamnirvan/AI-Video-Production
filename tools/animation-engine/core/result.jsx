var AEAnim = AEAnim || {};
AEAnim.VERSION = "0.2.0";

AEAnim.makeResult = function (request) {
    return {
        ok: false,
        operationId: request && request.operationId ? String(request.operationId) : null,
        functionId: request && request.functionId ? String(request.functionId) : null,
        target: request && request.target ? request.target : null,
        idempotencyKey: null,
        validation: { ok: false, errors: [] },
        plannedChanges: [],
        appliedChanges: [],
        warnings: [],
        errors: [],
        readback: null,
        recoveryStatus: "not-started"
    };
};

AEAnim.fail = function (result, code, message, path) {
    result.errors.push({ code: code, message: message, path: path || null });
    result.ok = false;
    return result;
};
