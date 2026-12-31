import { copyFile, mkdir } from "node:fs/promises";

await mkdir("public", { recursive: true });
await copyFile(
	new URL(import.meta.resolve("mizu.css/light.css")),
	"public/style.css",
);
