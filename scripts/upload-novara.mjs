import fs from "node:fs/promises";
import path from "node:path";

const API = "http://localhost:3000/api/pinata/upload";
const IMAGE_DIR = "public/nft";
const OUTPUT = "data/novara-ipfs.json";

const firstImageCID =
  "bafybeigaar4k6vp3ywps5sknemspdaqwzhlo3cmcu3auostksfjv6maime";

const files = [
  "001-emerald-king.webp",
  "002-neon-rider.webp",
  "003-purple-hacker.webp",
  "004-cyber-soldier.webp",
  "005-street-master.webp",
  "006-neon-explorer.webp",
  "007-shadow-ninja.webp",
  "008-ant-explorer.webp",
  "009-straw-hat.webp",
  "010-royal-guardian.webp",
];

async function upload(buffer, filename, type) {
  const form = new FormData();
  form.append("file", new Blob([buffer], { type }), filename);

  const response = await fetch(API, {
    method: "POST",
    body: form,
  });

  const result = await response.json();

  if (!response.ok || !result.cid) {
    throw new Error(`${filename}: ${JSON.stringify(result)}`);
  }

  return result.cid;
}

async function main() {
  const records = [];

  for (let i = 0; i < files.length; i++) {
    const filename = files[i];
    const number = String(i + 1).padStart(3, "0");
    const title = filename
      .replace(/^\d+-/, "")
      .replace(/\.webp$/, "")
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    const imagePath = path.join(IMAGE_DIR, filename);
    const imageBuffer = await fs.readFile(imagePath);

    console.log(`\n[${number}/010] ${filename}`);

    const imageCID = i === 0
      ? firstImageCID
      : await upload(imageBuffer, filename, "image/webp");

    console.log("Image CID:", imageCID);

    const metadata = {
      name: `NOVARA Cyber Ants #${number} - ${title}`,
      description:
        `A digital collectible from the NOVARA Cyber Ants collection.`,
      image: `ipfs://${imageCID}`,
      attributes: [
        { trait_type: "Collection", value: "NOVARA Cyber Ants" },
        { trait_type: "Edition", value: number },
      ],
      properties: {
        category: "image",
        files: [
          {
            uri: `ipfs://${imageCID}`,
            type: "image/webp",
          },
        ],
      },
    };

    const jsonBuffer = Buffer.from(JSON.stringify(metadata, null, 2));
    const metadataFilename = `${number}-${title.toLowerCase().replaceAll(" ", "-")}.json`;
    const metadataCID = await upload(
      jsonBuffer,
      metadataFilename,
      "application/json"
    );

    console.log("Metadata CID:", metadataCID);

    records.push({
      edition: Number(number),
      name: metadata.name,
      imageCID,
      imageURI: `ipfs://${imageCID}`,
      metadataCID,
      metadataURI: `ipfs://${metadataCID}`,
    });
  }

  await fs.writeFile(OUTPUT, JSON.stringify(records, null, 2));

  console.log("\nHOAN TAT: Da upload 10 anh va 10 metadata.");
  console.log(`Danh sach CID da luu tai ${OUTPUT}`);
}

main().catch(error => {
  console.error("\nUPLOAD THAT BAI:", error.message);
  process.exitCode = 1;
});
