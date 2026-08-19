import nextra from "nextra";

const withNextra = nextra({
  // ... Other Nextra config options
});

// You can include other Next.js configuration options here, in addition to Nextra settings:
export default withNextra({
  async redirects() {
    return [
      {
        source: "/next-liteprofile",
        destination: "/next-profile-template",
        permanent: true,
      },
      {
        source: "/next-liteprofile/:path*",
        destination: "/next-profile-template/:path*",
        permanent: true,
      },
    ];
  },
});
