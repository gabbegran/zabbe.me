const { useState, useEffect, useRef } = React;

function Dither({ 
  waveColor = [0.75, 0.75, 0.8], 
  waveSpeed = 0.05,
  waveAmplitude = 0.3,
  waveFrequency = 3
}) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const animationFrameRef = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create character texture
    const createCharacterTexture = () => {
      const canvas = document.createElement('canvas');
      const size = 512; // Increased for better quality
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      
      // Use printable ASCII characters (32-126)
      const getRandomASCII = () => {
        return String.fromCharCode(Math.floor(Math.random() * 95) + 32);
      };
      
      const gridSize = 10; // Slightly smaller characters
      const cellSize = size / gridSize;
      
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${cellSize * 0.8}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Fill grid with random ASCII characters
      for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
          const char = getRandomASCII();
          const px = (x + 0.5) * cellSize;
          const py = (y + 0.5) * cellSize;
          ctx.fillText(char, px, py);
        }
      }
      
      const texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.NearestFilter;
      texture.magFilter = THREE.NearestFilter;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      return texture;
    };

    const charTexture = createCharacterTexture();

    // Create scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Create camera
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    cameraRef.current = camera;

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true,
      antialias: false 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create shader material for dither effect
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform vec3 uWaveColor;
      uniform float uWaveSpeed;
      uniform float uWaveAmplitude;
      uniform float uWaveFrequency;
      uniform sampler2D uCharTexture;
      
      varying vec2 vUv;
      
      // Simple noise function for blob shapes
      float noise(vec2 p) {
        return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
      }
      
      // Smooth noise for organic blobs
      float smoothNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        
        float a = noise(i);
        float b = noise(i + vec2(1.0, 0.0));
        float c = noise(i + vec2(0.0, 1.0));
        float d = noise(i + vec2(1.0, 1.0));
        
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      
      // Fractal noise for complex blob shapes
      float fractalNoise(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        for (int i = 0; i < 4; i++) {
          value += amplitude * smoothNoise(p);
          p *= 2.0;
          amplitude *= 0.5;
        }
        return value;
      }
      
      // Complex movement with rotation and swirling
      vec2 complexMovement(vec2 uv) {
        // Add shifting offset that moves around the frame (very slow)
        vec2 offset = vec2(
          sin(uTime * 0.005) * 0.5,
          cos(uTime * 0.007) * 0.5
        );
        uv = uv + offset;
        
        // Rotate UV coordinates (very slow)
        float angle = uTime * 0.005;
        float cosA = cos(angle);
        float sinA = sin(angle);
        vec2 rotated = vec2(
          uv.x * cosA - uv.y * sinA,
          uv.x * sinA + uv.y * cosA
        );
        
        // Add swirling motion (very slow, reduced intensity)
        float swirl = length(uv) * 1.5;
        float swirlAngle = swirl + uTime * 0.008;
        vec2 swirled = vec2(
          rotated.x * cos(swirlAngle) - rotated.y * sin(swirlAngle),
          rotated.x * sin(swirlAngle) + rotated.y * cos(swirlAngle)
        );
        
        // Add wave distortion (very slow, reduced for less distortion)
        float waveX = sin(swirled.x * 3.0 + uTime * 0.012) * 0.03;
        float waveY = cos(swirled.y * 2.5 + uTime * 0.01) * 0.03;
        
        return swirled + vec2(waveX, waveY);
      }
      
      void main() {
        vec2 uv = vUv;
        
        // Apply complex movement
        vec2 movedUV = complexMovement(uv);
        
        // Create blob pattern using fractal noise (very slow)
        float blobPattern = fractalNoise(movedUV * 8.0 + uTime * 0.003);
        
        // Add multiple blob layers for more organic shapes (very slow)
        float blob2 = fractalNoise(movedUV * 6.0 + vec2(uTime * 0.0025, uTime * 0.004));
        float blob3 = fractalNoise(movedUV * 10.0 - uTime * 0.003);
        
        // Combine blob patterns
        float combinedBlobs = (blobPattern + blob2 * 0.5 + blob3 * 0.3) / 1.8;
        
        // Sample character texture with movement offset (reduced distortion)
        vec2 charUV = (movedUV + combinedBlobs * 0.03) * 10.0;
        vec4 charSample = texture2D(uCharTexture, charUV);
        
        // Extract character brightness
        float brightness = charSample.r;
        
        // Apply high contrast - characters should be visible
        brightness = pow(brightness, 0.3);
        brightness = smoothstep(0.0, 0.3, brightness);
        
        // Use blob pattern as mask - only show characters in blob areas
        // Add time-based threshold for flowing effect (very slow)
        float threshold = 0.4 + sin(uTime * 0.005) * 0.2;
        float blobMask = step(threshold, combinedBlobs);
        
        // Combine character visibility with blob mask
        float finalBrightness = brightness * blobMask;
        
        // Create final color - dimmer white for visible characters, black for background
        // Lower brightness and opacity for text
        vec3 white = vec3(0.4, 0.4, 0.4); // Reduced brightness
        vec3 color = mix(vec3(0.0), white, finalBrightness);
        float alpha = finalBrightness * 0.5; // Reduced opacity
        
        gl_FragColor = vec4(color, alpha);
      }
    `;

    // Create plane geometry
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uWaveColor: { value: new THREE.Vector3(...waveColor) },
        uWaveSpeed: { value: waveSpeed },
        uWaveAmplitude: { value: waveAmplitude },
        uWaveFrequency: { value: waveFrequency },
        uCharTexture: { value: charTexture }
      }
    });

    const plane = new THREE.Mesh(geometry, material);
    scene.add(plane);

    // Animation loop
    const animate = () => {
      timeRef.current += 0.016; // ~60fps
      if (material.uniforms) {
        material.uniforms.uTime.value = timeRef.current;
      }
      renderer.render(scene, camera);
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      material.dispose();
      geometry.dispose();
      charTexture.dispose();
    };
  }, [waveColor, waveSpeed, waveAmplitude, waveFrequency]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}

// Initialize React and render the component
const root = ReactDOM.createRoot(document.getElementById('dither-bg-root'));
root.render(
  <Dither 
    waveColor={[1.0, 1.0, 1.0]}
    waveSpeed={0.05}
    waveAmplitude={0.3}
    waveFrequency={3}
  />
);

