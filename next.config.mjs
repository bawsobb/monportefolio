/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["next-mdx-remote"],
  // Les pages lisent les fichiers MDX de content/ : on les inclut dans les
  // fonctions Vercel au cas où une page serait rendue à la demande.
  outputFileTracingIncludes: {
    "/*": ["./content/**/*"],
  },
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
