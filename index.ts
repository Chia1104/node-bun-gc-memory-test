type Junk = {
  id: number;
  payload: string;
  buffer: Buffer;
};

const junkPool: Junk[] = [];
let counter = 0;

function allocateJunk(batchSize = 10_000) {
  for (let i = 0; i < batchSize; i++) {
    const id = counter++;
    const payload = "x".repeat(1024);
    const buffer = Buffer.alloc(1024);

    junkPool.push({ id, payload, buffer });
  }

  const drop = Math.floor(batchSize * 0.8);
  junkPool.splice(0, drop);
}

function logMemoryUsage(tag: string) {
  const mem = process.memoryUsage();
  const toMB = (n: number) => (n / 1024 / 1024).toFixed(1);

  console.log(
    `[${tag}] heapUsed=${toMB(mem.heapUsed)}MB ` +
      `heapTotal=${toMB(mem.heapTotal)}MB ` +
      `rss=${toMB(mem.rss)}MB ` +
      `external=${toMB(mem.external)}MB ` +
      `objects=${junkPool.length}`,
  );
}

setInterval(() => {
  allocateJunk(20_000);
  logMemoryUsage("tick");

  /**
   * Node.js
   */
  if (typeof global.gc === "function") {
    global.gc();
    logMemoryUsage("after global.gc()");
  }

  /**
   * Bun
   */
  if (typeof Bun !== "undefined" && typeof Bun.gc === "function") {
    Bun.gc(true);
    logMemoryUsage("after Bun.gc(true)");
  }
}, 1000);

logMemoryUsage("start");
console.log("GC / memory test started.");
