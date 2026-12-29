type AssetPointer = { url: string };

const pointers = import.meta.glob<AssetPointer>("../assets/**/*.asset.json", {
  eager: true,
  import: "default",
});

/** URL of a stored picture by its path in src/assets, such as "startups/trustmrr". */
export function assetUrl(name: string): string | undefined {
  return pointers[`../assets/${name}.webp.asset.json`]?.url;
}
