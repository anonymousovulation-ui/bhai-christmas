// Fetched when asked for: a short film of the tree.
import { A, api, possessive, play } from "./app.js";
import { h, btn, sheet, dismiss, toast, download, busy, PREVIEW } from "./ui.js";
import { pitch } from "./keep.js";
const KIND = () => ["video/mp4;codecs=avc1.42E01E", "video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((t) => MediaRecorder.isTypeSupported(t));
export async function film() {
  const S = A.stage,
    SEC = 6,
    W = 720,
    H = 1280,
    kind = KIND();
  await dismiss();
  await document.fonts.load('64px "Rozha One"');
  const c = document.createElement("canvas"),
    x = c.getContext("2d", { alpha: false }),
    name = A.view === "tree" ? `${possessive(A.tree.display_name)} tree` : "Merry Christmas",
    link = location.host + (A.view === "tree" ? "/t/" + A.tree.slug : "");
  c.width = W;
  c.height = H;
  const shade = x.createLinearGradient(0, H * 0.74, 0, H);
  shade.addColorStop(0, "#0c163600");
  shade.addColorStop(1, "#0c1636dd");
  const paint = () => {
    const v = S.r.domElement,
      k = Math.max(W / v.width, H / v.height);
    x.drawImage(v, (W - v.width * k) / 2, (H - v.height * k) / 2, v.width * k, v.height * k);
    x.fillStyle = shade;
    x.fillRect(0, H * 0.74, W, H * 0.26);
    x.textAlign = "center";
    x.fillStyle = "#fff";
    x.font = '400 62px "Rozha One", serif';
    x.fillText(name, W / 2, H - 118, W - 60);
    x.font = "500 27px Anek, sans-serif";
    x.fillText(link, W / 2, H - 66, W - 60);
  };
  const rec = new MediaRecorder(c.captureStream(30), { mimeType: kind, videoBitsPerSecond: 5e6 }),
    bits = [];
  rec.ondataavailable = (e) => e.data.size && bits.push(e.data);
  const ended = new Promise((r) => (rec.onstop = r));
  let off = false;
  const left = h("b", {}, String(SEC)),
    bar = h("div", { cls: "filming", role: "status" }, h("i"), "Filming ", left, btn("mini", "Stop", () => ((off = true), rec.state !== "inactive" && rec.stop())));
  document.body.classList.add("quiet", "onfilm");
  document.body.append(bar);
  const from = S.tTh,
    t0 = performance.now(),
    ins = { ...S.tIns };
  S.inset({ t: 40, b: 110, r: 0 });
  S.lastTouch = 1e9; // it turns by our clock, not its own
  play("tap");
  // Copied straight after each frame is drawn, while the picture is still there to copy.
  S.onframe = () => {
    const t = (performance.now() - t0) / 1000;
    S.tTh = from + (t / SEC) * Math.PI * 2;
    left.textContent = Math.max(0, Math.ceil(SEC - t));
    paint();
    if (t >= SEC && rec.state !== "inactive") rec.stop();
  };
  const hide = () => document.hidden && rec.state !== "inactive" && ((off = true), rec.stop());
  document.addEventListener("visibilitychange", hide);
  rec.start(500);
  await ended;
  document.removeEventListener("visibilitychange", hide);
  S.onframe = null;
  S.lastTouch = S.time || 0;
  S.tTh = S.th = from + ((S.th - from) % (Math.PI * 2));
  S.inset(ins);
  document.body.classList.remove("quiet", "onfilm");
  bar.remove();
  if (off) return toast("Filming stopped");
  const type = kind.split(";")[0],
    file = new File(bits, `bhai-tree.${type.split("/")[1]}`, { type }),
    src = URL.createObjectURL(file),
    can = !PREVIEW && navigator.canShare?.({ files: [file] });
  api.track("story", A.tree?.slug);
  sheet({
    title: "Your film",
    onclose: () => setTimeout(() => URL.revokeObjectURL(src), 60000),
    body: [
      h("video", { cls: "film", src, controls: true, loop: true, autoplay: true, muted: true, playsinline: true }),
      can &&
        btn("cta wide", "Share it", (e) =>
          busy(e.currentTarget, () => navigator.share({ files: [file], text: pitch() + "\nhttps://" + link }).catch(() => {}))
        , "share"),
      btn(can ? "alt wide" : "cta wide", "Save it", () => (download(file, file.name), toast("Saved to your downloads")), "save")
    ]
  });
}
export const canFilm = () => !!(A.stage && window.MediaRecorder && HTMLCanvasElement.prototype.captureStream && KIND());
