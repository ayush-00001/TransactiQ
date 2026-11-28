/** @type {import('next').NextConfig} */
const nextConfig = {
  // A stray package-lock.json in the user's home folder makes Turbopack guess the wrong root.
  turbopack: {
    root: import.meta.dirname,
  },
  images:{
    remotePatterns:[
        {
            protocol: 'https',
            hostname:"randomuser.me",
        },
    ],
  },
  experimental:{
    serverActions:{
      bodySizeLimit:"5mb",
    }
  }
};

export default nextConfig;
