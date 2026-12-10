import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HomeVortexScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030406, 0.055);

    const camera = new THREE.PerspectiveCamera(52, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 1. REAL-TIME GLSL VERTEX-DISPLACED FERROFLUID SPHERE (Right Hero Focal)
    const blobUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color('#e5b85c') },
      uColorB: { value: new THREE.Color('#10b981') },
      uColorC: { value: new THREE.Color('#090d16') }
    };

    const blobMat = new THREE.ShaderMaterial({
      uniforms: blobUniforms,
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec3 vNormal;
        varying float vDisplacement;

        // 3D Simplex-like harmonic displacement
        float wave(vec3 p) {
          return sin(p.x * 2.6 + uTime * 1.3) *
                 cos(p.y * 2.4 - uTime * 1.1) *
                 sin(p.z * 2.8 + uTime * 0.9);
        }

        void main() {
          vNormal = normalize(normalMatrix * normal);
          float w1 = wave(position);
          float w2 = sin(position.y * 5.0 + uTime * 2.2 + uMouse.x * 3.0) * 0.14;
          float disp = w1 * 0.42 + w2;
          vDisplacement = disp;

          vec3 newPos = position + normal * disp;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform vec3 uColorC;
        varying vec3 vNormal;
        varying float vDisplacement;

        void main() {
          vec3 viewDir = vec3(0.0, 0.0, 1.0);
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.6);

          vec3 base = mix(uColorC, uColorB, smoothstep(-0.35, 0.35, vDisplacement));
          vec3 rim = mix(uColorB, uColorA, fresnel);
          vec3 col = mix(base, rim, fresnel * 0.92 + 0.18);

          gl_FragColor = vec4(col, 0.95);
        }
      `,
      transparent: true
    });

    const blobGeo = new THREE.IcosahedronGeometry(1.75, 48);
    const ferroBlob = new THREE.Mesh(blobGeo, blobMat);
    ferroBlob.position.set(2.15, 0.15, 0);
    scene.add(ferroBlob);

    // Subtle Holographic Latitude Rings around Ferrofluid
    const haloGeo = new THREE.TorusGeometry(2.45, 0.01, 16, 120);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xe5b85c, transparent: true, opacity: 0.4 });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.copy(ferroBlob.position);
    halo.rotation.x = Math.PI / 2.5;
    scene.add(halo);

    // 2. FULL-SCREEN 3D HYPERSPACE STAR-STREAK VORTEX TUNNEL
    const starCount = 1600;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const cGold = new THREE.Color('#e5b85c');
    const cEmerald = new THREE.Color('#10b981');
    const cWhite = new THREE.Color('#94a3b8');

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const radius = 2.8 + Math.random() * 11;
      const angle = Math.random() * Math.PI * 2;
      starPositions[i3] = Math.cos(angle) * radius;
      starPositions[i3 + 1] = Math.sin(angle) * radius;
      starPositions[i3 + 2] = (Math.random() - 0.5) * 35;

      const pick = Math.random();
      const chosen = pick > 0.7 ? cGold : pick > 0.4 ? cEmerald : cWhite;
      starColors[i3] = chosen.r;
      starColors[i3 + 1] = chosen.g;
      starColors[i3 + 2] = chosen.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });
    const vortexStars = new THREE.Points(starGeo, starMat);
    scene.add(vortexStars);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollSpeed = 0;
    let lastScrollY = window.scrollY;

    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const current = window.scrollY;
      scrollSpeed = Math.min(Math.abs(current - lastScrollY) * 0.015, 0.65);
      lastScrollY = current;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      scrollSpeed *= 0.92;

      blobUniforms.uTime.value = t;
      blobUniforms.uMouse.value.lerp(new THREE.Vector2(targetMouseX, targetMouseY), 0.08);

      ferroBlob.rotation.y = t * 0.25 + targetMouseX * 0.65;
      ferroBlob.rotation.x = targetMouseY * 0.45;
      halo.rotation.z = t * 0.45;

      // Tunnel warp forward motion
      const posArr = starGeo.attributes.position.array;
      const speed = 0.045 + scrollSpeed;
      for (let i = 2; i < posArr.length; i += 3) {
        posArr[i] += speed;
        if (posArr[i] > 10) posArr[i] = -25;
      }
      starGeo.attributes.position.needsUpdate = true;
      vortexStars.rotation.z = t * 0.05 + targetMouseX * 0.15;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      blobGeo.dispose();
      blobMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none z-0" />;
}
