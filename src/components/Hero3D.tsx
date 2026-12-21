import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 30);

    // Ambient + point lights
    scene.add(new THREE.AmbientLight(0x0a1628, 1));
    const pLight1 = new THREE.PointLight(0x00d4ff, 80, 80);
    pLight1.position.set(10, 10, 10);
    scene.add(pLight1);
    const pLight2 = new THREE.PointLight(0x0ea5e9, 40, 60);
    pLight2.position.set(-15, -5, 5);
    scene.add(pLight2);

    // ── Particle cloud (stars / data points) ──────────────────────────
    const particleCount = 1800;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x00d4ff),
      new THREE.Color(0x0ea5e9),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x1d4ed8),
      new THREE.Color(0xffffff),
    ];
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 120;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({ size: 0.25, vertexColors: true, transparent: true, opacity: 0.7 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ── Cloud nodes (spheres) ─────────────────────────────────────────
    const nodeGroup = new THREE.Group();
    scene.add(nodeGroup);
    const nodeMat = new THREE.MeshPhongMaterial({ color: 0x0ea5e9, emissive: 0x003366, transparent: true, opacity: 0.85, shininess: 100 });
    const nodePositions: THREE.Vector3[] = [
      new THREE.Vector3(-12, 4, 0),
      new THREE.Vector3(12, 6, -3),
      new THREE.Vector3(0, -6, 2),
      new THREE.Vector3(-6, -2, -4),
      new THREE.Vector3(8, -4, -1),
      new THREE.Vector3(-14, -5, 1),
      new THREE.Vector3(14, 0, -5),
    ];
    const nodeMeshes: THREE.Mesh[] = [];
    nodePositions.forEach((pos, i) => {
      const size = 0.6 + Math.random() * 0.8;
      const geo = new THREE.SphereGeometry(size, 16, 16);
      const mat = nodeMat.clone();
      mat.color.setHSL(0.57 + i * 0.04, 0.9, 0.55);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      nodeGroup.add(mesh);
      nodeMeshes.push(mesh);
    });

    // ── Connection lines between nodes ────────────────────────────────
    const lineMat = new THREE.LineBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.2 });
    const connections = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 1], [4, 2], [5, 3], [6, 1]];
    connections.forEach(([a, b]) => {
      const geo = new THREE.BufferGeometry().setFromPoints([nodePositions[a], nodePositions[b]]);
      scene.add(new THREE.Line(geo, lineMat));
    });

    // ── Central torus (orbit ring) ────────────────────────────────────
    const torusGeo = new THREE.TorusGeometry(6, 0.06, 8, 80);
    const torusMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.25 });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.rotation.x = Math.PI / 3;
    scene.add(torus);

    const torus2 = new THREE.Mesh(
      new THREE.TorusGeometry(9, 0.04, 8, 80),
      new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.15 })
    );
    torus2.rotation.x = Math.PI / 4;
    torus2.rotation.z = Math.PI / 6;
    scene.add(torus2);

    // ── Orbiting cube (Docker container) ─────────────────────────────
    const cubeGeo = new THREE.BoxGeometry(1.2, 1.2, 1.2);
    const cubeMat = new THREE.MeshPhongMaterial({ color: 0x2563eb, emissive: 0x1d3a7a, transparent: true, opacity: 0.9, shininess: 80 });
    const cube = new THREE.Mesh(cubeGeo, cubeMat);
    scene.add(cube);

    // ── Orbiting octahedron (Kubernetes pod) ─────────────────────────
    const octGeo = new THREE.OctahedronGeometry(1.0);
    const octMat = new THREE.MeshPhongMaterial({ color: 0x0891b2, emissive: 0x083344, transparent: true, opacity: 0.9, shininess: 60 });
    const oct = new THREE.Mesh(octGeo, octMat);
    scene.add(oct);

    // ── Wireframe icosahedron (cloud) ────────────────────────────────
    const icoGeo = new THREE.IcosahedronGeometry(3.5, 1);
    const icoMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.08 });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    scene.add(ico);

    // Mouse parallax
    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Resize
    const onResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Rotate particles slowly
      particles.rotation.y = t * 0.02;
      particles.rotation.x = t * 0.01;

      // Animate nodes with float
      nodeMeshes.forEach((m, i) => {
        m.position.y = nodePositions[i].y + Math.sin(t * 0.7 + i * 1.2) * 0.6;
        m.rotation.y += 0.01;
      });

      // Rotate rings
      torus.rotation.z += 0.003;
      torus2.rotation.y += 0.004;

      // Ico rotation
      ico.rotation.y += 0.003;
      ico.rotation.x += 0.002;

      // Cube orbit
      const cr = 7;
      cube.position.x = Math.cos(t * 0.5) * cr;
      cube.position.z = Math.sin(t * 0.5) * cr;
      cube.position.y = Math.sin(t * 0.7) * 2;
      cube.rotation.x += 0.02;
      cube.rotation.y += 0.02;

      // Oct orbit (opposite)
      oct.position.x = Math.cos(t * 0.4 + Math.PI) * 9;
      oct.position.z = Math.sin(t * 0.4 + Math.PI) * 9;
      oct.position.y = Math.cos(t * 0.5) * 3;
      oct.rotation.y += 0.03;

      // Camera parallax
      camera.position.x += (mouse.x * 5 - camera.position.x) * 0.03;
      camera.position.y += (mouse.y * 3 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" id="hero-canvas" />;
}
