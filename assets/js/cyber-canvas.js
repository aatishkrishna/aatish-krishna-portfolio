/**
 * ============================================================================
 * Cyber Canvas Animation Engine — Premium Cybersecurity Network Visualizer
 * ============================================================================
 * Implements:
 * - Animated digital network topology with glowing nodes
 * - Dynamic interconnect lines with distance-weighted opacity
 * - Moving data stream packet pulses traveling along connections
 * - Subtle floating cyber particles & ambient background grid
 * - Digital scanning radar detection effect that flares nodes as it sweeps
 * - Interactive cursor proximity connections
 * - High performance: pause on tab blur, frame delta capping, reduced-motion check
 */
(function () {
  "use strict";

  const PRIMARY_ACCENT = "#39FF14"; // Fluorescent Neon Green
  const SECONDARY_ACCENT = "#00FF9C"; // Cyber Mint Green

  function initCyberCanvas() {
    const canvas = document.getElementById("cyberCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    // Simulation entities
    let nodes = [];
    let packets = [];
    let particles = [];
    let animationFrameId = null;
    let lastTime = 0;

    // Digital scanner state
    let scanY = -50;
    const scanSpeed = 75; // pixels per second

    // Mouse proximity
    const mouse = {
      x: -1000,
      y: -1000,
      radius: 160,
      active: false
    };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initEntities();
      if (prefersReducedMotion) {
        renderStatic();
      }
    }

    function initEntities() {
      // Determine node density based on viewport size
      const isMobile = width < 768;
      const nodeCount = isMobile ? Math.floor(width / 34) : Math.floor(width / 26);
      const particleCount = isMobile ? 18 : 36;

      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.5),
          vy: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.5),
          radius: Math.random() * 1.5 + 1.2,
          baseRadius: Math.random() * 1.5 + 1.2,
          color: Math.random() > 0.3 ? PRIMARY_ACCENT : SECONDARY_ACCENT,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.03 + 0.015,
          scannedFlare: 0
        });
      }

      // Micro background particles
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vy: -(Math.random() * 0.4 + 0.15),
          size: Math.random() * 1.6 + 0.6,
          alpha: Math.random() * 0.4 + 0.1,
          flicker: Math.random() * Math.PI * 2
        });
      }

      // Packets pool
      packets = [];
      const packetCount = isMobile ? 6 : 14;
      for (let i = 0; i < packetCount; i++) {
        spawnPacket();
      }
    }

    function spawnPacket() {
      if (nodes.length < 2) return;
      const sourceIdx = Math.floor(Math.random() * nodes.length);
      // Find candidate neighbors
      const candidates = [];
      const src = nodes[sourceIdx];
      const maxDist = width < 768 ? 100 : 150;

      for (let i = 0; i < nodes.length; i++) {
        if (i === sourceIdx) continue;
        const target = nodes[i];
        const dx = target.x - src.x;
        const dy = target.y - src.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist && dist > 15) {
          candidates.push(i);
        }
      }

      if (candidates.length > 0) {
        const targetIdx = candidates[Math.floor(Math.random() * candidates.length)];
        packets.push({
          sourceIdx,
          targetIdx,
          progress: 0,
          speed: Math.random() * 0.012 + 0.008,
          color: Math.random() > 0.4 ? PRIMARY_ACCENT : SECONDARY_ACCENT
        });
      }
    }

    function drawGrid() {
      const gridSize = 56;
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = "rgba(57, 255, 20, 0.02)";

      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    }

    function drawBackgroundParticles(delta) {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy * (delta * 60);
        p.flicker += 0.04;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        const currentAlpha = Math.max(0.04, p.alpha + Math.sin(p.flicker) * 0.1);
        ctx.fillStyle = "rgba(57, 255, 20, " + currentAlpha.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function updateAndDrawNetwork(delta) {
      const maxDistance = width < 768 ? 95 : 145;
      const maxDistSq = maxDistance * maxDistance;

      // Update scan line position
      scanY += scanSpeed * delta;
      if (scanY > height + 100) {
        scanY = -60;
      }

      // Draw faint scan sweep gradient
      const scanGradient = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30);
      scanGradient.addColorStop(0, "rgba(57, 255, 20, 0)");
      scanGradient.addColorStop(0.5, "rgba(57, 255, 20, 0.028)");
      scanGradient.addColorStop(1, "rgba(57, 255, 20, 0)");
      ctx.fillStyle = scanGradient;
      ctx.fillRect(0, scanY - 30, width, 60);

      // 1. Update nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.x += node.vx * (delta * 60);
        node.y += node.vy * (delta * 60);
        node.pulse += node.pulseSpeed;

        // Bounce gently at screen edges
        if (node.x < 10) {
          node.x = 10;
          node.vx *= -1;
        } else if (node.x > width - 10) {
          node.x = width - 10;
          node.vx *= -1;
        }

        if (node.y < 10) {
          node.y = 10;
          node.vy *= -1;
        } else if (node.y > height - 10) {
          node.y = height - 10;
          node.vy *= -1;
        }

        // Radar scanner detection effect
        const distFromScan = Math.abs(node.y - scanY);
        if (distFromScan < 25) {
          node.scannedFlare = Math.max(node.scannedFlare, 1 - distFromScan / 25);
        } else if (node.scannedFlare > 0) {
          node.scannedFlare = Math.max(0, node.scannedFlare - delta * 1.5);
        }

        // Interactive mouse repulsion/reaction
        if (mouse.active) {
          const mdx = node.x - mouse.x;
          const mdy = node.y - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < mouse.radius && mdist > 0) {
            const force = (1 - mdist / mouse.radius) * 0.8;
            node.x += (mdx / mdist) * force;
            node.y += (mdy / mdist) * force;
          }
        }
      }

      // 2. Draw connections between nodes
      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = nodeB.x - nodeA.x;
          const dy = nodeB.y - nodeA.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxDistance) * 0.16;
            ctx.strokeStyle = "rgba(57, 255, 20, " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.stroke();
          }
        }

        // Connect to mouse if active
        if (mouse.active) {
          const mdx = nodeA.x - mouse.x;
          const mdy = nodeA.y - mouse.y;
          const mdistSq = mdx * mdx + mdy * mdy;
          if (mdistSq < mouse.radius * mouse.radius) {
            const mdist = Math.sqrt(mdistSq);
            const malpha = (1 - mdist / mouse.radius) * 0.28;
            ctx.strokeStyle = "rgba(0, 255, 156, " + malpha.toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(nodeA.x, nodeA.y);
            ctx.stroke();
          }
        }
      }

      // 3. Update & draw moving data packets
      for (let k = packets.length - 1; k >= 0; k--) {
        const p = packets[k];
        p.progress += p.speed * (delta * 60);

        if (p.progress >= 1) {
          packets.splice(k, 1);
          spawnPacket();
          continue;
        }

        const srcNode = nodes[p.sourceIdx];
        const tgtNode = nodes[p.targetIdx];
        if (!srcNode || !tgtNode) {
          packets.splice(k, 1);
          spawnPacket();
          continue;
        }

        const currX = srcNode.x + (tgtNode.x - srcNode.x) * p.progress;
        const currY = srcNode.y + (tgtNode.y - srcNode.y) * p.progress;

        // Packet glow dot
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(currX, currY, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }

      // Maintain active packets count
      while (packets.length < (width < 768 ? 6 : 14)) {
        spawnPacket();
      }

      // 4. Draw nodes with glowing halos
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const pulseRatio = (Math.sin(node.pulse) + 1) * 0.5;
        const currentRadius = node.baseRadius + pulseRatio * 0.6 + node.scannedFlare * 1.5;

        // Glowing node halo
        const haloAlpha = 0.15 + pulseRatio * 0.15 + node.scannedFlare * 0.4;
        ctx.fillStyle = node.color === PRIMARY_ACCENT
          ? "rgba(57, 255, 20, " + haloAlpha.toFixed(3) + ")"
          : "rgba(0, 255, 156, " + haloAlpha.toFixed(3) + ")";

        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius * 2.4, 0, Math.PI * 2);
        ctx.fill();

        // Node center core
        ctx.fillStyle = node.scannedFlare > 0.4 ? "#ffffff" : node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 6 + node.scannedFlare * 10;
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }
    }

    function renderStatic() {
      ctx.clearRect(0, 0, width, height);
      drawGrid();
      // Render static topology without animation loop
      const maxDistance = width < 768 ? 95 : 145;
      const maxDistSq = maxDistance * maxDistance;

      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = nodeB.x - nodeA.x;
          const dy = nodeB.y - nodeA.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxDistance) * 0.14;
            ctx.strokeStyle = "rgba(57, 255, 20, " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.baseRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(now) {
      if (!lastTime) lastTime = now;
      const rawDelta = (now - lastTime) / 1000;
      lastTime = now;
      // Cap delta to prevent sudden jump after tab sleep
      const delta = Math.min(rawDelta, 0.08);

      ctx.clearRect(0, 0, width, height);

      drawGrid();
      drawBackgroundParticles(delta);
      updateAndDrawNetwork(delta);

      animationFrameId = requestAnimationFrame(loop);
    }

    // Mouse & Touch Interaction
    function onMouseMove(e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }

    function onMouseLeave() {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave, { passive: true });

    window.addEventListener("touchstart", (e) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.active = true;
      }
    }, { passive: true });

    window.addEventListener("touchmove", (e) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    }, { passive: true });

    window.addEventListener("touchend", () => {
      mouse.active = false;
    }, { passive: true });

    // Handle tab visibility to pause animation and conserve CPU/battery
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else {
        if (!prefersReducedMotion && !animationFrameId) {
          lastTime = performance.now();
          animationFrameId = requestAnimationFrame(loop);
        }
      }
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }, { passive: true });

    resize();

    if (!prefersReducedMotion) {
      lastTime = performance.now();
      animationFrameId = requestAnimationFrame(loop);
    }
  }

  // Initialize once DOM is parsed
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCyberCanvas);
  } else {
    initCyberCanvas();
  }
})();
