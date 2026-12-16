import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { verifyAdmin } from "@/lib/auth";
import { verifyTrustedOrigin } from "@/lib/csrf";

export async function POST(req: NextRequest) {
  try {
    if (!verifyTrustedOrigin(req)) {
      return NextResponse.json({ error: "Forbidden: Untrusted origin" }, { status: 403 });
    }

    // 1. Verify admin session cryptographically
    const isVerifiedAdmin = await verifyAdmin(req);
    if (!isVerifiedAdmin) {
      return NextResponse.json({ error: "Unauthorized: Please log into the Admin Panel to upload files." }, { status: 401 });
    }

    // 2. Parse FormData
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided in request." }, { status: 400 });
    }

    // 3. File type check (MIME and Extension — explicitly block SVG to prevent stored XSS)
    const fileExt = path.extname(file.name).toLowerCase();
    const mimeTypeLower = (file.type || "").toLowerCase();
    if (fileExt === ".svg" || mimeTypeLower.includes("svg")) {
      return NextResponse.json({
        error: "SVG uploads are not permitted. Only JPEG, PNG, WEBP, GIF, BMP, AVIF, and HEIC images are allowed."
      }, { status: 400 });
    }

    const validExts = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".avif", ".heic"];
    const isImageMime = mimeTypeLower ? mimeTypeLower.startsWith("image/") : false;
    const isValidExt = validExts.includes(fileExt);

    if (!isImageMime && !isValidExt) {
      return NextResponse.json({ 
        error: `Invalid file format (${file.type || fileExt}). Only JPEG, PNG, WEBP, GIF, BMP, AVIF, and HEIC images are allowed.`
      }, { status: 400 });
    }

    // 4. Maximum 15MB file size limit
    if (file.size > 15 * 1024 * 1024) {
      return NextResponse.json({ error: "File size exceeds 15MB limit." }, { status: 400 });
    }

    // 5. Read file bytes
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 6. Try local disk write first (for local dev servers)
    // On Vercel / Serverless (/var/task), the filesystem is read-only.
    // Fall back seamlessly to Base64 Data URL encoding!
    try {
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }

      const ext = fileExt || ".png";
      const baseName = path.basename(file.name, fileExt).replace(/[^a-zA-Z0-9_-]/g, "_");
      const filename = `vehicle_${Date.now()}_${baseName}${ext}`;
      const filePath = path.join(uploadsDir, filename);

      fs.writeFileSync(filePath, buffer);
      const publicUrl = `/uploads/${filename}`;

      return NextResponse.json({ url: publicUrl, filename, size: file.size }, { status: 201 });
    } catch (fsErr) {
      console.warn("Serverless read-only environment detected (/var/task), switching to Base64 Data URL storage.");
      const mimeType = file.type || "image/png";
      const base64String = buffer.toString("base64");
      const dataUrl = `data:${mimeType};base64,${base64String}`;

      return NextResponse.json({ url: dataUrl, filename: file.name, size: file.size }, { status: 201 });
    }
  } catch (error: any) {
    console.error("POST /api/admin/upload server error:", error);
    return NextResponse.json({ 
      error: error?.message || "Server encountered an error while processing image upload." 
    }, { status: 500 });
  }
}
