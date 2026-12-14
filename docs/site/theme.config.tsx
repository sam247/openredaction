import type { DocsThemeConfig } from "nextra-theme-docs";
import { useConfig } from "nextra-theme-docs";
import Logo from "./components/Logo";

const config: DocsThemeConfig = {
  logo: <Logo />,
  // Brand: dark only, signal green (#4ade80 ≈ hsl 142 69% 58%) as primary.
  color: { hue: 142, saturation: 69 },
  darkMode: false,
  nextThemes: { defaultTheme: "dark", forcedTheme: "dark" },
  project: {
    link: "https://github.com/sam247/openredaction",
  },
  docsRepositoryBase:
    "https://github.com/sam247/openredaction/tree/main/docs/site",
  // Override default head that appends "– Nextra" (visible in SERPs, hurts CTR).
  head: function useHead() {
    const { frontMatter, title: pageTitle } = useConfig();
    const title = `${pageTitle} | OpenRedaction`;
    const { description, canonical, image } = frontMatter;

    return (
      <>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        {description ? (
          <>
            <meta name="description" content={description} />
            <meta property="og:description" content={description} />
          </>
        ) : null}
        {canonical ? <link rel="canonical" href={canonical} /> : null}
        {image ? <meta name="og:image" content={image} /> : null}
      </>
    );
  },
  navbar: {
    extraContent: (
      <a
        href="https://openredaction.com"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 13,
          color: "#8b8b93",
        }}
      >
        ← Back to OpenRedaction
      </a>
    ),
  },
  footer: {
    content: (
      <div className="or-footer">
        <Logo />
        <span>© {new Date().getFullYear()} OpenRedaction · MIT licensed</span>
      </div>
    ),
  },
};

export default config;
