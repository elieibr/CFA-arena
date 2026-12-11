import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  redirects() {
    return [
      // /quiz sans matière n'a pas de questions à charger : on passe par le choix de la matière
      {
        source: '/quiz',
        missing: [{ type: 'query', key: 'topic' }],
        destination: '/practice',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
