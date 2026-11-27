import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactCompiler:true,
  images:{formats:["image/webp"],qualities:[75,85]},
  async headers(){return [{source:"/media/hero-20261126/:path*",headers:[{key:"Cache-Control",value:"public, max-age=31536000, immutable"}]},{source:"/(.*)",headers:[{key:"X-Content-Type-Options",value:"nosniff"},{key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},{key:"X-Frame-Options",value:"SAMEORIGIN"}]}];},
};
export default nextConfig;
