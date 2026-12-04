import { NextResponse } from "next/server";


export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Uploads are disabled in production." },
      { status: 404 }
    );
  }

  try {
    const jwt = process.env.PINATA_JWT;
    if (!jwt) {
      return NextResponse.json({ error: "Missing PINATA_JWT" }, { status: 500 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing file" }, { status: 400 });
    }

    const pinataForm = new FormData();
    pinataForm.append("file", file, file.name);

    const response = await fetch("https://uploads.pinata.cloud/v3/files", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt}` },
      body: pinataForm,
    });

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: "Pinata upload failed", details: result },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      cid: result.data?.cid,
      name: result.data?.name,
    });
  } catch (error) {
    console.error("Pinata upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
