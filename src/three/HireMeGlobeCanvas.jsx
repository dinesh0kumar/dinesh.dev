import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HireMeGlobeCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 6.2;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.set(-2.2, 0.2, 0);

    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(1.75, 36, 36),
      new THREE.MeshBasicMaterial({ color: 0xe5b85c, wireframe: true, transparent: true, opacity: 0.26 })
    );
    group.add(globe);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.015, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.7 })
    );
    ring1.rotation.x = Math.PI / 3;
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.012, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xe5b85c, transparent: true, opacity: 0.45 })
    );
    ring2.rotation.y = Math.PI / 4;
    group.add(ring2);

    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x10b981 })
    );
    beacon.position.set(1.2, 0.9, 0.85);
    globe.add(beacon);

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
      globe.rotation.y = t * 0.35 + mx;
      globe.rotation.x = my * 0.4;
      ring1.rotation.z = t * 0.45;
      ring2.rotation.x = -t * 0.35;
      const p = 1 + Math.sin(t * 4) * 0.42;
      beacon.scale.set(p, p, p);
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
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none z-0 opacity-75" />;
}
