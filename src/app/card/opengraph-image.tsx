import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";

export const alt =
  "Aamakya Technologies — Digital Business Card | Muskan Kapri & Aman Yadav";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function CardOpenGraphImage() {
  let logoDataUrl = "";
  try {
    const logoBuffer = await readFile(
      path.join(process.cwd(), "public", "images", "logo-full.jpg")
    );
    logoDataUrl = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;
  } catch {
    logoDataUrl = "";
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          backgroundColor: "#EDE6D6",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top olive-forest backdrop matching /card */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "285px",
            background:
              "linear-gradient(135deg, #243D27 0%, #3A5337 55%, #7C8664 100%)",
            display: "flex",
          }}
        />

        {/* Subtle golden hairline below banner */}
        <div
          style={{
            position: "absolute",
            top: "285px",
            left: 0,
            right: 0,
            height: "3px",
            backgroundColor: "#D9AD45",
            display: "flex",
          }}
        />

        {/* Main Centered Digital Card Frame */}
        <div
          style={{
            position: "relative",
            width: "860px",
            borderRadius: "36px",
            backgroundColor: "#F7F3EA",
            border: "2px solid #D4CCC0",
            boxShadow: "0 28px 80px rgba(20, 38, 26, 0.25)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Curved Dark Green Card Header */}
          <div
            style={{
              backgroundColor: "#243D27",
              padding: "30px 44px 34px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              borderBottomLeftRadius: "42px",
              borderBottomRightRadius: "42px",
            }}
          >
            {logoDataUrl ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "14px",
                  overflow: "hidden",
                  marginBottom: "18px",
                  border: "1px solid rgba(255,255,255,0.16)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoDataUrl}
                  alt="Aamakya Technologies"
                  width={236}
                  height={66}
                  style={{ objectFit: "cover" }}
                />
              </div>
            ) : (
              <div
                style={{
                  fontSize: "34px",
                  fontWeight: 800,
                  color: "#F3EBDD",
                  letterSpacing: "0.08em",
                  marginBottom: "14px",
                }}
              >
                AAMAKYA
              </div>
            )}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "6px",
              }}
            >
              <div
                style={{
                  width: "28px",
                  height: "1.5px",
                  backgroundColor: "rgba(226, 189, 112, 0.75)",
                  display: "flex",
                }}
              />
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#E2BD70",
                  letterSpacing: "0.24em",
                }}
              >
                FOUNDERS
              </span>
              <div
                style={{
                  width: "28px",
                  height: "1.5px",
                  backgroundColor: "rgba(226, 189, 112, 0.75)",
                  display: "flex",
                }}
              />
            </div>

            <div
              style={{
                fontSize: "30px",
                fontWeight: 700,
                color: "#F3EBDD",
                letterSpacing: "-0.01em",
              }}
            >
              Muskan Kapri &amp; Aman Yadav
            </div>
            <div
              style={{
                fontSize: "15px",
                color: "rgba(232, 224, 201, 0.85)",
                marginTop: "4px",
              }}
            >
              Aamakya Technologies &bull; IT &amp; Digital Solutions
            </div>
          </div>

          {/* Card Body */}
          <div
            style={{
              padding: "30px 44px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "#4E5E52",
                letterSpacing: "0.2em",
                marginBottom: "8px",
              }}
            >
              TECHNOLOGY THAT MOVES BUSINESSES FORWARD
            </div>
            <div
              style={{
                fontSize: "34px",
                fontWeight: 800,
                color: "#142219",
                lineHeight: 1.18,
                letterSpacing: "-0.02em",
                marginBottom: "22px",
              }}
            >
              Building Digital Experiences That Drive Growth.
            </div>

            {/* Contact Badges Row */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              {[
                { label: "+91 99208 94980", bg: "#E7F0FD", border: "#B7D2FA", fg: "#124CA0" },
                { label: "aamakyatechnologies@gmail.com", bg: "#FFFFFF", border: "#DDD5C5", fg: "#1F3A26" },
                { label: "www.aamakya.com", bg: "#E7F0EA", border: "#B9D4C2", fg: "#1B4332" },
                { label: "@aamakya", bg: "#FCEAF2", border: "#F3C3D9", fg: "#A01D5A" },
              ].map((chip) => (
                <div
                  key={chip.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    backgroundColor: chip.bg,
                    border: `1.5px solid ${chip.border}`,
                    color: chip.fg,
                    fontSize: "14px",
                    fontWeight: 700,
                  }}
                >
                  {chip.label}
                </div>
              ))}
            </div>

            {/* Services Pill Strip */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "9px 22px",
                borderRadius: "14px",
                backgroundColor: "#EFEAE0",
                border: "1px solid #DCD4C4",
                color: "#243D27",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              Web &amp; App Development &nbsp;&bull;&nbsp; E-Commerce &nbsp;&bull;&nbsp; Custom Software &amp; ERP &nbsp;&bull;&nbsp; UI/UX &amp; SEO
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
