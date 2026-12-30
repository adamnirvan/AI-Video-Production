var AEAnim = AEAnim || {};

AEAnim.frameIndex = function (seconds, frameDuration) {
    return Math.round(Number(seconds) / frameDuration);
};
AEAnim.frameTime = function (frameIndex, frameDuration) {
    return Number(frameIndex) * frameDuration;
};
AEAnim.quantizeTime = function (seconds, frameDuration) {
    return AEAnim.frameTime(AEAnim.frameIndex(seconds, frameDuration), frameDuration);
};
AEAnim.ceilFrames = function (seconds, frameDuration) {
    return Math.ceil((Number(seconds) / frameDuration) - 0.000000001);
};
