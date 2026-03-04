'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "69efaf04a5c66532c8fd451293a668ea",
"assets/AssetManifest.bin.json": "158e27ed20359d3493bfd6a64ddd3445",
"assets/assets/a.png": "87c19dc2874bb7af4190c2980f424a81",
"assets/assets/AA.png": "c3a1f9cd778e75b75ffd23a734c0d2ec",
"assets/assets/aaa.png": "390e1fd8cdc063925ea01191ba7290bf",
"assets/assets/aplle.png": "9d299e25138c5c9127a74077e0041667",
"assets/assets/avatar.png": "1f0ddd9346f66533475c098185703cae",
"assets/assets/b.png": "e1bf4c83c07f2c3268965ab73fd65c03",
"assets/assets/bank.png": "ac5b1d63265f0861abd8c7b6bc2f7291",
"assets/assets/Button.png": "af840d665f9f255f85dca7db32529601",
"assets/assets/c.png": "0401651e181f71dc0aaeeaf4007e81ea",
"assets/assets/cart.png": "bfdc65ae846bf0b7b664b93ecef9e286",
"assets/assets/chips.zip": "46f0eabea533882d887fb7d1bd14e436",
"assets/assets/coffe.png": "a009fd47c51947984fcfa70e01c0dbf4",
"assets/assets/coffe1.png": "3ba84abac7efc51def60495cc8c6ef6c",
"assets/assets/cola.png": "0752904d74f56f11caf51acb0fc8c5b5",
"assets/assets/enter.png": "a003ff3c2894f48be4433e31b06b5ffc",
"assets/assets/ff.png": "89b17df31a8f61f5472da82b834d0964",
"assets/assets/fff.png": "4fa4621fbfd9fd038e182858f4bad9c0",
"assets/assets/food.png": "9e887dbdc21d345be1dc93410ef56190",
"assets/assets/gggg.png": "0f1ccf4cea6f36ad98b334f2a43056ad",
"assets/assets/gift.png": "f30211956ae8e3f3fe3f376c42a42583",
"assets/assets/google.png": "0f1ccf4cea6f36ad98b334f2a43056ad",
"assets/assets/grok.png": "3c2d46525022b49657f71b8c9ca13add",
"assets/assets/Group%2520230.png": "913b0317a70a8aa246e16da7b27964b6",
"assets/assets/Group.png": "5a27f3a82e71d8ab4980525fdbab4ae8",
"assets/assets/Group1.png": "4b43b66abe87b56261c4f0f879831eec",
"assets/assets/Group232.png": "a76de539ddcf1187b8bc01332e4327fa",
"assets/assets/Group234.png": "d2a40b2c4bb14b7a25c71b610a86cf5d",
"assets/assets/Group236.png": "72507516ad4e28370ce8d287fe624c93",
"assets/assets/Group240.png": "99d08055f9a4ef2b39b41a5e38fdf68e",
"assets/assets/i.png": "478b5d202a516da91d4f62f673045cd3",
"assets/assets/kola.png": "2e82b8414fdd2fe0e45aa6e5442812f6",
"assets/assets/lll.png": "d05b011bbcbfdd852274555320fff183",
"assets/assets/Logo.png": "329f9849d57412fc8fc563180b6f7564",
"assets/assets/medic.png": "893bd6c1419903333aad5ed2158912f2",
"assets/assets/mm.png": "3b4406eaa7b756d6fc03c0cb1cfd65b9",
"assets/assets/mmm.png": "2f2354d1f6adad472343d00ecf00a74c",
"assets/assets/mnm.zip": "f87a03140326e9958f152bfab82e08ab",
"assets/assets/mor.png": "86ba5530339b7ea02a847ac195915099",
"assets/assets/more.png": "a97cae1c6db86d4a3e5691c3a54fe5a3",
"assets/assets/n.png": "98f36912920d1d440d426a65f6e249d5",
"assets/assets/nn.png": "ba79faed00a237b74557c5aa44732335",
"assets/assets/o.png": "d5e00e667d664479128bd8f2939c7b9a",
"assets/assets/pepsi.png": "9dd7c9bd64e3ff5d497283a6116d6cf0",
"assets/assets/pp.png": "c7e85564a5e3f04243c7aeba85c41ed5",
"assets/assets/ppp.png": "bf12909b66e21d5a26a2dbee4b965d82",
"assets/assets/qqq.png": "9e9956f5dab21ce37887c3d750b8b36a",
"assets/assets/r.png": "1649f65ac1dd838480a29b31664612e1",
"assets/assets/rent.png": "7c6a6fccc0437a4ffe02a84c9f7e3256",
"assets/assets/Savind.png": "266105f97db77ea49a86335bfa13b87a",
"assets/assets/Snacks.png": "3ab2a6277fe1474dc61d0d27703a2315",
"assets/assets/sok.png": "b643d849e0d9df56496d0a649375c16c",
"assets/assets/sprite.png": "8ab99dd734671820b8114d7733c4e296",
"assets/assets/Trans.png": "68f99e66e7cd61a5adda7704f6236473",
"assets/assets/ttt.png": "2f2354d1f6adad472343d00ecf00a74c",
"assets/assets/u.png": "e65189400bb37d0d254cf6bc3366ae8c",
"assets/assets/UUU.zip": "58a208159632d56f667cb795d2916168",
"assets/assets/UUUU.zip": "efd5e586b9d436b02e73ba17f8326354",
"assets/assets/Vector.png": "d7a534e3b1c6a9f44da487b1444789ad",
"assets/assets/vector2.png": "a259d06de87248307da503c9ac378f4e",
"assets/assets/vector3.png": "0522f758271091fc85345c1d94f16d6a",
"assets/assets/vector4.png": "b333a3235a2fb1e6d6690ff30ce54ecd",
"assets/assets/Vector5.png": "53d8f27e9154a780633a0cbe113580e3",
"assets/assets/vv.png": "eaea6c240ebbc9335831387ae96cf3a7",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "0145f9a8bba55b0158b65d00b6030864",
"assets/NOTICES": "c096ecb69cbb0d17d0bf5243e00525f9",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "368363a1293f86e2d8cd578f2e6e8867",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "b818b691f10f32a69bb9c7682edde02b",
"/": "b818b691f10f32a69bb9c7682edde02b",
"main.dart.js": "7f48ccb2d516be2c2b426cbc2e2962cc",
"manifest.json": "eb54b1f3b1f6daaedfe3e57fb8b01956",
"version.json": "2afd601ecc3bc3c635373bf762083d52"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
