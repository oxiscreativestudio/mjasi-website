import { ImageResponse } from "next/og"
import { SITE_CONFIG } from "@/lib/constants"

export const runtime = "edge"
export const alt = "Malawi Journal of Applied Sciences and Innovation"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
    return new ImageResponse(
        <div
            style={{
                background: "#25215d",
                color: "white",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                justifyContent: "center",
                padding: "80px",
                width: "100%",
            }}
        >
            <div style={{ color: "#edd899", fontSize: 28, letterSpacing: 5 }}>MUBAS</div>
            <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, marginTop: 24 }}>
                Malawi Journal of Applied Sciences and Innovation
            </div>
            <div style={{ color: "#b9d9ec", fontSize: 32, marginTop: 28 }}>
                Peer-reviewed, open-access research in applied sciences and innovation
            </div>
            <div style={{ color: "#edd899", fontSize: 22, marginTop: 32 }}>
                {SITE_CONFIG.PUBLISHER_STATEMENT}
            </div>
        </div>,
        size,
    )
}
