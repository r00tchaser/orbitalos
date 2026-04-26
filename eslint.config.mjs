import core from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const eslintConfig = [...core, ...ts];

export default eslintConfig;
