// Utility to export the selected signal as a high-quality 1080x1920 Instagram/Telegram Story Image.
// Hand-crafted Canvas drawing with ambient glow gradients, cyber structures, and shaped Persian text layout.

import { Signal } from "../data/signals";

export function exportSignalToStoryCanvas(
  signal: Signal,
  elementId: string,
  selectedMonthName?: string,
  weeklyAffirmationText?: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Unable to get 2D context");
      }

      // 1. Background deep cosmic gradient
      const bgGlow = signal.glowColor.replace("0.4", "0.95");
      
      const grad = ctx.createRadialGradient(540, 960, 50, 540, 960, 1100);
      grad.addColorStop(0, "#0e1326");
      grad.addColorStop(0.3, "#080a14");
      grad.addColorStop(1, "#04050a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 1920);

      // Inner subtle color nebula
      const nebulaGrad = ctx.createRadialGradient(540, 900, 10, 540, 900, 450);
      nebulaGrad.addColorStop(0, bgGlow.replace("0.95", "0.25"));
      nebulaGrad.addColorStop(1, "transparent");
      ctx.fillStyle = nebulaGrad;
      ctx.beginPath();
      ctx.arc(540, 900, 450, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw Cyber Bento Border/Frame
      ctx.strokeStyle = "rgba(168, 85, 247, 0.15)";
      ctx.lineWidth = 4;
      ctx.strokeRect(60, 60, 960, 1800);

      ctx.strokeStyle = "rgba(59, 130, 246, 0.25)";
      ctx.lineWidth = 1;
      ctx.strokeRect(55, 55, 970, 1810);

      // Cyber corners
      const cornerLength = 40;
      ctx.strokeStyle = signal.glowColor.replace("0.4", "0.9");
      ctx.lineWidth = 6;
      
      // Top-Left corner
      ctx.beginPath();
      ctx.moveTo(60 + cornerLength, 60); ctx.lineTo(60, 60); ctx.lineTo(60, 60 + cornerLength);
      ctx.stroke();

      // Top-Right corner
      ctx.beginPath();
      ctx.moveTo(1020 - cornerLength, 60); ctx.lineTo(1020, 60); ctx.lineTo(1020, 60 + cornerLength);
      ctx.stroke();

      // Bottom-Left corner
      ctx.beginPath();
      ctx.moveTo(60 + cornerLength, 1860); ctx.lineTo(60, 1860); ctx.lineTo(60, 1860 - cornerLength);
      ctx.stroke();

      // Bottom-Right corner
      ctx.beginPath();
      ctx.moveTo(1020 - cornerLength, 1860); ctx.lineTo(1020, 1860); ctx.lineTo(1020, 1860 - cornerLength);
      ctx.stroke();

      // 3. App Title / Logo at top
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.font = "bold 24px 'Space Grotesk', system-ui";
      ctx.textAlign = "center";
      ctx.fillText("YOUR DAILY SIGNAL", 540, 130);

      ctx.fillStyle = "rgba(168, 85, 247, 0.5)";
      ctx.font = "bold 20px 'Space Grotesk', system-ui";
      ctx.fillText("📡   ●   S I G N A L   R E C E I V E D", 540, 175);

      // Add calibrated month notice
      if (selectedMonthName) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
        ctx.font = "medium 22px 'Vazirmatn', sans-serif";
        ctx.direction = "rtl";
        ctx.fillText(`کالیبراسیون اخترشناسی: متولدین ماه بی‌نظیر ${selectedMonthName}`, 540, 215);
      }

      // Line separating header
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(100, 240);
      ctx.lineTo(980, 240);
      ctx.stroke();

      // 4. Signal Core: Category badge
      const badgeY = 320;
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.beginPath();
      ctx.roundRect(540 - 200, badgeY - 40, 400, 64, 32);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
      ctx.stroke();

      ctx.fillStyle = signal.glowColor.replace("0.4", "1");
      ctx.font = "bold 26px 'Vazirmatn', sans-serif";
      ctx.fillText(signal.category, 540, badgeY + 2);

      // Signal Title
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 56px 'Vazirmatn', sans-serif";
      ctx.direction = "rtl";
      ctx.fillText(signal.title, 540, 480);

      // Little divider glow
      const titleGrad = ctx.createLinearGradient(300, 520, 780, 520);
      titleGrad.addColorStop(0, "transparent");
      titleGrad.addColorStop(0.5, signal.glowColor.replace("0.4", "1"));
      titleGrad.addColorStop(1, "transparent");
      ctx.fillStyle = titleGrad;
      ctx.fillRect(300, 515, 480, 4);

      // 5. Draw the text paragraph (Persian text alignment)
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.font = "34px 'Vazirmatn', sans-serif";
      ctx.textAlign = "right"; // Persian RTL
      ctx.direction = "rtl";
      
      const textX = 920; // Start drawing from right of the frame (960 padding is 60...1020, so 920 is safe RTL starting point)
      let currentY = 620;
      const maxWidth = 800;
      const lineHeight = 58;

      // Wrap and draw function for Persian text
      const wrapPersianText = (text: string) => {
        const words = text.split(" ");
        let line = "";
        const lines: string[] = [];

        for (let n = 0; n < words.length; n++) {
          const testLine = line + (line === "" ? "" : " ") + words[n];
          ctx.font = "34px 'Vazirmatn', sans-serif";
          const metrics = ctx.measureText(testLine);
          const testWidth = metrics.width;
          if (testWidth > maxWidth && n > 0) {
            lines.push(line);
            line = words[n];
          } else {
            line = testLine;
          }
        }
        lines.push(line);
        return lines;
      };

      // Draw paragraph 1
      if (signal.paragraphs[0]) {
        const lines1 = wrapPersianText(signal.paragraphs[0]);
        lines1.forEach(l => {
          ctx.fillText(l, textX, currentY);
          currentY += lineHeight;
        });
      }

      currentY += 45; // Space between paragraphs

      // Draw paragraph 2
      if (signal.paragraphs[1]) {
        const lines2 = wrapPersianText(signal.paragraphs[1]);
        lines2.forEach(l => {
          ctx.fillText(l, textX, currentY);
          currentY += lineHeight;
        });
      }

      // Draw Weekly Mindset Anchor glassmorphic block in story
      if (weeklyAffirmationText) {
        const affirmationY = Math.max(currentY + 60, 1140);
        
        ctx.fillStyle = "rgba(168, 85, 247, 0.05)";
        ctx.beginPath();
        ctx.roundRect(100, affirmationY, 880, 160, 24);
        ctx.fill();
        ctx.strokeStyle = "rgba(168, 85, 247, 0.2)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = signal.glowColor.replace("0.4", "1");
        ctx.font = "bold 24px 'Vazirmatn', sans-serif";
        ctx.textAlign = "right";
        ctx.direction = "rtl";
        ctx.fillText("⚓ لنگر ذهنی تو برای این هفته:", 940, affirmationY + 50);

        ctx.fillStyle = "#ffffff";
        ctx.font = "medium 28px 'Vazirmatn', sans-serif";
        // Simple wrap for weekly affirmation if too long
        const words = weeklyAffirmationText.split(" ");
        let line = "";
        let lineY = affirmationY + 105;
        for (let i = 0; i < words.length; i++) {
          const test = line + (line === "" ? "" : " ") + words[i];
          const width = ctx.measureText(test).width;
          if (width > 800 && i > 0) {
            ctx.fillText(line, 940, lineY);
            line = words[i];
            lineY += 42;
          } else {
            line = test;
          }
        }
        ctx.fillText(line, 940, lineY);
      }

      // 6. Draw Waveform Graphics (dynamic decorative element)
      const graphY = 1420;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 1;
      // Grid lines background for telemetry
      for (let i = 0; i <= 10; i++) {
        const lineX = 140 + i * 80;
        ctx.beginPath();
        ctx.moveTo(lineX, graphY - 100);
        ctx.lineTo(lineX, graphY + 100);
        ctx.stroke();
      }

      // Draw Sine Wave
      ctx.strokeStyle = signal.glowColor.replace("0.4", "0.8");
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let x = 140; x <= 940; x++) {
        const angle = (x - 140) * 0.025;
        // Frequency amplitude changes based on cosmic frequency
        const amp = 45 * Math.sin(angle * 1.5) * Math.cos(angle * 0.3);
        const y = graphY + amp;
        if (x === 140) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Cyber dots on the waveform
      ctx.fillStyle = signal.glowColor.replace("0.4", "1");
      const dotX = [280, 540, 800];
      dotX.forEach(dx => {
        const angle = (dx - 140) * 0.025;
        const dy = graphY + 45 * Math.sin(angle * 1.5) * Math.cos(angle * 0.3);
        ctx.beginPath();
        ctx.arc(dx, dy, 7, 0, Math.PI * 2);
        ctx.fill();
      });

      // 7. Draw telemetry credentials
      ctx.textAlign = "center";
      ctx.direction = "ltr";
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.font = "bold 20px 'JetBrains Mono', monospace";
      ctx.fillText(`FREQ: ${signal.attributes.cosmicFrequency} | RESONANCE: ${signal.attributes.resonanceType.toUpperCase()} | SYNC: ${signal.attributes.synchronicity}`, 540, 1620);

      // 8. Footer alignment and copyright Farsi equivalent
      ctx.font = "medium 24px 'Vazirmatn', sans-serif";
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      ctx.fillText("سیگنال امروز تو ● Your Daily Signal", 540, 1720);

      ctx.font = "italic 20px 'Space Grotesk', system-ui";
      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      ctx.fillText("Scan to join the vibe resonance", 540, 1765);

      // Convert to Base64 image
      const dataUrl = canvas.toDataURL("image/png");
      resolve(dataUrl);
    } catch (err) {
      reject(err);
    }
  });
}
