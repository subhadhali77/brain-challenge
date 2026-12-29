/**
 * Brain Challenge — RealPhotoCache (Wikimedia Commons / Wikipedia REST API)
 * Fetches real, high-resolution photographs for Flowers, Birds, Fruits & Vegetables,
 * Land Animals, Sea Creatures, Insects & Reptiles, and Vehicles using verified
 * category-scoped Wikipedia article titles (preventing cross-category collisions
 * like Birds "crane" = Sarus_crane vs Vehicles "crane" = Crane_(machine)).
 * Caches photo URLs in localStorage ('bc_real_photo_urls_v2') and ALWAYS keeps
 * WorldCatalog's offline SVG visible underneath until naturalWidth > 0 is confirmed.
 */
(function (root) {
  'use strict';

  const LS_KEY = 'bc_real_photo_urls_v2';
  let _urlCache = {};
  const _inFlight = {};

  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) _urlCache = JSON.parse(raw) || {};
  } catch (e) { _urlCache = {}; }

  function saveCache() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(_urlCache)); } catch (e) {}
  }

  function cacheKey(key, kind) {
    return kind ? `${kind}:${key}` : String(key || '');
  }

  // Verified exact English Wikipedia article titles scoped by category where needed
  const WIKI_MAP = {
    // Fruits & Vegetables
    mango: 'Mango', guava: 'Guava', orange: 'Orange_(fruit)', apple: 'Apple', banana: 'Banana',
    pomegranate: 'Pomegranate', papaya: 'Papaya', lychee: 'Lychee', jackfruit: 'Jackfruit', watermelon: 'Watermelon',
    grapes: 'Grape', pineapple: 'Pineapple', strawberry: 'Strawberry', coconut: 'Coconut', lemon: 'Lemon',
    sapodilla: 'Manilkara_zapota', custardapple: 'Sugar-apple', cauliflower: 'Cauliflower',
    bittergourd: 'Momordica_charantia', ladyfinger: 'Okra', potato: 'Potato', tomato: 'Tomato',
    onion: 'Onion', carrot: 'Carrot', brinjal: 'Eggplant', cabbage: 'Cabbage', spinach: 'Spinach',
    pumpkin: 'Pumpkin', cucumber: 'Cucumber', radish: 'Radish', garlic: 'Garlic', ginger: 'Ginger',
    chili: 'Chili_pepper', pea: 'Pea', corn: 'Maize', broccoli: 'Broccoli', beetroot: 'Beetroot',
    // Flowers (42 authentic botanical Wikipedia articles)
    fl_rose: 'Rose', fl_lotus: 'Nelumbo_nucifera', fl_hibiscus: 'Hibiscus_rosa-sinensis',
    fl_sunflower: 'Helianthus_annuus', fl_marigold: 'Tagetes', fl_jasmine: 'Jasminum_sambac',
    fl_shiuli: 'Nyctanthes_arbor-tristis', fl_tuberose: 'Agave_amica', fl_champaca: 'Magnolia_champaca',
    fl_bakul: 'Mimusops_elengi', fl_aparajita: 'Clitoria_ternatea', fl_kadam: 'Neolamarckia_cadamba',
    fl_krishnachura: 'Delonix_regia', fl_radhachura: 'Caesalpinia_pulcherrima', fl_palash: 'Butea_monosperma',
    fl_shimul: 'Bombax_ceiba', fl_simul: 'Bombax_ceiba', fl_tulip: 'Tulip', fl_lily: 'Lilium', fl_waterlily: 'Nymphaea',
    fl_orchid: 'Orchid', fl_dahlia: 'Dahlia', fl_chrysanthemum: 'Chrysanthemum', fl_zinnia: 'Zinnia',
    fl_petunia: 'Petunia', fl_periwinkle: 'Catharanthus_roseus', fl_bougainvillea: 'Bougainvillea',
    fl_magnolia: 'Magnolia', fl_lavender: 'Lavandula', fl_daisy: 'Bellis_perennis', fl_cosmos: 'Cosmos_(plant)',
    fl_balsam: 'Impatiens_balsamina', fl_tagar: 'Tabernaemontana_divaricata', fl_gandharaj: 'Gardenia_jasminoides',
    fl_madhabilata: 'Combretum_indicum', fl_kamini: 'Murraya_paniculata', fl_karabi: 'Nerium',
    fl_kolke: 'Cascabela_thevetia', fl_gladiolus: 'Gladiolus', fl_aster: 'Aster_(genus)',
    fl_poppy: 'Poppy', fl_daffodil: 'Narcissus_(plant)', fl_hyacinth: 'Hyacinth_(plant)',
    // Land Animals
    lion: 'Lion', tiger: 'Tiger', elephant: 'Elephant', giraffe: 'Giraffe', zebra: 'Zebra',
    kangaroo: 'Kangaroo', bear: 'Bear', polarbear: 'Polar_bear', panda: 'Giant_panda', koala: 'Koala',
    fox: 'Fox', wolf: 'Wolf', deer: 'Deer', rabbit: 'Rabbit', monkey: 'Monkey', gorilla: 'Gorilla',
    chimpanzee: 'Chimpanzee', hippo: 'Hippopotamus', rhino: 'Rhinoceros', leopard: 'Leopard',
    cheetah: 'Cheetah', camel: 'Camel', horse: 'Horse', cow: 'Cattle', buffalo: 'Water_buffalo',
    goat: 'Goat', sheep: 'Sheep', yak: 'Yak', dog: 'Dog', cat: 'Cat', pig: 'Domestic_pig',
    'animals:squirrel': 'Indian_palm_squirrel', squirrel: 'Indian_palm_squirrel',
    hedgehog: 'Hedgehog', sloth: 'Sloth', otter: 'Otter', raccoon: 'Raccoon',
    bison: 'Bison', bat: 'Bat', badger: 'Badger', llama: 'Llama', donkey: 'Donkey', mouse: 'Mouse',
    // Birds (explicitly category-scoped to avoid collision with Vehicles)
    sparrow: 'House_sparrow', crow: 'House_crow', myna: 'Common_myna', parrot: 'Rose-ringed_parakeet',
    peacock: 'Indian_peafowl', kingfisher: 'Common_kingfisher', pigeon: 'Rock_dove', owl: 'Owl',
    eagle: 'Eagle', duck: 'Duck', swan: 'Swan', flamingo: 'Flamingo', penguin: 'Penguin',
    rooster: 'Rooster', hen: 'Chicken', turkey: 'Turkey_(bird)', cuckoo: 'Asian_koel',
    tailorbird: 'Common_tailorbird', weaver: 'Baya_weaver', bulbul: 'Red-vented_bulbul',
    magpie: 'Oriental_magpie-robin', woodpecker: 'Woodpecker',
    'birds:crane': 'Sarus_crane',
    'birds:heron': 'Little_egret', heron: 'Little_egret',
    stork: 'Stork',
    'birds:toucan': 'Toco_toucan', toucan: 'Toco_toucan',
    hummingbird: 'Hummingbird', ostrich: 'Common_ostrich', emu: 'Emu',
    falcon: 'Peregrine_falcon', hawk: 'Hawk', vulture: 'Vulture', pelican: 'Pelican',
    albatross: 'Albatross', kiwiBird: 'Kiwi_(bird)', robin: 'European_robin', canary: 'Domestic_canary',
    dove: 'Dove', macaw: 'Macaw', cockatoo: 'Cockatoo',
    'birds:hornbill': 'Great_hornbill', hornbill: 'Great_hornbill',
    swallow: 'Barn_swallow',
    // Sea & Water Creatures
    whale: 'Blue_whale', dolphin: 'Dolphin', shark: 'Great_white_shark', octopus: 'Octopus', squid: 'Squid',
    turtle: 'Sea_turtle', seahorse: 'Seahorse', jellyfish: 'Jellyfish', starfish: 'Starfish', crab: 'Crab',
    lobster: 'Lobster', shrimp: 'Shrimp', seal: 'Earless_seal', clownfish: 'Clownfish',
    ilish: 'Tenualosa_ilisha', rohu: 'Rohu', katla: 'Catla', pufferfish: 'Tetraodontidae',
    manta: 'Manta_ray', stingray: 'Stingray', narwhal: 'Narwhal', beluga: 'Beluga_whale', orca: 'Orca',
    manatee: 'Manatee', coral: 'Coral', oyster: 'Oyster', eel: 'Electric_eel', salmon: 'Salmon', tuna: 'Tuna',
    swordfish: 'Swordfish', angelfish: 'Pterophyllum', goldfish: 'Goldfish', catfish: 'Catfish',
    clam: 'Giant_clam', urchin: 'Sea_urchin', walrus: 'Walrus', axolotl: 'Axolotl', piranha: 'Piranha',
    barracuda: 'Barracuda', sealion: 'Sea_lion',
    // Insects & Reptiles
    butterfly: 'Butterfly', honeybee: 'Honey_bee', ant: 'Ant', ladybug: 'Coccinellidae',
    grasshopper: 'Grasshopper', spider: 'Spider', caterpillar: 'Caterpillar', beetle: 'Beetle',
    firefly: 'Firefly', dragonfly: 'Dragonfly', mosquito: 'Mosquito', housefly: 'Housefly',
    cockroach: 'Cockroach', cricket: 'Cricket_(insect)', mantis: 'Mantis', termite: 'Termite',
    silkworm: 'Bombyx_mori', wasp: 'Wasp', cicada: 'Cicada', centipede: 'Centipede', snail: 'Snail',
    worm: 'Earthworm', scorpion: 'Scorpion', chameleon: 'Chameleon', gecko: 'Gecko', iguana: 'Iguana',
    komodo: 'Komodo_dragon', monitor: 'Monitor_lizard', crocodile: 'Crocodile', alligator: 'Alligator',
    cobra: 'Indian_cobra', python: 'Python_(genus)', viper: 'Viperidae', tortoise: 'Tortoise',
    frog: 'Frog', toad: 'Toad', newt: 'Newt', salamander: 'Salamander', locust: 'Locust',
    dungbeetle: 'Dung_beetle',
    // Vehicles (explicitly category-scoped for crane collision)
    car: 'Car', ev: 'Electric_car', bus: 'Bus', schoolbus: 'School_bus', train: 'Train',
    metro: 'Rapid_transit', bullet: 'High-speed_rail', tram: 'Tram', airplane: 'Airplane',
    helicopter: 'Helicopter', rocket: 'Rocket', glider: 'Glider_(aircraft)', airballoon: 'Hot_air_balloon',
    ship: 'Cruise_ship', cargo: 'Cargo_ship', sailboat: 'Sailboat', speedboat: 'Motorboat', canoe: 'Canoe',
    submarine: 'Submarine', ferry: 'Ferry', bicycle: 'Bicycle', motorcycle: 'Motorcycle',
    scooter: 'Scooter_(motorcycle)', auto: 'Auto_rickshaw', taxi: 'Taxi', truck: 'Truck',
    ambulance: 'Ambulance', fireengine: 'Fire_engine', policecar: 'Police_car', tractor: 'Tractor',
    bulldozer: 'Bulldozer',
    'vehicles:crane': 'Crane_(machine)',
    mixer: 'Concrete_mixer', cablecar: 'Aerial_tramway',
    monorail: 'Monorail', hovercraft: 'Hovercraft', snowmobile: 'Snowmobile', van: 'Campervan',
    drone: 'Unmanned_aerial_vehicle', satellite: 'Satellite', lunarrover: 'Lunar_Roving_Vehicle',
    sailboat2: 'Kayak'
  };

  function getWikiTitle(item, kind) {
    if (!item) return '';
    const k = kind ? `${kind}:${item.key}` : '';
    if (k && WIKI_MAP[k]) return WIKI_MAP[k];
    if (item.key && WIKI_MAP[item.key]) return WIKI_MAP[item.key];
    return String(item.en || '').replace(/\s*\([^)]*\)\s*/g, '').trim().replace(/\s+/g, '_');
  }

  function getCachedUrl(key, kind) {
    const scoped = cacheKey(key, kind);
    if (_urlCache[scoped]) return _urlCache[scoped];
    // Never return an unscoped collision entry for ambiguous keys like 'crane'
    if (kind && (key === 'crane' || key === 'heron' || key === 'toucan' || key === 'hornbill' || key === 'squirrel')) {
      return '';
    }
    return _urlCache[key] || '';
  }

  async function fetchRealPhoto(item, kind) {
    if (!item || !item.key) return '';
    const scoped = cacheKey(item.key, kind);
    const existing = getCachedUrl(item.key, kind);
    if (existing) return existing;
    if (_inFlight[scoped]) return _inFlight[scoped];
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return '';
    const title = getWikiTitle(item, kind);
    if (!title) return '';
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
    _inFlight[scoped] = (async () => {
      try {
        const res = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!res.ok) return '';
        const data = await res.json();
        const imgUrl = (data && data.thumbnail && data.thumbnail.source) || (data && data.originalimage && data.originalimage.source) || '';
        if (imgUrl && /^https:\/\//i.test(imgUrl)) {
          _urlCache[scoped] = imgUrl;
          saveCache();
          return imgUrl;
        }
        return '';
      } catch (e) {
        return '';
      } finally {
        delete _inFlight[scoped];
      }
    })();
    return _inFlight[scoped];
  }

  // Smooth background preloader so Flowers, Insects, Vehicles, and Birds never flash blank in modals
  const _preloadedKinds = {};
  function preloadCategory(items, kind) {
    if (!Array.isArray(items) || !items.length) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (_preloadedKinds[kind]) return;
    _preloadedKinds[kind] = true;
    const queue = items.slice();
    let idx = 0;
    const worker = () => {
      if (idx >= queue.length) return;
      const it = queue[idx++];
      fetchRealPhoto(it, kind).then((src) => {
        if (src && typeof Image !== 'undefined') {
          try { const pre = new Image(); pre.decoding = 'async'; pre.src = src; } catch (e) {}
        }
        setTimeout(worker, 90);
      });
    };
    // Gentle concurrency of 2 to keep UI silky-smooth
    worker();
    setTimeout(worker, 60);
  }

  // Progressively hydrates rendered [data-wiki-key] photo slots while keeping SVG visible until naturalWidth > 0
  function hydrateVisibleImages(containerEl) {
    const scope = containerEl || document;
    const nodes = scope.querySelectorAll ? scope.querySelectorAll('[data-wiki-key]') : [];
    const batch = Array.from(nodes).slice(0, 60);
    batch.forEach((node) => {
      const key = node.getAttribute('data-wiki-key');
      const kind = node.getAttribute('data-wiki-kind') || '';
      const en = node.getAttribute('data-wiki-en') || '';
      if (!key || node.getAttribute('data-wiki-loaded') === '1') return;
      node.setAttribute('data-wiki-loaded', '1');
      const item = { key, en };
      fetchRealPhoto(item, kind).then((src) => {
        if (!src || !node.isConnected) return;
        const img = new Image();
        img.alt = en;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.className = 'absolute inset-0 w-full h-full object-cover rounded-2xl transition-opacity duration-200';
        img.style.opacity = '0';
        img.onload = () => {
          if (img.naturalWidth > 0 && img.naturalHeight > 0 && node.isConnected) {
            node.classList.add('relative');
            node.appendChild(img);
            requestAnimationFrame(() => { img.style.opacity = '1'; });
          }
        };
        img.onerror = () => { /* keep SVG offline fallback intact */ };
        img.src = src;
      });
    });
  }

  root.RealPhotoCache = {
    WIKI_MAP,
    getWikiTitle,
    getCachedUrl,
    fetchRealPhoto,
    preloadCategory,
    hydrateVisibleImages
  };
})(window);
