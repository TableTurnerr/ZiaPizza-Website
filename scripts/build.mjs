import { spawnSync } from "node:child_process";

// OpenNext runs the package's build script itself; avoid re-entering the adapter.
const useOpenNext = process.env.WORKERS_CI === "1" && !process.env.ZIA_OPENNEXT_BUILD;
const command = useOpenNext ? "opennextjs-cloudflare build" : "next build";
const result = spawnSync(command, {
  shell: true,
  stdio: "inherit",
  env: { ...process.env, ...(useOpenNext && { ZIA_OPENNEXT_BUILD: "1" }) },
});

if (result.error) {
  console.error(result.error);
}
process.exit(result.status ?? 1);
