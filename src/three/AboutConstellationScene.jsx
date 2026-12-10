import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function AboutConstellationScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();

    // Neural Constellation Nodes (representing 45+ connected client ecosystems)
    const nodeCount = 65;
    const nodes = [];
    const nodeGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const matEmerald = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const matGold = new THREE.MeshBasicMaterial({ color: 0xe5b85c });

    for (let i = 0; i < nodeCount; i++) {
      const mesh = new THREE.Mesh(nodeGeo, i % 3 === 0 ? matGold : matEmerald);
      mesh.position.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 6
      );
      group.add(mesh);
      nodes.push(mesh.position);
    }

    // Connect nearby nodes with luminous synaptic lines
    const linePoints = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 3.1) {
          linePoints.push(nodes[i], nodes[j]);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.16 });
    const connections = new THREE.LineSegments(lineGeo, lineMat);
    group.add(connections);

    // Floating Monolith Wireframe Cubes
    const cubeGeo = new THREE.BoxGeometry(2.2, 2.2, 2.2);
    const cubeMat = new THREE.MeshBasicMaterial({ color: 0xe5b85c, wireframe: true, transparent: true, opacity: 0.18 });
    const cube1 = new THREE.Mesh(cubeGeo, cubeMat);
    cube1.position.set(3.8, 1.2, -1);
    group.add(cube1);

    const cube2 = new THREE.Mesh(cubeGeo, cubeMat);
    cube2.position.set(-4.2, -1.6, -2);
    cube2.scale.set(0.7, 0.7, 0.7);
    group.add(cube2);

    scene.add(group);

    let mouseX = 0;
    let mouseY = 0;
    let scrollY = 0;
    const onMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 1.2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 1.2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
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
      group.rotation.y = t * 0.06 + mouseX * 0.4 + scrollY * 0.0005;
      group.rotation.x = mouseY * 0.3;
      cube1.rotation.x = t * 0.25;
      cube1.rotation.y = t * 0.35;
      cube2.rotation.x = -t * 0.3;
      cube2.rotation.z = t * 0.2;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      nodeGeo.dispose();
      matEmerald.dispose();
      matGold.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      cubeGeo.dispose();
      cubeMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none z-0 opacity-80" />;
}
