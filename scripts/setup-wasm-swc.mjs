// Windows 스마트 앱 컨트롤이 Next.js 네이티브 컴파일러(.node)를 차단하는 환경용.
// Next.js가 WASM 컴파일러를 찾는 폴더(node_modules/next/wasm)에 복사해 둔다.
import { cpSync, existsSync } from "node:fs";

const src = "node_modules/@next/swc-wasm-nodejs";
const dst = "node_modules/next/wasm/@next/swc-wasm-nodejs";

if (existsSync(src)) {
  cpSync(src, dst, { recursive: true });
}
