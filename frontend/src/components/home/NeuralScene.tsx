"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type NeuralSceneProps = {
  className?: string;
  /** "dark" keeps the scene light-on-dark for use on a navy panel. */
  tone?: "auto" | "dark";
};

/**
 * A lightweight, self-contained Three.js "neural core" for the home hero.
 * It loads three.js after mount so the first paint is not blocked, adapts to
 * the active light/dark theme, pauses when off-screen, and renders a single
 * static frame when the visitor prefers reduced motion.
 */
export function NeuralScene({ className, tone = "auto" }: NeuralSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    async function boot() {
      const mount = mountRef.current;
      if (!mount) return;

      let THREE: typeof import("three");
      try {
        THREE = await import("three");
      } catch {
        return;
      }
      if (cancelled || !mountRef.current) return;

      const reduceMotionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );
      let reduceMotion = reduceMotionQuery.matches;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const width = mount.clientWidth || 600;
      const height = mount.clientHeight || 600;
      const mobile = width < 640;
      const pointCount = mobile ? 720 : 1500;
      const edgeAnchors = mobile ? 110 : 220;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.style.position = "absolute";
      renderer.domElement.style.inset = "0";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.setAttribute("aria-hidden", "true");
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 7.2);

      const core = new THREE.Group();
      scene.add(core);

      // ---------- soft radial sprite textures ----------
      function makeSpriteTexture(inner: string, outer: string) {
        const size = 128;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const gradient = ctx.createRadialGradient(
            size / 2,
            size / 2,
            0,
            size / 2,
            size / 2,
            size / 2,
          );
          gradient.addColorStop(0, inner);
          gradient.addColorStop(0.4, outer);
          gradient.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, size, size);
        }
        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
      }

      const dotTexture = makeSpriteTexture(
        "rgba(255,255,255,1)",
        "rgba(255,255,255,0.55)",
      );
      const glowTexture = makeSpriteTexture(
        "rgba(255,255,255,0.9)",
        "rgba(255,255,255,0.22)",
      );

      // ---------- theme palette ----------
      function readColors() {
        if (tone === "dark") {
          return {
            brand: new THREE.Color("#4f8fe8"),
            accent: new THREE.Color("#cfe4ff"),
            line: new THREE.Color("#93b8e8"),
            dark: true,
          };
        }
        const styles = getComputedStyle(document.documentElement);
        const brand = styles.getPropertyValue("--brand").trim() || "#0b2a55";
        const accent = styles.getPropertyValue("--accent").trim() || "#1d4ed8";
        const dark = document.documentElement.classList.contains("dark");
        return {
          brand: new THREE.Color(brand),
          accent: new THREE.Color(accent),
          line: new THREE.Color(brand).lerp(new THREE.Color(accent), 0.35),
          dark,
        };
      }

      let palette = readColors();

      // ---------- particle sphere ----------
      const positions = new Float32Array(pointCount * 3);
      const colors = new Float32Array(pointCount * 3);
      const colorMix = new Float32Array(pointCount);
      const phases = new Float32Array(pointCount);
      const baseRadius = 2.02;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < pointCount; i += 1) {
        const y = 1 - (i / (pointCount - 1)) * 2;
        const ringRadius = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        const jitter = 1 + (Math.sin(i * 2.417) * 0.5 + 0.5) * 0.075;
        const radius = baseRadius * jitter;
        positions[i * 3] = Math.cos(theta) * ringRadius * radius;
        positions[i * 3 + 1] = y * radius;
        positions[i * 3 + 2] = Math.sin(theta) * ringRadius * radius;
        colorMix[i] = (y + 1) / 2;
        phases[i] = (i % 97) / 97 * Math.PI * 2;
      }

      const sphereGeometry = new THREE.BufferGeometry();
      sphereGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );
      sphereGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      function paintParticles() {
        const color = new THREE.Color();
        for (let i = 0; i < pointCount; i += 1) {
          color.copy(palette.brand).lerp(palette.accent, colorMix[i]);
          if (!palette.dark) color.multiplyScalar(0.86);
          colors[i * 3] = color.r;
          colors[i * 3 + 1] = color.g;
          colors[i * 3 + 2] = color.b;
        }
        const attribute = sphereGeometry.getAttribute("color");
        if (attribute) attribute.needsUpdate = true;
      }
      paintParticles();

      const pointsMaterial = new THREE.PointsMaterial({
        size: mobile ? 0.075 : 0.062,
        map: dotTexture,
        vertexColors: true,
        transparent: true,
        opacity: palette.dark ? 0.95 : 0.95,
        depthWrite: false,
        blending: palette.dark ? THREE.AdditiveBlending : THREE.NormalBlending,
        sizeAttenuation: true,
      });

      const points = new THREE.Points(sphereGeometry, pointsMaterial);
      core.add(points);

      // A sparse set of brighter "hub" nodes adds depth to the network.
      const hubStep = mobile ? 14 : 22;
      const hubPositions: number[] = [];
      for (let i = 0; i < pointCount; i += hubStep) {
        hubPositions.push(
          positions[i * 3],
          positions[i * 3 + 1],
          positions[i * 3 + 2],
        );
      }
      const hubGeometry = new THREE.BufferGeometry();
      hubGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(hubPositions, 3),
      );
      const hubMaterial = new THREE.PointsMaterial({
        size: mobile ? 0.13 : 0.12,
        map: dotTexture,
        color: palette.accent,
        transparent: true,
        opacity: palette.dark ? 0.9 : 0.85,
        depthWrite: false,
        blending: palette.dark ? THREE.AdditiveBlending : THREE.NormalBlending,
        sizeAttenuation: true,
      });
      const hubs = new THREE.Points(hubGeometry, hubMaterial);
      core.add(hubs);

      // ---------- constellation edges ----------
      const edgePositions: number[] = [];
      const edgeColors: number[] = [];
      const anchorStep = Math.max(1, Math.floor(pointCount / edgeAnchors));
      const maxDistance = mobile ? 0.82 : 0.7;
      const maxEdges = mobile ? 300 : 620;

      for (let i = 0; i < pointCount && edgePositions.length / 6 < maxEdges; i += anchorStep) {
        const ax = positions[i * 3];
        const ay = positions[i * 3 + 1];
        const az = positions[i * 3 + 2];
        let found = 0;

        for (let j = i + 1; j < pointCount && found < 2; j += 3) {
          const dx = positions[j * 3] - ax;
          const dy = positions[j * 3 + 1] - ay;
          const dz = positions[j * 3 + 2] - az;
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (distance < maxDistance) {
            edgePositions.push(
              ax, ay, az,
              positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2],
            );
            edgeColors.push(1, 1, 1, 1, 1, 1);
            found += 1;
          }
        }
      }

      const edgeGeometry = new THREE.BufferGeometry();
      edgeGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(edgePositions, 3),
      );
      edgeGeometry.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(edgeColors, 3),
      );
      const edgeMaterial = new THREE.LineBasicMaterial({
        color: palette.line,
        transparent: true,
        opacity: palette.dark ? 0.26 : 0.2,
        depthWrite: false,
        blending: palette.dark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });
      const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
      core.add(edges);

      // ---------- outer shell + rings ----------
      const shellMaterial = new THREE.MeshBasicMaterial({
        color: palette.accent,
        wireframe: true,
        transparent: true,
        opacity: palette.dark ? 0.09 : 0.09,
        depthWrite: false,
        blending: palette.dark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });
      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.62, 2),
        shellMaterial,
      );
      shell.rotation.set(0.6, 0.2, 0.3);
      core.add(shell);

      const ringMaterial = new THREE.MeshBasicMaterial({
        color: palette.accent,
        transparent: true,
        opacity: palette.dark ? 0.32 : 0.26,
        depthWrite: false,
        blending: palette.dark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });
      const ringGeometry = new THREE.TorusGeometry(2.48, 0.006, 6, 220);
      const ringA = new THREE.Mesh(ringGeometry, ringMaterial);
      ringA.rotation.set(1.12, 0.18, 0.2);
      const ringB = new THREE.Mesh(ringGeometry, ringMaterial);
      ringB.rotation.set(0.35, 1.2, -0.4);
      core.add(ringA, ringB);

      const satelliteGeometry = new THREE.SphereGeometry(0.045, 12, 12);
      const satelliteMaterial = new THREE.MeshBasicMaterial({
        color: palette.accent,
        transparent: true,
        opacity: 0.95,
      });
      const satelliteA = new THREE.Mesh(satelliteGeometry, satelliteMaterial);
      const satelliteB = new THREE.Mesh(satelliteGeometry, satelliteMaterial);
      core.add(satelliteA, satelliteB);

      const glowMaterial = new THREE.SpriteMaterial({
        map: glowTexture,
        color: palette.brand,
        transparent: true,
        opacity: palette.dark ? 0.5 : 0.16,
        depthWrite: false,
        blending: palette.dark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });
      const glow = new THREE.Sprite(glowMaterial);
      glow.scale.set(7.6, 7.6, 1);
      glow.position.set(0, 0, -1.6);
      scene.add(glow);

      const coreGlowMaterial = new THREE.SpriteMaterial({
        map: glowTexture,
        color: palette.accent,
        transparent: true,
        opacity: palette.dark ? 0.7 : 0.28,
        depthWrite: false,
        blending: palette.dark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });
      const coreGlow = new THREE.Sprite(coreGlowMaterial);
      coreGlow.scale.set(2.6, 2.6, 1);
      coreGlow.position.set(0, 0, 0.2);
      scene.add(coreGlow);

      const haloMaterial = new THREE.SpriteMaterial({
        map: glowTexture,
        color: palette.accent,
        transparent: true,
        opacity: palette.dark ? 0.22 : 0.12,
        depthWrite: false,
        blending: palette.dark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });
      const halo = new THREE.Sprite(haloMaterial);
      halo.scale.set(4.4, 4.4, 1);
      halo.position.set(0.6, -0.4, 0.8);
      scene.add(halo);

      // ---------- distant dust ----------
      const dustCount = mobile ? 140 : 260;
      const dustPositions = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i += 1) {
        const radius = 4 + ((i * 37) % 40) / 10;
        const theta = i * 2.399;
        const phi = Math.acos(1 - (2 * ((i * 53) % dustCount)) / dustCount);
        dustPositions[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
        dustPositions[i * 3 + 1] = Math.cos(phi) * radius * 0.7;
        dustPositions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius;
      }
      const dustGeometry = new THREE.BufferGeometry();
      dustGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(dustPositions, 3),
      );
      const dustMaterial = new THREE.PointsMaterial({
        color: palette.line,
        size: 0.035,
        transparent: true,
        opacity: palette.dark ? 0.4 : 0.2,
        depthWrite: false,
        blending: palette.dark ? THREE.AdditiveBlending : THREE.NormalBlending,
        map: dotTexture,
      });
      const dust = new THREE.Points(dustGeometry, dustMaterial);
      scene.add(dust);

      // ---------- theme updates ----------
      const colorTargets: Array<{
        material:
          | import("three").LineBasicMaterial
          | import("three").MeshBasicMaterial
          | import("three").PointsMaterial
          | import("three").SpriteMaterial;
        opacityDark: number;
        opacityLight: number;
        color: "line" | "accent" | "brand";
      }> = [
        { material: edgeMaterial, opacityDark: 0.26, opacityLight: 0.2, color: "line" },
        { material: shellMaterial, opacityDark: 0.09, opacityLight: 0.09, color: "accent" },
        { material: ringMaterial, opacityDark: 0.32, opacityLight: 0.26, color: "accent" },
        { material: satelliteMaterial, opacityDark: 0.95, opacityLight: 0.9, color: "accent" },
        { material: hubMaterial, opacityDark: 0.9, opacityLight: 0.85, color: "accent" },
        { material: glowMaterial, opacityDark: 0.5, opacityLight: 0.16, color: "brand" },
        { material: coreGlowMaterial, opacityDark: 0.7, opacityLight: 0.28, color: "accent" },
        { material: haloMaterial, opacityDark: 0.22, opacityLight: 0.12, color: "accent" },
        { material: dustMaterial, opacityDark: 0.4, opacityLight: 0.2, color: "line" },
      ];

      function applyPalette() {
        palette = readColors();
        paintParticles();
        pointsMaterial.opacity = palette.dark ? 0.95 : 0.95;
        pointsMaterial.size = mobile ? 0.075 : 0.062;
        for (const target of colorTargets) {
          target.material.color.copy(palette[target.color]);
          target.material.opacity = palette.dark
            ? target.opacityDark
            : target.opacityLight;
          target.material.blending = palette.dark
            ? THREE.AdditiveBlending
            : THREE.NormalBlending;
          target.material.needsUpdate = true;
        }
        draw();
      }

      const themeObserver = new MutationObserver((mutations) => {
        if (mutations.some((m) => m.attributeName === "class")) {
          applyPalette();
        }
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });

      // ---------- pointer parallax ----------
      const pointer = { x: 0, y: 0 };
      const targetPointer = { x: 0, y: 0 };

      function onPointerMove(event: PointerEvent) {
        const rect = mount?.getBoundingClientRect();
        if (!rect) return;
        targetPointer.x =
          ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        targetPointer.y =
          ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      }
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      // ---------- rendering loop ----------
      let frameId = 0;
      let visible = true;
      let pageVisible = !document.hidden;
      let running = false;

      function draw(now = 0) {
        pointer.x += (targetPointer.x - pointer.x) * 0.06;
        pointer.y += (targetPointer.y - pointer.y) * 0.06;

        const t = now * 0.001;
        core.rotation.y = t * 0.12 + pointer.x * 0.22;
        core.rotation.x = Math.sin(t * 0.17) * 0.08 + pointer.y * 0.18;
        shell.rotation.y = -t * 0.05;
        shell.rotation.z = 0.3 + t * 0.03;
        dust.rotation.y = -t * 0.01;

        satelliteA.position.set(
          Math.cos(t * 0.5) * 2.48,
          Math.sin(t * 0.5) * 2.48,
          0,
        );
        satelliteB.position.set(
          0,
          Math.cos(t * 0.36 + 1.8) * 2.48,
          Math.sin(t * 0.36 + 1.8) * 2.48,
        );

        const pulse = 1 + Math.sin(t * 0.9) * 0.06;
        glow.scale.set(7.6 * pulse, 7.6 * pulse, 1);
        halo.scale.set(4.4 * (2 - pulse), 4.4 * (2 - pulse), 1);
        coreGlow.scale.set(2.6 * (2 - pulse), 2.6 * (2 - pulse), 1);
        coreGlowMaterial.opacity =
          (palette.dark ? 0.7 : 0.28) * (0.82 + (pulse - 1) * 1.6);
        points.rotation.y = -t * 0.035;

        renderer.render(scene, camera);
      }

      function loop() {
        if (!running) return;
        frameId = window.requestAnimationFrame(loop);
        draw(performance.now());
      }

      function updateRunning() {
        const shouldRun = !reduceMotion && visible && pageVisible;
        if (shouldRun && !running) {
          running = true;
          frameId = window.requestAnimationFrame(loop);
        } else if (!shouldRun && running) {
          running = false;
          window.cancelAnimationFrame(frameId);
        }
        if (!shouldRun) draw(performance.now());
      }

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          updateRunning();
        },
        { threshold: 0.05 },
      );
      intersectionObserver.observe(mount);

      function onVisibilityChange() {
        pageVisible = !document.hidden;
        updateRunning();
      }
      document.addEventListener("visibilitychange", onVisibilityChange);

      function onReduceMotionChange(event: MediaQueryListEvent) {
        reduceMotion = event.matches;
        updateRunning();
      }
      reduceMotionQuery.addEventListener("change", onReduceMotionChange);

      const resizeObserver = new ResizeObserver(() => {
        if (!mount) return;
        const nextWidth = mount.clientWidth || width;
        const nextHeight = mount.clientHeight || height;
        renderer.setSize(nextWidth, nextHeight, false);
        camera.aspect = nextWidth / Math.max(1, nextHeight);
        camera.updateProjectionMatrix();
        if (!running) draw(performance.now());
      });
      resizeObserver.observe(mount);

      draw(performance.now());
      updateRunning();

      cleanup = () => {
        running = false;
        window.cancelAnimationFrame(frameId);
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        reduceMotionQuery.removeEventListener("change", onReduceMotionChange);
        intersectionObserver.disconnect();
        resizeObserver.disconnect();
        themeObserver.disconnect();
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.LineSegments || object instanceof THREE.Sprite) {
            object.geometry?.dispose?.();
            const material = object.material;
            if (Array.isArray(material)) material.forEach((m) => m.dispose());
            else material?.dispose?.();
          }
        });
        dotTexture.dispose();
        glowTexture.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }

    boot();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [tone]);

  return (
    <div
      ref={mountRef}
      className={cn("relative h-full w-full", className)}
      aria-hidden="true"
    />
  );
}
