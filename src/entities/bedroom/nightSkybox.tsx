import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DoubleSide } from 'three'

const vertexShader = `
varying vec3 vNormal;
void main() {
  vNormal = normalize((modelMatrix * vec4(position, 0.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = `
uniform float uTime;
varying vec3 vNormal;

float hash2(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float hash1(float n) {
  return fract(sin(n) * 43758.5453);
}

// --- Gas giant ---
float hashP(float n) { return fract(sin(n) * 123.456789); }

float noiseP(in vec3 p) {
  vec3 fl = floor(p);
  vec3 fr = fract(p);
  fr = fr * fr * (3.0 - 2.0 * fr);
  float n = fl.x + fl.y * 157.0 + 113.0 * fl.z;
  return mix(
    mix(mix(hashP(n+0.0),  hashP(n+1.0),   fr.x),
        mix(hashP(n+157.0),hashP(n+158.0),  fr.x), fr.y),
    mix(mix(hashP(n+113.0),hashP(n+114.0),  fr.x),
        mix(hashP(n+270.0),hashP(n+271.0),  fr.x), fr.y), fr.z);
}

float fbmP(in vec2 p, float t) {
  float f;
  f  = 0.5000 * noiseP(vec3(p, t)); p *= 2.1;
  f += 0.2500 * noiseP(vec3(p, t)); p *= 2.2;
  f += 0.1250 * noiseP(vec3(p, t)); p *= 2.3;
  f += 0.0625 * noiseP(vec3(p, t));
  return f;
}

vec2 fieldP(vec2 p) {
  float t = 0.2 * uTime;
  p.x += t;
  float e = 0.25;
  float n  = fbmP(p, t);
  float nx = fbmP(p + vec2(e, 0.0), t);
  float ny = fbmP(p + vec2(0.0, e), t);
  return vec2(n - ny, nx - n) / e;
}

vec3 distortP(in vec2 p) {
  for (float i = 0.0; i < 5.0; i++) {
    p += fieldP(p) / 5.0;
  }
  // Band palette: warm Jupiter-like stripes
  float band = 0.5 + 0.5 * sin(p.y * 12.0);
  vec3 colA = vec3(0.10, 0.90, 0.60);
  vec3 colB = vec3(0.05, 0.55, 0.75);
  vec3 s = mix(colB, colA, band) * 2.5;
  return fbmP(p, 0.0) * s;
}

vec2 mapP(in vec2 uv) {
  uv.x *= 5.0;
  uv.x += 0.01 * uTime;
  uv.y *= 15.0;
  return uv;
}

float castSphere(in vec3 ro, in vec3 rd) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - 1.0;
  float f = b * b - c;
  if (f >= 0.0) return -b - sqrt(f);
  return -1.0;
}

vec3 planetMaterial(in vec3 pos) {
  vec2 uv;
  uv.x = atan(pos.x, pos.z);
  uv.y = asin(pos.y);
  return distortP(mapP(uv));
}

vec3 planetLighting(in vec3 nor, in vec3 col, in vec3 rd) {
  vec3 lightDir = normalize(vec3(-0.52, 0.20, 0.83));
  float ndl = max(dot(nor, lightDir), 0.0) + 0.002;
  float ndr = dot(nor, -rd);
  float ldr = dot(lightDir, rd);
  float rim = ldr * smoothstep(0.0, 0.1, ndr) * pow(1.0 - ndr, 10.0);
  vec3 rimCol = vec3(1.0, 0.8, 0.5);
  return clamp(ndl * col + rim * rimCol, 0.0, 1.0);
}

// dir: fragment direction, planetDir: center direction, angularRadius in radians
vec3 renderPlanet(vec3 dir, vec3 planetDir, float angularRadius) {
  // Angular distance from planet center
  float cosAngle = dot(dir, planetDir);
  float cosR = cos(angularRadius);
  if (cosAngle < cosR) return vec3(-1.0); // miss

  // Build a local tangent frame around planetDir
  vec3 up = abs(planetDir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 right = normalize(cross(up, planetDir));
  vec3 fwd   = normalize(cross(planetDir, right));

  // Project fragment onto local disk coords [-1, 1]
  float scale = 1.0 / tan(angularRadius);
  vec2 local = vec2(dot(dir, right), dot(dir, fwd)) * scale;
  local = clamp(local, -1.0, 1.0);

  // Fake sphere normal from disk position
  float z = sqrt(max(0.0, 1.0 - dot(local, local)));
  vec3 ro = vec3(0.0, 0.0, 2.5);
  vec3 rd = normalize(vec3(local, -1.0));
  float t = castSphere(ro, rd);
  if (t < 0.0) return vec3(-1.0);
  vec3 pos = ro + t * rd;
  vec3 nor = normalize(pos);
  vec3 col = planetMaterial(pos);
  return planetLighting(nor, col, rd);
}

float doFlare(vec2 uv, vec2 fdir, float s) {
  float d = length(uv - dot(uv, fdir) * fdir);
  float f = 0.0;
  f += max(pow(1.0 - d, 128.0) * (1.0   * s - length(uv)), 0.0);
  f += max(pow(1.0 - d,  64.0) * (0.5   * s - length(uv)), 0.0);
  f += max(pow(1.0 - d,  32.0) * (0.25  * s - length(uv)), 0.0);
  f += max(pow(1.0 - d,  16.0) * (0.125 * s - length(uv)), 0.0);
  return f;
}

float doLensGlint(vec2 uv, vec2 c, float r, float w) {
  float l = length(uv - c);
  return length(c) * smoothstep(0.0, w * r, l) * (1.0 - smoothstep(w * r, r, l));
}

vec3 doSun(vec2 fragProj, vec2 sp) {
  // Twinkle modulates spike length, not overall brightness
  float twinkle = 0.78 + 0.13 * sin(uTime * 0.367) + 0.09 * sin(uTime * 0.9 + 1.3);
  vec3 colStar = vec3(1.0, 0.85, 0.55);

  // Bright core with noisy spikes
  vec2 uv = fragProj - sp;
  float t = atan(uv.x, uv.y);
  float n = 2.0 + noiseP(vec3(10.0 * t, uTime * 0.5, 0.0));
  float d = length(uv) * 25.0;
  vec3 c = ((1.0 + n) / max(d * d * d, 0.0001)) * colStar;

  // Lens flare spikes — twinkle scales the reach (s parameter = spike length)
  float oc = smoothstep(0.02, 0.08, length(uv)) * twinkle * 0.75;
  c += doFlare(uv, vec2(1.0, 0.0), oc) * colStar;
  c += doFlare(uv, vec2(0.707, 0.707), oc * 0.5) * colStar;

  // Lens glints along the opposite axis
  c += oc * 0.06 * doLensGlint(fragProj, -0.4 * sp, 0.15, 0.92) * colStar;
  c += oc * 0.10 * doLensGlint(fragProj, -0.8 * sp, 0.22, 0.95) * colStar;
  c += oc * 0.04 * doLensGlint(fragProj, -1.2 * sp, 0.05, 0.80) * colStar;

  return c;
}
// --- End gas giant ---

float smoothNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
    mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// Project a 3D direction to a seam-free 2D cell using the dominant axis
vec2 dirToCell(vec3 d, float scale) {
  vec3 a = abs(d);
  vec2 p;
  if (a.y >= a.x && a.y >= a.z) p = d.xz / (d.y + 0.0001);
  else if (a.x >= a.z)          p = d.yz / (d.x + 0.0001);
  else                           p = d.xy / (d.z + 0.0001);
  return p * scale;
}

vec2 rot2(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c*p.x - s*p.y, s*p.x + c*p.y);
}

vec3 starLayer(vec3 dir, float scale, float threshold, float sizeScale) {
  // Rotate each layer by a different irrational angle to break grid alignment
  vec3 d = dir;
  float la = scale * 0.7391; // irrational per-layer angle
  d = vec3(rot2(d.xy, la), d.z);
  d = vec3(d.x, rot2(d.yz, la * 1.618).x, rot2(d.yz, la * 1.618).y);
  vec2 scaled = dirToCell(normalize(d), scale);
  vec2 cell = floor(scaled);
  vec2 local = fract(scaled);

  float rx = hash2(cell + vec2(3.7, 1.1));
  float ry = hash2(cell + vec2(1.3, 9.7));
  float dist = length(local - vec2(rx, ry));

  float raw = hash2(cell + vec2(7.3, 4.1));
  float exists = step(threshold, raw);
  float brightness = (raw - threshold) / (1.0 - threshold + 0.0001);

  brightness *= 0.85 + 0.15 * sin(uTime * (0.4 + hash2(cell + vec2(2.2, 8.8)) * 0.6) + hash2(cell + vec2(5.5, 2.3)) * 6.28318);

  // Slow blink: some stars fade in and out over 4-12 second cycles
  float blinkSeed = hash2(cell + vec2(19.3, 3.7));
  float blinkRate = 0.785 + hash2(cell + vec2(6.1, 11.3)) * 0.785;
  float blinkPhase = hash2(cell + vec2(0.3, 17.1)) * 6.28318;
  float blink = 0.5 + 0.5 * sin(uTime * blinkRate + blinkPhase);
  // ~60% of stars blink
  float blinkDepth = smoothstep(0.40, 1.0, blinkSeed) * 0.95;
  brightness *= 1.0 - blinkDepth * (1.0 - blink);

  float coreSize = (0.18 + hash2(cell + vec2(0.9, 6.6)) * 0.04) * sizeScale;
  float core = smoothstep(coreSize, 0.0, dist);
  float glow = smoothstep(coreSize * 3.0, 0.0, dist) * 0.3;

  float colorSeed = hash2(cell + vec2(14.1, 5.3));
  vec3 starColor;
  if (colorSeed < 0.09) {
    starColor = vec3(1.0, 0.3, 0.2);
  } else if (colorSeed < 0.15) {
    starColor = vec3(0.5, 0.7, 1.0);
  } else if (colorSeed < 0.55) {
    starColor = vec3(1.0, 0.97, 0.88);
  } else {
    starColor = vec3(0.9, 0.95, 1.0);
  }

  return starColor * (core + glow) * brightness * exists;
}

// Ribbon nebula — curl-based strands, never closed loops
// Uses the gradient of a noise potential; strands follow curl(potential)
// which produces open, flowing filaments rather than iso-contour loops.
float ribbon(vec3 dir, float scale, float offset, float center) {
  vec2 p = dir.xz / (dir.y + 0.001) * scale;

  // Low-frequency warp to bend the overall strand path
  float e = 0.15;
  float n0  = smoothNoise(p * 0.35 + vec2(offset * 1.3, offset * 0.7));
  float ndx = smoothNoise(p * 0.35 + vec2(offset * 1.3 + e, offset * 0.7));
  float ndy = smoothNoise(p * 0.35 + vec2(offset * 1.3, offset * 0.7 + e));
  // Curl of the 2D potential field: perpendicular to gradient = open strands
  vec2 curl = vec2(ndy - n0, n0 - ndx) / e;

  // Advect p along curl to get strand coordinate
  vec2 q = p + curl * 1.8;
  // A second curl pass for extra filament complexity
  float qn0  = smoothNoise(q * 0.6 + vec2(offset * 0.5 + 7.1, 2.3));
  float qndx = smoothNoise(q * 0.6 + vec2(offset * 0.5 + 7.1 + e, 2.3));
  float qndy = smoothNoise(q * 0.6 + vec2(offset * 0.5 + 7.1, 2.3 + e));
  vec2 curl2 = vec2(qndy - qn0, qn0 - qndx) / e;
  q += curl2 * 0.9;

  // The strand is a level-set of a *linear* ramp along one axis of q,
  // modulated by a slow noise — this stays open across the domain.
  float ramp = q.x + smoothNoise(q * 0.25 + vec2(offset * 2.1, 1.7)) * 0.5;
  // Width varies along the strand length (q.y axis) between 0.08 and 0.18
  float widthNoise = smoothNoise(q * 0.18 + vec2(offset * 0.9, 5.3));
  float halfWidth = 0.70 + widthNoise * 1.00;
  float band = 1.0 - smoothstep(0.0, halfWidth, abs(fract(ramp * 0.4 + center) - 0.5) * 2.0);
  // Fade strands that would otherwise repeat too tightly
  float spacing = smoothstep(0.0, 0.4, abs(fract(ramp * 0.4 + center) - 0.5));
  // Breaks: slow noise along the strand's long axis fades it in and out
  float breakNoise = smoothNoise(q * 0.12 + vec2(offset * 1.7, 8.1));
  float breakNoise2 = smoothNoise(q * 0.07 + vec2(3.3, offset * 2.4));
  float opacity = smoothstep(0.30, 0.55, breakNoise) * smoothstep(0.25, 0.50, breakNoise2);
  return pow(band, 2.5) * (0.4 + 0.6 * spacing) * opacity;
}

float shootingStar(vec3 dir, float seed, float period) {
  float t = mod(uTime + hash1(seed * 17.3) * period, period);
  float visible = step(t, 1.2);
  float progress = t / 1.2;
  float fade = sin(progress * 3.14159);

  // Gnomonic projection — seam-free 2D coords from upper hemisphere direction
  vec2 p = dir.xz / (dir.y + 0.001);

  vec2 start = vec2(hash1(seed * 3.1) * 2.0 - 1.0, hash1(seed * 7.3) * 2.0 - 1.0) * 1.5;
  float angle = hash1(seed * 13.7) * 6.28318;
  float streakLen = 3.2 + hash1(seed * 5.9) * 4.8;

  vec2 sdir2 = normalize(vec2(cos(angle), sin(angle)));
  vec2 head = start + sdir2 * streakLen * progress;

  vec2 delta = p - head;
  float proj = dot(delta, sdir2);
  float projClamped = clamp(proj, -streakLen * 0.3, 0.0);
  float dFull = length(delta - sdir2 * projClamped);
  float tailFade = pow(1.0 - clamp(-proj / (streakLen * 0.3 + 0.0001), 0.0, 1.0), 2.0);

  return smoothstep(0.012, 0.0, dFull) * fade * tailFade * visible;
}

void main() {
  vec3 dir = normalize(vNormal);

  // Only render upper hemisphere; fade out near horizon
  float horizonFade = smoothstep(0.0, 0.15, dir.y);

  // Sky color — deep space black
  vec3 skyColor = vec3(0.01, 0.01, 0.04);

  // Nebula ribbons (gnomonic, upper hemisphere)
  if (dir.y > 0.01) {
    float r1 = ribbon(dir, 1.5, 0.0, 0.45);
    float r2 = ribbon(dir, 1.1, 2.5, 0.60);
    float r3 = ribbon(dir, 1.9, 5.1, 0.52);
    vec3 nebPurple = vec3(0.15, 0.04, 0.35);
    vec3 nebBlue   = vec3(0.04, 0.10, 0.50);
    vec3 nebTeal   = vec3(0.02, 0.25, 0.40);
    skyColor += nebPurple * r1 * 0.8;
    skyColor += nebBlue   * r2 * 0.7;
    skyColor += nebTeal   * r3 * 0.6;
  }

  // Stars — direction-based, no seam
  skyColor += starLayer(dir, 5.0,  0.82, 0.25) * 2.0;
  skyColor += starLayer(dir, 3.2,  0.87, 0.20) * 3.0;
  skyColor += starLayer(dir, 7.0,  0.85, 0.22) * 2.5;
  skyColor += starLayer(dir, 11.0, 0.72, 0.35) * 1.8;

  // Sun — fixed direction in world space, with flares and lens glints
  vec3 starDir = normalize(vec3(0.8, 0.9, 0.2));
  vec2 starProj = starDir.xz / (starDir.y + 0.001);
  vec2 fragProj = dir.xz / (dir.y + 0.001);
  if (dir.y > 0.0) skyColor += doSun(fragProj, starProj);

  // Gas giant — fixed direction in world space
  vec3 planetDir = normalize(vec3(0.4, 0.7, -0.5));
  vec3 planet = renderPlanet(dir, planetDir, 0.80);
  if (planet.r >= 0.0) {
    skyColor = planet;
  }

  // Shooting stars (upper hemisphere only)
  if (dir.y > 0.05) {
    float shoot = shootingStar(dir, 1.0, 24.0)
                + shootingStar(dir, 2.0, 35.0)
                + shootingStar(dir, 3.0, 46.0);
    skyColor += vec3(0.95, 0.97, 1.0) * shoot * 2.0;
  }

  gl_FragColor = vec4(skyColor * horizonFade, horizonFade);
}
`

export function NightSkybox() {
  const uniforms = useRef({ uTime: { value: 0 } })
  const meshRef = useRef<any>(null)

  useFrame(({ clock, camera }) => {
    uniforms.current.uTime.value = clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.position.copy(camera.position)
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[500, 32, 32]} />
      <shaderMaterial
        uniforms={uniforms.current}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={DoubleSide}
        transparent
      />
    </mesh>
  )
}

export default NightSkybox
