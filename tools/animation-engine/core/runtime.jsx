var AEAnim = AEAnim || {};

AEAnim.apply = function (request) {
    if (!request || typeof request !== "object") {
        return AEAnim.fail(AEAnim.makeResult(null), "request.type", "Request must be an object.", "request");
    }
    if (!request.operationId) { request.operationId = "aeanim-" + new Date().getTime() + "-" + Math.floor(Math.random() * 1000000); }
    if (request.functionId === "transform.position") { return AEAnim.position(request); }
    if (request.functionId === "transform.opacity") { return AEAnim.opacity(request); }
    if (request.functionId === "transform.scale") { return AEAnim.scale(request); }
    return AEAnim.fail(AEAnim.makeResult(request), "function.unknown", "Unknown functionId; no mutation was made.", "functionId");
};
