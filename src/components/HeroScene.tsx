import { useEffect, useRef } from "preact/hooks";

const GRAPHITE = 0x202124;
const BURGUNDY = 0x7a1f2b;
const CREAM = 0xf5f0e8;

type Props = {
  class?: string;
};

/**
 * Isla Three.js ligera (sin texturas ni postproceso).
 * Import dinámico, pausa fuera de pantalla / pestaña oculta.
 * No arranca si `prefers-reduced-motion: reduce`.
 */
export default function HeroScene({ class: className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const parent = canvas.parentElement;
    let cancelled = false;
    let cleanupThree: (() => void) | undefined;

    void import("three").then((THREE) => {
      if (cancelled || canvasRef.current !== canvas) return;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setClearColor(GRAPHITE, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
      camera.position.set(0, 0.12, 4.1);

      const group = new THREE.Group();
      scene.add(group);

      const solid = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.12, 0),
        new THREE.MeshStandardMaterial({
          color: BURGUNDY,
          roughness: 0.42,
          metalness: 0.18,
          flatShading: true,
        }),
      );
      group.add(solid);

      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.12, 0)),
        new THREE.LineBasicMaterial({ color: CREAM, transparent: true, opacity: 0.32 }),
      );
      group.add(wire);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.55, 0.012, 8, 64),
        new THREE.MeshBasicMaterial({
          color: CREAM,
          transparent: true,
          opacity: 0.18,
        }),
      );
      ring.rotation.x = Math.PI / 2.6;
      group.add(ring);

      const satellite = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.16, 0),
        new THREE.MeshStandardMaterial({
          color: CREAM,
          roughness: 0.35,
          metalness: 0.22,
          flatShading: true,
        }),
      );
      group.add(satellite);

      scene.add(new THREE.AmbientLight(CREAM, 0.5));
      const key = new THREE.DirectionalLight(CREAM, 1.1);
      key.position.set(2.4, 2.2, 3);
      scene.add(key);
      const fill = new THREE.DirectionalLight(BURGUNDY, 0.75);
      fill.position.set(-2.2, -1, -1.4);
      scene.add(fill);

      const setSize = () => {
        const node = parent ?? canvas;
        const width = Math.max(node.clientWidth, 1);
        const height = Math.max(node.clientHeight, 1);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      setSize();
      const resize = new ResizeObserver(setSize);
      resize.observe(parent ?? canvas);

      canvas.removeAttribute("hidden");
      parent?.setAttribute("data-scene-ready", "");

      let frame = 0;
      let running = false;
      let inView = true;
      const clock = new THREE.Clock();

      const loop = () => {
        if (!running) return;
        frame = requestAnimationFrame(loop);
        const t = clock.getElapsedTime();
        group.rotation.y = t * 0.26;
        group.rotation.x = Math.sin(t * 0.32) * 0.16;
        ring.rotation.z = t * 0.12;
        satellite.position.set(
          Math.cos(t * 0.7) * 1.82,
          Math.sin(t * 0.55) * 0.65,
          Math.sin(t * 0.7) * 1.82,
        );
        renderer.render(scene, camera);
      };

      const setRunning = (next: boolean) => {
        if (next === running) return;
        running = next;
        if (running) {
          clock.getDelta();
          loop();
        } else {
          cancelAnimationFrame(frame);
        }
      };

      const sync = () => {
        setRunning(inView && document.visibilityState !== "hidden");
      };

      const onVisibility = () => sync();
      document.addEventListener("visibilitychange", onVisibility);

      const io = new IntersectionObserver(
        ([entry]) => {
          inView = entry?.isIntersecting ?? false;
          sync();
        },
        { threshold: 0.08 },
      );
      io.observe(parent ?? canvas);
      sync();

      cleanupThree = () => {
        setRunning(false);
        document.removeEventListener("visibilitychange", onVisibility);
        io.disconnect();
        resize.disconnect();
        parent?.removeAttribute("data-scene-ready");
        canvas.setAttribute("hidden", "");
        solid.geometry.dispose();
        (solid.material as InstanceType<typeof THREE.Material>).dispose();
        wire.geometry.dispose();
        (wire.material as InstanceType<typeof THREE.Material>).dispose();
        ring.geometry.dispose();
        (ring.material as InstanceType<typeof THREE.Material>).dispose();
        satellite.geometry.dispose();
        (satellite.material as InstanceType<typeof THREE.Material>).dispose();
        renderer.dispose();
      };
    });

    return () => {
      cancelled = true;
      cleanupThree?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      class={className ?? "hero-canvas"}
      hidden
      aria-hidden="true"
    />
  );
}
