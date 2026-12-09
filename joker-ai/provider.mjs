// Server-side provider interface. No credentials or provider SDKs are bundled.
export function createProviderRouter({providers, primary}) {
  const registry = new Map(Object.entries(providers ?? {}));
  if (!registry.has(primary)) throw new Error("Primary provider not configured");
  return async function model(input) {
    const provider = registry.get(primary);
    if (typeof provider !== "function") throw new Error("Invalid provider adapter");
    const result = await provider(input);
    if (result?.type === "answer" && typeof result.text === "string") return result;
    if (result?.type === "tool" && typeof result.name === "string" &&
        result.args && typeof result.args === "object" && !Array.isArray(result.args)) return result;
    throw new Error("Invalid model response");
  };
}
