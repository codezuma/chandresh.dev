/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // /resume?role=<id> reads public/resumes/<id>.pdf from a runtime path, which file tracing
    // can't see, so bundle the folder into that route's function explicitly.
    outputFileTracingIncludes: {
      "/resume": ["./public/resume.pdf", "./public/resumes/**"],
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
