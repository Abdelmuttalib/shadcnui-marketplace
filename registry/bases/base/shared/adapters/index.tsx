import dynamic from "next/dynamic"

export const adapters = {
  carbon: dynamic(() => import("./carbon").then((mod) => mod.CarbonAdapter)),
  neon: dynamic(() => import("./neon").then((mod) => mod.NeonAdapter)),
  linear: dynamic(() => import("./linear").then((mod) => mod.LinearAdapter)),
  catalyst: dynamic(() =>
    import("./catalyst").then((mod) => mod.CatalystAdapter)
  ),
  material: dynamic(() =>
    import("./material").then((mod) => mod.MaterialAdapter)
  ),
  spectrum: dynamic(() =>
    import("./spectrum").then((mod) => mod.SpectrumAdapter)
  ),
  wedges: dynamic(() => import("./wedges").then((mod) => mod.WedgesAdapter)),
  moon: dynamic(() => import("./moon").then((mod) => mod.MoonAdapter)),
  lucid: dynamic(() => import("./lucid").then((mod) => mod.LucidAdapter)),
  snow: dynamic(() => import("./snow").then((mod) => mod.SnowAdapter)),
  libelle: dynamic(() => import("./libelle").then((mod) => mod.LibelleAdapter)),
  default: dynamic(() => import("./default").then((mod) => mod.DefaultAdapter)),
  _headless: dynamic(() =>
    import("./_headless").then((mod) => mod._HeadlessAdapter)
  ),
}
