import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Ambrina Zahara of AmbrinaCaptures with a cinema camera. Preserving how it felt. Phoenix sports videographer, editor and photographer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Literal paths, so only these four files are bundled with the image route.
const portraitFile = readFile(join(process.cwd(), "public/media/founder-portrait.jpg"));
const archivoFile = readFile(join(process.cwd(), "src/assets/og-fonts/archivo-expanded-800.ttf"));
const serifFile = readFile(join(process.cwd(), "src/assets/og-fonts/instrument-serif-italic.ttf"));
const geistFile = readFile(join(process.cwd(), "src/assets/og-fonts/geist-500.ttf"));

/** The card people see when the site is shared in a message or post. */
export default async function OpengraphImage() {
  const [portrait, archivo, serif, geist] = await Promise.all([portraitFile, archivoFile, serifFile, geistFile]);
  const photo = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0c0c0c", color: "#f2efe8", fontFamily: "Geist" }}>
        {/* Portrait on the right, fading into the dark like the home page opening. */}
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={photo} width={473} height={630} style={{ position: "absolute", right: 0, top: 0, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 473,
            height: 630,
            backgroundImage: "linear-gradient(90deg, rgb(12,12,12) 0%, rgba(12,12,12,0.85) 12%, rgba(12,12,12,0.4) 32%, rgba(12,12,12,0) 58%), linear-gradient(0deg, rgba(12,12,12,0.55) 0%, rgba(12,12,12,0) 30%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 820 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontFamily: "Archivo", letterSpacing: -0.5 }}>
            AmbrinaCaptures
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 15, letterSpacing: 2.2, textTransform: "uppercase", marginBottom: 26 }}>
              <div style={{ width: 11, height: 11, borderRadius: 6, background: "#d7261e" }} />
              Phoenix sports videographer, editor and photographer
            </div>
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Archivo", fontSize: 92, lineHeight: 0.98, letterSpacing: -2 }}>
              <span>Preserving</span>
              <span style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
                how it <span style={{ fontFamily: "Instrument Serif", fontSize: 104, letterSpacing: 0 }}>felt.</span>
              </span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#a5a59f" }}>ambrinacaptures.com · Woman-owned production company</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: archivo, weight: 800, style: "normal" },
        { name: "Instrument Serif", data: serif, weight: 400, style: "italic" },
        { name: "Geist", data: geist, weight: 500, style: "normal" },
      ],
    },
  );
}
