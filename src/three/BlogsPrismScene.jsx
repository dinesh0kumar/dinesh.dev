import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function BlogsPrismScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 8.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    const slabGeo = new THREE.BoxGeometry(1.9, 2.6, 0.06);
    const slabs = [];

    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xe5b85c : 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.18
      });
      const slab = new THREE.Mesh(slabGeo, mat);
      slab.position.set((i - 2.5) * 2.4, Math.sin(i) * 1.4, -2 - (i % 3));
      slab.rotation.y = i * 0.4;
      group.add(slab);
      slabs.push(slab);
    }

    scene.add(group);

    let mx = 0;
    let my = 0;
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 1.5;
      my = (e.clientY / window.innerHeight - 0.5) * 1.5;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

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
      slabs.forEach((s, idx) => {
        s.rotation.y = t * 0.22 + idx * 0.5 + mx * 0.5;
        s.rotation.x = Math.sin(t * 0.4 + idx) * 0.25 + my * 0.4;
        s.position.y = Math.sin(t * 0.7 + idx) * 0.8;
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      slabGeo.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none z-0 opacity-75" />;
}
