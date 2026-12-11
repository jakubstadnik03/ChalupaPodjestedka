// Základní údaje o chalupě – používají je všechny stránky i strukturovaná data.
// Fakta vycházejí z inzerátu na e-chalupy.cz.

export const site = {
  name: "Chalupa Podještědka",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://chalupa-podjestedka.vercel.app").replace(/\/$/, ""),
  description:
    "Roubená chalupa k pronájmu v Rozstání pod Ještědem pro 2–15 osob. Finská sauna, dřevěná koupací vana, myslivecká stodola s grilem a pípou, zahrada. Celoroční pronájem celého objektu.",
  listingUrl: "https://www.e-chalupy.cz/ubytovani-rozstani-chalupa-v-podjestedi-o8474",
  virtualTourUrl:
    "https://www.google.com/maps/place/Chalupa+Podje%C5%A1t%C4%9Bdka/@50.7052244,14.9744268,3a,87.1y,315.14h,51.5t/data=!3m7!1e1!3m5!1sAF1QipNlYL9WM4TyNLZi5OLk8J_AlWaaZOYnP3BPuuku!2e10!3e12!7i11000!8i5500!4m9!3m8!1s0x470949cdec6217dd:0xae5ddf1eb8f1742a!8m2!3d50.7052179!4d14.9744497!10e5!14m1!1BCgIgARICCAI!16s%2Fg%2F11j7kmsml8?entry=ttu",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2526.7934248774654!2d14.971874776846935!3d50.70521787164198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470949cdec6217dd%3A0xae5ddf1eb8f1742a!2zQ2hhbHVwYSBQb2RqZcWhdMSbZGth!5e0!3m2!1scs!2scz!4v1707032087480!5m2!1scs!2scz",
  contact: {
    person: "Lenka Stádníková",
    email: "stadnikovalenka@gmail.com",
    phone: "+420 723 838 086",
    phoneHref: "+420723838086",
    street: "Rozstání 6",
    postalCode: "463 43",
    city: "Světlá pod Ještědem",
    region: "Liberecký kraj",
    ico: "03911446",
  },
  geo: { lat: 50.7052179, lng: 14.9744497 },
  capacity: { min: 2, max: 15, beds: 10, extraBeds: 5, bedrooms: 5 },
  rating: { value: "5,0" },
  minNights: 2,
};

export const nav = [
  { href: "/ubytovani", label: "Ubytování" },
  { href: "/cenik-a-terminy", label: "Ceník a termíny" },
  { href: "/fotogalerie", label: "Fotogalerie" },
  { href: "/okoli", label: "Okolí a výlety" },
  { href: "/recenze", label: "Recenze" },
  { href: "/kontakt", label: "Kontakt" },
];

export const highlights = [
  { value: "2–15", label: "osob, celý objekt jen pro vás" },
  { value: "5", label: "ložnic, 10 lůžek + 5 přistýlek" },
  { value: "Sauna", label: "finská sauna a dřevěná koupací vana" },
  { value: "Stodola", label: "s grilem, pecí, udírnou a pípou" },
];

export const amenities = [
  "Wi-Fi v celém objektu zdarma",
  "Finská sauna, sprcha a dřevěná vana",
  "Pec a kachlová kamna s krbem",
  "Stodola s grilem, pecí na chléb a pizzu a udírnou",
  "Dvě pípy (sud na požádání za poplatek)",
  "Plně vybavená hlavní kuchyně s myčkou a kávovarem",
  "TV na pokojích, zdravotní matrace",
  "Dětská postýlka, vanička a židlička",
  "Pračka a sušička",
  "Zahrada s ovocnými stromy a ohništěm",
  "Oplocený pozemek, zahradní nábytek",
  "Parkování u chalupy a na protějším pozemku",
  "Šipky, stolní fotbálek, společenské hry a hračky",
  "Úschova kol a lyží v uzamčené garáži",
  "Bezbariérový apartmán v přízemí",
  "Nekuřácký objekt",
  "Domácí mazlíčci po domluvě",
  "Povlečení, ručníky a osušky v ceně",
];

export const apartments = [
  {
    id: "apartman-1",
    title: "Apartmán č. 1 s kuchyňkou",
    floor: "Přízemí",
    capacity: "pro 2 osoby",
    text: "Dvoulůžko z masivu, kuchyňka, stůl se 4 židlemi, TV a komoda. Vlastní koupelna se sprchovým koutem, WC a umyvadlem. Má vlastní bezbariérový vchod a zároveň je propojený s přízemím chalupy, případně ho lze uzamknout.",
    photos: ["apartman-1", "apartman-1-luzko", "apartman-1-koupelna"],
  },
  {
    id: "apartman-2",
    title: "Apartmán č. 2 s kuchyňkou",
    floor: "1. patro",
    capacity: "pro 4 osoby",
    text: "Dvě dvoulůžkové postele, šatní skříň, psací stůl, TV a komoda. Vlastní koupelna se sprchovým koutem, WC a umyvadlem. Kuchyňka je v samostatné místnosti s indukčním sporákem, troubou, lednicí a mikrovlnkou, jídelním stolem pro 4 osoby a rozkládací sedačkou s možností spaní pro 2 osoby.",
    photos: ["apartman-2-loznice", "apartman-2-kuchynka", "apartman-2-koupelna"],
  },
  {
    id: "apartman-3",
    title: "Apartmán č. 3 s podkrovním pokojem č. 4",
    floor: "1. patro a podkroví",
    capacity: "pro 2 + 5 osob",
    text: "Pokoj s manželskou postelí, komodou a TV je dřevěnými schody propojený s podkrovím. Z pokoje je vchod do velké koupelny se sprchovým koutem, umyvadlem a WC. V podkroví č. 4 je 5 pohodlných matrací na zemi, vhodných nejen pro děti.",
    photos: ["apartman-3", "podkrovi-matrace", "apartman-3-koupelna"],
  },
  {
    id: "apartman-5",
    title: "Apartmán č. 5",
    floor: "1. patro",
    capacity: "pro 2 osoby",
    text: "Manželská postel, komoda se zrcadlem a šatní skříň. Pokoj má vlastní WC a umyvadlo.",
    photos: ["apartman-5", "apartman-5-komoda", "apartman-5-koupelna"],
  },
];

export const pricing = {
  seasons: [
    { name: "Letní sezóna", period: "1. 6. – 1. 9.", week: "49 000 Kč", weekend: "19 000 Kč" },
    { name: "Zimní sezóna", period: "1. 12. – 1. 3.", week: "49 000 Kč", weekend: "19 000 Kč" },
    { name: "Mimo sezónu", period: "ostatní termíny", week: "39 000 Kč", weekend: "19 000 Kč" },
  ],
  special: [
    { name: "Vánoce", price: "11 000 Kč za den", note: "za celou chalupu, minimálně 3 noci" },
    { name: "Silvestr", price: "15 000 Kč za den", note: "za celou chalupu, minimálně 3 noci" },
    { name: "Jarní prázdniny", price: "39 000 Kč", note: "za celý objekt a týden" },
    { name: "Velikonoce", price: "27 000 Kč", note: "možná sleva podle počtu dní a domluvy" },
  ],
  notes: [
    "Mimo víkendy je cena 8 000 Kč za noc. Týden znamená 7 nocí (sobota–sobota nebo neděle–neděle).",
    "Víkend: nástup po domluvě možný v pátek dopoledne, odjezd v neděli ve večerních hodinách.",
    "Minimální délka pobytu jsou 2 noci.",
    "Jednorázový úklid 1 500 Kč za každý pobyt.",
    "Jsme plátci DPH – k uvedeným cenám se připočítává 12 % DPH.",
    "Poplatek z pobytu obci je 10 Kč za osobu a den.",
  ],
  included:
    "V ceně je spotřeba energií a vody, parkování, Wi-Fi, gril, pec, povlečení, ručníky a osušky, vybavení kuchyně, dětská postýlka a vanička.",
  deposit:
    "Záloha 50 % z celkové ceny je splatná do 3 dnů po rezervaci převodem na účet na základě faktury. Doplatek předem na účet nebo v hotovosti při příjezdu, spolu s vratnou kaucí 5 000 Kč.",
  cancellation: [
    { when: "60 a více dní před příjezdem", fee: "bez poplatku" },
    { when: "14–60 dní před příjezdem", fee: "50 % zálohy" },
    { when: "7–14 dní před příjezdem", fee: "100 % zálohy" },
    { when: "méně než 7 dní před příjezdem", fee: "50 % z celkové ceny" },
  ],
};

export const reviews = [
  {
    name: "Verka",
    group: "se skupinou přátel",
    stay: "léto 2026",
    text: "Nádherná chaloupka se skvělým vybavením, najdete zde vše, co potřebujete. Využili jsme také stodolu na grilování s kuchyňkou, to bylo báječné. Komunikace s paní majitelkou úžasná. Moc hezké okolí pro výlety. Zahrádka i chaloupka je, jako byste byli na prázdninách u babičky.",
  },
  {
    name: "Petr",
    group: "s rodinou",
    stay: "jaro 2023",
    text: "Byl jsem různě po republice ubytovaný už v mnoha chalupách a Podještědka se s přehledem řadí do mého TOP 3. Přestože se objekt nenachází úplně na samotě, máte naprosté soukromí. Když nechcete, nikoho neuvidíte. K dispozici je menší zahrada přímo u chalupy, přes ulici pak zahrada velká i s ohništěm. Samotná chalupa je velice útulná a komfortní – každý pokoj má vlastní koupelnu. V přízemí se pak nachází prostorná a plně vybavená kuchyně s velkým stolem. Pro společné večery u piva a grilu je k dispozici krásně zrekonstruovaná stodola, která je hned vedle chalupy, ale zároveň natolik bokem, že do noci bavící se společnost neruší nikoho, kdo se již odebral do peřin. Velmi doporučuji a těším se na příště.",
  },
  {
    name: "MN",
    group: "s více rodinami",
    stay: "podzim 2022",
    text: "Komunikace s paní majitelkou byla perfektní, včetně domluvy občerstvení. Dostali jsme spoustu tipů na výlety v okolí a stejně tak se mnou paní majitelka prošla celou chatu, ukázala co a jak funguje. Chata je na krásném místě, vkusně zařízená a dostatečně vybavená, vše fungovalo jak má a pobyt jsme si moc užili. Stodola, ve které jsme mohli mít večer oheň a zábavu bez rušení spících dětí, je skvělý bonus.",
  },
  {
    name: "Hel",
    group: "se skupinou přátel",
    stay: "jaro 2021",
    text: "Dokonalý pobyt, krásná chata, úžasné okolí a příroda, velmi milá a vstřícná paní majitelka. Doporučuji moc!",
  },
  {
    name: "Host",
    group: "firemní akce",
    stay: "zima 2018",
    text: "Celkové vybavení chaty, příjemné jednání paní majitelky, která nám ve všem vyšla vstříc. Zvolili jsme tento objekt jako odměnu pro klienty v rámci firemní akce, a nespletli jsme se. Každý si našel to, co potřeboval, a nikomu nic nechybělo.",
  },
  {
    name: "Host",
    group: "s více rodinami",
    stay: "léto 2018",
    text: "Na této chalupě se nám moc líbilo. Byla nadstandardně vybavená, čistá a moc krásná. Velkou výhodou byla stodola, kde jsme trávili večery a nerušili přitom děti. Okolní příroda tomu dodávala ještě více na kráse. Oplocený pozemek byl ideální, protože děti alespoň nelítaly na cestu. Paní majitelka byla vstřícná a ochotná a dalo se s ní na všem domluvit. Pro velký nákup to bylo cca 20 min do Liberce, což bylo super. Určitě doporučuji všem, kteří si chtějí odpočinout v krásně zařízeném objektu a zároveň si vyrazit na nějaký ten výlet.",
  },
  {
    name: "MaDy",
    group: "s rodinou",
    stay: "jaro 2018",
    text: "Líbilo se nám vše... k objektu i k okolí máme silný vztah a pobyt jsme si opravdu skvěle užili.",
  },
  {
    name: "Filip",
    group: "se skupinou přátel",
    stay: "zima 2018",
    text: "Nádherné ubytování, jako když jsem dříve jezdil k babičce.",
  },
  {
    name: "Hana",
    group: "s více rodinami",
    stay: "jaro 2018",
    text: "Vše bylo velmi příjemné a dokonalé, od majitelky až po celé vybavení chalupy a okolí. Určitě chalupu doporučujeme a těšíme se, že se tam zase někdy podíváme.",
  },
  {
    name: "Michal",
    group: "se skupinou přátel",
    stay: "podzim 2017",
    text: "Chalupa je umístěna uprostřed krásné vesničky Rozstání, dobrý výchozí bod pro výlety do okolí (pěšky, kolo). Je velmi prostorná a ideální pro pobyt s přáteli, necítili jsme se zde vůbec omezeni prostorem, ačkoliv jsme byly 3 rodiny. Krásně opravená stodola pro večerní posezení u grilu, vůbec nerušíte děti uvnitř domu. Doporučuji.",
  },
  {
    name: "Lída",
    group: "s více rodinami",
    stay: "zima 2019",
    text: "Všechno perfektní, chalupa je designově naprosto úchvatná, rádi se tam vracíme. Vybavení komfortní, jednání s paní majitelkou bez problémů.",
  },
  {
    name: "Host",
    group: "s více rodinami",
    stay: "jaro 2019",
    text: "Krásná a s vkusem zrekonstruovaná chalupa, hezké prostředí, klid, příjemná majitelka. Určitě se v budoucnu vrátíme.",
  },
];
