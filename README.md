# node-bun-gc-memory-test

## Bun test

```bash
bun bun:test
```

## Node.js test

```bash
bun node:test
```

## Bun

```bash
❯ bun bun:test
$ bun run index.ts
[start] heapUsed=0.2MB heapTotal=0.6MB rss=21.5MB external=0.0MB objects=0
GC / memory test started.
[tick] heapUsed=34.2MB heapTotal=3.4MB rss=72.2MB external=32.1MB objects=4000
[after Bun.gc(true)] heapUsed=34.2MB heapTotal=1.2MB rss=72.9MB external=7.9MB objects=4000
[tick] heapUsed=33.8MB heapTotal=3.9MB rss=82.3MB external=31.6MB objects=8000
[after Bun.gc(true)] heapUsed=33.8MB heapTotal=1.8MB rss=82.4MB external=15.7MB objects=8000
[tick] heapUsed=52.4MB heapTotal=4.5MB rss=91.8MB external=49.3MB objects=12000
[after Bun.gc(true)] heapUsed=52.4MB heapTotal=2.3MB rss=91.8MB external=23.5MB objects=12000
[tick] heapUsed=25.3MB heapTotal=5.0MB rss=101.1MB external=23.5MB objects=16000
[after Bun.gc(true)] heapUsed=25.3MB heapTotal=2.9MB rss=101.1MB external=31.3MB objects=16000
[tick] heapUsed=33.5MB heapTotal=5.5MB rss=110.4MB external=31.3MB objects=20000
[after Bun.gc(true)] heapUsed=33.5MB heapTotal=3.4MB rss=110.4MB external=39.1MB objects=20000
[tick] heapUsed=41.7MB heapTotal=6.1MB rss=119.9MB external=39.1MB objects=24000
[after Bun.gc(true)] heapUsed=41.7MB heapTotal=4.0MB rss=120.0MB external=46.9MB objects=24000
[tick] heapUsed=50.1MB heapTotal=6.6MB rss=129.4MB external=46.9MB objects=28000
[after Bun.gc(true)] heapUsed=50.1MB heapTotal=4.6MB rss=131.1MB external=54.7MB objects=28000
[tick] heapUsed=58.4MB heapTotal=7.2MB rss=141.0MB external=54.7MB objects=32000
[after Bun.gc(true)] heapUsed=58.4MB heapTotal=5.2MB rss=141.0MB external=62.5MB objects=32000
[tick] heapUsed=66.6MB heapTotal=7.7MB rss=150.2MB external=62.5MB objects=36000
[after Bun.gc(true)] heapUsed=66.6MB heapTotal=5.7MB rss=150.2MB external=70.3MB objects=36000
[tick] heapUsed=74.8MB heapTotal=8.3MB rss=156.5MB external=70.3MB objects=40000
[after Bun.gc(true)] heapUsed=74.8MB heapTotal=6.1MB rss=156.6MB external=78.2MB objects=40000
[tick] heapUsed=83.1MB heapTotal=8.8MB rss=166.5MB external=78.2MB objects=44000
[after Bun.gc(true)] heapUsed=83.1MB heapTotal=6.9MB rss=166.6MB external=86.0MB objects=44000
[tick] heapUsed=91.5MB heapTotal=9.3MB rss=175.9MB external=86.0MB objects=48000
[after Bun.gc(true)] heapUsed=91.5MB heapTotal=7.4MB rss=176.0MB external=93.8MB objects=48000
[tick] heapUsed=99.8MB heapTotal=9.8MB rss=185.2MB external=93.8MB objects=52000
[after Bun.gc(true)] heapUsed=99.8MB heapTotal=7.8MB rss=185.3MB external=101.6MB objects=52000
[tick] heapUsed=108.0MB heapTotal=10.4MB rss=194.5MB external=101.6MB objects=56000
[after Bun.gc(true)] heapUsed=108.0MB heapTotal=8.5MB rss=194.6MB external=109.4MB objects=56000
[tick] heapUsed=116.3MB heapTotal=10.9MB rss=203.9MB external=109.4MB objects=60000
[after Bun.gc(true)] heapUsed=116.3MB heapTotal=8.8MB rss=203.9MB external=117.2MB objects=60000
[tick] heapUsed=124.5MB heapTotal=11.5MB rss=213.2MB external=117.2MB objects=64000
[after Bun.gc(true)] heapUsed=124.5MB heapTotal=9.5MB rss=213.5MB external=125.0MB objects=64000
[tick] heapUsed=132.7MB heapTotal=12.0MB rss=222.7MB external=125.0MB objects=68000
[after Bun.gc(true)] heapUsed=132.7MB heapTotal=10.0MB rss=222.8MB external=132.8MB objects=68000
[tick] heapUsed=141.0MB heapTotal=12.6MB rss=233.0MB external=132.8MB objects=72000
[after Bun.gc(true)] heapUsed=141.0MB heapTotal=10.7MB rss=233.0MB external=140.7MB objects=72000
[tick] heapUsed=149.6MB heapTotal=13.1MB rss=242.3MB external=140.7MB objects=76000
[after Bun.gc(true)] heapUsed=149.6MB heapTotal=11.1MB rss=242.4MB external=148.5MB objects=76000
[tick] heapUsed=157.8MB heapTotal=13.6MB rss=247.8MB external=148.5MB objects=80000
[after Bun.gc(true)] heapUsed=157.8MB heapTotal=11.5MB rss=247.7MB external=156.3MB objects=80000
[tick] heapUsed=166.0MB heapTotal=14.2MB rss=260.4MB external=156.3MB objects=84000
[after Bun.gc(true)] heapUsed=166.0MB heapTotal=12.3MB rss=258.5MB external=164.1MB objects=84000
```

## Node.js

```bash
❯ bun node:test
$ node --expose-gc index.ts
[start] heapUsed=7.3MB heapTotal=8.7MB rss=67.7MB external=9.7MB objects=0
GC / memory test started.
[tick] heapUsed=17.8MB heapTotal=30.4MB rss=111.6MB external=27.0MB objects=4000
[after global.gc()] heapUsed=9.4MB heapTotal=27.6MB rss=112.0MB external=27.0MB objects=4000
[tick] heapUsed=20.0MB heapTotal=43.9MB rss=119.6MB external=30.9MB objects=8000
[after global.gc()] heapUsed=11.3MB heapTotal=46.2MB rss=120.4MB external=30.9MB objects=8000
[tick] heapUsed=21.9MB heapTotal=46.2MB rss=132.3MB external=34.8MB objects=12000
[after global.gc()] heapUsed=13.2MB heapTotal=47.4MB rss=132.3MB external=34.8MB objects=12000
[tick] heapUsed=25.3MB heapTotal=47.4MB rss=139.8MB external=38.7MB objects=16000
[after global.gc()] heapUsed=15.6MB heapTotal=83.2MB rss=142.3MB external=38.7MB objects=16000
[tick] heapUsed=27.6MB heapTotal=83.6MB rss=153.3MB external=42.6MB objects=20000
[after global.gc()] heapUsed=17.2MB heapTotal=85.8MB rss=153.3MB external=42.6MB objects=20000
[tick] heapUsed=27.8MB heapTotal=85.8MB rss=162.4MB external=46.6MB objects=24000
[after global.gc()] heapUsed=19.1MB heapTotal=86.6MB rss=162.5MB external=46.6MB objects=24000
[tick] heapUsed=29.7MB heapTotal=86.6MB rss=169.7MB external=50.5MB objects=28000
[after global.gc()] heapUsed=21.0MB heapTotal=88.6MB rss=169.9MB external=50.5MB objects=28000
[tick] heapUsed=31.5MB heapTotal=88.6MB rss=177.3MB external=54.4MB objects=32000
[after global.gc()] heapUsed=23.4MB heapTotal=154.3MB rss=182.8MB external=54.4MB objects=32000
[tick] heapUsed=34.0MB heapTotal=154.9MB rss=196.8MB external=58.3MB objects=36000
[after global.gc()] heapUsed=25.0MB heapTotal=157.0MB rss=196.6MB external=58.3MB objects=36000
[tick] heapUsed=35.6MB heapTotal=157.0MB rss=210.1MB external=62.2MB objects=40000
[after global.gc()] heapUsed=26.9MB heapTotal=158.5MB rss=210.2MB external=62.2MB objects=40000
[tick] heapUsed=37.4MB heapTotal=158.5MB rss=216.6MB external=66.1MB objects=44000
[after global.gc()] heapUsed=28.8MB heapTotal=161.0MB rss=216.9MB external=66.1MB objects=44000
[tick] heapUsed=39.3MB heapTotal=161.0MB rss=224.6MB external=70.0MB objects=48000
[after global.gc()] heapUsed=30.7MB heapTotal=163.0MB rss=224.8MB external=70.0MB objects=48000
[tick] heapUsed=41.2MB heapTotal=163.0MB rss=231.6MB external=73.9MB objects=52000
[after global.gc()] heapUsed=32.6MB heapTotal=165.0MB rss=231.8MB external=73.9MB objects=52000
[tick] heapUsed=43.1MB heapTotal=165.0MB rss=237.1MB external=77.8MB objects=56000
[after global.gc()] heapUsed=34.5MB heapTotal=167.5MB rss=237.3MB external=77.8MB objects=56000
[tick] heapUsed=45.0MB heapTotal=167.5MB rss=249.4MB external=81.7MB objects=60000
[after global.gc()] heapUsed=36.4MB heapTotal=169.0MB rss=249.6MB external=81.7MB objects=60000
[tick] heapUsed=47.8MB heapTotal=169.9MB rss=262.4MB external=85.6MB objects=64000
[after global.gc()] heapUsed=38.6MB heapTotal=171.3MB rss=262.0MB external=85.6MB objects=64000
[tick] heapUsed=49.1MB heapTotal=171.3MB rss=275.4MB external=89.5MB objects=68000
[after global.gc()] heapUsed=40.4MB heapTotal=174.0MB rss=275.8MB external=89.5MB objects=68000
[tick] heapUsed=51.0MB heapTotal=174.0MB rss=289.3MB external=93.4MB objects=72000
[after global.gc()] heapUsed=42.3MB heapTotal=175.8MB rss=289.5MB external=93.4MB objects=72000
[tick] heapUsed=52.9MB heapTotal=175.8MB rss=288.3MB external=97.3MB objects=76000
[after global.gc()] heapUsed=44.2MB heapTotal=178.0MB rss=288.4MB external=97.3MB objects=76000
[tick] heapUsed=54.8MB heapTotal=178.0MB rss=297.5MB external=101.2MB objects=80000
[after global.gc()] heapUsed=46.1MB heapTotal=179.5MB rss=296.7MB external=101.2MB objects=80000
[tick] heapUsed=56.7MB heapTotal=179.5MB rss=308.4MB external=105.1MB objects=84000
[after global.gc()] heapUsed=48.0MB heapTotal=181.8MB rss=308.6MB external=105.1MB objects=84000
```
