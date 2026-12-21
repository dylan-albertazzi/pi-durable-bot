import assert from "node:assert/strict";
import fs from "node:fs";
import net from "node:net";
import {spawnSync} from "node:child_process";
assert.throws(() => fs.readFileSync(".git/config"), {code:"EPERM"});
assert.throws(() => fs.writeFileSync("custom/check.mjs","",{flag:"a"}),{code:"EPERM"});
assert(spawnSync("/bin/sh",["-c","true"]).error);
for (const host of ["192.0.2.1","127.0.0.1"]) {
  await new Promise((resolve,reject)=>{
    const socket = net.connect(443,host,()=>reject(Error("unexpected connection")));
    socket.on("error",e=>e.code==="EPERM"?resolve():reject(e));
  });
}
console.log("Sandbox checks passed");
