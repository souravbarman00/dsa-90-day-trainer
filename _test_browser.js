const fs = require("fs");
const Babel = require("@babel/standalone");
const code = fs.readFileSync("/tmp/dsatest/appcode.jsx", "utf8");
try {
  const out = Babel.transform(code, { presets: ["env", "react"] });
  console.log("OK babel-standalone (exact browser path) compiled:", out.code.length, "bytes");
} catch (e) {
  console.log("FAIL:", String(e.message).split("\n")[0]);
  process.exit(1);
}
