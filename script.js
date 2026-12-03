/* =========================
   01. GLOBAL FUNCTIONS
   ========================= */

const $ = s => document.querySelector(s);

const $$ = s => [...document.querySelectorAll(s)];

const rm = matchMedia(
    '(prefers-reduced-motion:reduce)'
).matches;


/* =========================
   02. TAB COMPONENT
   ========================= */

function tabs(el, items, render, out) {

    if (!el || !out) return;

    el.innerHTML = '';

    items.forEach((t, i) => {

        const b = document.createElement('button');

        b.setAttribute('role', 'tab');

        b.textContent = t.n;

        b.onclick = () => sel(i);

        el.append(b);

    });

    function sel(i) {

        [...el.children].forEach((c, j) => {

            c.setAttribute('aria-selected', i == j);

        });

        out.innerHTML = render(items[i]);

    }

    sel(0);

    return sel;

}


/* =========================
   03. NAVIGATION
   ========================= */

addEventListener('scroll', () => {

    $('#nav').classList.toggle('s', scrollY > 60);

});


$('#menu').onclick = () => {

    const o = $('#links').classList.toggle('o');

    $('#menu').setAttribute('aria-expanded', o);

};


$$('#links a').forEach(a => {

    a.onclick = () => {

        $('#links').classList.remove('o');

    };

});


/* =========================
   04. PARALLAX ANIMATION
   ========================= */

if (!rm) {

    addEventListener('mousemove', e => {

        const x = e.clientX / innerWidth - 0.5;

        const y = e.clientY / innerHeight - 0.5;

        $$('#hero .leaf[data-s]').forEach(l => {

            const s = +l.dataset.s;

            l.style.transform =

                (
                    l.classList.contains('dev')
                    ? 'translateY(-50%) '
                    : ''
                )

                + `translate(${x * s}px, ${y * s}px)`;

        });

    });

}


/* =========================
   05. SCROLL REVEAL
   ========================= */

const io = new IntersectionObserver(

    es => es.forEach(e => {

        if (e.isIntersecting) {

            e.target.classList.add('in');

        }

    }),

    {
        threshold: 0.6
    }

);

$$('.stmt').forEach(s => io.observe(s));


/* =========================
   06. PRODUCT SCROLL
   ========================= */

const io2 = new IntersectionObserver(

    es => es.forEach(e => {

        if (e.isIntersecting) {

            $$('.step').forEach(s => {

                s.classList.remove('on');

            });

            e.target.classList.add('on');

            $('#ann').textContent = e.target.dataset.a;

        }

    }),

    {
        rootMargin: '-45% 0px -45% 0px'
    }

);

$$('.step').forEach(s => io2.observe(s));


/* =========================
   07. THE PICO WORLD
   ========================= */

const R = [

    {
        n: 'Discovery Trail',

        t: 'Solo Adventure',

        d: 'Leaf and plant discoveries, nature sounds, natural colour and texture challenges.',

        x: [

            'Little Bug Detective — observe insects, their colours, features, behaviours and habitats.',

            'Little Bug Architect — build small, safe shelters from fallen natural materials, without disturbing existing habitats.'

        ]
    },

    {
        n: 'Adventure Forest',

        t: 'Team Adventure',

        d: 'Traditional outdoor games, reimagined through nature. The game happens outdoors, not on the screen.',

        x: [

            'Nature Hide & Seek · Forest Freeze! · Nature Relay · Secret Nature Base',

            'Touch devices → choose a game → receive roles → play outside.'

        ]
    },

    {
        n: 'Friendship Garden',

        t: 'Friendship Spirits',

        d: 'Real-world friendships, made by touching two devices — and a shared spirit that grows from them.',

        x: [

            'See Chapter 05 to try the fusion.'

        ]
    },

    {
        n: 'Memory Meadow',

        t: 'Collection',

        d: 'Nature discoveries, achievements, friendship spirits and shared adventure memories, collected in one place.',

        x: []
    }

];


/* PICO — World Region Illustrations */

const worldImages = [
    'images/world-discovery.png',
    'images/world-adventure.png',
    'images/world-friendship.png',
    'images/world-memory.png'
];

const rs = tabs(

    $('#rt'),

    R,

    r => `

        <div class="pico-world-copy">

            <div class="lbl pico-world-category">
                ${r.t}
            </div>

            <h2 class="pico-world-title">
                ${r.n}
            </h2>

            <p class="pico-world-description">
                ${r.d}
            </p>

            <div class="pico-world-features">

                ${r.x.map(x => `
                    <p>${x}</p>
                `).join('')}

            </div>

        </div>

        <div class="pico-world-art">

            <img
                src="${worldImages[R.indexOf(r)]}"
                alt="${r.n}"
                draggable="false"
            >

        </div>

    `,

    $('#rp')

);


$$('.reg').forEach(g => {

    const go = () => {

        rs(+g.dataset.r);

        $('#rt').scrollIntoView({

            block: 'center',

            behavior: rm ? 'auto' : 'smooth'

        });

    };

    g.onclick = go;

    g.onkeydown = e => {

        if (e.key == 'Enter' || e.key == ' ') {

            e.preventDefault();

            go();

        }

    };

});


/* =========================
   08. FRIENDSHIP SPIRIT
   ========================= */


/* =========================
   08. FRIENDSHIP SPIRIT
   ========================= */

const M = [
    {
        id: 'green',
        name: 'Green',
        c: '#18BC73',
        image: 'images/character-green.png'
    },
    {
        id: 'orange',
        name: 'Orange',
        c: '#FF5828',
        image: 'images/character-orange.png'
    },
    {
        id: 'purple',
        name: 'Purple',
        c: '#B58BE9',
        image: 'images/character-purple.png'
    },
    {
        id: 'yellow',
        name: 'Yellow',
        c: '#FFD43D',
        image: 'images/character-yellow.png'
    },
    {
        id: 'blue',
        name: 'Blue',
        c: '#79C5F5',
        image: 'images/character-blue.png'
    }
];

/* fusion image map */

const MIX = {
    'green-orange': 'images/mix-green-orange.png',
    'green-purple': 'images/mix-green-purple.png',
    'green-yellow': 'images/mix-green-yellow.png',
    'green-blue': 'images/mix-green-blue.png',

    'orange-purple': 'images/mix-orange-purple.png',
    'orange-yellow': 'images/mix-orange-yellow.png',
    'orange-blue': 'images/mix-orange-blue.png',

    'purple-yellow': 'images/mix-purple-yellow.png',
    'purple-blue': 'images/mix-purple-blue.png',

    'yellow-blue': 'images/mix-yellow-blue.png'
};

let A = 0;
let B = 2;

/* single character */

const mas = m => `
    <img
        src="${m.image}"
        alt="${m.name} character"
        class="friend-character"
    >
`;

/* get mix image by two ids */


function getMixImage(a, b) {
    const key = [a.id, b.id].sort().join('-');

    if (key === 'blue-yellow') {
        return 'images/mix-blue-yellow.png';
    }

    return MIX[key] || null;
}

/* character selection */

function fc(el, k) {
    el.innerHTML = '';

    M.forEach((m, i) => {
        const b = document.createElement('button');

        b.className = 'character-option';

        b.innerHTML = `
            <img src="${m.image}" alt="${m.name}">
        `;

        b.setAttribute('aria-label', m.name);
        b.setAttribute('aria-pressed', (k ? B : A) === i);

        b.onclick = () => {
            if (k) {
                B = i;
            } else {
                A = i;
            }
            draw();
        };

        el.append(b);
    });
}

/* render characters */

function draw() {
    fc($('#ca'), 0);
    fc($('#cb'), 1);

    $('#ma').innerHTML = mas(M[A]);
    $('#mb').innerHTML = mas(M[B]);

    const mixImage = getMixImage(M[A], M[B]);

    if (mixImage) {
        $('#fused').innerHTML = `
            <img
                src="${mixImage}"
                alt="Fusion character"
                class="friend-mix-character"
            >
        `;
    } else {
        /* fallback if no mix image exists */
        $('#fused').innerHTML = `
            <div class="friendship-result">
                ${mas(M[A])}
                <span class="friendship-heart">♥</span>
                ${mas(M[B])}
            </div>
        `;
    }

    move($('#slide').value);
}

/* connection animation */

function move(v) {
    v = Number(v);

    const stageWidth = $('#stage').getBoundingClientRect().width;
    const distance = stageWidth * 0.15;
    const movement = distance * (v / 100);

    $('#ma').style.transform = `translateX(${movement}px)`;
    $('#mb').style.transform = `translateX(${-movement}px)`;

    const on = v >= 100;

    $('#ma').style.opacity = on ? 0 : 1;
    $('#mb').style.opacity = on ? 0 : 1;

    $('#fused').style.transform =
        `translate(-50%, -50%) scale(${on ? 1 : 0})`;

    $('#fm').textContent = on
        ? 'A new friendship spirit is born.'
        : '';

    $('#fp').textContent = on
        ? 'When two PICO friends connect, they create a brand-new shared companion.'
        : '';
}

/* slider */

$('#slide').oninput = e => {
    move(e.target.value);
};

/* connect button */

$('#conn').onclick = () => {
    $('#slide').value = 100;
    move(100);
};

/* reset button */

$('#reset').onclick = () => {
    $('#slide').value = 0;
    move(0);
};

draw();
/* =========================
   09. ADVENTURE FIELD GUIDE
   ========================= */

const G = [

    {

        n: 'Ages 6–8',

        t: 'Play & Discover',

        d: 'Simple observation, imagination, nature discoveries and playful challenges.',

        a: 'Little Bug Detective'

    },

    {

        n: 'Ages 9–10',

        t: 'Explore & Collaborate',

        d: 'Teamwork, nature-based games, cooperation and shared discoveries.',

        a: 'Forest Freeze!'

    },

    {

        n: 'Ages 11–12',

        t: 'Challenge & Create',

        d: 'Creative exploration, strategy, role-playing and more advanced outdoor adventures.',

        a: 'Secret Nature Base'

    }

];


tabs(

    $('#at'),

    G,

    g => `

        <div>

            <div class="lbl">

                Featured: ${g.a}

            </div>

            <h2 style="font-size:2.8rem">

                ${g.t}

            </h2>

            <p>${g.d}</p>

        </div>

        <div class="ph" style="height:260px">

            PLACEHOLDER — ${g.a} illustration + PICO UI

        </div>

    `,

    $('#ap')

);


/* =========================
   10. PICO STUDIO
   ========================= */

const SH = [

    '#C9A37A',
    '#18BC73',
    '#FFD43D',
    '#F47FB7'

];


const ST = [

    'Cord',
    'Woven',
    'Clip'

];


const BE = {

    Nature: [

        '#18BC73',
        '#79C5F5'

    ],

    Friendship: [

        '#F47FB7',
        '#B58BE9'

    ],

    Regional: [

        '#FF5828',
        '#FFD43D'

    ],

    Adventure: [

        '#FFD43D',
        '#18BC73'

    ]

};


let shell = 0;

let strap = 0;

let beads = [];


/* Render customization studio */

function studio() {

    $('#pd').style.setProperty(

        '--shell',

        SH[shell]

    );


    $('#sh').innerHTML = SH.map((c, i) => `

        <button

            class="swatch"

            aria-label="Shell ${i + 1}"

            aria-pressed="${i == shell}"

            style="background:${c}"

            data-i="${i}">

        </button>

    `).join('');


    $('#st').innerHTML = ST.map((s, i) => `

        <button

            aria-selected="${i == strap}"

            data-s="${i}">

            ${s}

        </button>

    `).join('');


    $('#bd').innerHTML =

        Object.entries(BE).map(([k, v]) => `

            <div>

                <span class="lbl">

                    ${k} Collection

                </span>

                <br>

                ${v.map(c => `

                    <button

                        class="bead"

                        style="background:${c}"

                        aria-label="${k} bead"

                        data-c="${c}">

                    </button>

                `).join('')}

            </div>

        `).join('');


    $('#brow').innerHTML =

        beads.map((c, i) => `

            <button

                class="bead"

                style="background:${c}"

                aria-label="Remove bead ${i + 1}"

                data-r="${i}">

            </button>

        `).join('');


    $('#sum').textContent =

        `Shell ${shell + 1} · ${ST[strap]} strap · ${beads.length} bead${beads.length == 1 ? '' : 's'}`;

}


/* Customization click events */

document.addEventListener('click', e => {

    const t = e.target;


    /* Change shell */

    if (t.dataset.i != null) {

        shell = +t.dataset.i;

        studio();

    }


    /* Change strap */

    if (

        t.dataset.s != null

        && t.closest('#st')

    ) {

        strap = +t.dataset.s;

        studio();

    }


    /* Add bead */

    if (

        t.dataset.c

        && beads.length < 6

    ) {

        beads.push(t.dataset.c);

        studio();

    }


    /* Remove bead */

    if (t.dataset.r != null) {

        beads.splice(+t.dataset.r, 1);

        studio();

    }

});


/* Reset customization */

$('#rs').onclick = () => {

    shell = 0;

    strap = 0;

    beads = [];

    studio();

};


studio();


/* =========================
   11. PARENT APP
   ========================= */

const P = [

    {

        n: 'Home',

        d: 'Understand daily activities, recent adventures and device status.',

        s: [

            'Today: 2 adventures',

            'Recent: Leaf discovery'

        ]

    },

    {

        n: 'Safety',

        d: 'Manage outdoor safety preferences and friend connections.',

        s: [

            'Friend approvals',

            'Outdoor preferences'

        ]

    },

    {

        n: 'Growth',

        d: 'Celebrate nature discoveries, achievements and friendship milestones.',

        s: [

            'New friendship milestone',

            'Shared nature discovery'

        ]

    },

    {

        n: 'Controls',

        d: 'Manage schedules, School Mode, privacy, permissions and device settings.',

        s: [

            'School Mode',

            'Privacy & permissions'

        ]

    }

];


tabs(

    $('#pt'),

    P,

    p => `${p.d}`,

    $('#pd2')

);


const pt = $('#pt');


[...pt.children].forEach((b, i) => {

    b.addEventListener('click', () => {

        $('#ph').innerHTML = `

            <div>

                <div class="lbl">

                    ${P[i].n}

                </div>

                <h3 style="font-size:1.6rem;margin:1rem 0">

                    ${P[i].n}

                </h3>

                ${P[i].s.map(x => `

                    <p style="background:#fff;border-radius:12px;padding:10px">

                        ${x}

                    </p>

                `).join('')}

            </div>

        `;

    });

});


pt.children[0].click();


/* =========================
   12. FAQ
   ========================= */

const faqData = [

    [

        'Is PICO available to buy?',

        'PICO is a concept product. Availability and prices are not confirmed.'

    ],

    [

        'Does the game happen on the screen?',

        'No — the adventures happen outdoors. The device supports them.'

    ],

    [

        'What is the Parent App?',

        'A companion app for staying connected to your child’s adventures, with privacy controls.'

    ]

];


$('#faq').innerHTML =

    faqData.map(([q, a]) => `

        <button aria-expanded="false">

            ${q}

        </button>

        <p hidden style="margin:0 0 1rem">

            ${a}

        </p>

    `).join('');


$$('#faq button').forEach(b => {

    b.onclick = () => {

        const o =

            b.getAttribute('aria-expanded') == 'true';

        b.setAttribute('aria-expanded', !o);

        b.nextElementSibling.hidden = o;

    };

});


/* =========================
   13. DISCOVERY PASSPORT
   ========================= */

const F = [

    'Ladybugs have spots as a warning to predators.',

    'Leaves breathe through tiny pores called stomata.',

    'Acorns can take years to become a small oak.'

];


let got = [];


/* Load previous discoveries */

try {

    got = JSON.parse(

        localStorage.getItem('pp') || '[]'

    );

} catch (e) {}


/* Update passport */

function pass() {

    $('#pc').textContent = got.length + '/3';

    $('#pl').innerHTML =

        got.length

        ? got.map(i => F[i]).join('<br><br>')

        : 'Hidden discoveries are tucked around the page. Totally optional.';

}


/* Hidden discoveries */

$$('.hs').forEach(h => {

    if (got.includes(+h.dataset.d)) {

        h.hidden = true;

    }

    h.onclick = () => {

        const i = +h.dataset.d;

        if (!got.includes(i)) {

            got.push(i);

        }

        try {

            localStorage.setItem(

                'pp',

                JSON.stringify(got)

            );

        } catch (e) {}

        h.hidden = true;

        $('#pbox').hidden = false;

        $('#pb').setAttribute(

            'aria-expanded',

            true

        );

        pass();

        alert(F[i]);

    };

});


/* Open and close passport */

$('#pb').onclick = () => {

    const h =

        $('#pbox').hidden = !$('#pbox').hidden;

    $('#pb').setAttribute(

        'aria-expanded',

        !h

    );

};


pass();


/* =========================
   14. HERO CHARACTERS
   ========================= */

$('#hm').innerHTML =

    mas(M[0]) + mas(M[1]);


/* =========================
   15. FINAL CTA
   ========================= */

$('#int').onclick = () => {

    $('#intm').textContent =

        'Thanks — interest noted on this device. PICO is a concept product; no purchase is available.';

};
/* =========================
   PRODUCT SHOWCASE ANIMATION
   ========================= */

const productHero = document.querySelector(
    '.pds-product'
);

const productIntro = document.querySelector(
    '#pico-design-showcase'
);

const productFeatures = document.querySelectorAll(
    '.device-feature'
);

const productDetailImage = document.querySelector(
    '#device-detail-image'
);

const reduceProductMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


/* Floating product on scroll */

window.addEventListener('scroll', () => {

    if (!productHero || !productIntro) return;

    if (window.innerWidth <= 860 ||
        reduceProductMotion) return;

    const rect = productIntro.getBoundingClientRect();

    if (rect.bottom < 0 ||
        rect.top > window.innerHeight) return;

    const progress = Math.max(
        0,
        Math.min(1, -rect.top / rect.height)
    );

    const rotation = -12 + progress * 16;

    const movement = progress * 100;

    const scale = 1 + progress * 0.12;

    productHero.style.transform = `
        translateY(${movement}px)
        rotate(${rotation}deg)
        scale(${scale})
    `;

}, { passive: true });


/* Change product detail on scroll */

let imageChangeTimer;

const productObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            productFeatures.forEach(feature => {
                feature.classList.remove('active');
            });

            entry.target.classList.add('active');

            const nextImage =
                entry.target.dataset.image;

            if (!productDetailImage || !nextImage) return;

           clearTimeout(imageChangeTimer);

if (reduceProductMotion) {
    productDetailImage.src = nextImage;
    return;
}

productDetailImage.classList.add('is-changing');

imageChangeTimer = setTimeout(() => {

    productDetailImage.src = nextImage;

    productDetailImage.classList.remove('is-changing');

}, 300);
        });

    },

    {
        rootMargin: '-35% 0px -35% 0px',
        threshold: 0
    }

);

productFeatures.forEach(feature => {
    productObserver.observe(feature);
});


if (productFeatures.length) {

    productFeatures[0].classList.add('active');

}
/* =========================
   INTERACTIVE PICO EXPERIENCE
   ========================= */

(() => {

    const root = document.querySelector('#experience');

    if (!root) return;

    const ex = selector => root.querySelector(selector);

    const exAll = selector =>
        [...root.querySelectorAll(selector)];


    /* =========================
       SCREEN DATA
       ========================= */

    const screens = {
       guardians: {
    image: 'images/screen-guardians.png',
    category: '05 / WOOD BEAT CHALLENGE',
    title: 'Listen to nature.',
    subtitle: 'Every tree has a story.',
    description: 'Discover the different sounds of wood through gentle taps and playful outdoor exploration.',
    icon: '🌳',
    label: 'Wood Beat Challenge',
    action: 'Start listening ↗',
    next: 'guardiansRecording',
    parent: 'guardians'
},

guardiansRecording: {
    image: 'images/screen-guardians-01.png',
    category: '05 / SOUND RECORDING',
    title: 'Tap, tap, tap.',
    subtitle: 'Listen a little closer.',
    description: 'Gently tap the wood three times and use the built-in microphone to record its unique sound.',
    icon: '🎵',
    label: 'Record Knock',
    action: 'Analyse sound ↗',
    next: 'guardiansSound',
    parent: 'guardians'
},

guardiansSound: {
    image: 'images/screen-guardians-02.png',
    category: '05 / SOUND ANALYSIS',
    title: 'The secret sounds of wood.',
    subtitle: 'Curiosity meets science.',
    description: 'AI explores sound patterns and suggests possible conditions of fallen wood for further observation.',
    icon: '🔊',
    label: 'Sound Check',
    action: 'Next challenge ↗',
    next: 'guardiansBug',
    parent: 'guardians'
},

guardiansBug: {
    image: 'images/screen-guardians-03.png',
    category: '05 / LITTLE BUG DETECTIVE',
    title: 'Tiny creatures.',
    subtitle: 'Big discoveries.',
    description: 'Become a little nature detective and discover the fascinating world of insects.',
    icon: '🐞',
    label: 'Little Bug Detective',
    action: 'Start observing ↗',
    next: 'guardiansObserve',
    parent: 'guardians'
},

guardiansObserve: {
    image: 'images/screen-guardians-04.png',
    category: '05 / BUG OBSERVATION',
    title: 'Look a little closer.',
    subtitle: 'Discover the tiny details.',
    description: 'Observe the colours, shapes and behaviours of insects without disturbing their natural habitats.',
    icon: '🔍',
    label: 'Bug Observation',
    action: 'Identify the insect ↗',
    next: 'guardiansIdentify',
    parent: 'guardians'
},

guardiansIdentify: {
    image: 'images/screen-guardians-05.png',
    category: '05 / BUG IDENTIFICATION',
    title: 'Meet the ladybug.',
    subtitle: 'A tiny neighbour.',
    description: 'Learn about insects, their habitats, food and interesting characteristics through AI-assisted recognition.',
    icon: '🐞',
    label: 'Nature Learning',
    action: 'Save discovery ↗',
    next: 'guardiansBadge',
    parent: 'guardians'
},

guardiansBadge: {
    image: 'images/screen-guardians-06.png',
    category: '05 / CHALLENGE COMPLETE',
    title: 'You did it!',
    subtitle: 'A little explorer grows.',
    description: 'Celebrate your discovery and unlock a special Bug Explorer Badge for your collection.',
    icon: '🏅',
    label: 'Bug Explorer Badge',
    action: 'Next adventure ↗',
    next: 'guardiansHabitat',
    parent: 'guardians'
},

guardiansHabitat: {
    image: 'images/screen-guardians-07.png',
    category: '05 / LITTLE BUG ARCHITECT',
    title: 'Every creature needs a home.',
    subtitle: 'Discover their little world.',
    description: 'Explore natural insect habitats, from tree bark and fallen leaves to tiny nests.',
    icon: '🌿',
    label: 'Discover Their Homes',
    action: 'Build a tiny home ↗',
    next: 'guardiansBuild',
    parent: 'guardians'
},

guardiansBuild: {
    image: 'images/screen-guardians-08.png',
    category: '05 / BUG HOTEL',
    title: 'Build something little.',
    subtitle: 'Care for nature.',
    description: 'Use natural materials to create a small insect shelter in a safe and permitted area.',
    icon: '🏡',
    label: 'Build a Tiny Home',
    action: 'Record your discovery ↗',
    next: 'guardiansData',
    parent: 'guardians'
},

guardiansData: {
    image: 'images/screen-guardians-09.png',
    category: '05 / NATURE OBSERVATION',
    title: 'Little explorers.',
    subtitle: 'Big impact.',
    description: 'Record photos, sounds and environmental observations that could contribute to nature conservation.',
    icon: '📷',
    label: 'Nature Observation',
    action: 'Analyse discovery ↗',
    next: 'guardiansAnalysis',
    parent: 'guardians'
},

guardiansAnalysis: {
    image: 'images/screen-guardians-10.png',
    category: '05 / AI ANALYSIS',
    title: 'Curiosity meets science.',
    subtitle: 'Every discovery matters.',
    description: 'AI analyses environmental observations and prepares potential research data for expert review.',
    icon: '🔬',
    label: 'AI Analysis',
    action: 'Review and submit ↗',
    next: 'guardiansSubmit',
    parent: 'guardians'
},

guardiansSubmit: {
    image: 'images/screen-guardians-11.png',
    category: '05 / NATURE CONTRIBUTION',
    title: 'Small actions. Big change.',
    subtitle: 'Together, we protect nature.',
    description: 'With parental permission, privacy protection and expert review, verified observations could be shared with relevant environmental departments.',
    icon: '🌍',
    label: 'Nature Contribution',
    action: 'Explore again ↗',
    next: 'explore',
    parent: 'guardians'
},
onboarding: {
    image: 'images/screen-onboarding.png',
    category: '01 / ONBOARDING',
    title: 'Meet PICO.',
    subtitle: 'Your adventure begins.',
    description: 'Welcome to a little world filled with nature, friendship and endless discoveries.',
    icon: '✨',
    label: 'Welcome to PICO',
    action: "Let's go ↗",
    next: 'onboardingIntro',
    parent: 'onboarding'
},

onboardingIntro: {
    image: 'images/screen-onboarding-01.png',
    category: '01 / GET STARTED',
    title: 'Hey, explorer!',
    subtitle: 'A whole world awaits.',
    description: 'Meet your little companion and begin your very own adventure.',
    icon: '🌱',
    label: 'Get Started',
    action: 'Get started ↗',
    next: 'onboardingAge',
    parent: 'onboarding'
},

onboardingAge: {
    image: 'images/screen-onboarding-02.png',
    category: '01 / CHOOSE YOUR AGE',
    title: 'Every explorer is different.',
    subtitle: 'Find your own adventure.',
    description: 'Choose your age to discover activities and experiences designed just for you.',
    icon: '🌟',
    label: 'Choose Age',
    action: 'Preview age selection ↗',
    next: 'onboardingAge6',
    parent: 'onboarding'
},

onboardingAge6: {
    image: 'images/screen-onboarding-03.png',
    category: '01 / AGE SELECTION',
    title: 'Little explorer.',
    subtitle: 'Six years old.',
    description: 'Discover nature through simple, playful and age-appropriate adventures.',
    icon: '🌱',
    label: 'Age 6',
    action: 'Preview next age ↗',
    next: 'onboardingAge7',
    parent: 'onboarding'
},

onboardingAge7: {
    image: 'images/screen-onboarding-04.png',
    category: '01 / AGE SELECTION',
    title: 'Growing curiosity.',
    subtitle: 'Seven years old.',
    description: 'Explore new challenges and discover the little wonders around you.',
    icon: '🍃',
    label: 'Age 7',
    action: 'Preview next age ↗',
    next: 'onboardingAge8',
    parent: 'onboarding'
},

onboardingAge8: {
    image: 'images/screen-onboarding-05.png',
    category: '01 / AGE SELECTION',
    title: 'Bigger adventures.',
    subtitle: 'Eight years old.',
    description: 'Build confidence through nature exploration, discovery and playful challenges.',
    icon: '🌳',
    label: 'Age 8',
    action: 'Continue ↗',
    next: 'onboardingName',
    parent: 'onboarding'
},

onboardingName: {
    image: 'images/screen-onboarding-06.png',
    category: '01 / YOUR NAME',
    title: "What's your name?",
    subtitle: 'Make it yours.',
    description: 'Give your adventure a personal touch by choosing your own nickname.',
    icon: '✏️',
    label: 'Your Nickname',
    action: 'Choose your buddy ↗',
    next: 'onboardingBuddy',
    parent: 'onboarding'
},

onboardingBuddy: {
    image: 'images/screen-onboarding-07.png',
    category: '01 / PICK YOUR BUDDY',
    title: 'Meet your little friend.',
    subtitle: 'A companion for every adventure.',
    description: 'Choose a Friendship Spirit with its own unique personality to explore the world with you.',
    icon: '💗',
    label: 'Pick Your Buddy',
    action: 'Meet my buddy ↗',
    next: 'onboardingComplete',
    parent: 'onboarding'
},

onboardingComplete: {
    image: 'images/screen-onboarding-08.png',
    category: '01 / ALL DONE',
    title: "You're all done!",
    subtitle: 'A little friendship begins.',
    description: 'Your PICO is ready. Step outside, discover nature and create wonderful memories together.',
    icon: '🎉',
    label: 'Setup Complete',
    action: "Let's explore ↗",
    next: 'home',
    parent: 'onboarding'
},
        home: {
    image: 'images/screen-mood-01.png',
    category: '01 / MOOD CHECK',
    title: 'How are you today?',
    subtitle: 'Every feeling matters.',
    description: 'Start your day by sharing how you feel with your little companion.',
    icon: '🌼',
    label: 'Daily Mood',
    action: 'Choose your mood ↗',
    next: 'moodSelected',
    parent: 'home'
},

moodSelected: {
    image: 'images/screen-mood-02.png',
    category: '01 / MOOD CHECK',
    title: 'A little moment.',
    subtitle: 'Just for you.',
    description: 'Express your feelings through playful little characters.',
    icon: '💗',
    label: 'Mood Selected',
    action: 'Continue ↗',
    next: 'homeMain',
    parent: 'home'
},

homeMain: {
    image: 'images/screen-home.png',
    category: '01 / HOME',
    title: 'Your little world.',
    subtitle: 'Ready to explore.',
    description: 'A little companion for everyday discoveries, adventures and real-world friendships.',
    icon: '🌼',
    label: 'Hello, Explorer!',
    action: 'Say hello ↗',
    next: 'homePlayful',
    parent: 'home'
},

homePlayful: {
    image: 'images/screen-home-02.png',
    category: '01 / PHYSICAL INTERACTION',
    title: 'Shake it. See it react.',
    subtitle: 'A companion that feels alive.',
    description: 'Shake PICO and watch your little companion lose its balance. Physical movements bring playful reactions to life, creating a more tangible and emotional connection.',
    icon: '✨',
    label: 'Physical Interaction',
    action: 'Start exploring ↗',
    next: 'explore',
    parent: 'home'
},


        explore: {
    image: 'images/screen-explore.png',
    category: '02 / EXPLORE NATURE',
    title: 'Adventure is everywhere.',
    subtitle: 'Find your next discovery.',
    description: 'Explore an interactive map filled with nearby nature challenges, hidden discoveries and safe outdoor adventures.',
    icon: '🍃',
    label: 'Explore Map',
    action: 'View challenges ↗',
    next: 'nearbyChallenges',
    parent: 'explore'
},

nearbyChallenges: {
    image: 'images/screen-explore-01.png',
    category: '02 / NEARBY CHALLENGES',
    title: 'Choose your adventure.',
    subtitle: 'Something new every day.',
    description: 'Discover nearby activities, from collecting leaves and recording tree sounds to observing insects.',
    icon: '🌳',
    label: 'Nearby Challenges',
    action: 'Start Leaf Hunter ↗',
    next: 'discovery',
    parent: 'explore'
},

discovery: {
    image: 'images/screen-explore-02.png',
    category: '02 / LEAF HUNTER',
    title: 'Little leaves.',
    subtitle: 'Big discoveries.',
    description: 'Explore nature through playful challenges. Find three different types of leaves and track your progress along the way.',
    icon: '🍃',
    label: 'Leaf Hunter',
    action: 'Take a photo ↗',
    next: 'leafRecognition',
    parent: 'explore'
},

leafRecognition: {
    image: 'images/screen-explore-03.png',
    category: '02 / AI RECOGNITION',
    title: 'Look a little closer.',
    subtitle: 'Curiosity meets technology.',
    description: 'Use the built-in camera and AI recognition to discover and identify natural objects while respecting their habitats.',
    icon: '📷',
    label: 'AI Nature Recognition',
    action: 'Learn more ↗',
    next: 'leafLearning',
    parent: 'explore'
},

leafLearning: {
    image: 'images/screen-explore-04.png',
    category: '02 / NATURE LEARNING',
    title: 'Nature tells a story.',
    subtitle: 'Discover the little details.',
    description: 'Learn about leaf shapes, edges, veins and the trees they belong to through playful visual explanations.',
    icon: '🌱',
    label: 'Learn More',
    action: 'Continue ↗',
    next: 'discoveryResult',
    parent: 'explore'
},

discoveryResult: {
    image: 'images/screen-explore-05.png',
    category: '02 / DISCOVERY COMPLETE',
    title: 'You did it!',
    subtitle: 'A little discovery to remember.',
    description: 'Celebrate your discovery and save it to your personal Nature Collection. Every adventure becomes a little memory.',
    icon: '⭐',
    label: 'Discovery Complete',
    action: 'Save to collection ↗',
    next: 'collection',
    parent: 'explore'
},

        
        adventure: {
    image: 'images/screen-adventure.png',
    category: '03 / PLAY TOGETHER',
    title: 'Ready for adventure?',
    subtitle: 'More fun with friends.',
    description: 'Rediscover classic outdoor games with PICO. Grab your little companion and get ready for a forest adventure.',
    icon: '🌳',
    label: 'Nature Hide & Seek',
    action: 'Learn how to play ↗',
    next: 'hideSeekIntro',
    parent: 'adventure'
},

hideSeekIntro: {
    image: 'images/screen-adventure-01.png',
    category: '03 / HOW TO PLAY',
    title: 'Ready or not.',
    subtitle: 'Here I come!',
    description: 'Hiders find a safe hiding spot while seekers count and prepare for the adventure.',
    icon: '🍃',
    label: 'Hide & Seek',
    action: 'Discover the clues ↗',
    next: 'hideSeekClues',
    parent: 'adventure'
},

hideSeekClues: {
    image: 'images/screen-adventure-02.png',
    category: '03 / NATURE CLUES',
    title: 'Follow nature.',
    subtitle: 'Find your friends.',
    description: 'Explore your surroundings and discover natural clues that help you find your hidden friends.',
    icon: '🔍',
    label: 'Nature Clues',
    action: 'Continue ↗',
    next: 'hideSeekTouch',
    parent: 'adventure'
},

hideSeekTouch: {
    image: 'images/screen-adventure-03.png',
    category: '03 / PHYSICAL CONNECTION',
    title: 'Found you!',
    subtitle: 'A little touch.',
    description: 'When you find a friend, touch your PICO devices together to confirm the discovery.',
    icon: '✨',
    label: 'Touch to Confirm',
    action: "I'm ready ↗",
    next: 'hideSeekRole',
    parent: 'adventure'
},

hideSeekRole: {
    image: 'images/screen-adventure-04.png',
    category: '03 / CHOOSE YOUR ROLE',
    title: 'Who will you be?',
    subtitle: 'Every role is an adventure.',
    description: 'Become a seeker, hider or detective. Each role offers a different way to explore and play together.',
    icon: '🌟',
    label: 'Choose a Role',
    action: 'Start as seeker ↗',
    next: 'game',
    parent: 'adventure'
},

game: {
    image: 'images/screen-adventure-05.png',
    category: '03 / GAME START',
    title: 'Find your friends.',
    subtitle: 'Let nature guide you.',
    description: 'Use Leaf Vision, Owl Ears and Forest Hint to discover clues and find your hidden friends.',
    icon: '🔍',
    label: 'Game Start',
    action: 'Find a friend ↗',
    next: 'hideSeekFound',
    parent: 'adventure'
},

hideSeekFound: {
    image: 'images/screen-adventure-06.png',
    category: '03 / FRIENDS FOUND',
    title: 'Together again!',
    subtitle: 'Three out of three.',
    description: 'All friends have been found! Celebrate your teamwork and the little memories you created together.',
    icon: '💗',
    label: 'All Friends Found',
    action: 'Finish the game ↗',
    next: 'hideSeekEnd',
    parent: 'adventure'
},

hideSeekEnd: {
    image: 'images/screen-adventure-07.png',
    category: '03 / GAME OVER',
    title: "Time's up!",
    subtitle: 'Until the next adventure.',
    description: 'Every game is a chance to explore nature, laugh together and build real friendships.',
    icon: '🏆',
    label: 'Game Complete',
    action: 'Play again ↗',
    next: 'adventure',
    parent: 'adventure'
},

        friends: {
    image: 'images/screen-friends.png',
    category: '04 / MAKE FRIENDS',
    title: 'Two friends.',
    subtitle: 'One little world.',
    description: 'Touch two PICO devices together to start a new friendship.',
    icon: '💗',
    label: 'Better Together',
    action: 'Touch to connect ↗',
    next: 'connecting',
    parent: 'friends'
},

connecting: {
    image: 'images/screen-friends-01.png',
    category: '04 / CONNECTING',
    title: 'A little hello.',
    subtitle: 'Connecting two worlds.',
    description: 'Bring two PICO devices together and watch a new connection come to life.',
    icon: '✨',
    label: 'Connecting',
    action: 'Complete connection ↗',
    next: 'connected',
    parent: 'friends'
},

connected: {
    image: 'images/screen-connected.png',
    category: '04 / CONNECTION SUCCESS',
    title: 'A new friendship.',
    subtitle: 'Together is better.',
    description: 'Celebrate a new real-world friendship.',
    icon: '💗',
    label: 'Connected!',
    action: 'Discover OUR MIX ↗',
    next: 'friendMix',
    parent: 'friends'
},

friendMix: {
    image: 'images/screen-friends-02.png',
    category: '04 / OUR MIX',
    title: 'Something uniquely ours.',
    subtitle: 'Two spirits become one.',
    description: 'Discover a unique Friendship Spirit created from two friends.',
    icon: '🌟',
    label: 'OUR MIX',
    action: 'Visit the garden ↗',
    next: 'friendGarden',
    parent: 'friends'
},

friendGarden: {
    image: 'images/screen-friends-03.png',
    category: '04 / FRIENDSHIP GARDEN',
    title: 'Watch friendships grow.',
    subtitle: 'Little connections, big memories.',
    description: 'Collect Friendship Spirits and celebrate shared adventures.',
    icon: '🌱',
    label: 'Friendship Garden',
    action: 'Meet your friends ↗',
    next: 'friendProfile',
    parent: 'friends'
},

friendProfile: {
    image: 'images/screen-friends-04.png',
    category: '04 / FRIEND PROFILE',
    title: 'Every friend is special.',
    subtitle: 'More adventures together.',
    description: 'Rediscover the friends and memories made along the way.',
    icon: '🌼',
    label: 'My Friends',
    action: 'View collection ↗',
    next: 'collection',
    parent: 'friends'
},

         collection: {
    image: 'images/screen-collection.png',
    category: '05 / MY COLLECTION',
    title: 'Little memories.',
    subtitle: 'Worth keeping.',
    description: 'Collect nature discoveries, achievements and friendship spirits. Every adventure becomes a little memory.',
    icon: '⭐',
    label: 'My Collection',
    action: 'View leaf collection ↗',
    next: 'leafCollection',
    parent: 'collection'
},

leafCollection: {
    image: 'images/screen-collection-01.png',
    category: '05 / LEAF COLLECTION',
    title: 'Every leaf tells a story.',
    subtitle: 'Your own little forest.',
    description: 'Collect different leaves through outdoor adventures and discover their unique shapes, colours and textures.',
    icon: '🍃',
    label: 'Leaf Collection',
    action: 'Explore again ↗',
    next: 'explore',
    parent: 'collection'
},


        character: {
    image: 'images/screen-character.png',
    category: '06 / MY CHARACTER',
    title: 'Little things.',
    subtitle: 'Made yours.',
    description: 'Give your little companion a personality of its own. Explore character customisation, outfits and playful accessories.',
    icon: '🌸',
    label: 'My Character',
    action: 'Change outfit ↗',
    next: 'wardrobe',
    parent: 'character'
},

 wardrobe: {
    image: 'images/screen-character-01.png',
    category: '06 / WARDROBE',
    title: 'Dress up.',
    subtitle: 'Express yourself.',
    description: 'Explore colourful outfits and playful accessories.',
    icon: '👕',
    label: 'Change Look',
    action: 'Try an outfit ↗',
    next: 'wardrobeSelected',
    parent: 'character'
},

wardrobeSelected: {
    image: 'images/screen-character-02.png',
    category: '06 / WARDROBE',
    title: 'A whole new look.',
    subtitle: 'Made just for you.',
    description: 'Mix and match your favourite outfits to create your own unique character.',
    icon: '👕',
    label: 'New Outfit',
    action: 'Return home ↗',
    next: 'home',
    parent: 'character'
},


        camera: {

            image: 'images/screen-camera.png',

            category: '07 / CAMERA',

            title: 'Capture curiosity.',

            subtitle: 'Discover more.',

            description:
                'Use the PICO camera to observe the natural world. Try a simulated nature discovery in this interactive demo.',

            icon: '📷',

            label: 'Nature Camera',

            action: 'Simulate a photo ↗',

            next: 'discoveryResult',

            parent: 'explore'

        }

    };


    /* =========================
       MAIN NAVIGATION ORDER
       ========================= */

    const mainScreens = [

        'home',

        'explore',

        'adventure',

        'friends',

        'collection',

        'character'

    ];

    let currentScreen = 'home';

    let screenRequest = 0;


    /* =========================
       IMAGE REFERENCES
       ========================= */

    const deviceImage =
        ex('#experience-device-image');

    const screenImage =
        ex('#experience-screen-image');

    const fallback =
        ex('#experience-fallback');

    const hotspots =
        ex('#experience-hotspots');


    /* =========================
       DEVICE IMAGE FALLBACK
       ========================= */

    function checkDeviceImage() {

        const missing =
            deviceImage.complete &&
            deviceImage.naturalWidth === 0;

        ex('#experience-device')
            .classList.toggle('no-device', missing);

    }

    deviceImage.addEventListener(
        'load',
        checkDeviceImage
    );

    deviceImage.addEventListener(
        'error',
        checkDeviceImage
    );

    checkDeviceImage();


    /* =========================
       TEMPORARY SCREEN CONTENT
       ========================= */

    function renderFallback(key) {

        const page = screens[key];

        if (key === 'home') {

            fallback.innerHTML = `

                <div class="fallback-screen-title">
                    Hello, Explorer!
                </div>

                <div class="fallback-home-grid">

                    <button
                        data-fallback="explore"
                        style="background:#DDF0D5">

                        <span>🍃</span>
                        Explore

                    </button>

                    <button
                        data-fallback="adventure"
                        style="background:#FFF1BC">

                        <span>⭐</span>
                        Play

                    </button>

                    <button
                        data-fallback="friends"
                        style="background:#FBDDEB">

                        <span>♥</span>
                        Friends

                    </button>

                    <button
                        data-fallback="character"
                        style="background:#E8DDF8">

                        <span>🌸</span>
                        Me

                    </button>

                </div>

                <button
                    class="fallback-screen-button"
                    data-fallback="collection">

                    My Collection

                </button>

            `;

        } else {

            fallback.innerHTML = `

                <div class="fallback-screen-label">
                    PICO
                </div>

                <div class="fallback-screen-icon">
                    ${page.icon}
                </div>

                <div class="fallback-screen-title">
                    ${page.label}
                </div>

                <button
                    class="fallback-screen-button"
                    data-fallback="${page.next}">

                    ${page.action}

                </button>

            `;

        }

        fallback
            .querySelectorAll('[data-fallback]')
            .forEach(button => {

                button.addEventListener('click', () => {

                    showScreen(button.dataset.fallback);

                });

            });

    }


    /* =========================
       SCREEN CLICK ZONES
       ========================= */

    const screenZones = {

        home: [

            {
                x: 5,
                y: 34,
                w: 44,
                h: 24,
                target: 'explore',
                label: 'Explore Nature'
            },

            {
                x: 51,
                y: 34,
                w: 44,
                h: 24,
                target: 'adventure',
                label: 'Play Together'
            },

            {
                x: 5,
                y: 60,
                w: 44,
                h: 23,
                target: 'friends',
                label: 'Make Friends'
            },

            {
                x: 51,
                y: 60,
                w: 44,
                h: 23,
                target: 'character',
                label: 'My Character'
            },

            {
                x: 20,
                y: 86,
                w: 60,
                h: 12,
                target: 'collection',
                label: 'My Collection'
            }

        ]

    };


    function renderHotspots(key) {

        hotspots.innerHTML = '';

        const zones = screenZones[key] || [

            {
                x: 8,
                y: 74,
                w: 84,
                h: 23,
                target: screens[key].next,
                label: screens[key].action
            }

        ];

        zones.forEach(zone => {

            const button =
                document.createElement('button');

            button.className =
                'experience-screen-zone';

            button.style.left = zone.x + '%';

            button.style.top = zone.y + '%';

            button.style.width = zone.w + '%';

            button.style.height = zone.h + '%';

            button.setAttribute(
                'aria-label',
                zone.label
            );

            button.title = zone.label;

            button.addEventListener('click', () => {

                showScreen(zone.target);

            });

            hotspots.appendChild(button);

        });

    }
/* PICO — Screen Swipe Navigation */

const picoSwipeScreen = document.getElementById(
    'experience-screen'
);

let picoStartX = 0;
let picoStartY = 0;
let picoDragging = false;
let picoPointerId = null;
let picoSuppressClick = false;

picoSwipeScreen.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;

    picoSuppressClick = false;
    picoStartX = e.clientX;
    picoStartY = e.clientY;
    picoPointerId = e.pointerId;
    picoDragging = true;
});

window.addEventListener('pointerup', (e) => {
    if (!picoDragging || e.pointerId !== picoPointerId) return;

    picoDragging = false;

    const distanceX = e.clientX - picoStartX;
    const distanceY = e.clientY - picoStartY;

    if (
        Math.abs(distanceX) < 35 ||
        Math.abs(distanceX) <= Math.abs(distanceY)
    ) return;

    picoSuppressClick = true;

    const parent = screens[currentScreen]?.parent;
    const index = mainScreens.indexOf(
        mainScreens.includes(currentScreen)
            ? currentScreen : parent
    );

    if (index === -1) return;

    const direction = distanceX < 0 ? 1 : -1;

    const nextIndex =
        (index + direction + mainScreens.length)
        % mainScreens.length;

    showScreen(mainScreens[nextIndex]);

    if (!window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches) {
        picoSwipeScreen.animate(
            [
                {
                    opacity: 0.6
                },
                {
                    opacity: 1
                }
            ],
            {
                duration: 260,
                easing: 'ease-out'
            }
        );
    }
});

window.addEventListener('pointercancel', () => {
    picoDragging = false;
});

picoSwipeScreen.addEventListener('click', (e) => {
    if (picoSuppressClick) {
        e.preventDefault();
        e.stopImmediatePropagation();
        picoSuppressClick = false;
    }
}, true);

picoSwipeScreen.addEventListener('dragstart', (e) => {
    e.preventDefault();
});

    /* =========================
       DISPLAY SCREEN
       ========================= */

    function showScreen(key) {

        if (!screens[key]) return;

        currentScreen = key;

        const page = screens[key];

        const request = ++screenRequest;


        /* Update navigation */

        exAll('.experience-tab').forEach(tab => {

            const selected =
                tab.dataset.screen === page.parent;

            tab.classList.toggle(
                'active',
                selected
            );

            tab.setAttribute(
                'aria-pressed',
                selected
            );

        });


       /* Update descriptions — EN / JP */

const isJP = document.documentElement.lang
    .toLowerCase()
    .startsWith('ja');

const experienceJP = {
    home: {
        category: '02 / 気分チェック',
        title: '今日はどんな気分？',
        subtitle: 'どんな気持ちも大切に。',
        description: '小さな相棒に今の気持ちを伝えて、一日を始めよう。',
        action: '気分を選ぶ ↗'
    },

    moodSelected: {
        category: '02 / 気分チェック',
        title: '小さなひととき。',
        subtitle: 'きみだけの時間。',
        description: 'かわいいキャラクターを通して、自分の気持ちを表現しよう。',
        action: '次へ進む ↗'
    },

    homeMain: {
        category: '02 / ホーム',
        title: 'きみの小さな世界。',
        subtitle: '冒険に出かけよう。',
        description: '毎日の発見や冒険、友だちとのつながりを楽しもう。',
        action: '冒険を始める ↗'
    }
};

const copy = isJP && experienceJP[key]
    ? experienceJP[key]
    : page;

ex('#experience-category').textContent = copy.category;
ex('#experience-title').textContent = copy.title;
ex('#experience-subtitle').textContent = copy.subtitle;
ex('#experience-description-text').textContent = copy.description;
ex('#experience-try').textContent = copy.action;


        /* Show temporary UI first */

        screenImage.hidden = true;

        fallback.hidden = false;

        hotspots.innerHTML = '';

        renderFallback(key);


        /* Load original Figma screen */

        const preload = new Image();

        preload.onload = () => {

            if (request !== screenRequest) return;

            screenImage.src = page.image;

            screenImage.alt = page.label;

            screenImage.hidden = false;

            fallback.hidden = true;

            renderHotspots(key);

        };

        preload.onerror = () => {

            if (request !== screenRequest) return;

            screenImage.hidden = true;

            fallback.hidden = false;

            hotspots.innerHTML = '';

        };

        preload.src = page.image;

    }

     /* PICO Experience — Language Sync */

const experienceLanguageObserver = new MutationObserver(() => {

    showScreen(currentScreen);

});

experienceLanguageObserver.observe(
    document.documentElement,
    {
        attributes: true,
        attributeFilter: ['lang']
    }
);
    /* =========================
       NEXT / PREVIOUS SCREEN
       ========================= */

    function moveScreen(direction) {
    const parent = screens[currentScreen].parent;

    const group = Object.keys(screens).filter(
        key => screens[key].parent === parent
    );

    if (!group.length) return;

    const index = group.indexOf(currentScreen);

    const nextIndex =
        (index + direction + group.length) % group.length;

    showScreen(group[nextIndex]);

    if (!window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches) {
        screenImage.animate(
            [
                {
                    transform: `translateX(${direction * 25}%)`,
                    opacity: 0
                },
                {
                    transform: 'translateX(0)',
                    opacity: 1
                }
            ],
            {
                duration: 280,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
            }
        );
    }
}


    /* =========================
       LEFT MENU EVENTS
       ========================= */

    exAll('.experience-tab').forEach(tab => {

        tab.addEventListener('click', () => {

            showScreen(tab.dataset.screen);

        });

    });


    /* =========================
       PHYSICAL BUTTON EVENTS
       ========================= */

    exAll('.device-hotspot').forEach(button => {

        button.addEventListener('click', () => {

            const action = button.dataset.action;

            if (action === 'next') {

                moveScreen(1);

            } else {

                showScreen(action);

            }

        });

    });


    /* =========================
       DEMO CONTROL BUTTONS
       ========================= */

    ex('#experience-prev')
        .addEventListener('click', () => {

            moveScreen(-1);

        });

    ex('#experience-next')
        .addEventListener('click', () => {

            moveScreen(1);

        });

    ex('#experience-home')
        .addEventListener('click', () => {

            showScreen('home');

        });

    ex('#experience-reset')
        .addEventListener('click', () => {

            showScreen('home');

        });

    ex('#experience-try')
        .addEventListener('click', () => {

            showScreen(
                screens[currentScreen].next
            );

        });


    /* =========================
       INITIAL SCREEN
       ========================= */

    showScreen('home');

})();
/* Remove native tooltip from PICO buttons */

document.querySelectorAll(
    '#experience [title]'
).forEach(button => {
    button.removeAttribute('title');
});

document.querySelector('#experience-hotspots')
    ?.addEventListener('mouseover', event => {
        event.target.removeAttribute('title');
    });
    /* ==========================================
   PICO LANGUAGE TRANSLATION
   ========================================== */

(() => {

    const toggle =
        document.querySelector('#language-toggle');

    const dropdown =
        document.querySelector('#language-dropdown');

    const current =
        document.querySelector('#current-language');

    if (!toggle || !dropdown || !current) return;


    /* English / Japanese dictionary */

    const translations = {

        /* Navigation */

        "The Device":
            "デバイス",

        "The World":
            "PICOの世界",

        "For Parents":
            "保護者の方へ",

        "Our Story":
            "私たちについて",

        "Get PICO":
            "PICOを手に入れる",

        "Try PICO":
            "PICOを体験する",


        /* Hero */

        "Little":
            "小さな",

        "Connections.":
            "つながり。",

        "Big Discoveries.":
            "大きな発見。",

        "A little companion for curious minds,":
            "好奇心いっぱいの子どもたちへ。",

        "outdoor adventures, and real-world friendships.":
            "自然の冒険と、リアルな友情を育む小さなパートナー。",

        "A little companion for curious minds, outdoor adventures, and real-world friendships.":
            "好奇心いっぱいの子どもたちへ。自然の冒険と、リアルな友情を育む小さなパートナー。",

        "Meet PICO":
            "PICOを知る",

        "Explore Their World":
            "PICOの世界を探検する",


        /* Journey cards */

        "Explore":
            "自然を",

        "Nature":
            "探検する",

        "Play":
            "一緒に",

        "Together":
            "遊ぼう",

        "Connect":
            "つながる",

        "Friends":
            "友だちと",


        /* Product introduction */

        "Made to be held.":
            "手のひらに、ぬくもりを。",

        "Built to be explored.":
            "好奇心のままに、冒険へ。",

        "DESIGNED FOR CURIOSITY":
            "好奇心のためのデザイン",

        "A little technology.":
            "少しのテクノロジー。",

        "A lot more nature.":
            "もっとたくさんの自然。",

        "Natural Wood":
            "天然木の",

        "Exterior":
            "外装",

        "Natural Wood Exterior":
            "天然木の外装",

        "Nature, in your hands.":
            "手のひらに、自然を。",

        "Physical Controls":
            "物理ボタン",

        "Physical":
            "物理",

        "Controls":
            "ボタン",

        "Less tapping. More doing.":
            "画面操作を減らし、体験を増やす。",

        "Main Screen":
            "メインスクリーン",

        "Main":
            "メイン",

        "Screen":
            "スクリーン",

        "Camera":
            "カメラ",

        "Capture curiosity.":
            "好奇心を、写真に。",

        "Touch to Connect":
            "タッチでつながる",

        "Touch to":
            "タッチで",

        "Connect":
            "つながる",

        "SCROLL TO DISCOVER ↓":
            "スクロールして発見する ↓",

        "DESIGN IN EVERY DETAIL":
            "細部にまでこだわったデザイン",


        /* Interactive experience */

        "TRY PICO — THE INTERACTIVE EXPERIENCE":
            "PICOを体験する",

        "Small screen.":
            "小さな画面。",

        "Big adventures.":
            "大きな冒険。",

        "Experience the little world inside PICO.":
            "PICOの中に広がる小さな世界を体験しよう。",

        "EXPLORE THE EXPERIENCE":
            "体験してみよう",

        "Home":
            "ホーム",

        "Explore Nature":
            "自然を探検する",

        "Play Together":
            "一緒に遊ぶ",

        "Make Friends":
            "友だちをつくる",

        "My Collection":
            "マイコレクション",

        "My Character":
            "マイキャラクター",

        "Your little world.":
            "きみの小さな世界。",

        "Ready to explore.":
            "冒険に出かけよう。",

        "Start exploring ↗":
            "探検を始める ↗",

        "Try it yourself ↗":
            "体験してみる ↗",

        "Reset experience":
            "はじめから",

        "Click the screen or try the physical buttons.":
            "画面や本体のボタンを押してみよう。",

        "INTERACTIVE PRODUCT DEMO":
            "インタラクティブデモ",

        "MADE FOR CURIOUS MINDS":
            "好奇心いっぱいの子どもたちへ",


        /* Friendship Spirit */

        "Two friends.":
            "ふたりの友だち。",

        "One little world.":
            "ひとつの小さな世界。",

        "Choose two little companions and discover the magic of friendship.":
            "ふたりのキャラクターを選んで、友情の魔法を見つけよう。",

        "Bring them together":
            "ふたりを近づけよう",

        "Reset":
            "リセット",

        "A new friendship spirit is born.":
            "新しい友情のキャラクターが誕生！",

        "When two PICO friends connect, they create a brand-new shared companion.":
            "ふたりのPICOがつながると、世界にひとつだけのキャラクターが生まれます。",


        /* Adventure */

        "Hide & Seek":
            "かくれんぼ",

        "Nature Hide & Seek":
            "自然の中でかくれんぼ",

        "Red Light, Green Light":
            "だるまさんがころんだ",

        "Build a Secret Base":
            "秘密基地をつくろう",

        "Adventure Field Guide":
            "冒険ガイド",


        /* General */

        "Learn More":
            "もっと知る",

        "View":
            "見る",

        "Next":
            "次へ",

        "Back":
            "戻る",

        "Start":
            "スタート",

        "Continue":
            "続ける",

        "Discover":
            "発見する"

    };

/* ==========================================
   PICO — COMPLETE JAPANESE DICTIONARY
   ========================================== */

Object.assign(translations, {

    /* NAVIGATION */

    "Menu": "メニュー",
    "Support": "サポート",
    "Getting Started": "はじめての方へ",
    "Contact": "お問い合わせ",
    "Privacy & Safety": "プライバシーと安全性",
    "Change language": "言語を変更",

    /* HERO */

    "Little Connections. Big Discoveries.":
        "小さなつながり。大きな発見。",

    "Explore Nature": "自然を探検する",
    "Play Together": "一緒に遊ぼう",
    "Connect Friends": "友だちとつながる",

    /* PRODUCT INTRODUCTION */

    "01 / MEET PICO": "01 / PICOについて",

    "Crafted from natural wood, PICO brings a warmer and more tactile experience to childhood.":
        "天然木でつくられたPICOは、子どもたちの日常にぬくもりと豊かな触感を届けます。",

    "Every detail is designed to encourage curiosity, outdoor adventures, and real-world connections.":
        "好奇心を育み、自然の中での冒険や、人とのつながりを生み出すために、細部まで丁寧にデザインされています。",

    /* PRODUCT DETAILS */

    "01 / MATERIAL": "01 / 素材",
    "02 / INTERACTION": "02 / 操作性",
    "03 / DISPLAY": "03 / ディスプレイ",
    "04 / DISCOVERY": "04 / 発見",
    "05 / CONNECTION": "05 / つながり",

    "A warm, tactile wooden exterior brings children closer to nature, even through technology.":
        "木のぬくもりと心地よい手触りが、テクノロジーを通して子どもたちと自然をつなぎます。",

    "Intuitive buttons and tactile controls encourage meaningful interactions beyond the touchscreen.":
        "直感的なボタン操作を通して、画面の中だけでは得られない豊かな体験を生み出します。",

    "A little window to a bigger world.":
        "広い世界へとつながる、小さな窓。",

    "A playful square display supports discoveries, adventures and creativity.":
        "遊び心のある正方形の画面が、発見や冒険、創造力をサポートします。",

    "Discover insects, plants, textures and the little wonders of nature.":
        "昆虫や植物、さまざまな質感など、自然の中に隠れた小さな不思議を発見しよう。",

    "Friendship begins with a little touch.":
        "小さなタッチから、友情が始まる。",

    "Bring two PICO devices together to begin a new friendship and discover shared adventures.":
        "ふたつのPICOを近づけることで、新しい友情と一緒に楽しむ冒険が始まります。",

    /* INTERACTIVE DEVICE */

    "01 / HOME": "01 / ホーム",
    "02 / EXPLORE NATURE": "02 / 自然探検",
    "02 / NATURE DISCOVERY": "02 / 自然の発見",
    "02 / DISCOVERY COMPLETE": "02 / 発見完了",
    "03 / PLAY TOGETHER": "03 / 一緒に遊ぶ",
    "03 / TEAM ADVENTURE": "03 / チームで冒険",
    "04 / MAKE FRIENDS": "04 / 友だちづくり",
    "04 / CONNECTION SUCCESS": "04 / つながりました",
    "05 / MY COLLECTION": "05 / コレクション",
    "06 / MY CHARACTER": "06 / マイキャラクター",
    "07 / CAMERA": "07 / カメラ",

    "A little companion for everyday discoveries, adventures and real-world friendships.":
        "毎日の発見や冒険、そしてリアルな友情を育む小さなパートナー。",

    "Little things.": "小さなことから。",
    "Made yours.": "自分らしく。",
    "Look a little closer.": "もっと近くで見てみよう。",
    "Curiosity begins here.": "好奇心はここから始まる。",
    "You found something!": "新しい発見！",
    "A little achievement.": "小さな達成感。",
    "The world is": "世界は",
    "your playground.": "きみの遊び場。",
    "Ready or not.": "もういいかい？",
    "Here we come!": "探しにいくよ！",
    "A new friendship.": "新しい友情。",
    "A new little spirit.": "新しい小さな仲間。",
    "Little memories.": "小さな思い出。",
    "Worth keeping.": "ずっと大切に。",
    "Discover more.": "もっと発見しよう。",

    "Look closer at the natural world. Discover plants, insects, colours, textures and sounds around you.":
        "身近な自然をじっくり観察し、植物や昆虫、色、手触り、音を発見しよう。",

    "Become a Little Bug Detective. Observe insects in their natural habitats and discover the little details that make them special.":
        "小さな昆虫探偵になって、自然の中で暮らす昆虫を観察し、その特徴や不思議を見つけよう。",

    "Discover a ladybug and add your finding to your Nature Collection. Every little discovery becomes a memory.":
        "てんとう虫を見つけて、自然コレクションに追加しよう。小さな発見が、大切な思い出になります。",

    "Rediscover classic outdoor games through nature. Choose an adventure and create new memories with your friends.":
        "自然の中で昔ながらの遊びを楽しもう。冒険を選んで、友だちと新しい思い出をつくろう。",

    "Experience a little preview of Nature Hide & Seek. Discover clues, explore your surroundings and play together.":
        "自然の中で楽しむかくれんぼを体験しよう。ヒントを探し、周りを観察しながら一緒に遊ぼう。",

    "Touch two PICO devices together to create a new friendship and unlock a unique shared Friendship Spirit.":
        "ふたつのPICOをタッチして友だちになり、ふたりだけの特別なキャラクターを誕生させよう。",

    "OUR MIX is a unique character created from two friends. A little symbol of a real-world connection.":
        "OUR MIXは、ふたりの友だちから生まれる特別なキャラクター。リアルなつながりの小さな証です。",

    "Collect your nature discoveries, achievements, Friendship Spirits and memories from shared outdoor adventures.":
        "自然の中での発見や達成したチャレンジ、友情のキャラクター、友だちとの冒険の思い出を集めよう。",

    "Give your little companion a personality of its own. Explore character customisation, outfits and playful accessories.":
        "小さな相棒を自分らしくアレンジしよう。表情や服、アクセサリーを自由に楽しめます。",

    "Use the PICO camera to observe the natural world. Try a simulated nature discovery in this interactive demo.":
        "PICOのカメラで自然を観察しよう。このデモでは自然の発見を疑似体験できます。",

    "Hello, Explorer!": "こんにちは、冒険家！",
    "Nature Explorer": "自然探検家",
    "Nature Camera": "自然観察カメラ",
    "Adventure Time": "冒険の時間",
    "Discovery complete!": "発見完了！",
    "OUR MIX unlocked!": "OUR MIXをゲット！",
    "Start discovery ↗": "発見を始める ↗",
    "Simulate discovery ↗": "発見を体験する ↗",
    "View collection ↗": "コレクションを見る ↗",
    "Choose a game ↗": "遊びを選ぶ ↗",
    "Finish demo ↗": "体験を終える ↗",
    "Touch to connect ↗": "タッチでつながる ↗",
    "Explore again ↗": "もう一度探検する ↗",
    "Return home ↗": "ホームに戻る ↗",
    "Simulate a photo ↗": "撮影を体験する ↗",
    "Previous screen": "前の画面",
    "Next screen": "次の画面",
    "Return home": "ホームに戻る",
    "Joystick": "ジョイスティック",
    "Adventure": "冒険",
    "Me": "自分",

    /* PICO WORLD */

    "Chapter 04 — The PICO world":
        "CHAPTER 04 — PICOの世界",

    "The world is your":
        "世界はきみの",

    "playground.": "遊び場。",

    "Discovery Trail": "発見の小道",
    "Adventure Forest": "冒険の森",
    "Friendship Garden": "友情の庭",
    "Memory Meadow": "思い出の広場",

    "Solo Adventure": "ひとりで冒険",
    "Team Adventure": "みんなで冒険",
    "Friendship Spirits": "友情のキャラクター",
    "Collection": "コレクション",

    "Leaf and plant discoveries, nature sounds, natural colour and texture challenges.":
        "葉や植物、自然の音や色、さまざまな手触りを発見するチャレンジ。",

    "Little Bug Detective — observe insects, their colours, features, behaviours and habitats.":
        "小さな昆虫探偵 — 昆虫の色や特徴、行動、暮らしている場所を観察しよう。",

    "Little Bug Architect — build small, safe shelters from fallen natural materials, without disturbing existing habitats.":
        "小さな昆虫建築家 — 昆虫の住みかを壊さず、落ち葉や枝などの自然素材で小さなすみかをつくろう。",

    "Traditional outdoor games, reimagined through nature. The game happens outdoors, not on the screen.":
        "昔ながらの外遊びを、自然の中で新しい体験へ。遊びの舞台は画面の中ではなく、外の世界です。",

    "Nature Hide & Seek · Forest Freeze! · Nature Relay · Secret Nature Base":
        "自然の中でかくれんぼ・森のだるまさんがころんだ・自然リレー・秘密基地づくり",

    "Touch devices → choose a game → receive roles → play outside.":
        "デバイスをタッチ → 遊びを選ぶ → 役割を決める → 外で遊ぶ",

    "Real-world friendships, made by touching two devices — and a shared spirit that grows from them.":
        "ふたつのデバイスをタッチして生まれるリアルな友情と、ふたりだけの特別なキャラクター。",

    "See Chapter 05 to try the fusion.":
        "CHAPTER 05でキャラクターの合成を体験しよう。",

    "Nature discoveries, achievements, friendship spirits and shared adventure memories, collected in one place.":
        "自然の中での発見、達成したチャレンジ、友情のキャラクター、友だちとの冒険の思い出をひとつに。",

    "PLACEHOLDER — illustration + UI screenshot":
        "イラスト・UI画面",

    /* FRIENDSHIP SPIRIT */

    "Chapter 05 — Friendship Spirit":
        "CHAPTER 05 — 友情のかたち",

    "Choose two little companions and discover the magic of friendship.":
        "ふたりの小さな仲間を選んで、友情が生まれる瞬間を楽しもう。",

    "Bring them together": "ふたりを近づけよう",
    "Connect": "つながる",
    "Reset": "リセット",

    "A new friendship spirit is born.":
        "ふたりだけの新しい仲間が誕生！",

    "When two PICO friends connect, they create a brand-new shared companion.":
        "ふたりのPICOがつながると、世界にひとつだけの特別な仲間が生まれます。",

    "Choose first friend": "ひとり目の仲間を選ぶ",
    "Choose second friend": "ふたり目の仲間を選ぶ",
    "Fusion character": "合成キャラクター",
    "Green": "グリーン",
    "Orange": "オレンジ",
    "Purple": "パープル",
    "Yellow": "イエロー",
    "Blue": "ブルー",

    /* ADVENTURE FIELD GUIDE */

    "CHAPTER 06 — ADVENTURE FIELD GUIDE":
        "CHAPTER 06 — 冒険ガイド",

    "Curiosity has no": "好奇心に",
    "age limit.": "年齢制限はない。",

    "01 / AGES 6–8": "01 / 6〜8歳",
    "02 / AGES 9–10": "02 / 9〜10歳",
    "03 / AGES 11–12": "03 / 11〜12歳",

    "01 — Ages 6–8": "01 — 6〜8歳",
    "02 — Ages 9–10": "02 — 9〜10歳",
    "03 — Ages 11–12": "03 — 11〜12歳",

    "Ages 6–8": "6〜8歳",
    "Ages 9–10": "9〜10歳",
    "Ages 11–12": "11〜12歳",

    "Little Bug Detective": "小さな昆虫探偵",
    "Little Bug Architect": "小さな昆虫建築家",
    "Forest Freeze!": "森のだるまさんがころんだ",
    "Secret Nature Base": "自然の秘密基地",

    "Play &": "遊んで、",
    "Discover.": "発見する。",

    "Explore &": "探検して、",
    "Collaborate.": "協力する。",

    "Challenge &": "挑戦して、",
    "Create.": "創造する。",

    "Play & Discover": "遊びと発見",
    "Explore & Collaborate": "探検と協力",
    "Challenge & Create": "挑戦と創造",

    "Simple observation, imagination, nature discoveries and playful challenges.":
        "自然を観察し、想像力を広げながら、遊びを通して小さな発見を楽しもう。",

    "Discover hidden clues, work together and create shared outdoor adventures.":
        "隠されたヒントを見つけ、仲間と協力しながら、自然の中で冒険を楽しもう。",

    "Design your own adventures, create new challenges and explore with greater independence.":
        "自分だけの冒険やチャレンジを考えて、もっと自由に世界を探検しよう。",

    "Teamwork, nature-based games, cooperation and shared discoveries.":
        "自然の中での遊びやチームワークを通して、仲間と発見を分かち合おう。",

    "Creative exploration, strategy, role-playing and more advanced outdoor adventures.":
        "創造力や工夫を活かして、より自由で本格的な冒険を楽しもう。",

    "Mixed-age friends can still play together — game difficulty adapts.":
        "年齢の異なる友だちとも一緒に遊べるよう、ゲームの難易度が調整されます。",

    "SWIPE TO EXPLORE ↔":
        "スワイプして探検 ↔",

    "Previous adventure": "前の冒険",
    "Next adventure": "次の冒険",

    /* PICO STUDIO */

    "Chapter 07 — PICO Studio":
        "CHAPTER 07 — PICOスタジオ",

    "Shell colour": "本体のカラー",
    "Strap": "ストラップ",
    "Cord": "コード",
    "Woven": "織りタイプ",
    "Clip": "クリップ",

    "Collectible beads — tap to add (max 6)":
        "コレクションビーズ — タップして追加（最大6個）",

    "Your selection": "あなたのセレクション",
    "Nature Collection": "自然コレクション",
    "Friendship Collection": "友情コレクション",
    "Regional Collection": "地域限定コレクション",
    "Adventure Collection": "冒険コレクション",

    "Concept studio — no prices, no availability.":
        "コンセプトスタジオ — 価格・販売時期は未定です。",

    "PLACEHOLDER": "プレビュー",
    "device preview": "デバイスプレビュー",

    /* PARENT APP */

    "PICO® — PARENT APP":
        "PICO® — 保護者向けアプリ",

    "MEET PICO PARENT":
        "保護者向けPICOアプリ",

    "Their adventure.":
        "子どもたちの冒険。",

    "Your peace":
        "保護者の",

    "of mind.":
        "安心へ。",

    "Your peace of mind.":
        "保護者の安心へ。",

    "A little closer to their world, while giving them room to grow.":
        "子どもたちの世界を少し身近に。自由に成長できる時間を大切に。",

    "A thoughtful companion for parents to support outdoor adventures, real-world friendships and everyday discoveries.":
        "自然の中での冒険やリアルな友情、日々の小さな発見を見守る、保護者のためのパートナー。",

    "Stay connected to their world while giving them the freedom to explore it.":
        "自由に探検する時間を大切にしながら、子どもたちの世界を見守ります。",

    "Chapter 08 — For parents":
        "CHAPTER 08 — 保護者の方へ",

    "INTRODUCTION": "アプリ紹介",
    "PICO Parent App": "PICO 保護者向けアプリ",

    "Designed for childhood. Made for parents.":
        "子どもたちのために。保護者の安心のために。",

    "DESIGNED FOR CHILDHOOD.":
        "子どもたちの未来のために。",

    "DRAG TO EXPLORE":
        "ドラッグして見る",

    "INTRO / 14 SCREENS":
        "アプリ紹介 / 全14画面",

    "Home": "ホーム",
    "Safety": "安全管理",
    "Growth": "成長の記録",
    "Controls": "設定",
    "Welcome": "ようこそ",
    "CONNECT DEVICE": "デバイス接続",
    "PAIRING CODE": "ペアリングコード",
    "CHILD PROFILE": "お子さまのプロフィール",
    "PERMISSIONS": "アクセス権限",
    "ACTIVITY INSIGHTS": "活動レポート",
    "DEVICE SETTINGS": "デバイス設定",
    "SAFE ZONES": "安全エリア",
    "FRIENDS": "友だち",
    "FRIEND PERMISSION": "友だちの承認",

    "Everyday adventures.":
        "毎日の小さな冒険。",

    "Growing through play.":
        "遊びを通して成長する。",

    "Healthy boundaries.":
        "自分らしく遊べる環境。",

    "A little connection.":
        "小さなつながり。",

    "It begins with a connection.":
        "つながることから始まる。",

    "Simply connected.":
        "シンプルな接続。",

    "Meet your little explorer.":
        "小さな冒険家。",

    "You’re in control.":
        "大切なプライバシー。",

    "Every discovery counts.":
        "一つひとつの発見。",

    "Always connected.":
        "いつでもつながる。",

    "Freedom to explore.":
        "自由に冒険できる場所。",

    "Real-world friendships.":
        "現実の世界で育つ友情。",

    "Connections with care.":
        "安心できるつながり。",

    "Peace of mind.":
        "見守る安心感。",

    "Understand daily activities, recent adventures and device status.":
        "毎日の活動や最近の冒険、デバイスの状態を確認できます。",

    "Manage outdoor safety preferences and friend connections.":
        "外遊びの安全設定や友だちとのつながりを管理できます。",

    "Celebrate nature discoveries, achievements and friendship milestones.":
        "自然の発見や達成したチャレンジ、友情の成長を一緒に喜びましょう。",

    "Manage schedules, School Mode, privacy, permissions and device settings.":
        "利用時間やスクールモード、プライバシー、デバイス設定を管理できます。",

    "Today: 2 adventures": "今日の冒険：2回",
    "Recent: Leaf discovery": "最近の発見：葉っぱ",
    "Friend approvals": "友だちの承認",
    "Outdoor preferences": "外遊びの設定",
    "New friendship milestone": "友情の新しい記録",
    "Shared nature discovery": "一緒に見つけた自然",
    "School Mode": "スクールモード",
    "Privacy & permissions": "プライバシーと権限",

    "Placeholder UI — replace with your Parent App screenshots.":
        "保護者向けアプリの画面プレビュー",

    /* MATERIAL STORY */

    "Chapter 09 — Material story":
        "CHAPTER 09 — 素材のストーリー",

    "From nature.": "自然から生まれ、",
    "Back to nature.": "自然へとつながる。",

    "Forest": "森",
    "Wood": "木材",
    "Craft": "ものづくり",
    "Childhood": "子ども時代",

    "Natural materials can create a warmer, more tactile relationship between children and technology.":
        "自然素材を通して、子どもたちとテクノロジーの間に、より温かく触感豊かな関係を生み出します。",

    /* DISCOVERY PASSPORT */

    "Passport": "パスポート",
    "Discovery Passport": "発見パスポート",

    "Hidden discoveries are tucked around the page. Totally optional.":
        "ページのあちこちに小さな発見が隠れています。自由に探してみよう。",

    "Ladybugs have spots as a warning to predators.":
        "てんとう虫の模様は、敵に警告する役割があります。",

    "Leaves breathe through tiny pores called stomata.":
        "葉っぱは気孔と呼ばれる小さな穴を通して呼吸やガス交換を行います。",

    "Acorns can take years to become a small oak.":
        "どんぐりが小さな木に成長するまでには、何年もかかることがあります。",

    /* CLOSING */

    "The best things happen":
        "大切な体験は、",

    "off-screen.":
        "画面の外にある。",

    "A little more curiosity.":
        "もう少しの好奇心。",

    "A little more adventure.":
        "もう少しの冒険。",

    "A little more connection.":
        "もう少しのつながり。",

    "Meet Your PICO":
        "PICOに出会う",

    "Discover Our Story":
        "私たちのストーリー",

    "Thanks — interest noted on this device. PICO is a concept product; no purchase is available.":
        "ありがとうございます。PICOはコンセプト製品のため、現在は販売していません。",

    /* FAQ */

    "Questions": "よくある質問",

    "Is PICO available to buy?":
        "PICOは購入できますか？",

    "PICO is a concept product. Availability and prices are not confirmed.":
        "PICOはコンセプト製品です。販売時期や価格は未定です。",

    "Does the game happen on the screen?":
        "ゲームは画面の中で遊ぶのですか？",

    "No — the adventures happen outdoors. The device supports them.":
        "いいえ。冒険の舞台は外の世界です。PICOはその体験をサポートします。",

    "What is the Parent App?":
        "保護者向けアプリとは何ですか？",

    "A companion app for staying connected to your child’s adventures, with privacy controls.":
        "お子さまの冒険を見守りながら、プライバシー設定を管理できる保護者向けアプリです。"

});


/* ==========================================
   NORMALIZED TRANSLATION LOOKUP
   ========================================== */

function normalizePicoText(value) {
    return String(value)
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
}

const picoTranslationMap = new Map(
    Object.entries(translations).map(
        ([en, ja]) => [normalizePicoText(en), ja]
    )
);

function getPicoTranslation(value, element) {

    const text = String(value).trim();

    /* Context-specific translations */

    if (element?.closest('.journey-card')) {

        const cardWords = {
            "explore": "自然を",
            "nature": "探検する",
            "play": "一緒に",
            "together": "遊ぼう",
            "connect": "友だちと",
            "friends": "つながる"
        };

        const result =
            cardWords[normalizePicoText(text)];

        if (result) return result;
    }

    const commonWords = {
        "explore": "探検",
        "nature": "自然",
        "play": "遊ぶ",
        "friends": "友だち",
        "controls": "設定"
    };

    if (
        element?.closest('.device-feature')
        && text === 'Controls'
    ) {
        return 'ボタン';
    }

    if (commonWords[normalizePicoText(text)]) {
        return commonWords[normalizePicoText(text)];
    }

    /* Dynamic screen numbers */

    const screenNumber =
        text.match(/^(\d+)\s*\/\s*(\d+)\s*SCREENS$/i);

    if (screenNumber) {
        return `${screenNumber[1]} / 全${screenNumber[2]}画面`;
    }

    /* Dynamic studio selection */

    const studioSummary = text.match(
        /^Shell (\d+) · (.+?) strap · (\d+) beads?$/i
    );

    if (studioSummary) {

        const strapName =
            picoTranslationMap.get(
                normalizePicoText(studioSummary[2])
            ) || studioSummary[2];

        return `本体 ${studioSummary[1]} · ${strapName} · ビーズ ${studioSummary[3]}個`;
    }

    return picoTranslationMap.get(
        normalizePicoText(text)
    ) || text;
}
    /* Store original English text */

    const originalTexts = new WeakMap();

    let language = 'en';

    try {
        language =
            localStorage.getItem('pico-language') === 'ja'
                ? 'ja'
                : 'en';
    } catch (error) {}


    /* Translate website text */

    function translatePage() {

        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT
        );

        let node;

        while ((node = walker.nextNode())) {

            const parent = node.parentElement;

            if (!parent) continue;

            if (
                parent.closest(
                'script, style, noscript, .language-switcher'
                )
            ) continue;

            const currentText = node.nodeValue;
            const trimmed = currentText.trim();

            if (!trimmed) continue;

            let original = originalTexts.get(node);

            if (
                !original ||
                (
                    trimmed !== original &&
                    trimmed !== getPicoTranslation(original, parent)
                )
            ) {

                original = trimmed;

                originalTexts.set(node, original);

            }

             const translated =
    language === 'ja'
        ? getPicoTranslation(original, parent)
        : original;

            const updatedText =
                currentText.replace(trimmed, translated);

            if (node.nodeValue !== updatedText) {
                node.nodeValue = updatedText;
            }

        }
      /* Translate accessibility labels */

document.querySelectorAll(
    '[aria-label], [title], img[alt]'
).forEach(element => {

    if (element.closest('.language-switcher')) return;

    ['aria-label', 'title', 'alt'].forEach(attr => {

        if (!element.hasAttribute(attr)) return;

        const key = 'data-pico-en-' + attr;
        const value = element.getAttribute(attr);

        let original = element.getAttribute(key);

        if (
            original === null ||
            (
                value !== original &&
                value !== getPicoTranslation(original, element)
            )
        ) {
            original = value;
            element.setAttribute(key, original);
        }

        const translated = language === 'ja'
            ? getPicoTranslation(original, element)
            : original;

        if (value !== translated) {
            element.setAttribute(attr, translated);
        }

    });

});
    }


    /* Update selected language */

    function setLanguage(nextLanguage) {

        language = nextLanguage;

        document.documentElement.lang = language;

        current.textContent =
            language === 'ja' ? 'JP' : 'EN';

        dropdown
            .querySelectorAll('[data-lang]')
            .forEach(button => {

                const selected =
                    button.dataset.lang === language;

                button.classList.toggle(
                    'active',
                    selected
                );

                button.setAttribute(
                    'aria-pressed',
                    selected
                );

            });

        try {

            localStorage.setItem(
                'pico-language',
                language
            );

        } catch (error) {}

        translatePage();

        dropdown.hidden = true;

        toggle.setAttribute(
            'aria-expanded',
            'false'
        );

    }


    /* Open / close language menu */

    toggle.addEventListener('click', () => {

        dropdown.hidden = !dropdown.hidden;

        toggle.setAttribute(
            'aria-expanded',
            String(!dropdown.hidden)
        );

    });


    /* Language selection */

    dropdown
        .querySelectorAll('[data-lang]')
        .forEach(button => {

            button.addEventListener('click', () => {

                setLanguage(button.dataset.lang);

            });

        });


    /* Close when clicking outside */

    document.addEventListener('click', event => {

        if (!event.target.closest('.language-switcher')) {

            dropdown.hidden = true;

            toggle.setAttribute(
                'aria-expanded',
                'false'
            );

        }

    });


    /* Close with Escape */

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape' && !dropdown.hidden) {

            dropdown.hidden = true;

            toggle.setAttribute(
                'aria-expanded',
                'false'
            );

            toggle.focus();

        }

    });


    /* Translate dynamically updated content */

    let translationScheduled = false;

    const observer = new MutationObserver(() => {

        if (translationScheduled) return;

        translationScheduled = true;

        requestAnimationFrame(() => {

            translatePage();

            translationScheduled = false;

        });

    });

    observer.observe(document.body, {

        childList: true,

        subtree: true,

        characterData: true

    });


    /* Initialise */

    setLanguage(language);

})();
/* ==========================================
   ADVENTURE FIELD GUIDE — IMAGES
   ========================================== */

(() => {

    const guide = document.querySelector('#guide');

    if (!guide) return;

    const adventureImages = [
        'images/adventure-6-8.png',
        'images/adventure-9-10.png',
        'images/adventure-11-12.png'
    ];

    function updateAdventureImage() {

        const tabs = [
            ...guide.querySelectorAll('.tabs button')
        ];

        const selectedIndex = tabs.findIndex(button =>
            button.getAttribute('aria-selected') === 'true'
        );

        const index = selectedIndex < 0
            ? 0
            : selectedIndex;

        const placeholder = guide.querySelector('.panel .ph');

        if (!placeholder) return;

        placeholder.classList.add('adventure-visual');

        const imagePath = adventureImages[index];

        const existingImage = placeholder.querySelector('img');

        if (
            existingImage &&
            existingImage.getAttribute('src') === imagePath
        ) return;

        placeholder.innerHTML = `
            <img
                src="${imagePath}"
                alt="PICO outdoor adventure"
                class="adventure-image"
            >
        `;
    }

    const observer = new MutationObserver(
        updateAdventureImage
    );

    observer.observe(guide, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['aria-selected']
    });

    updateAdventureImage();

})();

/* ==========================================
   PICO CINEMATIC HORIZONTAL SLIDER
   ========================================== */

(() => {

    const gallery =
        document.querySelector('#cinematic-gallery');

    const track =
        document.querySelector('#cinematic-track');

    if (!gallery || !track) return;

    const slides = [
        ...track.querySelectorAll('.cinematic-slide')
    ];

    const tabs = [
        ...gallery.querySelectorAll('.cinematic-tab')
    ];

    const prev =
        document.querySelector('#cinematic-prev');

    const next =
        document.querySelector('#cinematic-next');

    if (!slides.length) return;

    let current = 0;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );


    /* Update navigation */

    function updateTabs(index) {

        current = index;

        tabs.forEach((tab, i) => {

            tab.classList.toggle(
                'active',
                i === index
            );

            tab.setAttribute(
                'aria-pressed',
                String(i === index)
            );

        });

    }


    /* Move to selected photograph */

    function goToSlide(index) {

        index = Math.max(
            0,
            Math.min(slides.length - 1, index)
        );

        track.scrollTo({

            left: index * track.clientWidth,

            behavior: reducedMotion.matches
                ? 'auto'
                : 'smooth'

        });

        updateTabs(index);

    }


    /* Navigation arrows */

    prev?.addEventListener('click', () => {

        goToSlide(
            current === 0
                ? slides.length - 1
                : current - 1
        );

    });

    next?.addEventListener('click', () => {

        goToSlide(
            (current + 1) % slides.length
        );

    });


    /* Age navigation */

    tabs.forEach((tab, index) => {

        tab.addEventListener('click', () => {

            goToSlide(index);

        });

    });


    /* Detect horizontal scrolling */

    let scheduled = false;

    track.addEventListener('scroll', () => {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {

            const index = Math.round(
                track.scrollLeft /
                track.clientWidth
            );

            updateTabs(
                Math.max(
                    0,
                    Math.min(slides.length - 1, index)
                )
            );

            scheduled = false;

        });

    }, { passive: true });


    /* Mouse drag interaction */

    let dragging = false;

    let startX = 0;

    let startScroll = 0;

    let startIndex = 0;

    track.addEventListener('pointerdown', event => {

        if (
            event.pointerType !== 'mouse' ||
            event.button !== 0
        ) return;

        dragging = true;

        startX = event.clientX;

        startScroll = track.scrollLeft;

        startIndex = Math.round(
            startScroll / track.clientWidth
        );

        track.classList.add('is-dragging');

        track.setPointerCapture(event.pointerId);

    });


    track.addEventListener('pointermove', event => {

        if (!dragging) return;

        const distance =
            event.clientX - startX;

        track.scrollLeft =
            startScroll - distance;

    });


    function finishDrag(event) {

        if (!dragging) return;

        dragging = false;

        const distance =
            event.clientX - startX;

        track.classList.remove('is-dragging');

        let target = startIndex;

        if (distance < -60) {

            target++;

        } else if (distance > 60) {

            target--;

        }

        goToSlide(target);

        if (
            track.hasPointerCapture(event.pointerId)
        ) {

            track.releasePointerCapture(
                event.pointerId
            );

        }

    }

    track.addEventListener(
        'pointerup',
        finishDrag
    );

    track.addEventListener(
        'pointercancel',
        event => {

            if (!dragging) return;

            dragging = false;

            track.classList.remove('is-dragging');

            goToSlide(startIndex);

        }
    );


    /* Keyboard interaction */

    gallery.tabIndex = 0;

    gallery.addEventListener('keydown', event => {

        if (event.key === 'ArrowRight') {

            event.preventDefault();

            goToSlide(current + 1);

        }

        if (event.key === 'ArrowLeft') {

            event.preventDefault();

            goToSlide(current - 1);

        }

    });


    /* Responsive positioning */

    window.addEventListener('resize', () => {

        track.scrollTo({

            left: current * track.clientWidth,

            behavior: 'instant'

        });

    });


    /* Initial state */

    updateTabs(0);

})();
/* ==========================================
   PICO — SMOOTH CHAPTER TRANSITION
   ========================================== */

(() => {

    const guide = document.querySelector('#guide');

    const gallery = document.querySelector(
        '#cinematic-gallery'
    );

    const nav = document.querySelector('#nav');

    if (!guide || !gallery) return;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    /* Automatically measure navigation height */

    function updateNavHeight() {

        const height = nav
            ? nav.getBoundingClientRect().height
            : 72;

        document.documentElement.style.setProperty(
            '--pico-nav-height',
            `${height}px`
        );

    }

    updateNavHeight();

    window.addEventListener(
        'resize',
        updateNavHeight
    );

    if (nav && 'ResizeObserver' in window) {

        const navObserver = new ResizeObserver(
            updateNavHeight
        );

        navObserver.observe(nav);

    }

    /* Smooth vertical scroll animation */

    let ticking = false;

    function updateTransition() {

        if (reducedMotion.matches) {

            gallery.style.setProperty(
                '--photo-scale', '1'
            );

            gallery.style.setProperty(
                '--text-opacity', '1'
            );

            gallery.style.setProperty(
                '--text-offset', '0px'
            );

            ticking = false;
            return;

        }

        const rect =
            gallery.getBoundingClientRect();

        const navHeight = nav
            ? nav.getBoundingClientRect().height
            : 72;

        const distance = Math.max(
            0,
            navHeight - rect.top
        );

        const progress = Math.max(
            0,
            Math.min(
                1,
                distance / (rect.height * 0.85)
            )
        );

        /* Photo gradually returns to normal scale */

        const scale = 1.045 - progress * 0.045;

        /* Text gently fades out */

        const opacity = Math.max(
            0,
            1 - progress * 1.4
        );

        /* Text parallax */

        const offset = progress * -35;

        gallery.style.setProperty(
            '--photo-scale',
            scale.toFixed(4)
        );

        gallery.style.setProperty(
            '--text-opacity',
            opacity.toFixed(3)
        );

        gallery.style.setProperty(
            '--text-offset',
            `${offset}px`
        );

        ticking = false;

    }

    function requestUpdate() {

        if (ticking) return;

        ticking = true;

        requestAnimationFrame(updateTransition);

    }

    window.addEventListener(
        'scroll',
        requestUpdate,
        { passive: true }
    );

    window.addEventListener(
        'resize',
        requestUpdate
    );

    requestUpdate();

    /* Reveal the next visible section */

    let nextSection = guide.nextElementSibling;

    while (
        nextSection &&
        (
            getComputedStyle(nextSection).display === 'none' ||
            nextSection.getBoundingClientRect().height === 0
        )
    ) {

        nextSection = nextSection.nextElementSibling;

    }

    if (
        nextSection &&
        'IntersectionObserver' in window &&
        !reducedMotion.matches
    ) {

        nextSection.classList.add(
            'pico-next-reveal'
        );

        if (
            nextSection.getBoundingClientRect().top >
            window.innerHeight
        ) {

            nextSection.classList.add(
                'is-waiting'
            );

        }

        const revealObserver =
            new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) return;

                        entry.target.classList.remove(
                            'is-waiting'
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    });

                },

                {
                    threshold: 0.05
                }

            );

        revealObserver.observe(nextSection);

    }

})();
/* ==========================================
   PICO — CINEMATIC STICKY SCROLL
   ========================================== */

(() => {

    function initCinematicScroll() {

        const guide =
            document.querySelector('#guide');

        const gallery =
            document.querySelector('#cinematic-gallery');

        const nav =
            document.querySelector('#nav');

        if (!guide || !gallery) return;

        if (
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) return;


        /* Create sticky scroll wrapper */

        let wrapper = gallery.closest(
            '.cinematic-scroll-wrapper'
        );

        if (!wrapper) {

            wrapper = document.createElement('div');

            wrapper.className =
                'cinematic-scroll-wrapper';

            gallery.parentNode.insertBefore(
                wrapper,
                gallery
            );

            wrapper.appendChild(gallery);

        }


        /* Animation helpers */

        const clamp = (value, min, max) =>
            Math.max(min, Math.min(max, value));

        let ticking = false;


        /* Scroll animation */

        function updateScene() {

            const navHeight = nav
                ? nav.getBoundingClientRect().height
                : 72;

            document.documentElement.style.setProperty(
                '--pico-nav-height',
                `${navHeight}px`
            );

            const rect =
                wrapper.getBoundingClientRect();

            const distance = Math.max(
                1,
                wrapper.offsetHeight -
                gallery.offsetHeight
            );

            const progress = clamp(
                (navHeight - rect.top) / distance,
                0,
                1
            );


            /* Smooth easing */

            const eased =
                progress * progress *
                (3 - 2 * progress);


            /* Shrink the whole photo */

            const scale =
                1 - eased * 0.18;


            /* Gradually rounded corners */

            const radius =
                eased * 42;


            /* Cinematic photo movement */

            const zoom =
                1.10 - eased * 0.10;


            /* Fade and move the title */

            const textOpacity =
                clamp(1 - progress * 1.5, 0, 1);

            const textOffset =
                -eased * 100;


            /* Fade the remaining controls */

            const uiOpacity =
                clamp(1 - progress * 1.8, 0, 1);


            /* Apply animation */

            gallery.style.setProperty(
                '--scene-scale',
                scale.toFixed(4)
            );

            gallery.style.setProperty(
                '--scene-radius',
                `${radius}px`
            );

            gallery.style.setProperty(
                '--cinematic-zoom',
                zoom.toFixed(4)
            );

            gallery.style.setProperty(
                '--scene-text-opacity',
                textOpacity.toFixed(3)
            );

            gallery.style.setProperty(
                '--scene-text-offset',
                `${textOffset}px`
            );

            gallery.style.setProperty(
                '--scene-ui-opacity',
                uiOpacity.toFixed(3)
            );

            ticking = false;

        }


        /* Optimise scroll performance */

        function requestUpdate() {

            if (ticking) return;

            ticking = true;

            requestAnimationFrame(updateScene);

        }

        window.addEventListener(
            'scroll',
            requestUpdate,
            { passive: true }
        );

        window.addEventListener(
            'resize',
            requestUpdate
        );

        updateScene();

    }


    /* Initialise after loading HTML */

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initCinematicScroll
        );

    } else {

        initCinematicScroll();

    }

})();

/* ==========================================
   PICO — FLUID SCROLL ENGINE
   ========================================== */

(() => {

    function initFluidScroll() {

        const guide =
            document.querySelector('#guide');

        const gallery =
            document.querySelector('#cinematic-gallery');

        const nav =
            document.querySelector('#nav');

        const heading =
            guide?.querySelector('.cinematic-heading');

        if (!guide || !gallery) return;

        if (
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) return;

        if (gallery.dataset.fluidReady) return;

        gallery.dataset.fluidReady = 'true';


        /* Create scroll wrapper */

        let wrapper = gallery.closest(
            '.cinematic-scroll-wrapper'
        );

        if (!wrapper) {

            wrapper = document.createElement('div');

            wrapper.className =
                'cinematic-scroll-wrapper';

            gallery.parentNode.insertBefore(
                wrapper,
                gallery
            );

            wrapper.appendChild(gallery);

        }


        /* Find next visible chapter */

        let nextSection = guide.nextElementSibling;

        while (
            nextSection &&
            (
                getComputedStyle(nextSection).display
                    === 'none' ||
                nextSection.offsetHeight === 0
            )
        ) {

            nextSection =
                nextSection.nextElementSibling;

        }

        if (nextSection) {

            nextSection.classList.remove(
                'is-waiting'
            );

            nextSection.classList.add(
                'pico-fluid-next'
            );

        }


        /* Animation helpers */

        const clamp = (value, min = 0, max = 1) =>
            Math.max(min, Math.min(max, value));

        const ease = value =>
            value * value * (3 - 2 * value);

        const lerp = (start, end, amount) =>
            start + (end - start) * amount;


        /* Smooth animation state */

        const state = {

            entrance: 0,

            exit: 0,

            next: 0

        };

        const target = {

            entrance: 0,

            exit: 0,

            next: 0

        };

        let frame = 0;

        let lastTime = 0;


        /* Measure scroll position */

        function measure() {

            const navHeight = nav
                ? nav.getBoundingClientRect().height
                : 72;

            document.documentElement.style.setProperty(

                '--pico-nav-height',

                `${navHeight}px`

            );

            const viewport = Math.max(
                1,
                window.innerHeight - navHeight
            );

            const rect =
                wrapper.getBoundingClientRect();


            /* Entrance */

            target.entrance = clamp(

                (
                    window.innerHeight -
                    rect.top
                ) / viewport

            );


            /* Exit */

            const stickyDistance = Math.max(

                1,

                wrapper.offsetHeight -
                gallery.offsetHeight

            );

            const exit = clamp(

                (navHeight - rect.top) /
                stickyDistance

            );

            target.exit = clamp(

                (exit - 0.18) / 0.82

            );


            /* Next section */

            if (nextSection) {

                const nextTop =
                    nextSection.getBoundingClientRect().top;

                target.next = clamp(

                    (window.innerHeight - nextTop) /
                    (viewport * 0.35)

                );

            }

        }


        /* Render every animation frame */

        function render(time) {

            frame = 0;

            measure();

            const delta = lastTime
                ? Math.min(time - lastTime, 50)
                : 16.67;

            lastTime = time;


            /* Time-based smooth interpolation */

            const smoothing =
                1 - Math.exp(-delta / 135);


            state.entrance = lerp(

                state.entrance,
                target.entrance,
                smoothing

            );

            state.exit = lerp(

                state.exit,
                target.exit,
                smoothing

            );

            state.next = lerp(

                state.next,
                target.next,
                smoothing

            );


            const enter = ease(state.entrance);

            const exit = ease(state.exit);

            const next = ease(state.next);


            /* Photo expands and contracts */

            const fullEnter = ease(
            clamp(state.entrance / 0.85)
            );

            const fullExit = ease(
    clamp((state.exit - 0.1) / 0.9)
          );

const scale =
    fullEnter >= 0.999 && fullExit === 0
        ? 1
        : 0.83 + fullEnter * 0.17 - fullExit * 0.17;


            /* Organic corner transition */

            const radius =

                (1 - enter) * 32 +
                exit * 36;


            /* Inner photo movement */

            const zoom =

                1.10 -
                enter * 0.06 -
                exit * 0.04;


            /* Text enters from below */

            const textEntrance = ease(

                clamp(

                    (state.entrance - 0.15) /
                    0.70

                )

            );

            const textOpacity =

                textEntrance * (1 - exit);

            const textY =

                (1 - textEntrance) * 65 -
                exit * 85;


            /* Apply gallery animation */

            gallery.style.setProperty(

                '--fluid-scale',

                scale.toFixed(4)

            );

            gallery.style.setProperty(

                '--fluid-radius',

                `${radius.toFixed(2)}px`

            );

            gallery.style.setProperty(

                '--fluid-zoom',

                zoom.toFixed(4)

            );

            gallery.style.setProperty(

                '--fluid-text-opacity',

                textOpacity.toFixed(3)

            );

            gallery.style.setProperty(

                '--fluid-text-y',

                `${textY.toFixed(2)}px`

            );

            gallery.style.setProperty(

                '--fluid-ui-opacity',

                (enter * (1 - exit)).toFixed(3)

            );


            /* White chapter heading moves away */

            if (heading) {

                heading.style.setProperty(

                    '--fluid-heading-opacity',

                    (1 - enter * 0.85).toFixed(3)

                );

                heading.style.setProperty(

                    '--fluid-heading-y',

                    `${-enter * 45}px`

                );

            }


            /* Reveal next chapter */

            if (nextSection) {

                nextSection.style.setProperty(

                    '--fluid-next-opacity',

                    (0.35 + next * 0.65).toFixed(3)

                );

                nextSection.style.setProperty(

                    '--fluid-next-y',

                    `${(1 - next) * 45}px`

                );

            }


            /* Continue until motion settles */

            const remaining = Math.max(

                Math.abs(
                    state.entrance - target.entrance
                ),

                Math.abs(
                    state.exit - target.exit
                ),

                Math.abs(
                    state.next - target.next
                )

            );

            if (remaining > 0.0005) {

                frame =
                    requestAnimationFrame(render);

            } else {

                lastTime = 0;

            }

        }


        /* Request animation */

        function requestUpdate() {

            if (frame) return;

            frame =
                requestAnimationFrame(render);

        }


        /* Scroll and resize events */

        window.addEventListener(

            'scroll',

            requestUpdate,

            { passive: true }

        );

        window.addEventListener(

            'resize',

            requestUpdate

        );


        /* Initialise without sudden jumps */

        measure();

        state.entrance = target.entrance;

        state.exit = target.exit;

        state.next = target.next;

        requestUpdate();

        console.log(
            'PICO fluid scroll animation loaded'
        );

    }


    /* Start after HTML is ready */

    if (document.readyState === 'loading') {

        document.addEventListener(

            'DOMContentLoaded',

            initFluidScroll

        );

    } else {

        initFluidScroll();

    }

})();

/* ==========================================
   PICO — PARENT APP FLUID MOTION ENGINE
   ========================================== */

(() => {

    function initParentFluid() {

        const root = document.querySelector(
            '#pico-parent-fluid'
        );

        if (!root || root.dataset.ready) return;

        const stage = root.querySelector(
            '#paf-stage'
        );

        const track = root.querySelector(
            '#paf-phone-track'
        );

        const intro = root.querySelector(
            '#paf-intro'
        );

        const backgroundWord = root.querySelector(
            '#paf-background-word'
        );

        const pageLabel = root.querySelector(
            '#paf-page-label'
        );

        const pageTitle = root.querySelector(
            '#paf-page-title'
        );

        const pageDescription = root.querySelector(
            '#paf-page-description'
        );

        const pageNumber = root.querySelector(
            '#paf-page-number'
        );

        if (
            !stage || !track || !intro ||
            !backgroundWord || !pageLabel ||
            !pageTitle || !pageDescription ||
            !pageNumber
        ) return;

        root.dataset.ready = 'true';


        /* ==================================
           APP SCREEN DATA
           ================================== */

        const pages = [

            {
                image: 'parent-home.png',
                title: 'Everyday adventures.',
                category: 'HOME',
                description:
                    'A little window into their everyday discoveries.',
                jpTitle: '毎日の小さな冒険。',
                jpDescription:
                    '子どもたちの日々の発見を見守ります。'
            },

            {
                image: 'parent-growth.png',
                title: 'Growing through play.',
                category: 'GROWTH',
                description:
                    'Celebrate curiosity, friendships and time spent outside.',
                jpTitle: '遊びを通して成長する。',
                jpDescription:
                    '好奇心や友情、自然の中での体験を大切に。'
            },

            {
                image: 'parent-controls.png',
                title: 'Healthy boundaries.',
                category: 'CONTROLS',
                description:
                    'Make more room for childhood.',
                jpTitle: '自分らしく遊べる環境。',
                jpDescription:
                    '子どもたちの自由な時間をサポートします。'
            },

            {
                image: 'parent-welcome.png',
                title: 'A little connection.',
                category: 'WELCOME',
                description:
                    'Stay connected. Give them freedom.',
                jpTitle: '小さなつながり。',
                jpDescription:
                    'つながりながら、自由な冒険を。'
            },

            {
                image: 'parent-connect.png',
                title: 'It begins with a connection.',
                category: 'CONNECT DEVICE',
                description:
                    'Connect with your child’s PICO.',
                jpTitle: 'つながることから始まる。',
                jpDescription:
                    'お子さまのPICOと接続します。'
            },

            {
                image: 'parent-pairing.png',
                title: 'Simply connected.',
                category: 'PAIRING CODE',
                description:
                    'A simple pairing experience.',
                jpTitle: 'シンプルな接続。',
                jpDescription:
                    'ペアリングコードで簡単に接続できます。'
            },

            {
                image: 'parent-profile.png',
                title: 'Meet your little explorer.',
                category: 'CHILD PROFILE',
                description:
                    'Every adventure starts with someone special.',
                jpTitle: '小さな冒険家。',
                jpDescription:
                    'お子さまのプロフィールを確認します。'
            },

            {
                image: 'parent-permissions.png',
                title: 'You’re in control.',
                category: 'PERMISSIONS',
                description:
                    'Choose what can be shared with parents.',
                jpTitle: '大切なプライバシー。',
                jpDescription:
                    '共有する情報を選択できます。'
            },

            {
                image: 'parent-insights.png',
                title: 'Every discovery counts.',
                category: 'ACTIVITY INSIGHTS',
                description:
                    'Understand their everyday explorations.',
                jpTitle: '一つひとつの発見。',
                jpDescription:
                    '日々の冒険や活動を振り返ります。'
            },

            {
                image: 'parent-device.png',
                title: 'Always connected.',
                category: 'DEVICE SETTINGS',
                description:
                    'Stay informed about their PICO device.',
                jpTitle: 'いつでもつながる。',
                jpDescription:
                    'PICOのデバイス情報を確認できます。'
            },

            {
                image: 'parent-zones.png',
                title: 'Freedom to explore.',
                category: 'SAFE ZONES',
                description:
                    'Create familiar boundaries for outdoor adventures.',
                jpTitle: '自由に冒険できる場所。',
                jpDescription:
                    '屋外で遊ぶためのエリアを設定します。'
            },

            {
                image: 'parent-friends.png',
                title: 'Real-world friendships.',
                category: 'FRIENDS',
                description:
                    'Support meaningful connections beyond the screen.',
                jpTitle: '現実の世界で育つ友情。',
                jpDescription:
                    '画面の外で生まれるつながりを応援します。'
            },

            {
                image: 'parent-friend-permission.png',
                title: 'Connections with care.',
                category: 'FRIEND PERMISSION',
                description:
                    'Thoughtful friendship and sharing permissions.',
                jpTitle: '安心できるつながり。',
                jpDescription:
                    '友だちとの共有や許可を管理します。'
            },

            {
                image: 'parent-safety.png',
                title: 'Peace of mind.',
                category: 'SAFETY',
                description:
                    'Thoughtful safeguards, without watching every move.',
                jpTitle: '見守る安心感。',
                jpDescription:
                    '子どもたちの自由を尊重しながら見守ります。'
            }

        ];


        /* ==================================
           ANIMATION SETTINGS
           ================================== */

         const settings = {

    centerScale: 1.12,

    sideScale: 0.84,

    sideRotation: 10,

    sideTilt: 9,

    depth: 0,

    spring: 95,

    damping: 20

};

        const total = pages.length;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        const clamp = (value, min, max) =>

            Math.max(min, Math.min(max, value));


        const lerp = (a, b, t) =>

            a + (b - a) * t;


        const mod = (value, n) =>

            ((value % n) + n) % n;


        const smoothstep = value => {

            const t = clamp(value, 0, 1);

            return t * t * (3 - 2 * t);

        };


        /* ==================================
           CREATE ALL PHONE MOCKUPS
           ================================== */

        const phones = pages.map((page, index) => {

            const phone = document.createElement(
                'div'
            );

            phone.className = 'paf-phone';

            phone.dataset.index = index;

            phone.setAttribute(
                'aria-hidden',
                'true'
            );


            const screen = document.createElement(
                'div'
            );

            screen.className = 'paf-phone-screen';


            const image = document.createElement(
                'img'
            );

            image.alt = page.category;

            image.draggable = false;

            image.decoding = 'async';


            const fallback = document.createElement(
                'div'
            );

            fallback.className =
                'paf-phone-fallback';

            fallback.hidden = true;

            fallback.textContent = page.category;


            image.addEventListener('error', () => {

                image.style.visibility = 'hidden';

                fallback.hidden = false;

                console.warn(
                    'Missing PICO app image:',
                    page.image
                );

            });


            image.addEventListener('load', () => {

                fallback.hidden = true;

                image.style.visibility = 'visible';

            });


            image.src = 'images/' + page.image;

            screen.appendChild(image);

            screen.appendChild(fallback);

            phone.appendChild(screen);

            track.appendChild(phone);

            return phone;

        });


        /* ==================================
           PHYSICS STATE
           ================================== */

        let position = -1;

        let target = -1;

        let velocity = 0;

        let dragging = false;

        let dragStarted = false;

        let pointerId = null;

        let startX = 0;

        let startY = 0;

        let lastX = 0;

        let startPosition = -1;

        let lastMoveTime = 0;

        let dragSpeed = 0;

        let previousTime = 0;

        let lastPage = null;

        let animationFrame = 0;

        let wheelTimer = null;


        /* ==================================
           RESPONSIVE PHONE SPACING
           ================================== */
           function getSpacing() {

            const width = stage.clientWidth;

           if (window.innerWidth <= 760) {

           return width * 0.30;

            }

           return Math.min(
           310,
           width * 0.20
        );

         }

        /* ==================================
           POINTER DRAGGING
           ================================== */

        stage.addEventListener(
            'pointerdown',

            event => {

                if (
                    event.pointerType === 'mouse' &&
                    event.button !== 0
                ) return;

                if (pointerId !== null) return;

                pointerId = event.pointerId;

                dragging = true;

                dragStarted = false;

                startX = event.clientX;

                startY = event.clientY;

                lastX = event.clientX;

                startPosition = position;

                target = position;

                velocity = 0;

                dragSpeed = 0;

                lastMoveTime = performance.now();

                clearTimeout(wheelTimer);

                stage.classList.add(
                    'is-dragging'
                );

                stage.setPointerCapture(
                    event.pointerId
                );

                requestRender();

            }

        );


        stage.addEventListener(
            'pointermove',

            event => {

                if (
                    !dragging ||
                    event.pointerId !== pointerId
                ) return;


                const dx =
                    event.clientX - startX;

                const dy =
                    event.clientY - startY;


                if (!dragStarted) {

                    if (
                        Math.abs(dx) < 5 &&
                        Math.abs(dy) < 5
                    ) return;

                    if (
                        event.pointerType === 'touch' &&
                        Math.abs(dy) > Math.abs(dx)
                    ) {

                        endDrag(event, true);

                        return;

                    }

                    dragStarted = true;

                }


                const now = performance.now();

                const elapsed = Math.max(

                    8,

                    now - lastMoveTime

                );


                dragSpeed = lerp(

                    dragSpeed,

                    (lastX - event.clientX) / elapsed,

                    0.45

                );


                lastX = event.clientX;

                lastMoveTime = now;


                const distance =

                    (startX - event.clientX) /

                    getSpacing();


                target = clamp(

                    startPosition + distance,

                    -1,

                    total - 1

                );

                requestRender();

            }

        );


        /* ==================================
           INERTIA AFTER RELEASE
           ================================== */

        function endDrag(event, cancelled = false) {

            if (!dragging) return;

            if (
                event &&
                event.pointerId !== pointerId
            ) return;

            dragging = false;

            stage.classList.remove(
                'is-dragging'
            );


            let momentum = 0;


            if (
                !cancelled &&
                dragStarted &&
                performance.now() - lastMoveTime < 120
            ) {

                momentum = clamp(

                    dragSpeed * 0.65,

                    -1.4,

                    1.4

                );

            }


            target = clamp(

                Math.round(target + momentum),

                -1,

                total - 1

            );


            if (
                pointerId !== null &&
                stage.hasPointerCapture(pointerId)
            ) {

                stage.releasePointerCapture(
                    pointerId
                );

            }

            pointerId = null;

            requestRender();

        }


        stage.addEventListener(
            'pointerup',

            event => endDrag(event)
        );

        stage.addEventListener(
            'pointercancel',

            event => endDrag(event, true)
        );

        stage.addEventListener(
            'lostpointercapture',

            event => endDrag(event, true)
        );


        /* ==================================
           MAC TRACKPAD / HORIZONTAL SCROLL
           ================================== */

        stage.addEventListener(
            'wheel',

            event => {

                if (dragging || event.ctrlKey) return;


                const horizontal =

                    Math.abs(event.deltaX) >

                    Math.abs(event.deltaY);


                if (!horizontal && !event.shiftKey) {

                    return;

                }


                const delta = event.shiftKey &&

                    Math.abs(event.deltaY) >
                    Math.abs(event.deltaX)

                    ? event.deltaY

                    : event.deltaX;


                const units =

                    event.deltaMode === 1 ? 16 :

                    event.deltaMode === 2
                        ? stage.clientWidth : 1;


                const movement = delta * units;


                if (
                    (target <= -1 && movement < 0) ||

                    (
                        target >= total - 1 &&
                        movement > 0
                    )
                ) return;


                event.preventDefault();


                target = clamp(

                    target + movement / getSpacing(),

                    -1,

                    total - 1

                );


                clearTimeout(wheelTimer);


                wheelTimer = setTimeout(() => {

                    target = clamp(

                        Math.round(target),

                        -1,

                        total - 1

                    );

                    requestRender();

                }, 130);


                requestRender();

            },

            { passive: false }

        );


        /* ==================================
           KEYBOARD ACCESSIBILITY
           ================================== */

        stage.addEventListener(
            'keydown',

            event => {

                if (
                    event.key !== 'ArrowLeft' &&
                    event.key !== 'ArrowRight'
                ) return;

                event.preventDefault();


                target = clamp(

                    Math.round(target) +

                    (
                        event.key === 'ArrowRight'
                        ? 1 : -1
                    ),

                    -1,

                    total - 1

                );

                requestRender();

            }

        );


        /* ==================================
           DYNAMIC CAPTION
           ================================== */

        function updateInformation(force = false) {

            const index = clamp(

                Math.round(position),

                -1,

                total - 1

            );


            const japanese =

                document.documentElement.lang
                    .toLowerCase()
                    .startsWith('ja');


            const key = index + ':' + japanese;


            if (key === lastPage && !force) return;

            lastPage = key;


            if (index < 0) {

                pageLabel.textContent =
                    'INTRODUCTION';

                pageTitle.textContent =
                    'PICO Parent App';

                pageDescription.textContent =

                    japanese

                    ? '子どもたちのために。保護者の安心のために。'

                    : 'Designed for childhood. Made for parents.';

                pageNumber.textContent =
                    'INTRO / 14 SCREENS';

                return;

            }


            const page = pages[index];


            pageLabel.textContent = page.category;


            pageTitle.textContent =

                japanese

                ? page.jpTitle

                : page.title;


            pageDescription.textContent =

                japanese

                ? page.jpDescription

                : page.description;


            pageNumber.textContent =

                String(index + 1).padStart(2, '0')

                + ' / 14 SCREENS';

        }


        /* ==================================
           MAIN 3D RENDER ENGINE
           ================================== */

        function render(time) {

            animationFrame = 0;


            const dt = Math.min(

                0.032,

                (time - (previousTime || time - 16)) /

                1000

            );


            previousTime = time;


            /* Spring physics */

            if (reducedMotion.matches) {

                position = target;

                velocity = 0;

            } else {

                const stiffness = dragging

                    ? 190

                    : settings.spring;


                const damping = dragging

                    ? 28

                    : settings.damping;


                velocity +=

                    (target - position) *

                    stiffness * dt;


                velocity *=

                    Math.exp(-damping * dt);


                position += velocity * dt;


                position = clamp(

                    position,

                    -1.05,

                    total - 0.95

                );

            }


            const width = stage.clientWidth;

            const spacing = getSpacing();

            const mobile = window.innerWidth <= 760;


            /* Introduction transition */

            const introAmount = smoothstep(

                clamp(-position, 0, 1)

            );


            const galleryPosition = Math.max(

                0,

                position

            );


            /* Intro typography slides away */

            intro.style.opacity =

                introAmount.toFixed(4);


            intro.style.visibility =

                introAmount < 0.01

                    ? 'hidden'

                    : 'visible';


            intro.style.transform = mobile

                ? `translateX(${
                    (1 - introAmount) * -100
                }px)`

                : `translate3d(${
                    (1 - introAmount) * -160
                }px, -50%, 0)`;


            /* Large background word parallax */

            backgroundWord.style.transform =

                `translate3d(
                    calc(-50% - ${position * 12}px),
                    -50%,
                    0
                )`;


            backgroundWord.style.opacity =

                lerp(1, 0.65, introAmount);


            /* Individual phone movement */

            phones.forEach((phone, index) => {


                /* Seamless neighbouring phone positions */

                const relative =

                    mod(

                        index - galleryPosition + total / 2,

                        total

                    ) - total / 2;


                const distance = Math.abs(relative);


                const sideAmount = smoothstep(

                    Math.min(distance, 1)

                );


                /* Larger centre phone */

                const scale = lerp(

                    settings.centerScale,

                    settings.sideScale,

                    sideAmount

                ) * (

                    distance > 1

                    ? Math.max(
                        0.6,
                        1 - (distance - 1) * 0.17
                    )

                    : 1

                );


                /* Intro phones occupy the right side */

                const introOffset = mobile

                    ? 0

                    : width * 0.22 * introAmount;


                const introSpacing = lerp(

                    1,

                    0.76,

                    introAmount

                );


                const x =

                    relative *

                    spacing *

                    introSpacing +

                    introOffset;


                /* Smaller side phones move backwards */

                const z =

                    -Math.min(distance, 2) *

                    settings.depth;


                /* Organic vertical positioning */

                const y =

                    sideAmount * 24 +

                    (
                        mobile
                        ? introAmount * 155
                        : introAmount * 8
                    );


                /* Continuous 3D rotation */

                const rotateY =

                    -clamp(relative, -2, 2) *

                    settings.sideRotation -

                    introAmount * 2;


                const rotateZ =

                    clamp(relative, -2, 2) *

                    settings.sideTilt +

                    introAmount * 1;


                /* Fade phones outside the stage */

                let opacity = 1 - smoothstep(

    clamp((distance - 1) / 0.45, 0, 1)

);


                const introScale = lerp(

                    1,

                    mobile ? 0.94 : 0.91,

                    introAmount

                );


                phone.style.transform =

                    `translate(-50%, -50%)

                    translate3d(
                        ${x}px,
                        ${y}px,
                        ${z}px
                    )

                    rotateY(${rotateY}deg)

                    rotateZ(${rotateZ}deg)

                    scale(${scale * introScale})`;


                phone.style.opacity =

                    opacity.toFixed(4);


                phone.style.visibility =

                    opacity < 0.005

                        ? 'hidden'

                        : 'visible';


                phone.style.zIndex =

                    String(

                        100 -

                        Math.round(distance * 20)

                    );

            });


            updateInformation();


            /* Continue only until motion settles */

            const moving =

                Math.abs(target - position) > 0.0001 ||

                Math.abs(velocity) > 0.0001;


            if (moving || dragging) {

                requestRender();

            } else {

                position = target;

                velocity = 0;

                previousTime = 0;

            }

        }


        /* ==================================
           REQUEST RENDER
           ================================== */

        function requestRender() {

            if (animationFrame) return;

            animationFrame =

                requestAnimationFrame(render);

        }


        /* Resize handling */

        window.addEventListener(

            'resize',

            requestRender,

            { passive: true }

        );


        /* Update captions when language changes */

        const languageObserver =

            new MutationObserver(() => {

                updateInformation(true);

            });


        languageObserver.observe(

            document.documentElement,

            {
                attributes: true,
                attributeFilter: ['lang']
            }

        );


        /* Initial render */

        requestRender();


        console.log(

            'PICO Parent fluid experience loaded'

        );

    }


    /* Initialise after HTML is ready */

    if (document.readyState === 'loading') {

        document.addEventListener(

            'DOMContentLoaded',

            initParentFluid

        );

    } else {

        initParentFluid();

    }

})();

/* ==========================================
   PICO — PARENT VERTICAL SCROLL MOTION
   ========================================== */

(() => {

    function initParentVerticalMotion() {

        const section =
            document.querySelector('#parents');

        const showcase =
            document.querySelector('#pico-parent-fluid');

        const nav =
            document.querySelector('#nav');

        if (!section || !showcase) return;

        if (showcase.dataset.verticalReady) return;

        showcase.dataset.verticalReady = 'true';


        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );


        const clamp = (v, min = 0, max = 1) =>
            Math.min(max, Math.max(min, v));


        const ease = v => {

            const t = clamp(v);

            return t * t * (3 - 2 * t);

        };


        let navHeight = 74;

        let frame = 0;

        let previousTime = 0;


        const current = {

            scale: 1,

            radius: 0,

            y: 0,

            opacity: 1,

            contentY: 0

        };


        const target = { ...current };


        /* Calculate the real navigation height */

        function measure() {

            navHeight = nav

                ? nav.getBoundingClientRect().height

                : 0;


            showcase.style.setProperty(

                '--paf-nav-height',

                `${navHeight}px`

            );


            calculate();

        }


        /* Calculate scroll position */

        function calculate() {

            const rect =
                section.getBoundingClientRect();

            const viewport =
                window.innerHeight;

            const available =
                viewport - navHeight;


            /* Keep mobile scrolling natural */

            if (

                reducedMotion.matches ||

                window.innerWidth <= 760

            ) {

                target.scale = 1;
                target.radius = 0;
                target.y = 0;
                target.opacity = 1;
                target.contentY = 0;

                requestRender();

                return;

            }


            /* Entering from below */

            const entrance = ease(

                (viewport - rect.top) /

                (available * 0.82)

            );


            /* Leaving toward the next section */

            const exit = ease(

                (navHeight + available * 0.14
                    - rect.bottom) /

                (available * 0.14)

            );


            /* Fullscreen phase */

            const visible = Math.min(

                entrance,

                1 - exit

            );


            target.scale =

                0.87 + visible * 0.13;


            target.radius =

                (1 - visible) * 30;


            target.y =

                (1 - entrance) * 25 -

                exit * 20;


            target.opacity =

                0.35 + visible * 0.65;


            target.contentY =

                (1 - entrance) * 65 -

                exit * 45;


            /* Exact fullscreen when settled */

            if (

                rect.top <= navHeight + 2 &&

                rect.bottom >= viewport - 2

            ) {

                target.scale = 1;
                target.radius = 0;
                target.y = 0;
                target.opacity = 1;
                target.contentY = 0;

            }


            requestRender();

        }


        /* Smooth frame-by-frame interpolation */

        function render(time) {

            frame = 0;


            const dt = Math.min(

                40,

                time - (previousTime || time - 16)

            );


            previousTime = time;


            const smoothing = reducedMotion.matches

                ? 1

                : 1 - Math.exp(-dt / 85);


            let moving = false;


            Object.keys(current).forEach(key => {

                current[key] +=

                    (target[key] - current[key]) *

                    smoothing;


                const threshold =

                    key === 'scale' ||

                    key === 'opacity'

                    ? 0.0001

                    : 0.02;


                if (

                    Math.abs(

                        target[key] - current[key]

                    ) < threshold

                ) {

                    current[key] = target[key];

                } else {

                    moving = true;

                }

            });


            showcase.style.setProperty(

                '--paf-scroll-scale',

                current.scale

            );


            showcase.style.setProperty(

                '--paf-scroll-radius',

                `${current.radius}px`

            );


            showcase.style.setProperty(

                '--paf-scroll-y',

                `${current.y}px`

            );


            showcase.style.setProperty(

                '--paf-content-opacity',

                current.opacity

            );


            showcase.style.setProperty(

                '--paf-content-y',

                `${current.contentY}px`

            );


            if (moving) {

                requestRender();

            } else {

                previousTime = 0;

            }

        }


        function requestRender() {

            if (frame) return;

            frame = requestAnimationFrame(render);

        }


        /* Scroll and resize events */

        window.addEventListener(

            'scroll',

            calculate,

            { passive: true }

        );


        window.addEventListener(

            'resize',

            measure,

            { passive: true }

        );


        if ('ResizeObserver' in window && nav) {

            const observer = new ResizeObserver(
                measure
            );

            observer.observe(nav);

        }


        measure();

    }


    if (document.readyState === 'loading') {

        document.addEventListener(

            'DOMContentLoaded',

            initParentVerticalMotion

        );

    } else {

        initParentVerticalMotion();

    }

})();

/* ==========================================
   PICO — NATURE GUARDIANS INTERACTION
   ========================================== */

(() => {

    function initGuardians() {

        const root =
            document.getElementById('nature-guardians');

        if (!root || root.dataset.initialized) return;

        root.dataset.initialized = 'true';

        const image = root.querySelector('#ng-image');
        const imageWrap = root.querySelector('#ng-image-wrap');

        const country = root.querySelector('#ng-country');
        const mission = root.querySelector('#ng-mission');
        const description = root.querySelector('#ng-description');
        const department = root.querySelector('#ng-department');

        const buttons =
            root.querySelectorAll('.ng-country-button');

        const next = root.querySelector('#ng-next');

        const processButton =
            root.querySelector('#ng-process-button');

        const process = root.querySelector('#ng-process');

        let current = 0;
        let changeTimer;

        const countries = [

            {
                country: 'JAPAN — MISSION 01',
                jpCountry: '日本 — ミッション 01',

                mission: 'Invasive Species Watch',
                jpMission: '外来種を見つけよう',

                description:
                    'Observe unfamiliar insects and plants, and help experts monitor local biodiversity.',

                jpDescription:
                    '昆虫や植物を観察し、地域の生物多様性を守る活動に貢献しよう。',

                department:
                    'Verified observations could support local environmental and forestry departments.',

                jpDepartment:
                    '確認された観察データは、地域の環境部門や森林管理部門の活動に役立てられます。',

                image: 'images/hero-product.png',

                bg: '#FCFAF3',
                color: '#B9DEB5',
                light: '#E0F0DD',
                accent: '#539D48'
            },

            {
                country: 'UNITED STATES — MISSION 02',
                jpCountry: 'アメリカ — ミッション 02',

                mission: 'Tree Health Explorer',
                jpMission: '木の健康を調べよう',

                description:
                    'Observe changes in leaves and trees from safe locations to support environmental monitoring.',

                jpDescription:
                    '安全な場所で葉や木の変化を観察し、自然環境の調査に協力しよう。',

                department:
                    'Verified records could support local forestry services and environmental research organizations.',

                jpDepartment:
                    '確認された記録は、森林管理機関や環境研究機関の活動に役立てられます。',

                image: 'images/guardians-usa.png',

                bg: '#FFF9EF',
                color: '#F5D69A',
                light: '#F9EBCF',
                accent: '#B67D24'
            },

            {
                country: 'UNITED KINGDOM — MISSION 03',
                jpCountry: 'イギリス — ミッション 03',

                mission: 'Pollinator Patrol',
                jpMission: '花と昆虫のパトロール',

                description:
                    'Discover bees, butterflies and flowers while helping researchers understand local biodiversity.',

                jpDescription:
                    'ハチやチョウ、花を観察し、地域の生物多様性について学ぼう。',

                department:
                    'Verified sightings could support biodiversity researchers and local conservation organizations.',

                jpDepartment:
                    '確認された観察情報は、生物多様性の研究や地域の自然保護活動に役立てられます。',

                image: 'images/guardians-uk.png',

                bg: '#F9FAFC',
                color: '#B9D9EF',
                light: '#E0EFF7',
                accent: '#4789B5'
            }

        ];


        /* English / Japanese */

        const translations = {

            intro: [
                'Through playful outdoor missions, children can turn everyday discoveries into meaningful contributions to nature.',
                '自然の中で遊びながら、子どもたちの日々の発見が、自然を守る大切な活動につながります。'
            ],

            global: [
                'Global Missions',
                '世界のミッション'
            ],

            tagline: [
                'Real discoveries. A healthier planet.',
                '小さな発見から、より豊かな地球へ。'
            ],

            processTitle: [
                'From little discoveries to real change.',
                '小さな発見から、大きな変化へ。'
            ],

            step1: [
                'Explore & Collect',
                '探検と記録'
            ],

            desc1: [
                'Photograph nature and record observations.',
                '自然を撮影し、発見を記録します。'
            ],

            step2: [
                'AI Analysis',
                'AIによる分析'
            ],

            desc2: [
                'Identify possible species and environmental signs.',
                '生き物の種類や環境の変化を推定します。'
            ],

            step3: [
                'Parent Consent',
                '保護者の同意'
            ],

            desc3: [
                'Parents approve what information can be shared.',
                '保護者が共有する情報を確認・承認します。'
            ],

            step4: [
                'Expert Review',
                '専門家による確認'
            ],

            desc4: [
                'Specialists verify the observations.',
                '専門家が観察データを確認します。'
            ],

            step5: [
                'Real Contribution',
                '社会への貢献'
            ],

            note: [
                'Concept proposal — data sharing would require parental consent and institutional partnerships.',
                'コンセプト提案：データ共有には保護者の同意と関係機関との連携が必要です。'
            ]

        };


        function isJapanese() {

            return document.documentElement.lang
                .toLowerCase()
                .startsWith('ja');

        }


        function updateLanguage() {

            const jp = isJapanese();
            const data = countries[current];
           /* Global Missions — EN / JP */

const globalTitle = document.getElementById('ng-global-title');
const globalDescription = document.getElementById('ng-global-description');

if (globalTitle) {
    globalTitle.innerHTML = jp
        ? 'さまざまな場所。<br>ひとつの<span>地球。</span>'
        : 'Different places.<br>One shared <span>planet.</span>';
}

if (globalDescription) {
    globalDescription.textContent = jp
        ? '楽しい屋外ミッションを通して、世界各地の環境課題を発見しよう。'
        : 'Discover different environmental challenges around the world through playful outdoor missions.';
}

const globalEyebrow = document.querySelector(
    '#ngi-global .ngi-eyebrow'
);

if (globalEyebrow) {
    globalEyebrow.textContent = jp
        ? '01 — 世界のミッション'
        : '01 — GLOBAL MISSIONS';
}

const globalCountryNames = [
    ['Japan', '日本'],
    ['United States', 'アメリカ'],
    ['United Kingdom', 'イギリス'],
    ['China', '中国'],
    ['South Korea', '韓国'],
    ['France', 'フランス'],
    ['Australia', 'オーストラリア'],
    ['Canada', 'カナダ'],
    ['New Zealand', 'ニュージーランド']
];

document.querySelectorAll(
    '#ngi-global .ng-country-button'
).forEach(button => {
    const name = button.querySelector('strong');
    const index = Number(button.dataset.country);

    if (name && globalCountryNames[index]) {
        name.textContent = globalCountryNames[index][jp ? 1 : 0];
    }
});
/* PICO Impact Chain — EN / JP */

const impactChain = document.querySelector(
    '#pico-impact-chain'
);

if (impactChain) {

    const chainTexts = [
        [
            '.pic-eyebrow',
            'FROM PLAY TO PURPOSE',
            '遊びから社会貢献へ'
        ],
        [
            '.pic-heading h2',
            'Little discoveries.<br><span>Real-world change.</span>',
            '小さな発見。<br><span>大きな変化。</span>'
        ],
        [
            '.pic-heading p',
            'See how a little moment of curiosity could help protect our planet.',
            '小さな好奇心が、地球を守る力になる。'
        ]
    ];

    chainTexts.forEach(([selector, en, ja]) => {
        const el = impactChain.querySelector(selector);

        if (el) {
            const value = jp ? ja : en;

            if (el.innerHTML !== value) {
                el.innerHTML = value;
            }
        }
    });

    const chainSteps = [
        {
            en: 'Play & Discover',
            ja: '遊びと発見',
            enDesc: 'Capture photos, sounds and observations in nature.',
            jaDesc: '自然の中で写真や音を記録し、さまざまな発見を集めます。'
        },
        {
            en: 'AI Analysis',
            ja: 'AI分析',
            enDesc: 'AI suggests possible species and environmental changes.',
            jaDesc: 'AIが生き物の種類や環境の変化を推定します。'
        },
        {
            en: 'Parent Approval',
            ja: '保護者の承認',
            enDesc: 'Parents review and approve privacy-protected data sharing.',
            jaDesc: '保護者が個人情報を保護したデータの共有を確認・承認します。'
        },
        {
            en: 'Expert Review',
            ja: '専門家の確認',
            enDesc: 'Specialists verify the collected observations.',
            jaDesc: '専門家が収集された観察記録を確認します。'
        },
        {
            en: 'Data Sharing',
            ja: 'データ共有',
            enDesc: 'Verified data could reach relevant environmental departments.',
            jaDesc: '確認済みのデータを関連する環境保全機関へ共有することを目指します。'
        }
    ];

    impactChain.querySelectorAll('.pic-step')
        .forEach((step, index) => {

            const data = chainSteps[index];

            if (!data) return;

            const title = step.querySelector('h3');
            const desc = step.querySelector('p');

            if (title) {
                const value = jp ? data.ja : data.en;

                if (title.textContent !== value) {
                    title.textContent = value;
                }
            }

            if (desc) {
                const value = jp ? data.jaDesc : data.enDesc;

                if (desc.textContent !== value) {
                    desc.textContent = value;
                }
            }
        });

    const disclaimerEN =
        'Concept proposal · Data sharing requires parental consent, expert verification and institutional partnerships.';

    const disclaimerJP =
        'コンセプト提案 · データ共有には保護者の同意、専門家の確認、関連機関との連携が必要です。';

    document.querySelectorAll(
        '#nature-guardians p, #nature-guardians small, #nature-guardians div'
    ).forEach(el => {

        if (el.children.length) return;

        const text = el.textContent
            .replace(/\s+/g, ' ')
            .trim();

        if (text === disclaimerEN || text === disclaimerJP) {

            const value = jp
                ? disclaimerJP
                : disclaimerEN;

            if (el.textContent !== value) {
                el.textContent = value;
            }
        }
    });
}
/* Nature Guardians Intro — EN / JP */

const missionIntro = document.querySelector(
    '#nature-guardians .ngi-mission-copy'
);

if (missionIntro) {

    const missionIntroTexts = [
        [
            '.ngi-eyebrow',
            '<img src="images/world-leaf-icon.png" alt=""> NATURE GUARDIANS',
            '<img src="images/world-leaf-icon.png" alt=""> 小さな自然の守り手'
        ],
        [
            'h2',
            'A Better World<br>Begins with <span>Play.</span>',
            'より良い世界は、<br><span>遊び</span>から始まる。'
        ],
        [
            'p',
            'Every little discovery can make a big difference. With PICO, children can turn everyday adventures into meaningful contributions to a healthier planet.',
            '小さな発見が、大きな変化につながります。PICOと一緒に、子どもたちの日々の冒険を、地球の未来を守る小さな行動へ。'
        ],
        [
            '.ngi-primary',
            'Explore Global Missions →',
            '世界のミッションを探す →'
        ]
    ];

    missionIntroTexts.forEach(([selector, en, ja]) => {
        const el = missionIntro.querySelector(selector);

        if (el) {
            const value = jp ? ja : en;

            if (el.innerHTML !== value) {
                el.innerHTML = value;
            }
        }
    });
}
/* Little Guardians, One Planet — EN / JP */

const planetSection = document.querySelector('.ngi-planet');

if (planetSection) {

    const planetTexts = [
        [
            '.ngi-eyebrow',
            '04 — LITTLE GUARDIANS, ONE PLANET',
            '04 — 小さな守り手、ひとつの地球'
        ],
        [
            '.ngi-heading h2',
            'Small discoveries.<br><span>Shared by many.</span>',
            '小さな発見。<br><span>みんなでつながる世界。</span>'
        ],
        [
            '.ngi-heading p',
            'Children from different countries can make meaningful contributions to the same planet, even if they have never met.',
            '世界中の子どもたちは、たとえ会ったことがなくても、小さな発見を通して、同じ地球の未来に貢献できます。'
        ],
        [
            'h3',
            'A better world for all.',
            'みんなのために、より良い世界を。'
        ]
    ];

    planetTexts.forEach(([selector, en, ja]) => {
        const el = planetSection.querySelector(selector);

        if (el) {
            const value = jp ? ja : en;

            if (el.innerHTML !== value) {
                el.innerHTML = value;
            }
        }
    });
}
/* My Little Impact — EN / JP */

const impactSection = document.querySelector(
    '.ngi-impact-section'
);

if (impactSection) {

    const impactTexts = [
        [
            '.ngi-impact-copy .ngi-eyebrow',
            '03 — MY LITTLE IMPACT',
            '03 — 小さな社会貢献'
        ],
        [
            '.ngi-impact-copy h2',
            "Look what<br><span>you've done!</span>",
            'こんなにたくさん<br><span>できたよ！</span>'
        ],
        [
            '.ngi-impact-copy p',
            'Every discovery matters. Children can see how their curiosity and everyday actions could help make the world a little better.',
            'ひとつひとつの発見が大切。子どもたちの好奇心と日々の小さな行動が、世界を少しずつ変えていきます。'
        ],
        [
            '.ngi-dashboard-label',
            'MY LITTLE IMPACT',
            'ぼくたちの小さな貢献'
        ],
        [
            '.ngi-impact-dashboard h3',
            'Little actions. Big differences.',
            '小さな行動。大きな変化。'
        ]
    ];

    impactTexts.forEach(([selector, en, ja]) => {
        const el = impactSection.querySelector(selector);

        if (el) {
            const value = jp ? ja : en;

            if (el.innerHTML !== value) {
                el.innerHTML = value;
            }
        }
    });

    const impactLabels = [
        ['Nature<br>Discoveries', '自然の<br>発見'],
        ['Verified<br>Observations', '確認済みの<br>観察記録'],
        ['Guardian<br>Missions', '自然を守る<br>ミッション']
    ];

    impactSection.querySelectorAll('.ngi-stat')
        .forEach((card, index) => {

            const label = card.querySelector('span, p');

            if (label && impactLabels[index]) {
                const value = impactLabels[index][jp ? 1 : 0];

                if (label.innerHTML !== value) {
                    label.innerHTML = value;
                }
            }
        });

    impactSection.querySelectorAll('p, small, div')
        .forEach(el => {

            if (el.children.length) return;

            const text = el.textContent.trim();

            if (
                text === "You're making the world a little better, one adventure at a time." ||
                text === 'ひとつの冒険から、世界を少しずつより良く。'
            ) {
                el.textContent = jp
                    ? 'ひとつの冒険から、世界を少しずつより良く。'
                    : "You're making the world a little better, one adventure at a time.";
            }

            if (
                text === 'Illustrative data · Concept preview' ||
                text === 'サンプルデータ · コンセプトプレビュー'
            ) {
                el.textContent = jp
                    ? 'サンプルデータ · コンセプトプレビュー'
                    : 'Illustrative data · Concept preview';
            }
        });
}
            country.textContent =
                jp ? data.jpCountry : data.country;

            mission.textContent =
                jp ? data.jpMission : data.mission;

            description.textContent =
                jp ? data.jpDescription : data.description;

            department.textContent =
                jp ? data.jpDepartment : data.department;

            root.querySelector('.ng-copy h2').innerHTML =
                jp
                ? '小さな冒険。<br><span>大きな変化。</span>'
                : 'Small adventures.<br><span>Real impact.</span>';

            next.textContent =
                jp ? 'ミッションを探す →'
                   : 'Explore Missions →';

            processButton.textContent =
                process.classList.contains('open')
                ? (jp ? '閉じる ↑' : 'Close Process ↑')
                : (jp ? '仕組みを見る' : 'See the Process');

            root.querySelectorAll('[data-ng-text]')
                .forEach(el => {

                    const value =
                        translations[el.dataset.ngText];

                    if (value) {

                        const target = value[jp ? 1 : 0];

                        if (el.textContent !== target) {
                            el.textContent = target;
                        }

                    }

                });

        }


        /* Switch country */

        function changeCountry(index, animate = true) {

            current =
                (index + countries.length)
                % countries.length;

            const data = countries[current];

            clearTimeout(changeTimer);

            root.style.setProperty('--ng-bg', data.bg);

            root.style.setProperty('--ng-color', data.color);

            root.style.setProperty('--ng-light', data.light);

            root.style.setProperty('--ng-accent', data.accent);

            buttons.forEach((button, i) => {

                const active = i === current;

                button.classList.toggle('active', active);

                button.setAttribute(
                    'aria-pressed',
                    String(active)
                );

            });

            updateLanguage();

            const reducedMotion =
                window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches;

            if (!animate || reducedMotion) {

                image.src = data.image;
                image.alt = data.mission;

                imageWrap.classList.remove('is-changing');

                return;

            }

            imageWrap.classList.add('is-changing');

            const preloader = new Image();

            let finished = false;

            function swapImage(success) {

                if (finished || countries[current] !== data) {
                    return;
                }

                finished = true;

                changeTimer = setTimeout(() => {

                    image.src = success
                        ? data.image
                        : 'images/hero-product.png';

                    image.alt = data.mission;

                    imageWrap.classList.remove(
                        'is-changing'
                    );

                }, 350);

            }

            preloader.onload = () => swapImage(true);

            preloader.onerror = () => swapImage(false);

            preloader.src = data.image;

        }


        buttons.forEach(button => {

            button.addEventListener('click', () => {

                changeCountry(
                    Number(button.dataset.country)
                );

            });

        });


        next.addEventListener('click', () => {

            changeCountry(current + 1);

        });


        /* Open / close contribution process */

        processButton.addEventListener('click', () => {

            const open =
                process.classList.toggle('open');

            process.inert = !open;

            processButton.setAttribute(
                'aria-expanded',
                String(open)
            );

            updateLanguage();

            if (open) {

                process.scrollIntoView({
                    behavior: window.matchMedia(
                        '(prefers-reduced-motion: reduce)'
                    ).matches ? 'auto' : 'smooth',
                    block: 'nearest'
                });

            }

        });


        /* Watch existing website language */

        const languageObserver =
            new MutationObserver(updateLanguage);

        languageObserver.observe(
            document.documentElement,
            {
                attributes: true,
                attributeFilter: ['lang']
            }
        );


        /* Preload mission images */

        countries.forEach(data => {

            const preload = new Image();

            preload.src = data.image;

        });

        changeCountry(0, false);

    }


    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initGuardians
        );

    } else {

        initGuardians();

    }

})();
/* PICO Parent — Hide redundant description */

(() => {
    function hideParentDetail() {
        document.querySelectorAll('.paf-intro-detail')
            .forEach(el => {
                if (
                    el.style.getPropertyValue('display') !== 'none' ||
                    el.style.getPropertyPriority('display') !== 'important'
                ) {
                    el.style.setProperty(
                        'display', 'none', 'important'
                    );
                }
            });
    }

    hideParentDetail();

    const observer = new MutationObserver(hideParentDetail);

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style']
    });
})();
/* ==========================================
   PICO — Global Data Destination
   ========================================== */

(function () {

    function initImpactChain() {

        const chain = document.querySelector(
            "#pico-impact-chain"
        );

        const guardians = document.querySelector(
            "#nature-guardians"
        );

        if (!chain || !guardians) return;

        const countries = [
            {
                country: "JAPAN",
                title: "Biodiversity Monitoring",
                description:
                    "Verified insect and plant observations could support local environmental departments and biodiversity researchers.",
                character:
                    "images/character-green.png",
                background:
                    "linear-gradient(120deg,#EDF5E3,#FAFCF6)"
            },

            {
                country: "UNITED STATES",
                title: "Environmental Research & Conservation",
                description:
                    "Verified observations could support environmental researchers and local conservation programs.",
                character:
                    "images/character-yellow.png",
                background:
                    "linear-gradient(120deg,#FFF3D2,#FFFCF3)"
            },

            {
                country: "UNITED KINGDOM",
                title: "Forestry & Plant Health",
                description:
                    "Verified observations of leaves and trees could support forestry specialists and plant health monitoring teams.",
                character:
                    "images/character-purple.png",
                background:
                    "linear-gradient(120deg,#EDE5FA,#FAF7FF)"
            }
        ];

        function updateDestination() {

            const active = guardians.querySelector(
                ".ng-country-button.active"
            ) || guardians.querySelector(
                '.ng-country-button[aria-pressed="true"]'
            );

            const index = Number(
                active?.dataset.country || 0
            );

            const data = countries[index] || countries[0];

            chain.querySelector(
                "#pic-destination-country"
            ).textContent =
                data.country + " — POTENTIAL DATA DESTINATION";

            chain.querySelector(
                "#pic-destination-title"
            ).textContent = data.title;

            chain.querySelector(
                "#pic-destination-description"
            ).textContent = data.description;

            chain.querySelector(
                ".pic-character"
            ).src = data.character;

            chain.querySelector(
                ".pic-destination"
            ).style.background = data.background;
        }

        const selector = guardians.querySelector(
            ".ng-selector"
        );

        if (selector) {

            const observer = new MutationObserver(
                updateDestination
            );

            observer.observe(selector, {
                subtree: true,
                attributes: true,
                attributeFilter: [
                    "class",
                    "aria-pressed"
                ]
            });
        }

        updateDestination();
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initImpactChain
        );

    } else {

        initImpactChain();
    }

})();
/* PICO — Global Missions Expansion */

(function () {

    const missions = [

        {
            country: "JAPAN",
            jp: "日本",
            title: "Invasive Species Watch",
            titleJP: "外来種を見つけよう",
            description:
                "Observe insects and plants to help monitor local biodiversity.",
            descriptionJP:
                "昆虫や植物を観察し、地域の生物多様性を守る活動に貢献しよう。",
            image: "images/guardians-japan.png",
            department: "Biodiversity Monitoring",
            departmentJP: "生物多様性の調査・保全",
            color: "#E9F4DD"
        },

        {
            country: "UNITED STATES",
            jp: "アメリカ",
            title: "Pollinator Patrol",
            titleJP: "花粉を運ぶ昆虫を探そう",
            description:
                "Observe bees, butterflies and flowers to support pollinator conservation.",
            descriptionJP:
                "ミツバチやチョウ、花を観察し、花粉を運ぶ昆虫の保全に役立てよう。",
            image: "images/guardians-usa.png",
            department: "Pollinator Conservation",
            departmentJP: "花粉媒介昆虫の保全",
            color: "#FFF3CE"
        },

        {
            country: "UNITED KINGDOM",
            jp: "イギリス",
            title: "Tree Health Detectives",
            titleJP: "木の健康を調べよう",
            description:
                "Record unusual changes in leaves and bark to support tree health monitoring.",
            descriptionJP:
                "葉や樹皮の変化を記録し、木の健康を守る活動に貢献しよう。",
            image: "images/guardians-uk.png",
            department: "Forestry & Plant Health",
            departmentJP: "森林・植物の健康管理",
            color: "#E2EFF5"
        },

        {
            country: "CHINA",
            jp: "中国",
            title: "Urban Nature Explorer",
            titleJP: "街の自然を探検しよう",
            description:
                "Discover plants, insects and birds in urban parks to support local biodiversity research.",
            descriptionJP:
                "街の公園で植物や昆虫、鳥を観察し、生物多様性の調査に役立てよう。",
            image: "images/guardians-china.png",
            department: "Urban Ecology & Biodiversity",
            departmentJP: "都市生態系・生物多様性の調査",
            color: "#FBE5E1"
        },

        {
            country: "SOUTH KOREA",
            jp: "韓国",
            title: "Forest Health Watch",
            titleJP: "森の健康を見守ろう",
            description:
                "Observe forest vegetation and record unusual changes in trees and leaves.",
            descriptionJP:
                "森の植物を観察し、木や葉の変化を記録しよう。",
            image: "images/guardians-korea.png",
            department: "Forest Ecosystem Monitoring",
            departmentJP: "森林生態系のモニタリング",
            color: "#EDE5FA"
        },

        {
            country: "FRANCE",
            jp: "フランス",
            title: "Butterfly Detective",
            titleJP: "チョウの探偵になろう",
            description:
                "Discover butterflies and their habitats to support biodiversity research.",
            descriptionJP:
                "チョウとその生息環境を観察し、生物多様性の研究に役立てよう。",
            image: "images/guardians-france.png",
            department: "Insect Biodiversity Research",
            departmentJP: "昆虫の生物多様性研究",
            color: "#FCE4EF"
        },

        {
            country: "AUSTRALIA",
            jp: "オーストラリア",
            title: "Native Wildlife Watch",
            titleJP: "野生動物を観察しよう",
            description:
                "Observe native animals from a safe distance and record their natural habitats.",
            descriptionJP:
                "安全な距離から野生動物を観察し、生息環境を記録しよう。",
            image: "images/guardians-australia.png",
            department: "Wildlife & Habitat Conservation",
            departmentJP: "野生動物・生息環境の保全",
            color: "#FDE8CF"
        },

        {
            country: "CANADA",
            jp: "カナダ",
            title: "Forest Biodiversity Explorer",
            titleJP: "森の生き物を探そう",
            description:
                "Explore forest plants and insects to help document woodland biodiversity.",
            descriptionJP:
                "森の植物や昆虫を観察し、森林の生物多様性を記録しよう。",
            image: "images/guardians-canada.png",
            department: "Forest Biodiversity Research",
            departmentJP: "森林の生物多様性研究",
            color: "#E1F0E3"
        },

        {
            country: "NEW ZEALAND",
            jp: "ニュージーランド",
            title: "Native Bird Detective",
            titleJP: "野鳥の探偵になろう",
            description:
                "Observe native birds and record their calls to support bird conservation.",
            descriptionJP:
                "在来の鳥を観察し、鳴き声を記録して野鳥の保全に役立てよう。",
            image: "images/guardians-newzealand.png",
            department: "Native Bird Conservation",
            departmentJP: "在来鳥類の保全",
            color: "#DDF0ED"
        }

    ];

    function initGlobalMissions() {

        const section = document.querySelector("#ngi-global");

        if (!section) return;

        const buttons = section.querySelectorAll(
            ".ng-country-button"
        );

        let current = Number(
            section.querySelector(".ng-country-button.active")
                ?.dataset.country || 0
        );

        function updateMission(index) {

            current = index % missions.length;

            const mission = missions[current];

            const isJP = document.documentElement.lang
                .toLowerCase().startsWith("ja");

            const number = String(current + 1).padStart(2, "0");

            buttons.forEach((button, i) => {

                button.classList.toggle("active", i === current);

                button.setAttribute(
                    "aria-pressed",
                    String(i === current)
                );

            });

            const setText = (id, value) => {
                const element = document.getElementById(id);
                if (element) element.textContent = value;
            };

            setText(
                "ng-country",
                isJP
                    ? mission.jp + " — ミッション " + number
                    : mission.country + " — MISSION " + number
            );

            setText(
                "ng-mission",
                isJP ? mission.titleJP : mission.title
            );

            setText(
                "ng-description",
                isJP
                    ? mission.descriptionJP
                    : mission.description
            );

            const image = document.getElementById("ng-image");

            if (image) {
                image.src = mission.image;
                image.alt = mission.title;
            }

            const imageWrap = section.querySelector(
                ".ng-image-wrap"
            );

            if (imageWrap) {
                imageWrap.style.setProperty(
                    "background",
                    `linear-gradient(135deg,
                    ${mission.color}, #FAFCF5)`,
                    "important"
                );
            }

            /* AI Data Destination */

            setText(
                "pic-destination-country",
                isJP
                    ? mission.jp + " — データ共有先（候補）"
                    : mission.country + " — POTENTIAL DATA DESTINATION"
            );

            setText(
                "pic-destination-title",
                isJP
                    ? mission.departmentJP
                    : mission.department
            );

            const destinationText = isJP
                ? "保護者の同意と専門家の確認を経た観察データを、関連する研究機関や環境保全団体と共有する構想です。"
                : "With parental consent and expert verification, observations could be shared with relevant environmental organizations and research institutions.";

            setText(
                "pic-destination-description",
                destinationText
            );

            setText("ng-department", destinationText);
        }

        /* Use the new nine-country switching logic */

        section.addEventListener("click", function (event) {

            const button = event.target.closest(
                ".ng-country-button"
            );

            const next = event.target.closest("#ng-next");

            if (!button && !next) return;

            event.preventDefault();
            event.stopImmediatePropagation();

            if (button) {
                updateMission(Number(button.dataset.country));
            } else {
                updateMission(current + 1);
            }

        }, true);

        /* Update after older destination observers */

        const selector = section.querySelector(".ng-selector");

        if (selector) {

            new MutationObserver(function () {

                queueMicrotask(function () {

                    const mission = missions[current];

                    const isJP = document.documentElement.lang
                        .toLowerCase().startsWith("ja");

                    const title = document.getElementById(
                        "pic-destination-title"
                    );

                    const country = document.getElementById(
                        "pic-destination-country"
                    );

                    if (title) {
                        title.textContent = isJP
                            ? mission.departmentJP
                            : mission.department;
                    }

                    if (country) {
                        country.textContent = isJP
                            ? mission.jp + " — データ共有先（候補）"
                            : mission.country + " — POTENTIAL DATA DESTINATION";
                    }

                    const description = document.getElementById(
                        "pic-destination-description"
                    );

                    if (description) {
                        description.textContent = isJP
                            ? "保護者の同意と専門家の確認を経て、関連する環境保全団体や研究機関へのデータ共有を目指します。"
                            : "Verified observations could support " +
                              mission.department.toLowerCase() +
                              " through future institutional partnerships.";
                    }

                });

            }).observe(selector, {
                subtree: true,
                attributes: true,
                attributeFilter: ["class", "aria-pressed"]
            });
        }

        /* Language switching */

        new MutationObserver(function () {
            setTimeout(() => updateMission(current), 0);
        }).observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["lang"]
        });

        updateMission(current);
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initGlobalMissions
        );
    } else {
        initGlobalMissions();
    }

})();
/* Nature Guardians — Video Sound Control */

(() => {

    const video = document.getElementById(
        'ngi-mission-video'
    );

    const button = document.getElementById(
        'ngi-sound-toggle'
    );

    if (!video || !button) return;

    const soundOn = button.querySelector(
        '.ngi-sound-on'
    );

    const soundOff = button.querySelector(
        '.ngi-sound-off'
    );

    video.muted = true;

    button.addEventListener('click', () => {

        video.muted = !video.muted;

        soundOn.style.display =
            video.muted ? 'none' : '';

        soundOff.style.display =
            video.muted ? '' : 'none';

        button.setAttribute(
            'aria-label',
            video.muted ? 'Enable sound' : 'Mute sound'
        );

        button.setAttribute(
            'aria-pressed',
            String(!video.muted)
        );

    });

})();

/* =================================
   PICO — DESIGN PROCESS
================================= */

(() => {

    const root = document.querySelector('.pico-making');

    if (!root) return;
 /* PICO — Six Category Themes */

const themeMap = {
    research: {
        soft: '#E5EFD9',
        bg: '#F7FAF3',
        line: '#DCE7D3',
        text: '#35954A'
    },
    product: {
        soft: '#FFF1CD',
        bg: '#FFFCF4',
        line: '#EFE4C8',
        text: '#B8860B'
    },
    ui: {
        soft: '#FAE3ED',
        bg: '#FFF8FB',
        line: '#F1DCE6',
        text: '#D94B83'
    },
    brand: {
        soft: '#FBE7D8',
        bg: '#FFF9F5',
        line: '#F0DFD3',
        text: '#D97732'
    },
    film: {
        soft: '#EEE4F7',
        bg: '#FBF8FE',
        line: '#E5DCEF',
        text: '#8252B4'
    },
    website: {
        soft: '#DFF1F8',
        bg: '#F5FAFD',
        line: '#D7E9F1',
        text: '#438CB1'
    }
};
    const data = {

        research: {
            category: '01 — RESEARCH & CONCEPT',
            title: 'It started with curiosity.',
            description: 'Exploring the relationship between childhood, nature, technology, and real-world friendships.',
             tools: [
    'Field Research',
    'Brainstorming',
    'Affinity Mapping'
],
            before: 'Research & Exploration',
            after: 'Design Direction',
            images: ['making-research-01.png', 'making-research-02.png'],

processImages: [
    'making-research-01.png',
    'making-research-03.png',
    'making-research-04.png',
    'making-research-05.png'
],
            steps: ['Observation', 'Research', 'Ideation', 'Concept']
        },

        product: {
            category: '02 — PRODUCT DESIGN',
            title: 'Giving an idea a physical form.',
            description: 'Exploring wooden materials, ergonomic forms, physical buttons, and a tactile experience for children.',
            tools: [
    '3D Modeling — Rhino',
    'Material & Texture Design',
    'Product Rendering',
    'AI-Assisted Visual Production'
],
            before: 'Form Exploration',
            after: 'Final Product Visualization',
            images: ['making-product-01.png', 'making-product-02.png'],
processImages: [
    'making-product-01.png',
    'making-product-03.png',
    'making-product-04.png',
    'making-product-05.png'
],
            steps: ['Sketch', 'Form Exploration', '3D Modeling', 'Refinement']
        },

        ui: {
            category: '03 — UI / UX DESIGN',
            title: 'A little world inside.',
            description: 'Designing playful and intuitive digital experiences that encourage exploration, friendship, and discovery.',
            tools: ['Figma', 'ChatGPT'],
            before: 'User Flow & Wireframes',
            after: 'High-Fidelity Interface',
            images: ['making-ui-01.png', 'making-ui-02.png'],
            steps: ['User Flow', 'Wireframes', 'Visual Design', 'Prototype']
        },

        brand: {
            category: '04 — BRAND & IP',
            title: 'Creating a world of little friends.',
            description: 'Developing the visual identity, character personalities, illustrations, and a consistent design language for PICO.',
            tools: ['Character Design', 'Figma', 'Procreate'],
            before: 'Character Exploration',
            after: 'PICO Visual Identity',
            images: ['making-brand-01.png', 'making-brand-02.png'],
            steps: ['Personality', 'Sketch', 'AI Exploration', 'Refinement']
        },

        film: {
            category: '05 — BRAND FILM',
            title: 'Bringing the story to life.',
            description: 'Combining product visualization, storytelling, AI-generated scenes, and motion to imagine PICO in the real world.',
            tools: ['ChatGPT', 'Runway', 'Video Editing'],
            before: 'Storyboard drawing',
            after: 'Cinematic Brand Film',
            images: ['making-film-01.png', 'making-film-02.png'],
            steps: ['Storyboard', 'Image Generation', 'AI Video', 'Editing']
        },

        website: {
            category: '06 — WEBSITE DEVELOPMENT',
            title: 'Making the experience interactive.',
            description: 'Translating the PICO design system into an interactive website through creative coding and iterative refinement.',
            tools: ['Figma', 'ChatGPT', 'Claude Code', 'VS Code', 'HTML', 'CSS', 'JavaScript'],
            before: 'Development & Coding',
            after: 'Interactive Website',
            images: ['making-website-01.png', 'making-website-02.png'],
            steps: [
    'Design',
    'AI Coding — Claude Code',
    'Development — ChatGPT',
    'Implementation — VS Code',
    'Refinement'
]
        }

    };

    const get = id => root.querySelector('#' + id);

    function loadImage(id, filename) {

        const img = get(id);

        img.hidden = true;

        img.onload = () => {
            img.hidden = false;
        };

        img.onerror = () => {
            img.hidden = true;
        };

        img.src = 'images/' + filename;

    }

    function showMaking(key) {

        const originalItem = data[key];

const isJP = /^(ja|jp)(-|$)/i.test(
    document.documentElement.lang
);

const makingJP = {
    research: {
        category: '01 — リサーチとコンセプト',
        title: 'すべては好奇心から始まった。',
        description: '子どもたちと自然、テクノロジー、そしてリアルな友情の関係を探る。',
        tools: [
            'フィールドリサーチ',
            'ブレインストーミング',
            '親和図法'
        ],
        before: 'リサーチと探索',
        after: 'デザインの方向性',
        steps: [
            '観察',
            'リサーチ',
            'アイデア創出',
            'コンセプト'
        ]
    },

    product: {
        category: '02 — プロダクトデザイン',
        title: 'アイデアをかたちに。',
        description: '木の素材、握りやすい形状、物理ボタンを通じて、子どもたちの触覚体験をデザインする。',
        tools: [
            '3Dモデリング — Rhino',
            '素材・テクスチャデザイン',
            'プロダクトレンダリング',
            'AIを活用したビジュアル制作'
        ],
        before: '形状の探索',
        after: '最終プロダクトのビジュアル',
        steps: [
            'スケッチ',
            '形状の探索',
            '3Dモデリング',
            'デザインの refinement'
        ]
    }
};
Object.assign(makingJP, {

    ui: {
        category: '03 — UI / UX デザイン',
        title: '小さな画面に広がる世界。',
        description: '探索、友情、発見を促す、遊び心のある直感的なデジタル体験をデザインする。',
        tools: ['Figma', 'ChatGPT'],
        before: 'ユーザーフローとワイヤーフレーム',
        after: '高精度のUIデザイン',
        steps: [
            'ユーザーフロー',
            'ワイヤーフレーム',
            'ビジュアルデザイン',
            'プロトタイプ'
        ]
    },

    brand: {
        category: '04 — ブランド・IP',
        title: '小さな仲間たちの世界をつくる。',
        description: 'PICOのビジュアルアイデンティティ、キャラクターの個性、イラスト、統一されたデザイン表現を開発する。',
        tools: [
            'キャラクターデザイン',
            'Figma',
            'Procreate'
        ],
        before: 'キャラクターの探索',
        after: 'PICOのビジュアルアイデンティティ',
        steps: [
            'キャラクターの個性',
            'スケッチ',
            'AIによる探索',
            'ブラッシュアップ'
        ]
    },

    film: {
        category: '05 — ブランド映像',
        title: '物語に命を吹き込む。',
        description: 'プロダクトのビジュアル化、ストーリーテリング、AI生成映像を組み合わせ、現実世界でのPICOの体験を描く。',
        tools: [
            'ChatGPT',
            'Runway',
            '映像編集'
        ],
        before: '絵コンテと画像生成',
        after: 'ブランドコンセプト映像',
        steps: [
            '絵コンテ',
            '画像生成',
            'AI動画生成',
            '映像編集'
        ]
    },

    website: {
        category: '06 — ウェブサイト',
        title: '体験をインタラクティブに。',
        description: 'クリエイティブコーディングと繰り返しの改善を通じて、PICOのデザインシステムをインタラクティブなウェブサイトへと展開する。',
        tools: [
            'Figma',
            'ChatGPT',
            'Claude Code',
            'VS Code',
            'HTML',
            'CSS',
            'JavaScript'
        ],
        before: '開発とコーディング',
        after: 'インタラクティブなウェブサイト',
        steps: [
            'デザイン',
            'AIコーディング',
            '開発',
            '実装',
            'ブラッシュアップ'
        ]
    }

});
const item = originalItem && isJP
    ? { ...originalItem, ...makingJP[key] }
    : originalItem;

        if (!item) return;
      /* PICO — Switch Category Theme */

const theme = themeMap[key] || themeMap.research;

root.style.setProperty('--pm-soft', theme.soft);
root.style.setProperty('--pm-bg', theme.bg);
root.style.setProperty('--pm-line', theme.line);
root.style.setProperty('--pm-text', theme.text);
        root.querySelectorAll('.pm-tab').forEach(tab => {

            const active = tab.dataset.making === key;

            tab.classList.toggle('active', active);

            tab.setAttribute('aria-pressed', active);

        });

        get('pm-category').textContent = item.category;
        get('pm-title').textContent = item.title;
        get('pm-description').textContent = item.description;

        get('pm-tools').innerHTML = item.tools
            .map(tool => `<span>${tool}</span>`)
            .join('');

        get('pm-before-label').textContent = item.before;
        get('pm-after-label').textContent = item.after;

       const beforeImage = get('pm-image-before');
const beforeFrame = get('pm-before-frame');
const processGrid = get('pm-process-grid');
const placeholder = beforeFrame.querySelector('span');

processGrid.innerHTML = '';
processGrid.hidden = true;
beforeFrame.classList.remove('pm-four-grid');
placeholder.hidden = false;

if (item.processImages && item.processImages.length) {

    beforeImage.hidden = true;
    placeholder.hidden = true;
    processGrid.hidden = false;

    beforeFrame.classList.add('pm-four-grid');

    processGrid.innerHTML = item.processImages
        .map(src => `<img src="images/${src}" alt="Design process">`)
        .join('');

} else {

    loadImage('pm-image-before', item.images[0]);

}

/* PICO — Product Visualization Video */

const outcomeImage = get('pm-image-after');
const outcomeFrame = outcomeImage.parentElement;

outcomeFrame.querySelectorAll('.pm-product-video')
    .forEach(video => video.remove());

if (key === 'product') {

    outcomeImage.hidden = true;

    const video = document.createElement('video');

    video.className = 'pm-product-video';
    video.src = 'images/making-product-02.mp4';

    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;

    outcomeFrame.appendChild(video);

} else {

    loadImage('pm-image-after', item.images[1]);

}

        const workflow = get('pm-workflow');

workflow.classList.toggle('pm-website-flow', key === 'website');

if (key === 'website') {

    const websiteSteps = [
        {
            icon: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M10 9v12"/>',
            title: 'Design',
            tool: 'Figma'
        },
        {
            icon: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5Z"/>',
            title: 'AI Coding',
            tool: 'ChatGPT'
        },
        {
            icon: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 4 3-4 3M14 15h3"/>',
            title: 'Development',
            tool: 'Claude Code'
        },
        {
            icon: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
            title: 'Implementation',
            tool: 'VS Code'
        },
        {
            icon: '<path d="M20 7a9 9 0 0 0-15 0L3 10M3 4v6h6M4 17a9 9 0 0 0 15 0l2-3M21 20v-6h-6"/>',
            title: 'Refinement',
            tool: 'Testing & Iteration'
        }
    ];

    workflow.innerHTML = websiteSteps.map(step => `
        <div class="pm-workflow-step">
            <svg viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true">
                ${step.icon}
            </svg>
            <strong>${step.title}</strong>
            <small>${step.tool}</small>
        </div>
    `).join('');

} else {

    workflow.innerHTML = item.steps
        .map(step => `<span>${step}</span>`)
        .join('<b>→</b>');

}
 /* PICO — Product Design Workflow */

if (key === 'product') {

    const productIcons = [
        `<svg viewBox="0 0 24 24">
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
        </svg>`,

        `<svg viewBox="0 0 24 24">
            <path d="M12 2 4 7v10l8 5 8-5V7Z"/>
            <path d="m4 7 8 5 8-5M12 12v10"/>
        </svg>`,

        `<img src="images/rhino-logo.png" alt="Rhino">`,

        `<svg viewBox="0 0 24 24">
            <path d="M21 12a9 9 0 1 1-3-6.7"/>
            <path d="M21 3v6h-6"/>
        </svg>`
    ];

    workflow.innerHTML = `
        <div class="pm-product-flow">
            ${item.steps.map((step, i) => `
                <div class="pm-product-step">
                    <div class="pm-product-icon icon-${i}">
                        ${productIcons[i]}
                    </div>
                    <strong>${step}</strong>
                    ${i === 2 ? '<small>Rhino</small>' : ''}
                </div>
            `).join('<b>→</b>')}
        </div>
    `;
}
/* PICO — Research Enhancement */

root.querySelectorAll('.pm-research-extra')
    .forEach(el => el.remove());

if (key === 'research') {

    get('pm-tools').insertAdjacentHTML('afterend', `
        <div class="pm-research-question pm-research-extra">
            <small>OUR DESIGN QUESTION</small>
            <h4>
    How might technology bring children closer to
    <span class="pm-question-highlight">nature and each other</span>,
    rather than keeping them behind a screen?
</h4>
        </div>
    `);

    const captions = [
        'Initial Brainstorming',
        'Concept Exploration',
        'Affinity Mapping',
        'Research Synthesis'
    ];

    processGrid.querySelectorAll('img').forEach((img, i) => {

        const figure = document.createElement('figure');

        figure.className = 'pm-research-photo';

        img.before(figure);
        figure.appendChild(img);

        const caption = document.createElement('figcaption');

        caption.textContent =
            '0' + (i + 1) + ' — ' + captions[i];

        figure.appendChild(caption);

    });

    workflow.insertAdjacentHTML('beforebegin', `
        <div class="pm-research-insights pm-research-extra">

            <small>FROM RESEARCH TO DESIGN</small>

            <h4>Three ideas that shaped PICO.</h4>

            <div class="pm-insight-grid">

                <div class="pm-insight">
                    <div class="pm-insight-icon green">
                        <svg viewBox="0 0 24 24">
                            <path d="M12 22V12M12 16C4 16 3 9 3 5c6 0 9 3 9 7M12 12c0-6 4-9 9-9 0 7-3 11-9 11"/>
                        </svg>
                    </div>
                    <h5>Reconnect with Nature</h5>
                    <p>Encourage curiosity and outdoor exploration.</p>
                </div>

                <div class="pm-insight">
                    <div class="pm-insight-icon pink">
                        <svg viewBox="0 0 24 24">
                            <circle cx="8" cy="7" r="3"/>
                            <circle cx="17" cy="7" r="3"/>
                            <path d="M2 21v-3a6 6 0 0 1 12 0v3M16 14a6 6 0 0 1 6 6"/>
                        </svg>
                    </div>
                    <h5>Build Real Friendships</h5>
                    <p>Create natural opportunities for children to connect.</p>
                </div>

                <div class="pm-insight">
                    <div class="pm-insight-icon yellow">
                        <svg viewBox="0 0 24 24">
                            <rect x="2" y="6" width="20" height="13" rx="5"/>
                            <path d="M6 12h6M9 9v6M16 10h.01M19 14h.01"/>
                        </svg>
                    </div>
                    <h5>Less Screen, More Play</h5>
                    <p>Use technology as a bridge to real-world experiences.</p>
                </div>

            </div>

        </div>
    `);

    const researchSteps = [
        {
            title: 'Observation',
            icon: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'
        },
        {
            title: 'Research',
            icon: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>'
        },
        {
            title: 'Ideation',
            icon: '<path d="M9 18h6M10 22h4M8 15c-6-7 2-14 8-10 4 3 3 7 0 10l-1 3H9Z"/>'
        },
        {
            title: 'Concept',
            icon: '<path d="M12 22V12M12 16C4 16 3 9 3 5c6 0 9 3 9 7M12 12c0-6 4-9 9-9 0 7-3 11-9 11"/>'
        }
    ];

    workflow.innerHTML = `
        <div class="pm-research-flow">
            ${researchSteps.map(step => `
                <div class="pm-research-step">
                    <svg viewBox="0 0 24 24">
                        ${step.icon}
                    </svg>
                    <strong>${step.title}</strong>
                </div>
            `).join('<b>→</b>')}
        </div>
    `;

    root.querySelectorAll(
        '#pm-process-grid img, #pm-image-after'
    ).forEach(img => {

        img.onclick = () => {

            if (!img.naturalWidth) return;

            const dialog = document.createElement('dialog');

            dialog.className = 'pm-research-lightbox';

            const large = document.createElement('img');
            large.src = img.currentSrc || img.src;
            large.alt = img.alt;

            const close = document.createElement('button');
            close.textContent = '×';
            close.setAttribute('aria-label', 'Close image');

            dialog.append(large, close);
            document.body.appendChild(dialog);

            close.onclick = () => dialog.close();

            dialog.onclick = e => {
                if (e.target === dialog) dialog.close();
            };

            dialog.addEventListener('close', () => {
                dialog.remove();
            }, { once: true });

            dialog.showModal();

        };

    });

} else {

    get('pm-image-after').onclick = null;

}

        if (!window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches) {

            root.querySelector('.pm-content').animate(
                [
                    {
                        opacity: 0,
                        transform: 'translateY(10px)'
                    },
                    {
                        opacity: 1,
                        transform: 'translateY(0)'
                    }
                ],
                {
                    duration: 300,
                    easing: 'ease-out'
                }
            );

        }

    }

    root.querySelectorAll('.pm-tab').forEach(tab => {

        tab.addEventListener('click', () => {

            showMaking(tab.dataset.making);

        });

    });

    showMaking('research');

})();

/* PICO Making Ending — EN / JP */

(() => {
    function updateMakingEnding() {
        const jp = /^(ja|jp)(-|$)/i.test(
            document.documentElement.lang
        );

        const heading = document.querySelector(
            '.pm-ending h3'
        );

        if (!heading) return;

        const content = jp
            ? '好奇心から生まれ、<br>想いを込めて<span class="pm-ending-underline">デザインする。</span>'
            : 'Made with curiosity.<br>Designed with <span class="pm-ending-underline">purpose.</span>';

        if (heading.innerHTML !== content) {
            heading.innerHTML = content;
        }
    }

    new MutationObserver(updateMakingEnding)
        .observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['lang']
        });

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            updateMakingEnding
        );
    } else {
        updateMakingEnding();
    }
})();

