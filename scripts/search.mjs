import { execSync } from "node:child_process";

if (process.platform !== "android") {
  execSync("npx pagefind --site dist", { stdio: "inherit" });
}