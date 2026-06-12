/**
 * Silk Background Effect (Vanilla Three.js)
 * Ported EXACTLY from User's React-Three-Fiber snippet.
 * Modifications:
 * - Gradient Color: Sunset Theme
 * - Opacity: 0.20
 * - Grain: 0.55
 * - Glow Effect: 1.5 intensity
 * - Speed: 0.001 (Slowed)
 * - Scale: 2.0 (Larger waves)
 */

const vertexShader = `
varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vPosition = position;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
varying vec2 vUv;
varying vec3 vPosition;

uniform float uTime;
uniform vec3  uColor;
uniform float uSpeed;
uniform float uScale;
uniform float uRotation;
uniform float uNoiseIntensity;

// Define Gradient Colors: Sunset Theme
const vec3 cIndigo = vec3(0.18, 0.06, 0.40); // #2e1065
const vec3 cPink   = vec3(0.86, 0.15, 0.47); // #db2777
const vec3 cOrange = vec3(0.92, 0.35, 0.05); // #ea580c

const float e = 2.71828182845904523536;

float noise(vec2 texCoord) {
  float G = e;
  vec2  r = (G * sin(G * texCoord));
  return fract(r.x * r.y * (1.0 + texCoord.x));
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  mat2  rot = mat2(c, -s, s, c);
  return rot * uv;
}

void main() {
  float rnd = noise(vUv); 
  
  vec2 uv = rotateUvs(vUv, uRotation);
  vec2 tex = uv * uScale;
  float tOffset = uSpeed * uTime;

  tex.y += 0.03 * sin(8.0 * tex.x - tOffset);

  float pattern = 0.6 +
                  0.4 * sin(5.0 * (tex.x + tex.y +
                                   cos(3.0 * tex.x + 5.0 * tex.y) +
                                   0.02 * tOffset) +
                           sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));

  // --- GRADIENT LOGIC (Sunset) ---
  float pNorm = clamp((pattern - 0.2) / 0.8, 0.0, 1.0);
  
  vec3 finalColor;
  
  if (pNorm < 0.5) {
      // Indigo -> Pink
      finalColor = mix(cIndigo, cPink, pNorm * 2.0);
  } else {
      // Pink -> Orange
      finalColor = mix(cPink, cOrange, (pNorm - 0.5) * 2.0);
  }

  vec4 col = vec4(finalColor, 1.0) * vec4(pattern) - rnd / 15.0 * uNoiseIntensity;

  // --- GLOW EFEKTİ ---
  float glowIntensity = pow(pattern, 3.0) * 1.5; 
  col.rgb += finalColor * glowIntensity; 

  // --- PARAZİT (GRAIN) ---
  float grain = fract(sin(dot(vUv.xy + uTime * 0.1, vec2(12.9898,78.233))) * 43758.5453);
  col.rgb += (grain - 0.5) * 0.55; 
  
  // --- OPAKLIK (OPACITY) ---
  col.a = 0.18; 
  
  gl_FragColor = col;
}
`;

// Helper: Hex to RGB
const hexToRGB = (hex) => {
  hex = hex.replace('#', '');
  return new THREE.Color(
    parseInt(hex.slice(0, 2), 16) / 255,
    parseInt(hex.slice(2, 4), 16) / 255,
    parseInt(hex.slice(4, 6), 16) / 255
  );
};

// Global State
let silkState = {
  scene: null,
  camera: null,
  renderer: null,
  material: null,
  mesh: null,
  animationId: null,
  active: false,
  startTime: 0
};

// User Configuration
const CONFIG = {
  speed: 0.2,
  scale: 2.0, // Reduced from 4.0 for larger waves
  color: '#FF6F00',
  noiseIntensity: 1.5,
  rotation: -0.5
};

// Public Init Function
window.initEsportsBackground = function (containerId) {
  if (silkState.active) return;

  const container = document.getElementById(containerId);
  if (!container) {
    console.error("Silk Background: Container not found:", containerId);
    return;
  }

  // 1. Scene
  silkState.scene = new THREE.Scene();

  // 2. Camera
  silkState.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  silkState.camera.position.z = 1;

  // 3. Renderer
  silkState.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  silkState.renderer.setSize(window.innerWidth, window.innerHeight);
  silkState.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  silkState.renderer.setClearColor(0x000000, 0);

  container.innerHTML = '';
  container.appendChild(silkState.renderer.domElement);

  // 4. Uniforms
  const uniforms = {
    uTime: { value: 0 },
    uColor: { value: hexToRGB(CONFIG.color) },
    uSpeed: { value: 1.0 }, // Base speed
    uScale: { value: CONFIG.scale },
    uRotation: { value: CONFIG.rotation },
    uNoiseIntensity: { value: CONFIG.noiseIntensity }
  };

  // 5. Material & Mesh
  silkState.material = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    transparent: true
  });

  const geometry = new THREE.PlaneGeometry(2, 2);
  silkState.mesh = new THREE.Mesh(geometry, silkState.material);
  silkState.scene.add(silkState.mesh);

  // 6. Resize Event
  window.addEventListener('resize', onResize);

  // 7. Start Loop
  silkState.active = true;
  silkState.startTime = Date.now();
  animate();

  console.log("Silk Background (Larger Waves) Started");
};

function onResize() {
  if (!silkState.active || !silkState.renderer) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  silkState.renderer.setSize(w, h);
}

function animate() {
  if (!silkState.active) return;
  silkState.animationId = requestAnimationFrame(animate);

  if (silkState.material) {
    // Reduced speed: 0.005 -> 0.001
    silkState.material.uniforms.uTime.value += 0.001;
  }

  silkState.renderer.render(silkState.scene, silkState.camera);
}

// Public Destroy Function
window.destroyEsportsBackground = function () {
  if (!silkState.active) return;
  cancelAnimationFrame(silkState.animationId);
  window.removeEventListener('resize', onResize);
  if (silkState.renderer) silkState.renderer.dispose();
  if (silkState.material) silkState.material.dispose();
  if (silkState.mesh) silkState.mesh.geometry.dispose();

  silkState.scene = null;
  silkState.camera = null;
  silkState.renderer = null;
  silkState.material = null;
  silkState.mesh = null;
  silkState.active = false;
};
