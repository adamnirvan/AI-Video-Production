var AEAnim = AEAnim || {};

AEAnim.easing = {
    profiles: { linear: true, easeIn: true, easeOut: true, easeInOut: true },
    types: function (profile) {
        var I = KeyframeInterpolationType;
        if (!AEAnim.easing.profiles[profile]) { throw new Error("Unsupported easing profile: " + profile); }
        return profile === "linear" ? { inType: I.LINEAR, outType: I.LINEAR } : { inType: I.BEZIER, outType: I.BEZIER };
    },
    applyMove: function (property, startIndex, endIndex, profile, influence, speed) {
        var types = AEAnim.easing.types(profile);
        property.setInterpolationTypeAtKey(startIndex, types.inType, types.outType);
        property.setInterpolationTypeAtKey(endIndex, types.inType, types.outType);
        if (profile === "linear") { return; }
        var amount = influence === undefined ? 65 : Number(influence);
        var zero = { influence: amount, speed: 0 };
        var cruise = { influence: amount, speed: Number(speed) };
        if (profile === "easeIn") {
            ease(property, startIndex, undefined, zero);
            ease(property, endIndex, cruise, undefined);
        } else if (profile === "easeOut") {
            ease(property, startIndex, undefined, cruise);
            ease(property, endIndex, zero, undefined);
        } else {
            ease(property, startIndex, undefined, zero);
            ease(property, endIndex, zero, undefined);
        }
    }
};
