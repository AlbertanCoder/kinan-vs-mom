/* the test copy keeps nothing for offline: this empty worker only stops the live game's from keeping test files */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',(e)=>e.waitUntil(self.clients.claim()));
