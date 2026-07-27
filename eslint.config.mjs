import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

// Equivalente ao antigo .eslintrc.json ("next/core-web-vitals" + "next/typescript").
// core-web-vitals já inclui a config base do eslint-config-next, e o preset typescript
// já traz os ignores globais (.next, out, build, next-env.d.ts).
const config = [...nextCoreWebVitals, ...nextTypeScript];

export default config;
