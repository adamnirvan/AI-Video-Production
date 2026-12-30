var AEAnim = AEAnim || {};

AEAnim.sequenceFrames = function (count, staggerSeconds, frameDuration) {
    var result = [], i, step = Math.max(0, AEAnim.frameIndex(staggerSeconds, frameDuration));
    for (i = 0; i < count; i += 1) { result.push(i * step); }
    return result;
};
