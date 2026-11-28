import{t as e}from"./rolldown-runtime.Bi-D_2cA.mjs";import{A as t,C as n,P as r,b as i,j as a,l as o,o as s,p as c,s as l,w as u}from"./react.Dxe_2v0O.mjs";import{E as d,i as f,o as p,t as m}from"./motion.CCOfvBbU.mjs";import{A as h,C as g,D as _,E as v,G as y,bt as ee,ht as b,k as x,o as S,ot as te,st as ne,w as C,x as w,xt as T,z as E}from"./framer.Bm9Zaf90.mjs";import{C as D,F as O,I as k,N as re,P as ie,S as A,_ as j,b as M,g as N,h as P,m as F,p as I,v as L,w as R,x as ae,y as z}from"./toplevel-deps.Cu2YU0La.mjs";import{n as B,t as V}from"./LiquidGradient.CXoWPQy9.mjs";import{i as H,n as U,r as W,t as G}from"./R_svH6lXs.CM-D9phm.mjs";var K;function q(){return(q=e((()=>{y(),K=h({title:`Bands`,fragment:`
const int SAMPLES = 8;
const float EPHEMERAL_DRIP = 1.0;

// === PCG hash - https://www.jcgt.org/published/0009/03/02/
uvec3 hash3(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z;
    v.y += v.z * v.x;
    v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z;
    v.y += v.z * v.x;
    v.z += v.x * v.y;
    return v;
}
uvec3 seed;
vec3 random3f() {
    seed = hash3(seed);
    return vec3(seed) / float(-1u);
}

vec3 seedRandom(float seedVal) {
    uvec3 s = uvec3(
        floatBitsToUint(seedVal),
        floatBitsToUint(seedVal * 1.5 + 7.31),
        floatBitsToUint(seedVal * 2.7 + 13.37)
    );
    s = hash3(s);
    return vec3(s) / float(0xFFFFFFFFu);
}

// === PALETTE SAMPLING ===
vec3 getColor(int idx) {
    if (u_colors_length < 1) return vec3(0.0);
    int safeIdx = clamp(idx, 0, u_colors_length - 1);
    return u_colors[safeIdx].rgb;
}

vec3 paletteN(float t, int count) {
    if (count < 1) return vec3(0.0);
    if (count < 2) return getColor(0);
    t = clamp(t, 0.0, 1.0) * float(count - 1);
    int idx = min(int(floor(t)), count - 2);
    float localT = fract(t);
    localT = localT * localT * (3.0 - 2.0 * localT);
    return mix(getColor(idx), getColor(idx + 1), localT);
}

// === Gradient Flow ===
float getGradientT(vec2 uv, float t, vec3 s1, vec3 s2) {
    // Seed-derived flow directions
    float angle1 = s1.x * 6.28;
    float angle2 = s1.y * 6.28;
    vec2 dir1 = vec2(cos(angle1), sin(angle1));
    vec2 dir2 = vec2(cos(angle2), sin(angle2));
    
    // Seed-derived frequencies
    float freq1 = 1.0 + s1.z * 2.0;
    float freq2 = 1.0 + s2.x * 1.5;
    float freq3 = 1.5 + s2.y * 2.0;
    
    float flow = dot(uv, dir1) + sin(dot(uv, dir2) * freq1 + t) * 0.3 + t * 0.2;
    float flow2 = dot(uv, dir2.yx) + cos(dot(uv, dir1.yx) * freq2 - t * 0.8) * 0.25;
    
    float gradT = sin(flow * 1.5) * 0.5 + 0.5;
    gradT += cos(flow2 * 1.2) * 1.3;
    gradT += sin(dot(uv, dir1 + dir2) * freq3 + t * 3.5) * 1.2;
    
    return smoothstep(0.0, 4.12, gradT);
}

// === BAND LENS ===
void applyBandLens(vec2 pp, float radiusSq, float iorOffset, out vec2 warpedUV, out float edgeFactor) {
    vec2 ppLens = pp;
    float spacingX = max(u_lensSpacingX, 0.001);
    float spacingY = max(u_lensSpacingY, 0.001);
    ppLens.x = fract(pp.x / spacingX + 0.5) * spacingX - spacingX * 0.5;
    ppLens.y = fract(pp.y / spacingY + 0.5) * spacingY - spacingY * 0.5;

    float sp = radiusSq - ppLens.x * ppLens.x - ppLens.y * ppLens.y;
    
    float lensAmount = smoothstep(-0.1, 0.05, sp);
    float baseLens = sqrt(max(sp, -sp * 0.1) / 0.3);
    edgeFactor = (1.0 - smoothstep(0.0, radiusSq, sp)) * lensAmount;
    
    float warpAmount = mix(1.0, baseLens * (1.0 + iorOffset), lensAmount);
    
    warpedUV = pp;
    warpedUV.x += (ppLens.x * warpAmount - ppLens.x);
    warpedUV.y *= warpAmount;
}

void main() {
    vec2 fragCoord = v_uv * u_resolution;
    seed = uvec3(uvec2(fragCoord), uint(fract(u_time) * 1000.0));
    
    vec2 r = u_resolution;
    vec2 p = (fragCoord * 2.0 - r) / r.y;
    float t = u_time * u_speed;
    
    int colorCount = u_colors_length;
    
    // Early out: no colors -> black
    if (colorCount < 1) {
        fragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
    }
    
    // Seed-based offsets for gradient flow
    vec3 seedOff1 = seedRandom(u_seed);
    vec3 seedOff2 = seedRandom(u_seed + 100.0);
    
    float dice = random3f().x;
    
    float radiusSq = u_lensRadius * u_lensRadius;
    vec3 iorOffsets = vec3(-1.0, 0.0, 1.0) * u_dispersionStrength;
    
    vec3 col = vec3(0.0);
    
    for (int i = 0; i < SAMPLES; i++) {
        float ephemeral = (float(i) + dice) / float(SAMPLES);
        float sqEph = ephemeral * ephemeral;
        
        vec2 pt = p;
        pt.x += u_ephemeralAmp * sqEph * sin(p.y * 2.0 + t);
        pt.y += u_ephemeralAmp * sqEph * cos(p.x * 1.5 - t) * 0.5;
        pt.y -= (1.0 - exp(-EPHEMERAL_DRIP * sqEph)) * abs(pt.y) * sign(pt.y) * 0.3;
        
        vec3 tint = smoothstep(1.0, 0.0, abs(3.0 * ephemeral - vec3(1.0, 1.5, 2.0)));
        
        vec3 gradTs = vec3(0.0);
        vec3 edgeFactors = vec3(0.0);
        
        for (int c = 0; c < 3; c++) {
            vec2 pp = pt * u_lensScale;
            vec2 warpedUV;
            float edgeFactor;
            applyBandLens(pp, radiusSq, iorOffsets[c], warpedUV, edgeFactor);
            
            vec2 gradUV = warpedUV / u_lensScale;
            gradTs[c] = getGradientT(gradUV, t * 0.8, seedOff1, seedOff2);
            edgeFactors[c] = edgeFactor;
        }
        
        vec3 convergentColor = paletteN(gradTs.g, colorCount);
        float edgeMix = max(max(edgeFactors.r, edgeFactors.g), edgeFactors.b);
        
        vec3 dispersedColor = vec3(
            paletteN(gradTs.r, colorCount).r,
            convergentColor.g,
            paletteN(gradTs.b, colorCount).b
        );
        
        vec3 finalColor = mix(convergentColor, dispersedColor, edgeMix * 2.0);
        
        vec3 rainbow = (gradTs - gradTs.g) * 3.0;
        finalColor += rainbow * edgeMix * u_edgeDisp;
        
        col += tint * finalColor * (3.0 / float(SAMPLES));
    }
    
    fragColor = vec4(col, 1.0);
}
`,propertyControls:{colors:{type:S.Array,title:`Colors`,control:{type:S.Color},maxCount:8,defaultValue:[`#4AB7FF`,`#FFC680`,`#FF4040`]},seed:{type:S.Number,title:`Seed`,defaultValue:210,min:0,max:1e3,step:1},speed:{type:S.Number,title:`Speed`,defaultValue:.3,min:0,max:2,step:.01},ephemeralAmp:{type:S.Number,title:`Ephemeral`,defaultValue:0,min:0,max:.5,step:.01},lensScale:{type:S.Number,title:`Scale`,defaultValue:3.7,min:.1,max:10,step:.1},lensSpacingX:{type:S.Number,title:`Spacing`,defaultValue:1,min:.01,max:5,step:.01},lensSpacingY:{type:S.Number,title:`Spacing Y`,defaultValue:.01,min:.01,max:5,step:.01,hidden:!0},lensRadius:{type:S.Number,title:`Radius`,defaultValue:.58,min:.1,max:2,step:.01},dispersionStrength:{type:S.Number,title:`Dispersion`,defaultValue:.4,min:0,max:1,step:.01},edgeDisp:{type:S.Number,title:`Edges`,defaultValue:2,min:0,max:5,step:.1}}})})))()}var J;function oe(){return(oe=e((()=>{y(),J=h({title:`Wave Gradient`,fragment:`
#define S(a,b,t) smoothstep(a,b,t)

mat2 Rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
}

vec2 hash(vec2 p) {
    float s = u_seed;
    vec2 k1 = vec2(2127.1 + s * 13.37, 81.17 + s * 7.31);
    vec2 k2 = vec2(1269.5 + s * 11.13, 283.37 + s * 5.79);
    p = vec2(dot(p, k1), dot(p, k2));
    return fract(sin(p) * (43758.5453 + s * 1.618));
}

float noise(in vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float n = mix(
        mix(dot(-1.0 + 2.0 * hash(i), f),
            dot(-1.0 + 2.0 * hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
        mix(dot(-1.0 + 2.0 * hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
            dot(-1.0 + 2.0 * hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
        u.y
    );
    return 0.5 + 0.5 * n;
}

vec3 getColor(int idx) {
    if (u_colors_length < 1) return vec3(0.0);
    int safeIdx = clamp(idx, 0, u_colors_length - 1);
    return u_colors[safeIdx].rgb;
}

float seedF(float base) {
    return base * (1.0 + 0.5 * sin(u_seed * 3.17 + base));
}

vec2 warpUV(vec2 uv) {
    float t = u_time * u_waveSpeed;

    float angleOffset = sin(u_seed * 2.73) * 30.0;
    mat2 dirRot = Rot(radians(u_waveAngle + angleOffset));
    vec2 ruv = dirRot * uv;

    float fxMod = seedF(u_waveFreqX);
    float fyMod = seedF(u_waveFreqY);

    float phaseX = fract(sin(u_seed * 7.19) * 437.58) * 6.2832;
    float phaseY = fract(cos(u_seed * 3.41) * 291.37) * 6.2832;

    // Core wave with seed-dependent harmonics
    float harmonic = sin(u_seed * 1.23) * 0.5;
    float a = fyMod * ruv.y - sin(ruv.x * fxMod + ruv.y - t + phaseX);
    a += harmonic * sin(ruv.x * fxMod * 2.0 + ruv.y * 0.5 + t * 0.7 + phaseY);

    // Smoothstep mask (unchanged)
    a = smoothstep(
        cos(a) * u_maskSoftness,
        sin(a) * u_maskSoftness + 3.,
        cos(a - fyMod * ruv.y) - sin(a - fxMod * ruv.x)
    );

    a *= u_waveAmplitude;

    uv = cos(a) * uv + sin(a) * vec2(-uv.y, uv.x);
    return uv;
}

void main() {
    vec2 fragCoord = v_uv * u_resolution;
    vec2 uv = fragCoord / u_resolution.xy;
    float ratio = u_resolution.x / u_resolution.y;
    float t = u_time * u_waveSpeed;

    vec2 tuv = uv - 0.5;

    vec2 seedShift = vec2(sin(u_seed * 4.37), cos(u_seed * 5.91)) * 100.0;
    float degree = noise(vec2(t * 0.1, tuv.x * tuv.y) + seedShift);
    tuv.y *= 1.0 / ratio;
    tuv *= Rot(radians((degree - 0.5) * 720.0 + 180.0));
    tuv.y *= ratio;

    // Seed-rotate uv2 before warping
    vec2 uv2 = (fragCoord * 2.0 - u_resolution.xy) / (u_resolution.x + u_resolution.y) * 2.0;
    float preRotAngle = fract(sin(u_seed * 5.63) * 173.29) * 6.2832;
    uv2 *= Rot(preRotAngle);
    vec2 warped = warpUV(uv2) * 0.5 + 0.5;

    vec2 blendUV = mix(tuv, warped - 0.5, u_blendAmount);

    float layerRot1 = -5.0 + sin(u_seed * 1.83) * 20.0;
    float layerRot2 = 10.0 + cos(u_seed * 2.47) * 20.0;

    vec3 c0 = getColor(0);
    vec3 c1 = getColor(1);
    vec3 c2 = getColor(2);
    vec3 c3 = getColor(3);

    vec3 layer1 = mix(c0, c2, S(-0.3, 0.3, (blendUV * Rot(radians(layerRot1))).x));
    vec3 layer2 = mix(c3, c1, S(-0.3, 0.3, (blendUV * Rot(radians(layerRot2))).x));
    vec3 col = mix(layer1, layer2, S(0.3, -0.3, blendUV.y));

    col = mix(col, col * col + 0.5 * sqrt(col), 0.3);

    fragColor = vec4(col, 1.0);
}
`,propertyControls:{colors:{type:S.Array,title:`Colors`,control:{type:S.Color},maxCount:4,defaultValue:[`#FF3624`,`#9EABFF`,`#FFAE00`,`#E29EFF`]},seed:{type:S.Number,title:`Seed`,defaultValue:32,min:0,max:100,step:1},waveSpeed:{type:S.Number,title:`Speed`,defaultValue:1.5,min:0,max:3,step:.01},waveFreqX:{type:S.Number,title:`Freq X`,defaultValue:.9,min:.1,max:6,step:.1},waveFreqY:{type:S.Number,title:`Freq Y`,defaultValue:6,min:.1,max:6,step:.1},waveAngle:{type:S.Number,title:`Angle`,defaultValue:105,min:-180,max:180,step:1},waveAmplitude:{type:S.Number,title:`Amplitude`,defaultValue:2.1,min:.5,max:3,step:.01},maskSoftness:{type:S.Number,title:`Softness`,defaultValue:.74,min:.01,max:2,step:.01},blendAmount:{type:S.Number,title:`Blend`,defaultValue:.54,min:0,max:1,step:.01}}})})))()}var Y;function se(){return(se=e((()=>{y(),Y=h({title:`Rings`,fragment:`
const int SAMPLES = 8;
const float EPHEMERAL_DRIP = 1.0;

// === PCG hash - https://www.jcgt.org/published/0009/03/02/
uvec3 hash3(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z;
    v.y += v.z * v.x;
    v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z;
    v.y += v.z * v.x;
    v.z += v.x * v.y;
    return v;
}

uvec3 seed;
vec3 random3f() {
    seed = hash3(seed);
    return vec3(seed) / float(-1u);
}

vec3 seedRandom(float seedVal) {
    uvec3 s = uvec3(
        floatBitsToUint(seedVal),
        floatBitsToUint(seedVal * 1.5 + 7.31),
        floatBitsToUint(seedVal * 2.7 + 13.37)
    );
    s = hash3(s);
    return vec3(s) / float(0xFFFFFFFFu);
}

// === PALETTE SAMPLING ===
vec3 getColor(int idx) {
    if (u_colors_length < 1) return vec3(0.0);
    int safeIdx = clamp(idx, 0, u_colors_length - 1);
    return u_colors[safeIdx].rgb;
}

vec3 paletteN(float t, int count) {
    if (count < 1) return vec3(0.0);
    if (count < 2) return getColor(0);
    t = clamp(t, 0.0, 1.0) * float(count - 1);
    int idx = min(int(floor(t)), count - 2);
    float localT = fract(t);
    localT = localT * localT * (3.0 - 2.0 * localT);
    return mix(getColor(idx), getColor(idx + 1), localT);
}

// === Gradient Flow ===
float getGradientT(vec2 uv, float t, vec2 dir1, vec2 dir2, vec3 freqs, vec2 dir3) {
    vec2 suv = uv * 1.;
    
    float flow = dot(suv, dir1) + sin(dot(suv, dir2) * freqs.x + t) * 0.3 + t * 0.2;
    float flow2 = dot(suv, dir2.yx) + cos(dot(suv, dir1.yx) * freqs.y - t * 0.8) * 0.25;
    
    float gradT = sin(flow * 1.5) * 0.5 + 0.5;
    gradT += cos(flow2 * 1.2) * 1.3;
    gradT += sin(dot(suv, dir3) * freqs.z + t * 3.5) * 1.2;
    
    return smoothstep(0.0, 4.12, gradT);
}

// === RING LENS ===
void applyRingLens(vec2 pp, vec2 fragCoord, vec2 r, float iorOffset, out vec2 warpedUV, out float edgeFactor) {
    float radiusSq = u_ringRadius * u_ringRadius;
    
    vec2 lensUV = (fragCoord - vec2(r.x * 0.5, 0.0)) / r.y * u_lensScale;
    float dist = length(lensUV);
    
    float fw = fwidth(dist / u_ringSpacing) * u_ringSpacing;
    
    float ringDist = mod(dist, u_ringSpacing) / u_ringSpacing;
    float ringShifted = ringDist - 0.5;
    float localR = ringShifted * 2.0;
    
    float sp = radiusSq - localR * localR;
    
    float edgeSdf = abs(localR) - u_ringRadius;
    float edgeAA = smoothstep(fw, -fw, edgeSdf);
    
    float lensAmount = smoothstep(0., 0.3, sp);
    edgeFactor = (1.0 - smoothstep(0.0, radiusSq, sp)) * lensAmount * edgeAA;
    
    vec2 dir = lensUV / max(dist, 0.001);
    
    warpedUV = pp;
    if (sp > 0.0) {
        float lens = sqrt(sp) / max(u_ringRadius, 0.001);
        float baseWarp = mix(1.0, u_ringWarpStrength, lens);
        float warpAmount = baseWarp * (1.0 + iorOffset);
        float ringCenter = (floor(dist / u_ringSpacing) + 0.5) * u_ringSpacing;
        vec2 offset = pp - dir * ringCenter;
        warpedUV = dir * ringCenter + offset * warpAmount;
    }
}

void main() {
    vec2 fragCoord = v_uv * u_resolution;
    seed = uvec3(uvec2(fragCoord), uint(fract(u_time) * 1000.0));
    
    vec2 r = u_resolution;
    vec2 p = (fragCoord * 2.0 - r) / r.y;
    float t = u_time * u_speed;
    
    int colorCount = u_colors_length;
    
    // Early out: no colors -> black
    if (colorCount < 1) {
        fragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
    }
    
    // Seed-based flow directions (precomputed once)
    vec3 seedOff1 = seedRandom(u_seed);
    vec3 seedOff2 = seedRandom(u_seed + 100.0);
    
    float angle1 = seedOff1.x * 6.28;
    float angle2 = seedOff1.y * 6.28;
    vec2 dir1 = vec2(cos(angle1), sin(angle1));
    vec2 dir2 = vec2(cos(angle2), sin(angle2));
    vec2 dir3 = dir1 + dir2;
    vec3 freqs = vec3(
        1.0 + seedOff1.z * 2.0,
        1.0 + seedOff2.x * 1.5,
        1.5 + seedOff2.y * 2.0
    );
    
    float dice = random3f().x;
    
    vec3 ringIorOffsets = vec3(-1.0, 0.0, 1.0) * u_ringDispersion;
    
    vec3 col = vec3(0.0);
    
    for (int i = 0; i < SAMPLES; i++) {
        float ephemeral = (float(i) + dice) / float(SAMPLES);
        float sqEph = ephemeral * ephemeral;
        
        vec2 pt = p;
        pt.x += u_ephemeralAmp * sqEph * sin(p.y * 2.0 + t);
        pt.y += u_ephemeralAmp * sqEph * cos(p.x * 1.5 - t) * 0.5;
        pt.y -= (1.0 - exp(-EPHEMERAL_DRIP * sqEph)) * abs(pt.y) * sign(pt.y) * 0.3;
        
        vec3 tint = smoothstep(1.0, 0.0, abs(3.0 * ephemeral - vec3(1.0, 1.5, 2.0)));
        
        vec3 gradTs = vec3(0.0);
        vec3 edgeFactors = vec3(0.0);
        
        for (int c = 0; c < 3; c++) {
            vec2 pp = pt * u_lensScale;
            vec2 warpedUV;
            float edgeFactor;
            applyRingLens(pp, fragCoord, r, ringIorOffsets[c], warpedUV, edgeFactor);
            
            vec2 gradUV = warpedUV / u_lensScale;
            gradTs[c] = getGradientT(gradUV, t * 0.8, dir1, dir2, freqs, dir3);
            edgeFactors[c] = edgeFactor;
        }
        
        vec3 convergentColor = paletteN(gradTs.g, colorCount);
        float edgeMix = max(max(edgeFactors.r, edgeFactors.g), edgeFactors.b);
        
        vec3 dispersedColor = vec3(
            paletteN(gradTs.r, colorCount).r,
            convergentColor.g,
            paletteN(gradTs.b, colorCount).b
        );
        
        vec3 finalColor = mix(convergentColor, dispersedColor, edgeMix * 2.0);
        
        vec3 rainbow = (gradTs - gradTs.g) * 3.0;
        finalColor += rainbow * edgeMix * u_edgeDisp;
        
        col += tint * finalColor * (3.0 / float(SAMPLES));
    }
    
    fragColor = vec4(col, 1.0);
}
`,propertyControls:{colors:{type:S.Array,title:`Colors`,control:{type:S.Color},maxCount:8,defaultValue:[`#91FFCC`,`#FFB938`,`#FF4242`]},seed:{type:S.Number,title:`Seed`,defaultValue:47,min:0,max:1e3,step:1},speed:{type:S.Number,title:`Speed`,defaultValue:.5,min:0,max:2,step:.01},ephemeralAmp:{type:S.Number,title:`Ephemeral`,defaultValue:.12,min:0,max:.5,step:.01},lensScale:{type:S.Number,title:`Scale`,defaultValue:10,min:.1,max:10,step:.1},ringSpacing:{type:S.Number,title:`Spacing`,defaultValue:1.5,min:.1,max:5,step:.1},ringRadius:{type:S.Number,title:`Radius`,defaultValue:1,min:.1,max:2,step:.01},ringWarpStrength:{type:S.Number,title:`Warp`,defaultValue:4,min:0,max:5,step:.1},ringDispersion:{type:S.Number,title:`Dispersion`,defaultValue:.4,min:0,max:1,step:.01},edgeDisp:{type:S.Number,title:`Edges`,defaultValue:1.3,min:0,max:5,step:.1}}})})))()}function ce(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var le,ue,de,fe,X,pe,me,he,ge,_e,ve,Z;function ye(){return(ye=e((()=>{l(),y(),m(),u(),q(),oe(),B(),se(),k(),H(),M(),le={gfV0dCWqC:{hover:!0}},ue=`framer-ajmsS`,de={gfV0dCWqC:`framer-v-ghog55`},fe={bounce:0,delay:0,duration:.6,type:`spring`},X=(e,t)=>typeof e==`string`&&typeof t==`string`?e.toLowerCase()===t.toLowerCase():e===t,pe=({value:e,children:n})=>{let r=t(p),i=e??r.transition,o=a(()=>({...r,transition:i}),[JSON.stringify(i)]);return/*#__PURE__*/ s(p.Provider,{value:o,children:n})},me=d.create(r),he=({body:e,duration:t,height:n,id:r,shader:i,title:a,width:o,...s})=>({...s,bASeOju0o:a??s.bASeOju0o??`1. Discover`,eVrDkqT2R:i??s.eVrDkqT2R??1,i5sIezNmb:t??s.i5sIezNmb??`Free call`,lQSZDZCYi:e??s.lQSZDZCYi??`Workshops, interviews and an honest audit.`}),ge=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),_e=/*#__PURE__*/ c(function(e,t){let a=i(null),c=t??a,l=n(),{activeLocale:u,setLocale:p}=b();ne();let{style:m,className:h,layoutId:_,variant:v,bASeOju0o:y,lQSZDZCYi:S,i5sIezNmb:te,eVrDkqT2R:T,...E}=he(e),{baseVariant:D,classNames:O,clearLoadingGesture:k,gestureHandlers:ie,gestureVariant:A,isLoading:M,setGestureState:N,setVariant:P,variants:F}=ee({defaultVariant:`gfV0dCWqC`,enabledGestures:le,ref:c,variant:v,variantClassNames:de}),I=ge(e,F),L=x(ue,G,re,j),R=X(T,1),ae=X(T,2),z=X(T,3),B=X(T,4),H=X(T,5),U=(e,t)=>A===`gfV0dCWqC-hover`?t:e;return/*#__PURE__*/ s(f,{id:_??l,children:/*#__PURE__*/ s(me,{animate:F,initial:!1,children:/*#__PURE__*/ s(pe,{value:fe,children:/*#__PURE__*/ o(d.article,{...E,...ie,className:x(L,`framer-ghog55`,h,O),"data-border":!0,"data-framer-name":`Default`,layoutDependency:I,layoutId:`gfV0dCWqC`,ref:c,style:{"--border-bottom-width":`1px`,"--border-color":`rgba(244, 239, 232, 0.08)`,"--border-left-width":`1px`,"--border-right-width":`1px`,"--border-style":`solid`,"--border-top-width":`1px`,background:`radial-gradient(70% 45% at 50% 40%, rgb(58, 30, 22) 0%, rgb(21, 21, 21) 72%)`,borderBottomLeftRadius:20,borderBottomRightRadius:20,borderTopLeftRadius:20,borderTopRightRadius:20,...m},variants:{"gfV0dCWqC-hover":{"--border-color":`rgba(244, 239, 232, 0.16)`,background:`radial-gradient(75% 50% at 50% 40%, rgb(88, 38, 24) 0%, rgb(24, 24, 24) 75%)`}},...ce({"gfV0dCWqC-hover":{"data-framer-name":void 0}},D,A),children:[R!==!1&&/*#__PURE__*/ s(C,{className:`framer-1q2fb5y-container`,"data-framer-name":`Shader — Discover`,layoutDependency:I,layoutId:`wGb8F6_aF-container`,rendersWithMotion:!0,children:/*#__PURE__*/ s(g,{__fromCanvasComponent:!0,animated:Y.animated,buffers:Y.buffers,fallbackImage:`https://framerusercontent.com/images/408Ckd0PDGJqAsoyGkWF7lj06eo.png?scale-down-to=520&width=800&height=1040`,fragmentShader:Y.fragment,height:`100%`,heightmapSource:Y.heightmapSource,mode:`progressive`,mouse:Y.mouse&&{enabled:Y.mouse===`enabledByDefault`},resolutionScale:Y.resolutionScale,skipInitialFallback:!0,uniforms:{u_colors:{type:`array`,value:[`rgb(232, 67, 26)`,`rgb(255, 106, 51)`,`rgb(255, 176, 137)`,`rgb(255, 234, 220)`]},u_edgeDisp:{type:`number`,value:.7},u_ephemeralAmp:{type:`number`,value:.12},u_lensScale:{type:`number`,value:2.85},u_ringDispersion:{type:`number`,value:.25},u_ringRadius:{type:`number`,value:1.6},u_ringSpacing:{type:`number`,value:2.5},u_ringWarpStrength:{type:`number`,value:4},u_seed:{type:`number`,value:300},u_speed:{type:`number`,value:.25}},vertexShader:Y.vertex,width:`100%`})}),ae!==!1&&/*#__PURE__*/ s(C,{className:`framer-1ng0gbr-container`,"data-framer-name":`Shader — Strategy`,layoutDependency:I,layoutId:`OnYznYooK-container`,rendersWithMotion:!0,children:/*#__PURE__*/ s(g,{__fromCanvasComponent:!0,animated:Y.animated,buffers:Y.buffers,fragmentShader:Y.fragment,height:`100%`,heightmapSource:Y.heightmapSource,mouse:Y.mouse&&{enabled:Y.mouse===`enabledByDefault`},resolutionScale:Y.resolutionScale,uniforms:{u_colors:{type:`array`,value:[`rgb(255, 77, 29)`,`rgb(255, 122, 69)`,`rgb(90, 18, 6)`]},u_edgeDisp:{type:`number`,value:1.3},u_ephemeralAmp:{type:`number`,value:.12},u_lensScale:{type:`number`,value:10},u_ringDispersion:{type:`number`,value:.1},u_ringRadius:{type:`number`,value:1},u_ringSpacing:{type:`number`,value:1.5},u_ringWarpStrength:{type:`number`,value:4},u_seed:{type:`number`,value:47},u_speed:{type:`number`,value:.3}},vertexShader:Y.vertex,width:`100%`})}),z!==!1&&/*#__PURE__*/ s(C,{className:`framer-1p9ykpr-container`,"data-framer-name":`Shader — Design`,layoutDependency:I,layoutId:`GAqR8awpv-container`,rendersWithMotion:!0,children:/*#__PURE__*/ s(g,{__fromCanvasComponent:!0,animated:J.animated,buffers:J.buffers,fragmentShader:J.fragment,height:`100%`,heightmapSource:J.heightmapSource,mouse:J.mouse&&{enabled:J.mouse===`enabledByDefault`},resolutionScale:J.resolutionScale,uniforms:{u_blendAmount:{type:`number`,value:.54},u_colors:{type:`array`,value:[`rgb(11, 11, 11)`,`rgb(90, 18, 6)`,`rgb(255, 77, 29)`,`rgb(30, 6, 1)`]},u_maskSoftness:{type:`number`,value:.74},u_seed:{type:`number`,value:32},u_waveAmplitude:{type:`number`,value:2.1},u_waveAngle:{type:`number`,value:105},u_waveFreqX:{type:`number`,value:.9},u_waveFreqY:{type:`number`,value:6},u_waveSpeed:{type:`number`,value:.6}},vertexShader:J.vertex,width:`100%`})}),B!==!1&&/*#__PURE__*/ s(C,{className:`framer-1fcft0b-container`,"data-framer-name":`Shader — Build`,layoutDependency:I,layoutId:`xnK4pPtGr-container`,rendersWithMotion:!0,children:/*#__PURE__*/ s(g,{__fromCanvasComponent:!0,animated:K.animated,buffers:K.buffers,fragmentShader:K.fragment,height:`100%`,heightmapSource:K.heightmapSource,mouse:K.mouse&&{enabled:K.mouse===`enabledByDefault`},resolutionScale:K.resolutionScale,uniforms:{u_colors:{type:`array`,value:[`rgb(244, 239, 232)`,`rgb(255, 77, 29)`,`rgb(30, 6, 1)`]},u_dispersionStrength:{type:`number`,value:.15},u_edgeDisp:{type:`number`,value:2},u_ephemeralAmp:{type:`number`,value:0},u_lensRadius:{type:`number`,value:.58},u_lensScale:{type:`number`,value:3.7},u_lensSpacingX:{type:`number`,value:1},u_lensSpacingY:{type:`number`,value:.01},u_seed:{type:`number`,value:210},u_speed:{type:`number`,value:.3}},vertexShader:K.vertex,width:`100%`})}),H!==!1&&/*#__PURE__*/ s(C,{className:`framer-1ev2zr-container`,"data-framer-name":`Shader — Launch`,layoutDependency:I,layoutId:`HRg1Q3dEl-container`,rendersWithMotion:!0,children:/*#__PURE__*/ s(g,{__fromCanvasComponent:!0,animated:V.animated,buffers:V.buffers,fragmentShader:V.fragment,height:`100%`,heightmapSource:V.heightmapSource,mouse:V.mouse&&{enabled:V.mouse===`enabledByDefault`},resolutionScale:V.resolutionScale,uniforms:{u_colors:{type:`array`,value:[`rgb(11, 11, 11)`,`rgb(30, 6, 1)`,`rgb(90, 18, 6)`,`rgb(255, 77, 29)`,`rgb(255, 122, 69)`,`rgb(255, 200, 168)`,`rgb(255, 77, 29)`]},u_contrast:{type:`number`,value:1.1},u_distBias:{type:`number`,value:0},u_dither:{type:`number`,value:.06},u_ditherMode:{type:`enum`,value:0},u_exposure:{type:`number`,value:1.05},u_jellify:{type:`boolean`,value:!1},u_loop:{type:`number`,value:0},u_mousePersist:{type:`number`,value:.8},u_mousePush:{type:`number`,value:.1},u_mouseRadius:{type:`number`,value:1},u_mouseStretch:{type:`number`,value:0},u_saturation:{type:`number`,value:1.05},u_scale:{type:`number`,value:.85},u_seed:{type:`number`,value:640},u_speed:{type:`number`,value:.22},u_turbAmp:{type:`number`,value:1},u_turbFreq:{type:`number`,value:.18},u_turbIter:{type:`number`,value:5},u_waveFreq:{type:`number`,value:4.2}},vertexShader:V.vertex,width:`100%`})}),/*#__PURE__*/ s(d.div,{className:`framer-f22k17`,"data-framer-name":`Scrim`,layoutDependency:I,layoutId:`xzD9MIe5D`,style:{background:`linear-gradient(180deg, rgba(21, 21, 21, 0.85) 0%, rgba(21, 21, 21, 0.1) 32%, rgba(21, 21, 21, 0.1) 52%, rgba(21, 21, 21, 0.92) 100%)`}}),U(R!==!1,z!==!1)&&/*#__PURE__*/ s(d.div,{className:`framer-12on1rm`,"data-border":!0,"data-framer-name":`Sheen — Discover`,layoutDependency:I,layoutId:`Uy_stRYe4`,style:{"--border-bottom-width":`1px`,"--border-color":`rgba(255, 255, 255, 0.14)`,"--border-left-width":`1px`,"--border-right-width":`1px`,"--border-style":`solid`,"--border-top-width":`1px`,background:`linear-gradient(140deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.04) 28.000000000000004%, rgba(255, 255, 255, 0) 45%, rgba(255, 255, 255, 0) 80%, rgba(255, 255, 255, 0.06) 100%)`,borderBottomLeftRadius:20,borderBottomRightRadius:20,borderTopLeftRadius:20,borderTopRightRadius:20}}),/*#__PURE__*/ s(w,{__fromCanvasComponent:!0,children:/*#__PURE__*/ s(r,{children:/*#__PURE__*/ s(d.h6,{className:`framer-styles-preset-3fr5ei`,"data-styles-preset":`R_svH6lXs`,dir:`auto`,style:{"--framer-text-color":`var(--extracted-1w1cjl5, var(--token-52cab8a9-30db-46cb-b594-d10041c31cfc))`},children:/*#__PURE__*/ s(d.span,{style:{"--framer-text-color":`var(--extracted-1vqrutl, var(--token-52cab8a9-30db-46cb-b594-d10041c31cfc))`},children:`1. Discover`})})}),className:`framer-68mi76`,fonts:[`Inter`],layoutDependency:I,layoutId:`Uq3j17gX5`,style:{"--extracted-1vqrutl":`var(--token-52cab8a9-30db-46cb-b594-d10041c31cfc)`,"--extracted-1w1cjl5":`var(--token-52cab8a9-30db-46cb-b594-d10041c31cfc)`},text:y,verticalAlignment:`top`,withExternalLayout:!0}),/*#__PURE__*/ o(d.div,{className:`framer-i5ftxd`,"data-framer-name":`Bottom`,layoutDependency:I,layoutId:`QGLCyXx08`,children:[/*#__PURE__*/ s(w,{__fromCanvasComponent:!0,children:/*#__PURE__*/ s(r,{children:/*#__PURE__*/ s(d.p,{className:`framer-styles-preset-1zmyrz`,"data-styles-preset":`nYv2JySNV`,dir:`auto`,style:{"--framer-text-color":`var(--extracted-r6o4lv, rgba(241, 238, 231, 0.72))`},children:/*#__PURE__*/ s(d.span,{style:{"--framer-text-color":`var(--extracted-1w3ko1f, rgba(241, 238, 231, 0.72))`},children:`Workshops, interviews and an honest audit.`})})}),className:`framer-skdtp4`,fonts:[`Inter`],layoutDependency:I,layoutId:`O_z5P0KEz`,style:{"--extracted-1w3ko1f":`rgba(241, 238, 231, 0.72)`,"--extracted-r6o4lv":`rgba(241, 238, 231, 0.72)`,opacity:.88},text:S,verticalAlignment:`top`,withExternalLayout:!0}),/*#__PURE__*/ s(w,{__fromCanvasComponent:!0,children:/*#__PURE__*/ s(r,{children:/*#__PURE__*/ s(d.p,{className:`framer-styles-preset-1uk3b82`,"data-styles-preset":`s3DbWkSDr`,dir:`auto`,children:`Free call`})}),className:`framer-1f8xs2`,fonts:[`Inter`],layoutDependency:I,layoutId:`k3Pvz_wHl`,text:te,verticalAlignment:`top`,withExternalLayout:!0})]})]})})})})}),ve=[`.framer-ajmsS.framer-1nhdbv0, .framer-ajmsS .framer-1nhdbv0 { display: block; }`,`.framer-ajmsS.framer-ghog55 { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; height: 520px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 28px; position: relative; width: 400px; will-change: var(--framer-will-change-override, transform); }`,`.framer-ajmsS .framer-1q2fb5y-container, .framer-ajmsS .framer-1ng0gbr-container, .framer-ajmsS .framer-1p9ykpr-container, .framer-ajmsS .framer-1fcft0b-container, .framer-ajmsS .framer-1ev2zr-container, .framer-ajmsS .framer-f22k17, .framer-ajmsS .framer-12on1rm { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; }`,`.framer-ajmsS .framer-68mi76 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 1; }`,`.framer-ajmsS .framer-i5ftxd { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; z-index: 1; }`,`.framer-ajmsS .framer-skdtp4 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,`.framer-ajmsS .framer-1f8xs2 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,...U,...ie,...L,`.framer-ajmsS[data-border="true"]::after, .framer-ajmsS [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`],Z=T(_e,ve,`framer-ajmsS`),Z.displayName=`Process Step`,Z.defaultProps={height:520,width:400},_(Z,{bASeOju0o:{defaultValue:`1. Discover`,title:`Title`,type:S.String},onbASeOju0oChange:{changes:`bASeOju0o`,type:S.ChangeHandler},lQSZDZCYi:{defaultValue:`Workshops, interviews and an honest audit.`,title:`Body`,type:S.String},onlQSZDZCYiChange:{changes:`lQSZDZCYi`,type:S.ChangeHandler},i5sIezNmb:{defaultValue:`Free call`,title:`Duration`,type:S.String},oni5sIezNmbChange:{changes:`i5sIezNmb`,type:S.ChangeHandler},eVrDkqT2R:{defaultValue:1,title:`Shader`,type:S.Number},oneVrDkqT2RChange:{changes:`eVrDkqT2R`,type:S.ChangeHandler}}),v(Z,[{explicitInter:!0,fonts:[{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,url:`https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,url:`https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+1F00-1FFF`,url:`https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0370-03FF`,url:`https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,url:`https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,url:`https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,url:`https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,weight:`400`}]},...E(W),...E(O),...E(z)],{supportsExplicitInterCodegen:!0})})))()}function be(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var xe,Se,Ce,we,Te,Q,Ee,De,Oe,ke,Ae,$;function je(){return(je=e((()=>{l(),y(),m(),u(),R(),H(),N(),xe=[`lUGS_FkyE`,`tfpTrRj_x`],Se=`framer-KtMBN`,Ce={lUGS_FkyE:`framer-v-zes5z4`,tfpTrRj_x:`framer-v-14qaocs`},we={bounce:0,delay:0,duration:.5,type:`spring`},Te=({value:e,children:n})=>{let r=t(p),i=e??r.transition,o=a(()=>({...r,transition:i}),[JSON.stringify(i)]);return/*#__PURE__*/ s(p.Provider,{value:o,children:n})},Q={Closed:`tfpTrRj_x`,Open:`lUGS_FkyE`},Ee=d.create(r),De=({answer:e,height:t,id:n,number:r,question:i,width:a,...o})=>({...o,breG4vT6x:i??o.breG4vT6x??`What services does Brandweave provide?`,Pxq91LDMQ:r??o.Pxq91LDMQ??`01`,UMnm7d3gI:e??o.UMnm7d3gI??`Brand strategy, visual identity, web design and development in Framer, and motion systems.`,variant:Q[o.variant]??o.variant??`lUGS_FkyE`}),Oe=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),ke=/*#__PURE__*/ c(function(e,t){let a=i(null),c=t??a,l=n(),{activeLocale:u,setLocale:p}=b();ne();let{style:m,className:h,layoutId:g,variant:_,Pxq91LDMQ:v,breG4vT6x:y,UMnm7d3gI:S,...C}=De(e),{baseVariant:T,classNames:E,clearLoadingGesture:D,gestureHandlers:O,gestureVariant:k,isLoading:re,setGestureState:ie,setVariant:A,variants:j}=ee({cycleOrder:xe,defaultVariant:`lUGS_FkyE`,ref:c,variant:_,variantClassNames:Ce}),M=Oe(e,j),N=x(Se,ae,G,I),{activeVariantCallback:P,delay:F}=te(T),L=P(async(...e)=>{A(`tfpTrRj_x`)}),R=P(async(...e)=>{A(`lUGS_FkyE`)});return/*#__PURE__*/ s(f,{id:g??l,children:/*#__PURE__*/ s(Ee,{animate:j,initial:!1,children:/*#__PURE__*/ s(Te,{value:we,children:/*#__PURE__*/ o(d.div,{...C,...O,className:x(N,`framer-zes5z4`,h,E),"data-border":!0,"data-framer-name":`Open`,layoutDependency:M,layoutId:`lUGS_FkyE`,ref:c,style:{"--border-bottom-width":`1px`,"--border-color":`var(--token-ce09168b-93e3-41cc-9b63-29c2e7d54a84)`,"--border-left-width":`0px`,"--border-right-width":`0px`,"--border-style":`solid`,"--border-top-width":`0px`,backgroundColor:`var(--token-52cab8a9-30db-46cb-b594-d10041c31cfc)`,...m},...be({tfpTrRj_x:{"data-framer-name":`Closed`}},T,k),children:[/*#__PURE__*/ o(d.div,{className:`framer-19dgv3u`,"data-framer-name":`Header`,"data-highlight":!0,layoutDependency:M,layoutId:`jAb7FwS2d`,onTap:L,...be({tfpTrRj_x:{onTap:R}},T,k),children:[/*#__PURE__*/ s(w,{__fromCanvasComponent:!0,children:/*#__PURE__*/ s(r,{children:/*#__PURE__*/ s(d.p,{className:`framer-styles-preset-11t50xo`,"data-styles-preset":`QUd0pJvDB`,dir:`auto`,children:`01`})}),className:`framer-jds4r9`,fonts:[`Inter`],layoutDependency:M,layoutId:`P66qQMaxL`,text:v,verticalAlignment:`top`,withExternalLayout:!0}),/*#__PURE__*/ s(w,{__fromCanvasComponent:!0,children:/*#__PURE__*/ s(r,{children:/*#__PURE__*/ s(d.h6,{className:`framer-styles-preset-3fr5ei`,"data-styles-preset":`R_svH6lXs`,dir:`auto`,children:`What services does Brandweave provide?`})}),className:`framer-hn5un`,fonts:[`Inter`],layoutDependency:M,layoutId:`mPTVJBzsl`,text:y,verticalAlignment:`top`,withExternalLayout:!0}),/*#__PURE__*/ s(d.div,{className:`framer-fmd8se`,"data-border":!0,"data-framer-name":`Icon`,layoutDependency:M,layoutId:`diOJputf8`,style:{"--border-bottom-width":`1px`,"--border-color":`var(--token-e3fcda6f-9434-40b1-82cd-e20745796386)`,"--border-left-width":`1px`,"--border-right-width":`1px`,"--border-style":`solid`,"--border-top-width":`1px`,backgroundColor:`var(--token-e3fcda6f-9434-40b1-82cd-e20745796386)`,borderBottomLeftRadius:10,borderBottomRightRadius:10,borderTopLeftRadius:10,borderTopRightRadius:10},variants:{tfpTrRj_x:{"--border-color":`var(--token-ce09168b-93e3-41cc-9b63-29c2e7d54a84)`,backgroundColor:`rgba(0, 0, 0, 0)`}},children:/*#__PURE__*/ o(d.div,{className:`framer-eejamr`,"data-framer-name":`Plus`,layoutDependency:M,layoutId:`WhRzsC5lW`,style:{rotate:45},variants:{tfpTrRj_x:{rotate:0}},children:[/*#__PURE__*/ s(d.div,{className:`framer-1jlox4p`,"data-framer-name":`H`,layoutDependency:M,layoutId:`Y_Vl9wRyL`,style:{backgroundColor:`var(--token-f28c7811-aaac-4e0c-9c8e-c9e5e343ed58)`,borderBottomLeftRadius:2,borderBottomRightRadius:2,borderTopLeftRadius:2,borderTopRightRadius:2}}),/*#__PURE__*/ s(d.div,{className:`framer-3x9e7v`,"data-framer-name":`V`,layoutDependency:M,layoutId:`Knn70O_aj`,style:{backgroundColor:`var(--token-f28c7811-aaac-4e0c-9c8e-c9e5e343ed58)`,borderBottomLeftRadius:2,borderBottomRightRadius:2,borderTopLeftRadius:2,borderTopRightRadius:2}})]})})]}),/*#__PURE__*/ s(d.div,{className:`framer-1yd1yhx`,"data-framer-name":`Answer`,layoutDependency:M,layoutId:`kZDhnTLPW`,style:{opacity:1},variants:{tfpTrRj_x:{opacity:0}},children:/*#__PURE__*/ s(w,{__fromCanvasComponent:!0,children:/*#__PURE__*/ s(r,{children:/*#__PURE__*/ s(d.p,{className:`framer-styles-preset-1q3jiqu`,"data-styles-preset":`YaVpbUD1l`,dir:`auto`,children:`Brand strategy, visual identity, web design and development in Framer, and motion systems.`})}),className:`framer-1vjdcg9`,fonts:[`Inter`],layoutDependency:M,layoutId:`XuJHlyV9n`,text:S,verticalAlignment:`top`,withExternalLayout:!0})})]})})})})}),Ae=[`.framer-KtMBN.framer-l1ur9w, .framer-KtMBN .framer-l1ur9w { display: block; }`,`.framer-KtMBN.framer-zes5z4 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 780px; }`,`.framer-KtMBN .framer-19dgv3u { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 22px 0px 22px 0px; position: relative; width: 100%; }`,`.framer-KtMBN .framer-jds4r9 { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre-wrap; width: 30px; word-break: break-word; word-wrap: break-word; }`,`.framer-KtMBN .framer-hn5un { -webkit-user-select: none; flex: 1 0 0px; height: auto; position: relative; user-select: none; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,`.framer-KtMBN .framer-fmd8se { flex: none; height: 40px; position: relative; width: 40px; }`,`.framer-KtMBN .framer-eejamr { flex: none; height: 40px; left: 0px; position: absolute; top: 0px; width: 40px; }`,`.framer-KtMBN .framer-1jlox4p { flex: none; height: 2px; left: 13px; position: absolute; top: 19px; width: 14px; }`,`.framer-KtMBN .framer-3x9e7v { flex: none; height: 14px; left: 19px; position: absolute; top: 13px; width: 2px; }`,`.framer-KtMBN .framer-1yd1yhx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 0px 28px 46px; position: relative; width: 100%; }`,`.framer-KtMBN .framer-1vjdcg9 { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,`.framer-KtMBN.framer-v-14qaocs.framer-zes5z4 { height: 85px; }`,...A,...U,...F,`.framer-KtMBN[data-border="true"]::after, .framer-KtMBN [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`],$=T(ke,Ae,`framer-KtMBN`),$.displayName=`FAQ Item`,$.defaultProps={height:138,width:780},_($,{variant:{options:[`lUGS_FkyE`,`tfpTrRj_x`],optionTitles:[`Open`,`Closed`],title:`Variant`,type:S.Enum},Pxq91LDMQ:{defaultValue:`01`,title:`Number`,type:S.String},onPxq91LDMQChange:{changes:`Pxq91LDMQ`,type:S.ChangeHandler},breG4vT6x:{defaultValue:`What services does Brandweave provide?`,title:`Question`,type:S.String},onbreG4vT6xChange:{changes:`breG4vT6x`,type:S.ChangeHandler},UMnm7d3gI:{defaultValue:`Brand strategy, visual identity, web design and development in Framer, and motion systems.`,title:`Answer`,type:S.String},onUMnm7d3gIChange:{changes:`UMnm7d3gI`,type:S.ChangeHandler}}),v($,[{explicitInter:!0,fonts:[{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,url:`https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,url:`https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+1F00-1FFF`,url:`https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0370-03FF`,url:`https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,url:`https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,url:`https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,url:`https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,weight:`400`}]},...E(D),...E(W),...E(P)],{supportsExplicitInterCodegen:!0})})))()}export{ye as i,je as n,Z as r,$ as t};
//# sourceMappingURL=WLxAJLSDO.BTv5J2lC.mjs.map