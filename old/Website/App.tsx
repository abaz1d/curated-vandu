import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowLeft, BadgeCheck, ChevronLeft, ChevronRight, HeartHandshake, Palette, Truck, Sparkles, Check, Clock, PackageCheck, Search, Sparkle, Star, Gift, ShoppingBag, Plus, Minus, Trash2, X } from "lucide-react";
import logoUrl from "container:///mnt/data/src/assets/b34c2dbd2228de11-img-u7535943988760893949-1.png";
import summerKitUrl from "container:///mnt/data/src/assets/5af838f048901d79-image_20261208_125015.webp";
import tumblerMerahUrl from "container:///mnt/data/src/assets/c38e958456bbb482-image_20261208_125021.webp";
import botolGolfUrl from "container:///mnt/data/src/assets/a09e7db2f1c28ca9-image_20261208_124846_2.webp";
import bootcampSetUrl from "container:///mnt/data/src/assets/89ee830720f91327-image_20261208_124847_1.webp";
import setTigaTumblerUrl from "container:///mnt/data/src/assets/13f7a099c21647ac-image_20261208_124847_2.webp";
import functionalNutritionUrl from "container:///mnt/data/src/assets/f40d45569f0406da-image_20261208_124845.webp";
import botolExploreUrl from "container:///mnt/data/src/assets/c43387b409f18830-image_20261208_124846_1.webp";
import nexoraKitUrl from "container:///mnt/data/src/assets/98931ef0a648cb40-image_20261208_124847.webp";
import kvbKitUrl from "container:///mnt/data/src/assets/5e7a3a3b11b464dc-image_20261208_124846.webp";
import navyOrangeSetUrl from "container:///mnt/data/src/assets/25d910cc739048f9-image_20261208_124847_3.webp";
import chocolateBoxesUrl from "container:///mnt/data/src/assets/89367ba4a09c14b5-img-u7535945256760594663-1.jpg";
import navyHamperUrl from "container:///mnt/data/src/assets/292c0883e1194c89-img-u7535945256760594663-3.jpg";
import coffeeBrewingKitUrl from "container:///mnt/data/src/assets/c56f290382eca4c5-img-u7535945256760594663-2.jpg";
import coffeeFourPackUrl from "container:///mnt/data/src/assets/eef54a94887033e7-img-u7535945256760594663-4.jpg";
import teaSetUrl from "container:///mnt/data/src/assets/c3b65c9f57ef6502-image_20261208_130341.webp";
import eidDinnerwareUrl from "container:///mnt/data/src/assets/e3c5e231838f8a10-image_20261208_130335.webp";
import goldEidUrl from "container:///mnt/data/src/assets/1471885279f02c9f-image_20261208_130345.webp";
import ginghamBrownieUrl from "container:///mnt/data/src/assets/84007e3713bd5525-image_20261208_130331_1.webp";
import hampersSeriesUrl from "container:///mnt/data/src/assets/032b5f66b13c6e09-image_20261208_130331.webp";
import customSetUrl from "container:///mnt/data/src/assets/27a155a2b063a6d6-image_20261208_131537_1.webp";
import tumblerChristmasMerahUrl from "container:///mnt/data/src/assets/dcde86fa7d7f059d-image_20261208_131537.webp";
import tumblerChristmasPutihUrl from "container:///mnt/data/src/assets/6e461a9eece1ac26-image_20261208_131546.webp";
import qrUrl from "container:///mnt/data/src/assets/edd5dfa4a77b5079-curated_wa_qr.png";
import wallSignUrl from "container:///mnt/data/src/assets/33cbb22652cb3210-image_20261208_152001.webp";
import hotelKeyTagUrl from "container:///mnt/data/src/assets/c7a55bb8293d21b7-image_20261208_151956_1.webp";
import trophyCollectionUrl from "container:///mnt/data/src/assets/37cc0b6ecfa29be3-image_20261208_152006_1.webp";
import starTrophyUrl from "container:///mnt/data/src/assets/11f22341cee4f56f-image_20261208_151957.webp";
import qrStandUrl from "container:///mnt/data/src/assets/b0810ce7ce281014-image_20261208_152006.webp";
import excellenceAwardUrl from "container:///mnt/data/src/assets/3a6bbe1a9250d918-image_20261208_152008.webp";
import travelKitUrl from "container:///mnt/data/src/assets/c31083249e95cd21-image_20261208_151956_2.webp";
import customKeychainsUrl from "container:///mnt/data/src/assets/9704329683dc8a4f-image_20261208_151955.webp";
import flowerKeychainUrl from "container:///mnt/data/src/assets/e2161c3f68a527aa-image_20261208_152201.webp";
import charmKeychainUrl from "container:///mnt/data/src/assets/e0c05f5cf4ca97d0-image_20261208_152159.webp";
import pastelKeychainsUrl from "container:///mnt/data/src/assets/4c4ee4856f9d05eb-image_20261208_152204.webp";
import wovenKeyTagUrl from "container:///mnt/data/src/assets/b7790e16820195fd-image_20261208_152202.webp";
import carabinerKeychainUrl from "container:///mnt/data/src/assets/5ee9e30d35a384b5-image_20261208_152158.webp";
import directionalSignageUrl from "container:///mnt/data/src/assets/1ca937d029bfd00b-image_20261209_102140.webp";
import roomSignageTrioUrl from "container:///mnt/data/src/assets/77d9d04a671b122b-image_20261209_102137_1.webp";
import villaNumberSignageUrl from "container:///mnt/data/src/assets/7a1260dd6f32a889-image_20261209_102136.webp";
import frostedRestroomSignUrl from "container:///mnt/data/src/assets/e5e28aa8d49389e2-image_20261209_102135.webp";
import clearLoungeSignUrl from "container:///mnt/data/src/assets/7479a63cb3d0bb1a-image_20261209_102140_1.webp";
import forestGreenKitUrl from "container:///mnt/data/src/assets/da97aa3cd4db4af7-image_20261209_102137.webp";
import fullBrandMerchKitUrl from "container:///mnt/data/src/assets/ec523b1729471bf5-image_20261209_102153.webp";
import navyWelcomeKitUrl from "container:///mnt/data/src/assets/aebe04ae39349793-image_20261209_102141.webp";
import greenWelcomeKitUrl from "container:///mnt/data/src/assets/e2562f2d3076a5b2-image_20261209_102140_2.webp";
import loungeConferenceSignUrl from "container:///mnt/data/src/assets/5bdacf3c8101c820-image_20261208_151956.webp";
import greenWelcomeAltUrl from "container:///mnt/data/src/assets/bb8b4f2231ed6403-img-u7536267610489399375-1.jpg";
import frostedRestroomAltUrl from "container:///mnt/data/src/assets/a2bafe73ea7a28ff-img-u7536267610489399375-2.jpg";
import navyWelcomeAltUrl from "container:///mnt/data/src/assets/308512ae6b13a97a-img-u7536267610489399375-3.jpg";
import clearLoungeAltUrl from "container:///mnt/data/src/assets/8b0383f58305f3a8-img-u7536267610489399375-4.jpg";
import directionalSignageAltUrl from "container:///mnt/data/src/assets/62bc6b6b56dacab1-img-u7536267610489399375-5.jpg";
import forestGreenAltUrl from "container:///mnt/data/src/assets/17c2069e283f6d84-img-u7536267610489399375-6.jpg";
import fullBrandMerchAltUrl from "container:///mnt/data/src/assets/ee67960cf123841f-img-u7536267610489399375-7.jpg";
import villaNumberAltUrl from "container:///mnt/data/src/assets/bfe9bb8e52651aa8-img-u7536267610489399375-8.jpg";
import roomSignageAltUrl from "container:///mnt/data/src/assets/6b88338001ba4615-img-u7536267610489399375-9.jpg";
import tulleGiftBoxAltUrl from "container:///mnt/data/src/assets/38df1516b87d4383-img-u7536267610489399375-10.jpg";

type Category = "corporate" | "seasonal";
type FilterCat = "all" | Category;
type Product = { name: string; desc: string; img: string; imgs: string[]; category: Category; items: string[]; price: number };
type CourierOption = { id: string; name: string; eta: string; fee: number; note: string };

// Placeholder IDR prices per gift set — update amounts here when final pricing is ready.
const rawProducts: Product[] = [
  { name: "Custom Set — Totebag, Tumbler, Mug, Notebook & T-Shirt", desc: "One complete custom set with a free design. No minimum order.", img: customSetUrl, imgs: [customSetUrl, nexoraKitUrl, fullBrandMerchKitUrl], category: "corporate", items: ["Totebag", "Tumbler", "Mug", "Notebook", "T-Shirt"], price: 425000 },
  { name: "Navy Premium Hamper", desc: "Navy premium box with wine, chocolates, jam, notebook, pen, biscuits & a little plant.", img: navyHamperUrl, imgs: [navyHamperUrl, navyWelcomeKitUrl, tulleGiftBoxAltUrl], category: "corporate", items: ["Premium box", "Chocolates", "Jam", "Notebook & pen", "Biscuits"], price: 680000 },
  { name: "Coffee 4 Pack", desc: "Four coffee blends for morning to evening, in one CURATED set.", img: coffeeFourPackUrl, imgs: [coffeeFourPackUrl, coffeeBrewingKitUrl, teaSetUrl], category: "corporate", items: ["Morning Blend", "Night Owl Blend", "Early Rise Blend", "Evening Blend"], price: 295000 },
  { name: "Coffee Brewing Kit", desc: "A complete brew set: kettle, dripper, grinder, server & coffee tools in a black box.", img: coffeeBrewingKitUrl, imgs: [coffeeBrewingKitUrl, coffeeFourPackUrl, forestGreenKitUrl], category: "corporate", items: ["Kettle", "Dripper", "Grinder", "Server", "Coffee tools"], price: 790000 },
  { name: "Red Tumbler", desc: "Red tumbler with a CURATED emboss on the lid.", img: tumblerMerahUrl, imgs: [tumblerMerahUrl, setTigaTumblerUrl, tumblerChristmasMerahUrl], category: "corporate", items: ["Red tumbler", "Gift box"], price: 195000 },
  { name: "Golf Bottle Set", desc: "Two aluminium bottles for a golf-themed gift.", img: botolGolfUrl, imgs: [botolGolfUrl, botolExploreUrl, functionalNutritionUrl], category: "corporate", items: ["Aluminium bottle × 2", "Gift box"], price: 320000 },
  { name: "Facility Bootcamp Set", desc: "Notebook, pen, wristband & umbrella in one bootcamp pack.", img: bootcampSetUrl, imgs: [bootcampSetUrl, kvbKitUrl, navyOrangeSetUrl], category: "corporate", items: ["Notebook", "Pen", "Wristband", "Umbrella"], price: 345000 },
  { name: "Set of 3 Tumblers", desc: "Three tumblers with colors and illustrations that complete each other.", img: setTigaTumblerUrl, imgs: [setTigaTumblerUrl, tumblerMerahUrl, functionalNutritionUrl], category: "corporate", items: ["Tumbler × 3", "Gift box"], price: 495000 },
  { name: "Functional Nutrition Bottle", desc: "Black-and-white bottle with bold, clean line graphics.", img: functionalNutritionUrl, imgs: [functionalNutritionUrl, botolExploreUrl, botolGolfUrl], category: "corporate", items: ["Bottle", "Gift box"], price: 185000 },
  { name: "Explore Bottle", desc: "Two nature-motif bottles — leaves and map contours.", img: botolExploreUrl, imgs: [botolExploreUrl, botolGolfUrl, functionalNutritionUrl], category: "corporate", items: ["Bottle × 2", "Gift box"], price: 310000 },
  { name: "CURATED Creative Kit", desc: "Tote, tumbler, notebook, mug, pen, bottle & keychain.", img: nexoraKitUrl, imgs: [nexoraKitUrl, customSetUrl, navyOrangeSetUrl], category: "corporate", items: ["Tote", "Tumbler", "Notebook", "Mug", "Pen", "Bottle", "Keychain"], price: 540000 },
  { name: "CURATED Navy Kit", desc: "Navy tote, bottle, phone stand, notebook & pen in one set.", img: kvbKitUrl, imgs: [kvbKitUrl, navyWelcomeKitUrl, navyOrangeSetUrl], category: "corporate", items: ["Navy tote", "Bottle", "Phone stand", "Notebook", "Pen"], price: 465000 },
  { name: "Navy + Orange Set", desc: "Tote, tumbler, mug, notebook, bottle, pen & keychain.", img: navyOrangeSetUrl, imgs: [navyOrangeSetUrl, nexoraKitUrl, kvbKitUrl], category: "corporate", items: ["Tote", "Tumbler", "Mug", "Notebook", "Bottle", "Pen", "Keychain"], price: 525000 },
  { name: "Red Christmas Tumbler", desc: "Red tumbler with Merry Christmas graphics and reindeer antlers, in a white box with a red-green ribbon & Christmas tag.", img: tumblerChristmasMerahUrl, imgs: [tumblerChristmasMerahUrl, tumblerChristmasPutihUrl, hampersSeriesUrl], category: "seasonal", items: ["Red tumbler", "White box", "Ribbon", "Christmas tag"], price: 215000 },
  { name: "White Christmas Tumbler", desc: "White tumbler with a snowman graphic, in a white box with a red-green ribbon & Merry Christmas tag.", img: tumblerChristmasPutihUrl, imgs: [tumblerChristmasPutihUrl, tumblerChristmasMerahUrl, hampersSeriesUrl], category: "seasonal", items: ["White tumbler", "White box", "Ribbon", "Christmas tag"], price: 215000 },
  { name: "Tea Set Hamper", desc: "A complete tea set: two ceramic mugs, bamboo board, oven mitt, teas, jam & shortbread in a sage-ribbon kraft box.", img: teaSetUrl, imgs: [teaSetUrl, chocolateBoxesUrl, tulleGiftBoxAltUrl], category: "seasonal", items: ["Ceramic mug × 2", "Bamboo board", "Oven mitt", "Teas", "Jam", "Shortbread"], price: 585000 },
  { name: "Eid Dinnerware Hamper", desc: "Wooden box with dinnerware: two floral plates, carafe, four glasses, cream-brown ribbon & Eid Mubarak tag.", img: eidDinnerwareUrl, imgs: [eidDinnerwareUrl, goldEidUrl, teaSetUrl], category: "seasonal", items: ["Floral plate × 2", "Carafe", "Glass × 4", "Ribbon", "Eid tag"], price: 720000 },
  { name: "Gold Eid Hamper", desc: "A tall gold basket with glass jars, plates, white orchids & treats — a grand Eid gift.", img: goldEidUrl, imgs: [goldEidUrl, eidDinnerwareUrl, tulleGiftBoxAltUrl], category: "seasonal", items: ["Glass jars", "Plates", "Orchids", "Treats"], price: 850000 },
  { name: "Gingham Brownie Hamper", desc: "Red-white gingham bag with brownies, black ribbon & festive tag.", img: ginghamBrownieUrl, imgs: [ginghamBrownieUrl, hampersSeriesUrl, chocolateBoxesUrl], category: "seasonal", items: ["Brownies", "Gingham bag", "Ribbon", "Tag"], price: 275000 },
  { name: "Hampers Series Set", desc: "One white hamper series with red ribbons: burnt cheesecake, brownies & assorted cakes in clear-window packaging.", img: hampersSeriesUrl, imgs: [hampersSeriesUrl, tulleGiftBoxAltUrl, ginghamBrownieUrl], category: "seasonal", items: ["Burnt cheesecake", "Brownies", "Assorted cakes"], price: 480000 },
  { name: "Chocolate Gift Boxes", desc: "Four sage & cream chocolate boxes with green ribbons and CURATED tags.", img: chocolateBoxesUrl, imgs: [chocolateBoxesUrl, teaSetUrl, tulleGiftBoxAltUrl], category: "seasonal", items: ["Chocolate box × 4", "Ribbon", "CURATED tag"], price: 360000 },
  { name: "Summer Cooling Kit", desc: "Bottle, towel, hat, fan & pouch — one summer set, ready to go.", img: summerKitUrl, imgs: [summerKitUrl, travelKitUrl, customSetUrl], category: "seasonal", items: ["Bottle", "Towel", "Hat", "Fan", "Pouch"], price: 390000 },
  { name: "Wall Sign — You Are Exactly Where You Need To Be", desc: "A bold framed wall sign with a warm message for an office, studio, or event wall.", img: wallSignUrl, imgs: [wallSignUrl, loungeConferenceSignUrl, directionalSignageUrl], category: "corporate", items: ["Wall sign", "Frame"], price: 350000 },
  { name: "Hotel Key Tag", desc: "A room key tag with a wooden tag, acrylic front, and metal ring — easy to spot and easy to brand.", img: hotelKeyTagUrl, imgs: [hotelKeyTagUrl, wovenKeyTagUrl, customKeychainsUrl], category: "corporate", items: ["Key tag", "Metal ring"], price: 115000 },
  { name: "Trophy Collection", desc: "A set of crystal and gold trophies in different shapes for awards, competitions, and milestones.", img: trophyCollectionUrl, imgs: [trophyCollectionUrl, starTrophyUrl, excellenceAwardUrl], category: "corporate", items: ["Crystal trophy", "Gold trophy", "Star trophy"], price: 650000 },
  { name: "Star Trophy", desc: "A clear acrylic trophy with a gold star and wing detail, on a black base.", img: starTrophyUrl, imgs: [starTrophyUrl, excellenceAwardUrl, trophyCollectionUrl], category: "corporate", items: ["Acrylic trophy", "Black base"], price: 325000 },
  { name: "QR Social Media Stand", desc: "Acrylic QR stands on wooden bases — black, frosted, and white — for counters and reception desks.", img: qrStandUrl, imgs: [qrStandUrl, frostedRestroomSignUrl, clearLoungeSignUrl], category: "corporate", items: ["Acrylic stand", "QR panel", "Wooden base"], price: 245000 },
  { name: "Excellence Award", desc: "A curved acrylic award with a gold star on a black base — a clean stage-ready piece.", img: excellenceAwardUrl, imgs: [excellenceAwardUrl, starTrophyUrl, trophyCollectionUrl], category: "corporate", items: ["Acrylic award", "Black base"], price: 340000 },
  { name: "Travel Kit", desc: "A complete travel set: tote, bottle, wallet, neck pillow, sleep mask, and luggage tag.", img: travelKitUrl, imgs: [travelKitUrl, summerKitUrl, customSetUrl], category: "corporate", items: ["Tote", "Bottle", "Wallet", "Neck pillow", "Sleep mask", "Luggage tag"], price: 485000 },
  { name: "Custom Keychains", desc: "A mixed set of custom keychains — letters, shapes, charms, and mini tags in one playful collection.", img: customKeychainsUrl, imgs: [customKeychainsUrl, flowerKeychainUrl, charmKeychainUrl], category: "corporate", items: ["Keychain", "Charm", "Mini tag"], price: 145000 },
  { name: "Flower Keychain Set", desc: "Blue cord keychains with a flower charm, a round tag, and a long rectangular tag.", img: flowerKeychainUrl, imgs: [flowerKeychainUrl, carabinerKeychainUrl, customKeychainsUrl], category: "corporate", items: ["Cord keychain", "Flower charm", "Round tag", "Rectangular tag"], price: 135000 },
  { name: "Charm Keychain Set", desc: "A lanyard set with a soft letter charm, a solid blue tag, and a clear tag.", img: charmKeychainUrl, imgs: [charmKeychainUrl, pastelKeychainsUrl, customKeychainsUrl], category: "corporate", items: ["Letter charm", "Blue tag", "Clear tag", "Lanyard"], price: 155000 },
  { name: "Pastel Square Keychains", desc: "Soft pastel square keychains with a rounded mark — a cheerful everyday carry.", img: pastelKeychainsUrl, imgs: [pastelKeychainsUrl, charmKeychainUrl, flowerKeychainUrl], category: "corporate", items: ["Square keychain", "Metal ring"], price: 120000 },
  { name: "Woven Key Tag", desc: "A blue woven key tag with bold yellow lettering and a brass ring — made to hang on a tote.", img: wovenKeyTagUrl, imgs: [wovenKeyTagUrl, hotelKeyTagUrl, carabinerKeychainUrl], category: "corporate", items: ["Woven tag", "Brass ring"], price: 95000 },
  { name: "Carabiner Keychain Set", desc: "A blue carabiner set with a clear long tag and an orange squiggle charm.", img: carabinerKeychainUrl, imgs: [carabinerKeychainUrl, flowerKeychainUrl, wovenKeyTagUrl], category: "corporate", items: ["Carabiner", "Clear tag", "Orange charm"], price: 140000 },
  { name: "Directional Signage Set - Restaurant", desc: "Wayfinding signage set for reception, dining, restrooms, kitchen, rooftop, private room and parking.", img: directionalSignageUrl, imgs: [directionalSignageUrl, directionalSignageAltUrl, loungeConferenceSignUrl], category: "corporate", items: ["Signage", "Wayfinding", "Custom"], price: 620000 },
  { name: "Room Signage Trio", desc: "Color-coded room signs for store room, time office and first aid center.", img: roomSignageTrioUrl, imgs: [roomSignageTrioUrl, roomSignageAltUrl, loungeConferenceSignUrl], category: "corporate", items: ["Signage", "Room Sign", "Custom"], price: 290000 },
  { name: "Villa Number Signage Wall", desc: "Backlit villa and house number signage in black and gold.", img: villaNumberSignageUrl, imgs: [villaNumberSignageUrl, villaNumberAltUrl, directionalSignageUrl], category: "corporate", items: ["Signage", "Number", "Backlit"], price: 490000 },
  { name: "Frosted Restroom Sign", desc: "Frosted acrylic restroom sign with braille and standoff mount.", img: frostedRestroomSignUrl, imgs: [frostedRestroomSignUrl, frostedRestroomAltUrl, clearLoungeSignUrl], category: "corporate", items: ["Signage", "Acrylic", "Braille"], price: 185000 },
  { name: "Clear Acrylic Lounge Sign", desc: "Clear acrylic lounge sign with 3D letters and braille.", img: clearLoungeSignUrl, imgs: [clearLoungeSignUrl, clearLoungeAltUrl, loungeConferenceSignUrl], category: "corporate", items: ["Signage", "Acrylic", "3D Letter"], price: 225000 },
  { name: "Forest Green Corporate Kit", desc: "Bottle, tote, cap, notebook, pen, card holder and glass in deep green.", img: forestGreenKitUrl, imgs: [forestGreenKitUrl, forestGreenAltUrl, greenWelcomeKitUrl], category: "corporate", items: ["Bottle", "Tote", "Cap"], price: 560000 },
  { name: "Full Brand Merch Kit", desc: "Cap, hoodie, tote, tumbler, tag, polo, lanyard, bottle and notebook set.", img: fullBrandMerchKitUrl, imgs: [fullBrandMerchKitUrl, fullBrandMerchAltUrl, navyWelcomeKitUrl], category: "corporate", items: ["Apparel", "Merch", "Full Set"], price: 780000 },
  { name: "Navy Corporate Welcome Kit", desc: "Tote, notebook, bottle, pen, card and apparel set in navy and white.", img: navyWelcomeKitUrl, imgs: [navyWelcomeKitUrl, navyWelcomeAltUrl, kvbKitUrl], category: "corporate", items: ["Tote", "Notebook", "Bottle"], price: 530000 },
  { name: "Green Welcome Kit", desc: "Tote, bottle, hoodie, socks and card in deep green.", img: greenWelcomeKitUrl, imgs: [greenWelcomeKitUrl, greenWelcomeAltUrl, forestGreenKitUrl], category: "corporate", items: ["Tote", "Hoodie", "Bottle"], price: 590000 },
];

const couriers: CourierOption[] = [
  { id: "jne-reg", name: "JNE Reguler", eta: "2–4 days", fee: 22000, note: "Nationwide standard box delivery" },
  { id: "sicepat-best", name: "SiCepat BEST", eta: "1–2 days", fee: 32000, note: "Priority next-day metro shipping" },
  { id: "jnt-express", name: "J&T Express", eta: "2–3 days", fee: 24000, note: "Tracked nationwide parcel" },
  { id: "instant", name: "GoSend / Grab Instant", eta: "Same day", fee: 45000, note: "Direct courier (Jabodetabek)" },
  { id: "pickup", name: "Self Pickup (Studio)", eta: "By appointment", fee: 0, note: "Pick up directly at CURATED studio" },
];

const CART_STORAGE_KEY = "curated_cart_v1";
const COURIER_STORAGE_KEY = "curated_courier_v1";
const WHATSAPP_NUMBER = "6285700023223";

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});
const formatIdr = (amount: number) => idrFormatter.format(amount);

function loadStoredCart(): Record<string, number> {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "number" && Number.isFinite(v) && v > 0) clean[k] = Math.floor(v);
    }
    return clean;
  } catch {
    return {};
  }
}

function loadStoredCourierId(): string {
  try {
    const raw = localStorage.getItem(COURIER_STORAGE_KEY);
    return raw && couriers.some((c) => c.id === raw) ? raw : couriers[0].id;
  } catch {
    return couriers[0].id;
  }
}

function isOutsideDialog(e: React.MouseEvent<HTMLDialogElement>, dialog: HTMLDialogElement) {
  const r = dialog.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}

// Satu nama produk = satu kartu. Kalau ada entri ganda (nama sama),
// simpan yang pertama saja supaya grid tidak menampilkan produk double.
const products: Product[] = Array.from(
  new Map(rawProducts.map((p) => [p.name.trim().toLowerCase(), p])).values(),
);

const pages = [
  { id: "landing", label: "Landing" },
  { id: "why", label: "Why CURATED" },
  { id: "products", label: "Products" },
  { id: "order", label: "How to Order" },
  { id: "stories", label: "Stories" },
  { id: "contact", label: "Contact" },
] as const;
type PageId = (typeof pages)[number]["id"];

const steps = [
  { n: "01", t: "Choose Gift Set", d: "Pick a corporate or seasonal set — and tell us the moment, the receivers, and how many you need.", c: "var(--sun)" },
  { n: "02", t: "Customize Logo & Message", d: "Add your logo, brand colors, names, and a personal message or greeting card.", c: "var(--pink)" },
  { n: "03", t: "Confirm Design", d: "We share the final contents and design for your approval before we start production.", c: "var(--mint)" },
  { n: "04", t: "We Pack & Deliver", d: "We assemble, check every box one by one, and deliver to one address or many addresses.", c: "var(--peach)" },
];

const testimonials = [
  { quote: "The boxes arrived neat and ready to share. Every detail felt thoughtful, from the ribbon to the card.", label: "Corporate client" },
  { quote: "Ordering for the whole team was easy. The set looked premium and our logo sat beautifully on the box.", label: "Corporate client" },
  { quote: "Our receivers loved the gift set. It did not feel like a generic hamper — it felt personal.", label: "Seasonal client" },
];

const confetti = [
  { left: "6%", top: "12%", bg: "var(--blue)", delay: "0s", size: 10 },
  { left: "14%", top: "72%", bg: "var(--pink)", delay: ".4s", size: 12 },
  { left: "22%", top: "18%", bg: "var(--sun)", delay: ".9s", size: 8 },
  { left: "82%", top: "14%", bg: "var(--mint)", delay: ".2s", size: 12 },
  { left: "90%", top: "68%", bg: "var(--blue)", delay: "1.1s", size: 9 },
  { left: "76%", top: "82%", bg: "var(--peach)", delay: ".6s", size: 11 },
  { left: "38%", top: "8%", bg: "var(--pink)", delay: "1.4s", size: 8 },
  { left: "64%", top: "10%", bg: "var(--sun)", delay: ".8s", size: 10 },
];

function QtyInput({
  value,
  min = 1,
  max = 9999,
  ariaLabel,
  className = "",
  onCommit,
}: {
  value: number;
  min?: number;
  max?: number;
  ariaLabel: string;
  className?: string;
  onCommit: (nextQty: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setDraft(String(value));
  }, [value, focused]);

  const commitDraft = (raw: string) => {
    if (raw === "") {
      setDraft(String(value));
      return;
    }
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.min(max, Math.max(min, parsed));
    setDraft(String(clamped));
    if (clamped !== value) onCommit(clamped);
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      value={draft}
      aria-label={ariaLabel}
      onFocus={(e) => {
        setFocused(true);
        e.currentTarget.select();
      }}
      onBlur={() => {
        setFocused(false);
        commitDraft(draft);
      }}
      onChange={(e) => {
        const cleaned = e.target.value.replace(/\D+/g, "").slice(0, 4);
        setDraft(cleaned);
        if (cleaned !== "") {
          const parsed = Number.parseInt(cleaned, 10);
          if (Number.isFinite(parsed) && parsed >= Math.max(1, min)) {
            onCommit(Math.min(max, parsed));
          }
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.currentTarget.blur();
        } else if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          setDraft(String(value));
          e.currentTarget.blur();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          const next = Math.min(max, value + 1);
          setDraft(String(next));
          onCommit(next);
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          const next = Math.max(min, value - 1);
          setDraft(String(next));
          if (next !== value) onCommit(next);
        }
      }}
      className={`rounded-md bg-transparent text-center font-black tabular-nums outline-none focus:bg-white focus:ring-2 focus:ring-[var(--blue)] ${className}`}
    />
  );
}

function OldProductSlider({
  imgs,
  alt,
  initialSlide = 0,
  aspectClass = "aspect-[4/3]",
  showThumbs = false,
  eager = false,
  imageRef,
  onImageClick,
  badge,
}: {
  imgs: string[];
  alt: string;
  initialSlide?: number;
  aspectClass?: string;
  showThumbs?: boolean;
  eager?: boolean;
  imageRef?: React.RefObject<HTMLImageElement>;
  onImageClick?: (idx: number) => void;
  badge?: React.ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const lockUntilRef = useRef(0);
  const [active, setActive] = useState(initialSlide);

  useEffect(() => {
    const idx = Math.max(0, Math.min(imgs.length - 1, initialSlide));
    setActive(idx);
    const track = trackRef.current;
    if (!track) return;
    lockUntilRef.current = performance.now() + 120;
    track.scrollTo({ left: idx * track.clientWidth, behavior: "auto" });
  }, [initialSlide, imgs]);

  const goTo = (idx: number) => {
    if (!imgs.length) return;
    const clamped = ((idx % imgs.length) + imgs.length) % imgs.length;
    lockUntilRef.current = performance.now() + 450;
    setActive(clamped);
    const track = trackRef.current;
    if (track) track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
  };

  const handleScroll = () => {
    if (performance.now() < lockUntilRef.current) return;
    const track = trackRef.current;
    if (!track || track.clientWidth <= 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    if (idx !== active && idx >= 0 && idx < imgs.length) setActive(idx);
  };

  return (
    <div>
      <div className="group/slider relative overflow-hidden bg-[var(--paper)]">
        <div
          ref={trackRef}
          className="old-slider-track"
          onScroll={handleScroll}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={`${alt} photos`}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(active - 1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(active + 1);
            }
          }}
        >
          {imgs.map((src, idx) => (
            <div key={`${src}-${idx}`} className="old-slider-slide">
              {onImageClick ? (
                <button
                  type="button"
                  onClick={() => onImageClick(idx)}
                  className="block w-full cursor-pointer text-left"
                  aria-label={`View details — ${alt} (photo ${idx + 1} of ${imgs.length})`}
                >
                  <img
                    ref={idx === active ? imageRef : undefined}
                    src={src}
                    alt={idx === 0 ? alt : `${alt} — photo ${idx + 1}`}
                    className={`card-thumb w-full object-cover ${aspectClass}`}
                    loading={eager || idx === 0 ? "eager" : "lazy"}
                    draggable={false}
                  />
                </button>
              ) : (
                <img
                  ref={idx === active ? imageRef : undefined}
                  src={src}
                  alt={idx === 0 ? alt : `${alt} — photo ${idx + 1}`}
                  className={`w-full object-cover ${aspectClass}`}
                  loading={eager || idx === 0 ? "eager" : "lazy"}
                  draggable={false}
                />
              )}
            </div>
          ))}
        </div>

        {badge}

        {imgs.length > 1 && (
          <>
            <span className={`pointer-events-none absolute z-10 rounded-full border border-black bg-black/85 px-2 py-0.5 text-[10px] font-black text-white tabular-nums ${showThumbs ? "right-16 top-4" : "right-2 top-2 sm:right-3 sm:top-3"}`}>
              {active + 1}/{imgs.length}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goTo(active - 1);
              }}
              aria-label={`Previous photo of ${alt}`}
              className="neo-btn absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-black bg-white/95 text-black shadow-[2px_2px_0_#000] transition sm:left-2.5 sm:h-8 sm:w-8"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goTo(active + 1);
              }}
              aria-label={`Next photo of ${alt}`}
              className="neo-btn absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-black bg-white/95 text-black shadow-[2px_2px_0_#000] transition sm:right-2.5 sm:h-8 sm:w-8"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-black/25 bg-black/55 px-2 py-1 backdrop-blur-sm">
              {imgs.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goTo(idx);
                  }}
                  aria-label={`Photo ${idx + 1} of ${imgs.length}`}
                  className={`h-2 cursor-pointer rounded-full transition-all ${idx === active ? "w-5 bg-[var(--sun)]" : "w-2 bg-white/65 hover:bg-white"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {showThumbs && imgs.length > 1 && (
        <div className="flex flex-wrap gap-2 border-t-2 border-black bg-[var(--paper)] px-4 py-2.5 sm:px-7">
          {imgs.map((src, idx) => (
            <button
              key={`thumb-${src}-${idx}`}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Show photo ${idx + 1}`}
              aria-current={idx === active ? "true" : undefined}
              className={`h-14 w-16 cursor-pointer overflow-hidden rounded-xl border-2 transition ${idx === active ? "border-black shadow-[2px_2px_0_#000] ring-2 ring-[var(--blue)]" : "border-black/25 opacity-75 hover:opacity-100"}`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<PageId>("landing");
  const [category, setCategory] = useState<FilterCat>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [detailQty, setDetailQty] = useState(1);
  const [cart, setCart] = useState<Record<string, number>>(loadStoredCart);
  const [courierId, setCourierId] = useState<string>(loadStoredCourierId);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [removingNames, setRemovingNames] = useState<Record<string, boolean>>({});
  const [clearingCart, setClearingCart] = useState(false);
  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const cartDialogRef = useRef<HTMLDialogElement>(null);
  const desktopCartRef = useRef<HTMLButtonElement>(null);
  const mobileCartRef = useRef<HTMLButtonElement>(null);
  const detailImgRef = useRef<HTMLImageElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const swishTimerRef = useRef<number | null>(null);
  const removeTimersRef = useRef<number[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(COURIER_STORAGE_KEY, courierId);
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }, [courierId]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;
    if (selected) {
      setDetailQty(1);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  useEffect(() => {
    const dialog = cartDialogRef.current;
    if (!dialog) return;
    if (cartOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [cartOpen]);

  const pageIndex = pages.findIndex((p) => p.id === page);

  const productByName = useMemo(
    () => new Map(products.map((p) => [p.name, p])),
    [],
  );

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([name, qty]) => {
          const product = productByName.get(name);
          if (!product || qty <= 0) return null;
          return { product, qty, lineTotal: product.price * qty };
        })
        .filter((item): item is { product: Product; qty: number; lineTotal: number } => item !== null),
    [cart, productByName],
  );

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems],
  );

  const selectedCourier = useMemo(
    () => couriers.find((c) => c.id === courierId) ?? couriers[0],
    [courierId],
  );

  const shippingFee = cartItems.length > 0 ? selectedCourier.fee : 0;
  const grandTotal = subtotal + shippingFee;

  const whatsappCheckoutUrl = useMemo(() => {
    if (cartItems.length === 0) return `https://wa.me/${WHATSAPP_NUMBER}`;
    const lines = cartItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} × ${item.qty} (@ ${formatIdr(item.product.price)}) = ${formatIdr(item.lineTotal)}`,
    );
    const shippingLabel =
      shippingFee === 0 ? "Free (Rp 0)" : formatIdr(shippingFee);
    const message = [
      "Halo CURATED, saya mau order gift set:",
      "",
      ...lines,
      "",
      `Subtotal (${totalItems} item): ${formatIdr(subtotal)}`,
      `Kurir: ${selectedCourier.name} (${selectedCourier.eta}) — ${shippingLabel}`,
      `Estimasi Total: ${formatIdr(grandTotal)}`,
    ].join("\n");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }, [cartItems, totalItems, subtotal, selectedCourier, shippingFee, grandTotal]);

  const getVisibleCartTarget = () =>
    [desktopCartRef.current, mobileCartRef.current].find((el) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }) ?? null;

  const triggerCartClass = (cls: "cart-swish" | "cart-recoil", durationMs = 450) => {
    const targetEl = getVisibleCartTarget();
    if (!targetEl) return;
    targetEl.classList.remove("cart-swish", "cart-recoil");
    void targetEl.offsetWidth;
    targetEl.classList.add(cls);
    if (swishTimerRef.current) window.clearTimeout(swishTimerRef.current);
    swishTimerRef.current = window.setTimeout(() => {
      targetEl.classList.remove(cls);
    }, durationMs);
  };

  const popBadgeAt = (
    container: HTMLElement,
    x: number,
    y: number,
    text: string,
    bg = "#FFD84D",
  ) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof HTMLElement.prototype.animate !== "function") return;
    const pop = document.createElement("span");
    pop.setAttribute("aria-hidden", "true");
    pop.textContent = text;
    pop.style.cssText = `position:fixed;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;transform:translate(-50%,-50%);background:${bg};color:#000;border:2px solid #000;box-shadow:2px 2px 0 #000;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:900;letter-spacing:0.06em;pointer-events:none;z-index:9999;`;
    container.appendChild(pop);
    pop
      .animate(
        [
          { transform: "translate(-50%, 0) scale(0.8)", opacity: 1 },
          { transform: "translate(-50%, -20px) scale(1.06)", opacity: 1, offset: 0.55 },
          { transform: "translate(-50%, -32px) scale(0.95)", opacity: 0 },
        ],
        { duration: 500, easing: "ease-out", fill: "forwards" },
      )
      .finished.catch(() => {})
      .finally(() => pop.remove());
  };

  const launchThreePointer = (
    product: Product,
    sourceRect: DOMRect | null | undefined,
    qty = 1,
    onLand?: () => void,
  ) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetEl = getVisibleCartTarget();

    if (reduced || !sourceRect || !targetEl || typeof HTMLElement.prototype.animate !== "function") {
      onLand?.();
      return;
    }

    const tRect = targetEl.getBoundingClientRect();
    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.top + sourceRect.height / 2;
    const endX = tRect.left + Math.min(36, tRect.width / 2);
    const endY = Math.min(Math.max(24, tRect.top + tRect.height / 2), window.innerHeight - 24);

    const dx = endX - startX;
    const dist = Math.hypot(dx, endY - startY);
    const arcHeight = Math.max(130, Math.min(250, dist * 0.34));
    const cpX = startX + dx * 0.42;
    const cpY = Math.max(28, Math.min(startY, endY) - arcHeight);

    const ball = document.createElement("div");
    ball.setAttribute("aria-hidden", "true");
    ball.style.cssText =
      "position:fixed;left:0;top:0;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:16px;border:2px solid #000;background:#fff;box-shadow:3px 3px 0 #000;overflow:visible;pointer-events:none;z-index:9999;will-change:transform,opacity;";

    const thumb = document.createElement("img");
    thumb.src = product.img;
    thumb.alt = "";
    thumb.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:14px;display:block;";
    ball.appendChild(thumb);

    const badge = document.createElement("span");
    badge.textContent = `+${qty}`;
    badge.style.cssText =
      "position:absolute;right:-8px;top:-8px;background:#FFD84D;color:#000;border:2px solid #000;border-radius:999px;padding:1px 6px;font-size:10px;font-weight:900;line-height:1.3;";
    ball.appendChild(badge);
    document.body.appendChild(ball);

    const steps = 18;
    const spinEnd = dx >= 0 ? 360 : -360;
    const frames: Keyframe[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      const x = mt * mt * startX + 2 * mt * t * cpX + t * t * endX;
      const y = mt * mt * startY + 2 * mt * t * cpY + t * t * endY;
      const scale =
        t < 0.35
          ? 1 + 0.12 * Math.sin((t / 0.35) * Math.PI)
          : Math.max(0.28, 1 - 0.72 * ((t - 0.35) / 0.65));
      const rot = spinEnd * t;
      const opacity = t > 0.85 ? 1 - ((t - 0.85) / 0.15) * 0.75 : 1;
      frames.push({
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
        opacity,
      });
    }

    const anim = ball.animate(frames, {
      duration: 640,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      fill: "forwards",
    });

    anim.finished
      .catch(() => {})
      .finally(() => {
        ball.remove();
        triggerCartClass("cart-swish", 450);
        popBadgeAt(
          document.body,
          tRect.left + tRect.width / 2,
          Math.max(16, tRect.top - 4),
          `+${qty} SWISH!`,
          "#FFD84D",
        );
        if (onLand) {
          window.setTimeout(onLand, 160);
        }
      });
  };

  const launchCartEject = (product: Product, destRect: DOMRect | null | undefined) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetEl = getVisibleCartTarget();
    if (reduced || !targetEl || typeof HTMLElement.prototype.animate !== "function") return;

    const cRect = targetEl.getBoundingClientRect();
    const startX = cRect.left + Math.min(36, cRect.width / 2);
    const startY = Math.min(Math.max(24, cRect.top + cRect.height / 2), window.innerHeight - 24);
    const endX = destRect ? destRect.left + destRect.width / 2 : startX + 120;
    const endY = destRect ? destRect.top + destRect.height / 2 : startY - 40;

    triggerCartClass("cart-recoil", 350);
    popBadgeAt(document.body, cRect.left + cRect.width / 2, Math.max(16, cRect.top - 4), "-1", "#FF9EC6");

    const dx = endX - startX;
    const arcHeight = Math.max(90, Math.min(180, Math.hypot(dx, endY - startY) * 0.28));
    const cpX = startX + dx * 0.48;
    const cpY = Math.max(24, Math.min(startY, endY) - arcHeight);

    const ball = document.createElement("div");
    ball.setAttribute("aria-hidden", "true");
    ball.style.cssText =
      "position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:14px;border:2px solid #000;background:#fff;box-shadow:2px 2px 0 #000;overflow:visible;pointer-events:none;z-index:9999;will-change:transform,opacity;";

    const thumb = document.createElement("img");
    thumb.src = product.img;
    thumb.alt = "";
    thumb.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:12px;display:block;";
    ball.appendChild(thumb);

    const badge = document.createElement("span");
    badge.textContent = "-1";
    badge.style.cssText =
      "position:absolute;right:-8px;top:-8px;background:#FF9EC6;color:#000;border:2px solid #000;border-radius:999px;padding:1px 6px;font-size:10px;font-weight:900;line-height:1.3;";
    ball.appendChild(badge);
    document.body.appendChild(ball);

    const steps = 14;
    const spinEnd = dx >= 0 ? 240 : -240;
    const frames: Keyframe[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      const x = mt * mt * startX + 2 * mt * t * cpX + t * t * endX;
      const y = mt * mt * startY + 2 * mt * t * cpY + t * t * endY;
      const scale = 0.55 + 0.45 * Math.sin(t * Math.PI * 0.7) * (1 - t * 0.35);
      const opacity = t < 0.55 ? 1 : Math.max(0, 1 - (t - 0.55) / 0.45);
      frames.push({
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(spinEnd * t).toFixed(1)}deg) scale(${scale.toFixed(3)})`,
        opacity,
      });
    }

    ball
      .animate(frames, {
        duration: 460,
        easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
        fill: "forwards",
      })
      .finished.catch(() => {})
      .finally(() => ball.remove());
  };

  const addToCart = (
    product: Product,
    qty = 1,
    sourceEl?: Element | null,
    onLand?: () => void,
  ) => {
    const sourceRect = sourceEl?.getBoundingClientRect() ?? null;
    setCart((prev) => ({
      ...prev,
      [product.name]: (prev[product.name] ?? 0) + qty,
    }));
    setToast(`Added ${qty}× ${product.name} to cart`);
    launchThreePointer(product, sourceRect, qty, onLand);
  };

  const setItemQty = (name: string, nextQty: number) => {
    setCart((prev) => {
      if (nextQty <= 0) {
        const { [name]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [name]: nextQty };
    });
  };

  const decrementCardItem = (product: Product, currentQty: number, cardEl?: Element | null) => {
    const destRect = cardEl?.getBoundingClientRect() ?? null;
    setItemQty(product.name, currentQty - 1);
    launchCartEject(product, destRect);
    if (currentQty <= 1) {
      setToast(`Removed ${product.name} from cart`);
    }
  };

  const removeCartItemAnimated = (name: string) => {
    if (removingNames[name] || clearingCart) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setItemQty(name, 0);
      setToast(`Removed ${name} from cart`);
      return;
    }
    setRemovingNames((prev) => ({ ...prev, [name]: true }));
    triggerCartClass("cart-recoil", 350);
    const id = window.setTimeout(() => {
      setItemQty(name, 0);
      setRemovingNames((prev) => {
        const { [name]: _, ...rest } = prev;
        return rest;
      });
      setToast(`Removed ${name} from cart`);
    }, 260);
    removeTimersRef.current.push(id);
  };

  const clearCartAnimated = () => {
    if (clearingCart || cartItems.length === 0) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setCart({});
      setToast("Cleared gift cart");
      return;
    }
    setClearingCart(true);
    triggerCartClass("cart-recoil", 350);
    const waitMs = 260 + Math.min(cartItems.length, 6) * 45;
    const id = window.setTimeout(() => {
      setCart({});
      setClearingCart(false);
      setToast("Cleared gift cart");
    }, waitMs);
    removeTimersRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      removeTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (nodes.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      root.removeAttribute("data-reveal-ready");
      nodes.forEach((el) => el.setAttribute("data-reveal", "visible"));
      return;
    }

    root.setAttribute("data-reveal-ready", "true");
    const vh = window.innerHeight || 900;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" },
    );

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.setAttribute("data-reveal", "visible");
      } else {
        el.setAttribute("data-reveal", "pending");
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [page, category, query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return (p.name + " " + p.desc + " " + p.items.join(" ")).toLowerCase().includes(q);
    });
  }, [category, query]);

  const corporateCount = products.filter((p) => p.category === "corporate").length;
  const seasonalCount = products.filter((p) => p.category === "seasonal").length;

  const go = (id: PageId) => {
    setPage(id);
    setOpen(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const pickCategory = (c: FilterCat) => {
    setCategory(c);
    setOpen(null);
    if (page !== "products") setPage("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleSearch = (v: string) => {
    setQuery(v);
    if (v && page !== "products") setPage("products");
  };

  const categoryButtons = (
    <div className="flex flex-col gap-2">
      {([
        { id: "all" as FilterCat, label: `All • ${products.length}` },
        { id: "corporate" as FilterCat, label: `Corporate • ${corporateCount}` },
        { id: "seasonal" as FilterCat, label: `Seasonal • ${seasonalCount}` },
      ]).map((t) => (
        <button
          key={t.id}
          onClick={() => pickCategory(t.id)}
          aria-pressed={category === t.id}
          className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-[13px] font-extrabold transition ${category === t.id ? "rotate-[-1deg] border-black bg-[var(--blue)] text-white shadow-[3px_3px_0_#000]" : "border-black/15 bg-white hover:rotate-[1deg] hover:border-black"}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );

  const searchBox = (
    <label className="flex items-center gap-2 rounded-2xl border-2 border-black bg-white px-3.5 py-3 shadow-[3px_3px_0_#000] focus-within:rotate-[-1deg]">
      <Search className="h-4 w-4 shrink-0 text-[var(--blue)]" />
      <input
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search tumbler, hamper…"
        className="w-full bg-transparent text-sm font-bold outline-none placeholder:text-black/40"
        aria-label="Search products"
      />
      {query && (
        <button onClick={() => setQuery("")} className="shrink-0 text-xs font-black text-[var(--blue)]" aria-label="Clear search">✕</button>
      )}
    </label>
  );

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }} className="min-h-screen bg-[var(--paper)] text-black overflow-x-clip">
      <div className="mx-auto flex max-w-[1320px] items-start gap-0 lg:gap-2 lg:pl-2 lg:pr-5 lg:py-5">
        {/* DESKTOP SIDEBAR */}
        <aside style={{ top: "var(--safe-area-inset-top)" }} className="sticky hidden max-h-[calc(100dvh-var(--safe-area-inset-top)-1rem)] w-[296px] shrink-0 flex-col gap-3 self-start overflow-y-auto px-3 pt-1 pb-3 lg:flex">
          <button onClick={() => go("landing")} className="wiggle overflow-hidden rounded-[24px] border-2 border-black bg-white p-3 shadow-[4px_4px_0_#000]" aria-label="CURATED — Landing">
            <img src={logoUrl} alt="CURATED — The Art of Gifting" className="mx-auto h-14 w-auto object-contain" />
          </button>
          <nav className="rounded-[24px] border-2 border-black bg-white p-3 shadow-[4px_4px_0_#000]" aria-label="Pages">
            <p className="px-2 pb-1.5 text-[10px] font-black tracking-[0.22em] text-black/45">MENU</p>
            <div className="flex flex-col gap-1">
              {pages.map((n, i) => (
                <button key={n.id} onClick={() => go(n.id)} className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-[14px] font-extrabold transition ${page === n.id ? "rotate-[-1deg] bg-[var(--blue)] text-white" : "hover:bg-[var(--sun)]"}`}>
                  <span>{n.label}</span><span className="text-xs opacity-70">0{i + 1}</span>
                </button>
              ))}
            </div>
          </nav>
          <button
            ref={desktopCartRef}
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex w-full items-center justify-between gap-3 rounded-[24px] border-2 border-black bg-[var(--mint)] p-3.5 text-left shadow-[4px_4px_0_#000] transition hover:rotate-[-1deg]"
            aria-label={`Open shopping cart (${totalItems} items)`}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-black bg-white">
                <ShoppingBag className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-black tracking-[0.2em] text-black/60">CART</span>
                <span className="block truncate text-[14px] font-extrabold tabular-nums">
                  {totalItems > 0 ? formatIdr(grandTotal) : "Empty cart"}
                </span>
              </span>
            </span>
            <span className="shrink-0 rounded-full border-2 border-black bg-[var(--sun)] px-3 py-1 text-xs font-black tabular-nums shadow-[2px_2px_0_#000]">
              {totalItems}
            </span>
          </button>
          <div className="rounded-[24px] border-2 border-black bg-[var(--sun)] p-3.5 shadow-[4px_4px_0_#000]">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-black tracking-[0.18em]"><Sparkle className="h-4 w-4" /> FIND A GIFT</p>
            {searchBox}
          </div>
          <div className="rounded-[24px] border-2 border-black bg-white p-3.5 shadow-[4px_4px_0_#000]">
            <p className="mb-2.5 text-[11px] font-black tracking-[0.18em] text-black/50">CATEGORY</p>
            {categoryButtons}
          </div>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener" className="rounded-[24px] bg-black px-5 py-3.5 text-center text-sm font-extrabold text-white shadow-[4px_4px_0_var(--blue)]">Chat on WhatsApp →</a>
        </aside>

        <div className="min-w-0 flex-1">
          {/* MOBILE TOP BAR */}
          <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-40 border-b-2 border-black bg-[var(--paper)]/95 backdrop-blur lg:hidden">
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <button onClick={() => go("landing")} aria-label="CURATED — Landing" className="shrink-0"><img src={logoUrl} alt="CURATED — The Art of Gifting" className="h-9 w-auto object-contain" /></button>
              <div className="flex items-center gap-1.5">
                <button
                  ref={mobileCartRef}
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[var(--mint)] px-3 py-2 text-[12px] font-extrabold shadow-[2px_2px_0_#000]"
                  aria-label={`Open shopping cart (${totalItems} items)`}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Cart</span>
                  <span className="rounded-full bg-black px-1.5 py-0.5 text-[10px] font-black text-white tabular-nums">{totalItems}</span>
                </button>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener" className="rounded-full bg-[var(--blue)] px-4 py-2.5 text-[12px] font-extrabold text-white">WhatsApp</a>
              </div>
            </div>
            <nav className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-3" aria-label="Pages">
              {pages.map((n) => (
                <button key={n.id} onClick={() => go(n.id)} className={`whitespace-nowrap rounded-full border-2 px-3.5 py-2 text-xs font-extrabold ${page === n.id ? "border-black bg-[var(--blue)] text-white" : "border-black/15 bg-white"}`}>{n.label}</button>
              ))}
            </nav>
            <div className="px-4 pb-3">
              {searchBox}
              <div className="mt-2 flex gap-1.5">
                {([["all", "All"], ["corporate", "Corporate"], ["seasonal", "Seasonal"]] as const).map(([id, label]) => (
                  <button key={id} onClick={() => pickCategory(id)} className={`rounded-full px-3.5 py-2 text-xs font-extrabold ${category === id ? "bg-black text-white" : "bg-white"}`}>{label}</button>
                ))}
              </div>
            </div>
          </header>

          <main ref={mainRef} className="px-4 pb-6 pt-5 sm:px-2 lg:px-0 lg:pt-0">
            {/* LANDING — ONLY THE LOGO, JOYFUL */}
            {page === "landing" && (
              <section key="landing" className="page-enter relative overflow-hidden rounded-[28px] border-2 border-black bg-white px-4 py-10 shadow-[6px_6px_0_#000] sm:px-8 sm:py-14">
                <h1 className="sr-only">CURATED — Landing</h1>
                <div className="pointer-events-none absolute inset-0" aria-hidden="true" style={{ backgroundImage: "radial-gradient(rgba(0,0,0,.10) 1.2px, transparent 1.2px)", backgroundSize: "22px 22px" }} />
                {confetti.map((c, i) => (
                  <span key={i} className="confetti-dot absolute rounded-full" style={{ left: c.left, top: c.top, width: c.size, height: c.size, background: c.bg, animationDelay: c.delay }} aria-hidden="true" />
                ))}
                <div className="relative mx-auto max-w-[760px] text-center">
                  <div className="pointer-events-none absolute -left-2 top-2 hidden rotate-[-10deg] rounded-full bg-[var(--pink)] px-3 py-1.5 text-xs font-black shadow-[2px_2px_0_#000] sm:block floaty" style={{ "--r": "-10deg" } as React.CSSProperties}>★ JOY ★</div>
                  <div className="pointer-events-none absolute -right-2 top-6 hidden rotate-[8deg] rounded-full bg-[var(--mint)] px-3 py-1.5 text-xs font-black shadow-[2px_2px_0_#000] sm:block floaty-slow" style={{ "--r": "8deg" } as React.CSSProperties}>GIFT TIME</div>
                  <div className="pointer-events-none absolute -left-4 bottom-24 hidden -rotate-6 rounded-2xl bg-[var(--sun)] px-3 py-2 text-xs font-black shadow-[2px_2px_0_#000] sm:block floaty" style={{ "--r": "-6deg" } as React.CSSProperties}>✦ CURATED ✦</div>

                  <button onClick={() => go("products")} className="joy-logo wiggle group relative mx-auto block w-full max-w-[560px] cursor-pointer" aria-label="CURATED — View Products">
                    <span className="absolute -right-2 -top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--blue)] text-white shadow-[3px_3px_0_#000] spin-slow"><Star className="h-6 w-6 fill-current" /></span>
                    <span className="absolute -left-3 bottom-6 z-10 hidden h-10 w-10 items-center justify-center rounded-full bg-[var(--pink)] shadow-[2px_2px_0_#000] floaty sm:flex"><Gift className="h-5 w-5" /></span>
                    <img src={logoUrl} alt="CURATED — The Art of Gifting" className="w-full rounded-[22px] object-contain" />
                    <span className="mt-1 inline-block rotate-[-2deg] rounded-full bg-black px-4 py-1.5 text-[11px] font-black tracking-[0.18em] text-white opacity-0 transition group-hover:opacity-100">TAP TO EXPLORE →</span>
                  </button>

                  <div className="relative mx-auto mt-2 flex max-w-[560px] items-start justify-center">
                    <div data-reveal="pending" style={{ "--tilt": "-6deg", "--reveal-delay": "60ms" } as React.CSSProperties} className="collage-card tape relative z-10 w-[34%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_14px_30px_rgba(0,0,0,.22)]"><img src={goldEidUrl} alt="Gold Eid Hamper" className="card-thumb aspect-square w-full object-cover" /></div>
                    <div data-reveal="pending" style={{ "--tilt": "2deg", "--reveal-delay": "120ms" } as React.CSSProperties} className="collage-card relative z-20 -mx-3 -mt-5 w-[38%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_16px_34px_rgba(0,0,0,.26)]"><img src={chocolateBoxesUrl} alt="Chocolate Gift Boxes" className="card-thumb aspect-square w-full object-cover" /></div>
                    <div data-reveal="pending" style={{ "--tilt": "6deg", "--reveal-delay": "180ms" } as React.CSSProperties} className="collage-card relative z-10 w-[34%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_14px_30px_rgba(0,0,0,.22)]"><img src={tumblerChristmasMerahUrl} alt="Red Christmas Tumbler" className="card-thumb aspect-square w-full object-cover" /></div>
                  </div>
                  <div className="mt-6 flex items-center justify-center gap-2">
                    <span className="rounded-full bg-[var(--sun)] px-3 py-1.5 text-[11px] font-black">● ● ●</span>
                    <span className="rounded-full bg-[var(--pink)] px-3 py-1.5 text-[11px] font-black">SCRAPBOOK</span>
                    <span className="rounded-full bg-[var(--mint)] px-3 py-1.5 text-[11px] font-black">EST. JOY</span>
                  </div>
                </div>
              </section>
            )}

            {page === "why" && (
              <section key="why" className="page-enter py-2 sm:py-4">
                <p className="text-[11px] font-black tracking-[0.28em] text-[var(--blue)]">WHY CURATED</p>
                <h1 className="mt-3 max-w-[760px] font-display text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold leading-[1.05]">Not just a gift.<br /><span className="font-serif2 font-normal italic text-[var(--blue)]">A little party</span> in a box.</h1>
                <p className="mt-5 max-w-[720px] text-[17px] leading-relaxed text-black/70">CURATED started from one frustration: too many company gifts felt thoughtless. We turn them into an experience — from what goes inside, to the packaging, the greeting card, and the way the box opens.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <div data-reveal="pending" style={{ "--tilt": "-1deg", "--reveal-delay": "40ms" } as React.CSSProperties} className="rounded-[24px] border-2 border-black bg-[var(--blue)] p-7 text-white shadow-[5px_5px_0_#000]"><p className="text-[11px] font-black tracking-[0.25em] text-white/70">VISION</p><p className="mt-3 text-[22px] font-bold leading-snug">To be the most memorable way for brands to appreciate their people.</p></div>
                  <div data-reveal="pending" style={{ "--tilt": "1deg", "--reveal-delay": "90ms" } as React.CSSProperties} className="rounded-[24px] border-2 border-black bg-white p-7 shadow-[5px_5px_0_#000]"><p className="text-[11px] font-black tracking-[0.25em] text-[var(--blue)]">MISSION</p><ul className="mt-3 space-y-2.5 font-medium leading-snug text-black/80">{["Curate contents that are useful & high-quality", "Make every box feel personal", "Deliver on time, no drama"].map((m) => (<li key={m} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--blue)]" />{m}</li>))}</ul></div>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { icon: BadgeCheck, t: "Your brand shines", d: "Logo, colors & company message sit neatly on the box and card.", c: "var(--sun)" },
                    { icon: HeartHandshake, t: "Feels personal", d: "Not a mass template. Names & messages can differ for each receiver.", c: "var(--pink)" },
                    { icon: Truck, t: "Big scale, safe", d: "Hundreds of boxes for many addresses. We handle assembly to delivery.", c: "var(--mint)" },
                    { icon: Sparkles, t: "Photo-ready", d: "The unboxing is beautiful. Receivers are proud to share it.", c: "var(--peach)" },
                  ].map((c, i) => (
                    <div key={c.t} data-reveal="pending" className="collage-card rounded-[24px] border-2 border-black bg-white p-6 shadow-[4px_4px_0_#000]" style={{ "--tilt": `${i % 2 === 0 ? -1 : 1}deg`, "--reveal-delay": `${i * 55}ms` } as React.CSSProperties}>
                      <span className="inline-flex rounded-2xl p-2" style={{ background: c.c }}><c.icon className="h-6 w-6" /></span>
                      <h2 className="mt-4 text-[17px] font-bold leading-tight">{c.t}</h2><p className="mt-2 text-[14px] leading-relaxed text-black/65">{c.d}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {page === "products" && (
              <section key="products" className="page-enter py-2 sm:py-4">
                <p className="text-[11px] font-black tracking-[0.28em] text-[var(--blue)]">PRODUCTS</p>
                <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold leading-[1.05]">Curated sets.</h1>
                <p className="mt-4 max-w-[640px] leading-relaxed text-black/70">Every set is curated, personal, and worth sharing. Contents can be adjusted to your budget, theme, and company needs.</p>
                <div role="note" style={{ background: "rgba(255, 216, 77, 0.30)" }} className="mt-5 flex flex-wrap items-center gap-3 rounded-[20px] border-2 border-black p-3.5 shadow-[4px_4px_0_#000]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[var(--coral)] text-white shadow-[2px_2px_0_#000]">
                    <Palette className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-black">All sets are customizable</p>
                    <p className="text-[13px] leading-snug text-black/75">Logo, brand colors, box contents, and personal greeting cards can be tailored to your event theme and budget — free design mockup with no minimum order.</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2 lg:hidden">
                  <span className="text-xs font-black text-black/50">{filtered.length} SETS</span>
                  {query && <span className="rounded-full bg-[var(--sun)] px-3 py-1 text-xs font-black">“{query}”</span>}
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4 2xl:gap-5">
                  {filtered.map((g, i) => {
                    const qty = cart[g.name] ?? 0;
                    const tilt = i % 3 === 0 ? "-0.7deg" : i % 3 === 1 ? "0.6deg" : "-0.3deg";
                    return (
                      <article key={g.name} data-reveal="pending" className="collage-card flex min-w-0 flex-col overflow-hidden rounded-[18px] border-2 border-black bg-white shadow-[3px_3px_0_#000] sm:rounded-[22px] sm:shadow-[4px_4px_0_#000]" style={{ "--tilt": tilt, "--reveal-delay": `${(i % 4) * 45}ms` } as React.CSSProperties}>
                        <OldProductSlider
                          imgs={g.imgs}
                          alt={g.name}
                          aspectClass="aspect-[4/3]"
                          onImageClick={(slideIdx) => {
                            setSelectedSlide(slideIdx);
                            setSelected(g);
                          }}
                          badge={
                            <span className={`pointer-events-none absolute left-2 top-2 z-10 rotate-[-3deg] rounded-full border border-black px-2 py-0.5 text-[9px] font-black shadow-[1px_1px_0_#000] sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[10px] sm:shadow-[2px_2px_0_#000] ${g.category === "seasonal" ? "bg-[var(--coral)] text-white" : "bg-[var(--sun)] text-black"}`}>{g.category.toUpperCase()}</span>
                          }
                        />
                        <div className="flex flex-1 flex-col p-3 sm:p-4 lg:p-5">
                          <h2 className="text-[13px] font-bold leading-[1.2] [overflow-wrap:anywhere] sm:text-[16px] lg:text-[19px]"><button type="button" onClick={() => { setSelectedSlide(0); setSelected(g); }} className="text-left hover:underline">{g.name}</button></h2>
                          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1.5">
                            <p className="text-[13px] font-extrabold text-[var(--blue)] tabular-nums sm:text-[15px]">{formatIdr(g.price)}</p>
                            <span className="rounded-full border border-black bg-[var(--mint)] px-2 py-0.5 text-[9px] font-black text-black">CUSTOMIZABLE</span>
                          </div>
                          <p className="mt-2 hidden text-[14px] leading-[1.6] text-black/65 sm:block">{g.desc}</p>
                          <div className="mt-auto flex flex-col gap-1.5 pt-3 sm:flex-row sm:flex-wrap sm:gap-2 sm:pt-4">
                            {qty === 0 ? (
                              <button
                                type="button"
                                onClick={(e) =>
                                  addToCart(
                                    g,
                                    1,
                                    e.currentTarget.closest("article")?.querySelector("img") ??
                                      e.currentTarget,
                                  )
                                }
                                className="neo-btn inline-flex items-center justify-center gap-1 rounded-full bg-[var(--blue)] px-3 py-2 text-center text-[11px] font-bold text-white shadow-[2px_2px_0_#000] sm:px-4 sm:py-2 sm:text-[13px]"
                              >
                                <Plus className="h-3.5 w-3.5" /> Add to Cart
                              </button>
                            ) : (
                              <div className="inline-flex items-center justify-between gap-2 rounded-full border-2 border-black bg-[var(--mint)] px-2 py-1 shadow-[2px_2px_0_#000]">
                                <button
                                  type="button"
                                  onClick={(e) =>
                                    decrementCardItem(
                                      g,
                                      qty,
                                      e.currentTarget.closest("article")?.querySelector("img") ??
                                        e.currentTarget,
                                    )
                                  }
                                  className="neo-btn flex h-6 w-6 items-center justify-center rounded-full bg-white text-black"
                                  aria-label={`Decrease quantity of ${g.name}`}
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <QtyInput
                                  value={qty}
                                  min={0}
                                  ariaLabel={`Quantity for ${g.name}`}
                                  className="w-9 py-0.5 text-[12px] sm:w-10"
                                  onCommit={(next) => {
                                    if (next <= 0) {
                                      setItemQty(g.name, 0);
                                      setToast(`Removed ${g.name} from cart`);
                                    } else {
                                      setItemQty(g.name, next);
                                    }
                                  }}
                                />
                                <button
                                  type="button"
                                  onClick={(e) =>
                                    addToCart(
                                      g,
                                      1,
                                      e.currentTarget.closest("article")?.querySelector("img") ??
                                        e.currentTarget,
                                    )
                                  }
                                  className="neo-btn flex h-6 w-6 items-center justify-center rounded-full bg-black text-white"
                                  aria-label={`Increase quantity of ${g.name}`}
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                            <button type="button" onClick={() => { setSelectedSlide(0); setSelected(g); }} className="neo-btn cursor-pointer rounded-full border-2 border-black bg-white px-3 py-1.5 text-center text-[11px] font-bold sm:px-3.5 sm:py-2 sm:text-[13px]">Details</button>
                            <button type="button" onClick={() => setOpen(open === g.name ? null : g.name)} aria-expanded={open === g.name} className="neo-btn rounded-full bg-black px-3 py-1.5 text-[11px] font-bold text-white sm:px-3.5 sm:py-2 sm:text-[13px]">{open === g.name ? "Hide −" : "Contents +"}</button>
                          </div>
                          {open === g.name && (<div className="contents-pop mt-3 flex flex-wrap gap-1.5 border-t border-black/10 pt-3">{g.items.map((it) => (<span key={it} className="rounded-full border border-black/10 bg-black/[0.03] px-2 py-0.5 text-[10px] font-medium [overflow-wrap:anywhere] sm:px-2.5 sm:py-1 sm:text-[12px]">{it}</span>))}</div>)}
                        </div>
                      </article>
                    );
                  })}
                </div>
                {filtered.length === 0 && <p className="mt-8 rounded-[20px] border-2 border-dashed border-black/30 bg-white p-6 text-center font-bold">No set matches that search yet.</p>}
              </section>
            )}

            {page === "order" && (
              <section key="order" className="page-enter py-2 sm:py-4">
                <p className="text-[11px] font-black tracking-[0.28em] text-[var(--blue)]">HOW TO ORDER</p>
                <h1 className="mt-3 max-w-[760px] font-display text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold leading-[1.05]">From chat<br />to delivered.</h1>
                <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {steps.map((s, i) => (
                    <div key={s.n} data-reveal="pending" className="collage-card rounded-[24px] border-2 border-black bg-white p-6 shadow-[4px_4px_0_#000]" style={{ "--tilt": `${i % 2 === 0 ? -1 : 1}deg`, "--reveal-delay": `${i * 55}ms` } as React.CSSProperties}>
                      <p className="inline-block rotate-[-2deg] rounded-full px-3 py-1 font-display text-2xl font-extrabold" style={{ background: s.c }}>{s.n}</p>
                      <h2 className="mt-5 text-[18px] font-bold leading-tight">{s.t}</h2><p className="mt-2 text-[14px] leading-relaxed text-black/65">{s.d}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div data-reveal="pending" style={{ "--reveal-delay": "40ms" } as React.CSSProperties} className="flex items-start gap-3 rounded-[24px] border-2 border-black bg-white p-6 shadow-[4px_4px_0_#000]"><PackageCheck className="h-7 w-7 shrink-0 text-[var(--blue)]" /><div><p className="font-bold">Flexible minimum order</p><p className="mt-1 text-sm leading-relaxed text-black/65">No rigid minimum. From a small team to a large corporate order.</p></div></div>
                  <div data-reveal="pending" style={{ "--reveal-delay": "90ms" } as React.CSSProperties} className="flex items-start gap-3 rounded-[24px] border-2 border-black bg-[var(--blue)] p-6 text-white shadow-[4px_4px_0_#000]"><Clock className="h-7 w-7 shrink-0" /><div><p className="font-bold">Lead time: 7–14 working days</p><p className="mt-1 text-sm leading-relaxed text-white/85">For custom orders, after your design is confirmed.</p></div></div>
                </div>
                <div data-reveal="pending" style={{ "--reveal-delay": "120ms" } as React.CSSProperties} className="mt-4 flex flex-col items-start justify-between gap-4 rounded-[24px] border-2 border-black bg-black p-6 text-white shadow-[4px_4px_0_var(--blue)] sm:flex-row sm:items-center">
                  <div><p className="font-display text-[24px] font-extrabold leading-tight">Got a tight deadline?</p><p className="text-white/70">Tell us the date & quantity. We will help you catch it.</p></div>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener" className="neo-btn shrink-0 rounded-full bg-white px-6 py-3 text-sm font-bold text-black">Chat on WhatsApp</a>
                </div>
              </section>
            )}

            {page === "stories" && (
              <section key="stories" className="page-enter py-2 sm:py-4">
                <p className="text-[11px] font-black tracking-[0.28em] text-[var(--blue)]">STORIES</p>
                <h1 className="mt-3 max-w-[760px] font-display text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold leading-[1.05]">Kind words,<br />real boxes.</h1>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {testimonials.map((t, i) => (
                    <figure key={t.quote} data-reveal="pending" className="collage-card flex flex-col justify-between rounded-[24px] border-2 border-black bg-white p-6 shadow-[4px_4px_0_#000]" style={{ "--tilt": `${i === 1 ? 1 : -1}deg`, "--reveal-delay": `${i * 55}ms` } as React.CSSProperties}>
                      <blockquote className="text-[16px] leading-relaxed text-black/80">“{t.quote}”</blockquote>
                      <figcaption className="mt-6 text-[12px] font-black tracking-[0.16em] text-black/50">{t.label.toUpperCase()}</figcaption>
                    </figure>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[goldEidUrl, chocolateBoxesUrl, teaSetUrl].map((src, i) => (
                    <div key={i} data-reveal="pending" className="collage-card overflow-hidden rounded-[20px] border-2 border-black shadow-[3px_3px_0_#000]" style={{ "--tilt": `${i === 1 ? 1.5 : -1.5}deg`, "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}><img src={src} alt={i === 0 ? "Gold Eid Hamper" : i === 1 ? "Chocolate Gift Boxes" : "Tea Set Hamper"} className="card-thumb aspect-square w-full object-cover" loading="lazy" /></div>
                  ))}
                </div>
              </section>
            )}

            {page === "contact" && (
              <section key="contact" className="page-enter py-2 sm:py-4">
                <p className="text-[11px] font-black tracking-[0.28em] text-[var(--blue)]">CONTACT</p>
                <h1 className="mt-3 max-w-[860px] font-display text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold leading-[1.05]">Let’s make your gift unforgettable.</h1>
                <div className="mt-8 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
                  <div data-reveal="pending" style={{ "--reveal-delay": "40ms" } as React.CSSProperties} className="flex flex-col items-start gap-5 rounded-[24px] border-2 border-black bg-white p-6 shadow-[5px_5px_0_#000] sm:flex-row sm:items-center">
                    <div className="shrink-0 rotate-[-2deg] rounded-2xl border-2 border-black bg-white p-3 shadow-[3px_3px_0_#000]"><img src={qrUrl} alt="Scan to chat with CURATED on WhatsApp" className="h-40 w-40 object-contain sm:h-48 sm:w-48" /></div>
                    <div><p className="text-[11px] font-black tracking-[0.22em] text-[var(--blue)]">SCAN TO CHAT</p><p className="mt-2 font-display text-[26px] font-extrabold leading-tight">Point your camera.<br />Chat in seconds.</p><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener" className="neo-btn mt-4 inline-flex rounded-full bg-black px-5 py-3 text-sm font-bold text-white">Open WhatsApp</a></div>
                  </div>
                  <div className="grid gap-4">
                    {[
                      { label: "WHATSAPP", value: "0857 0002 3223", href: `https://wa.me/${WHATSAPP_NUMBER}` },
                      { label: "INSTAGRAM", value: "@bycurated_", href: "https://instagram.com/bycurated_" },
                      { label: "SHOPEE", value: "by.curated", href: "https://shopee.co.id/by.curated" },
                    ].map((c, i) => (
                      <a key={c.label} data-reveal="pending" href={c.href} target="_blank" rel="noopener" style={{ "--reveal-delay": `${(i + 1) * 55}ms` } as React.CSSProperties} className="neo-btn flex items-center justify-between rounded-[24px] border-2 border-black bg-white p-5 shadow-[3px_3px_0_#000] hover:rotate-[-1deg]">
                        <div><p className="text-[11px] font-black tracking-[0.22em] text-[var(--blue)]">{c.label}</p><p className="mt-1 text-[19px] font-bold [overflow-wrap:anywhere]">{c.value}</p></div><ArrowRight className="h-5 w-5 shrink-0 text-black/40" />
                      </a>
                    ))}
                  </div>
                </div>
              </section>
            )}

            <nav className="mt-8 flex items-center justify-between gap-3 border-t-2 border-black/10 py-6" aria-label="Page navigation">
              <button disabled={pageIndex === 0} onClick={() => go(pages[pageIndex - 1].id)} className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-5 py-2.5 text-sm font-bold disabled:opacity-30"><ArrowLeft className="h-4 w-4" />{pageIndex > 0 ? pages[pageIndex - 1].label : "Previous"}</button>
              <p className="text-[13px] font-bold text-black/50">{pageIndex + 1} / {pages.length}</p>
              <button disabled={pageIndex === pages.length - 1} onClick={() => go(pages[pageIndex + 1].id)} className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white disabled:opacity-30">{pageIndex < pages.length - 1 ? pages[pageIndex + 1].label : "Next"}<ArrowRight className="h-4 w-4" /></button>
            </nav>
          </main>
          <footer className="border-t-2 border-black/10 px-4 py-5 sm:px-2">
            <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] font-medium text-black/60"><span className="font-bold text-black">CURATED — The Art of Gifting</span><span>Corporate & Seasonal Gifting</span></div>
          </footer>

          <dialog
            ref={detailDialogRef}
            aria-labelledby={selected ? "detail-modal-title" : undefined}
            onClose={() => {
              setSelected(null);
              setSelectedSlide(0);
            }}
            onClick={(e) => {
              if (isOutsideDialog(e, e.currentTarget)) setSelected(null);
            }}
            className="detail-modal m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[760px] overflow-y-auto rounded-[26px] border-2 border-black bg-white p-0 shadow-[8px_8px_0_#000]"
          >
            {selected && (
              <div className="relative">
                <button type="button" onClick={() => setSelected(null)} className="absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-black bg-white text-lg font-black shadow-[2px_2px_0_#000]" aria-label="Close product details">✕</button>
                <OldProductSlider
                  imgs={selected.imgs}
                  alt={selected.name}
                  initialSlide={selectedSlide}
                  aspectClass="aspect-[16/10] sm:aspect-[16/9]"
                  showThumbs
                  eager
                  imageRef={detailImgRef}
                  badge={
                    <span className={`pointer-events-none absolute left-4 top-4 z-10 rotate-[-3deg] rounded-full border border-black px-3 py-1 text-[11px] font-black shadow-[2px_2px_0_#000] ${selected.category === "seasonal" ? "bg-[var(--coral)] text-white" : "bg-[var(--sun)] text-black"}`}>{selected.category.toUpperCase()}</span>
                  }
                />
                <div className="p-5 sm:p-7">
                  <h1 id="detail-modal-title" className="pr-10 text-[clamp(1.5rem,4vw,2.1rem)] font-extrabold leading-[1.15] [overflow-wrap:anywhere]">{selected.name}</h1>
                  <p className="mt-2 text-xl font-black text-[var(--blue)] tabular-nums">{formatIdr(selected.price)}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-black/70">{selected.desc}</p>
                  <div role="note" style={{ background: "rgba(183, 242, 200, 0.38)" }} className="mt-4 flex items-start gap-3 rounded-[18px] border-2 border-black p-3.5 shadow-[3px_3px_0_#000]">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[var(--sun)] text-black">
                      <Palette className="h-4 w-4" />
                    </span>
                    <div className="text-[13px] leading-snug">
                      <p className="font-black text-black">Customizable Product</p>
                      <p className="mt-0.5 text-black/75">Add your logo, custom colors, ribbon & greeting card, or swap box items to match your event budget before production.</p>
                    </div>
                  </div>
                  <p className="mt-6 text-[11px] font-black tracking-[0.22em] text-[var(--blue)]">WHAT’S INSIDE</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selected.items.map((it) => (
                      <span key={it} className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.03] px-3 py-1.5 text-[13px] font-medium"><Check className="h-4 w-4 shrink-0 text-[var(--blue)]" />{it}</span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[20px] border-2 border-black bg-[var(--paper)] p-3.5">
                    <div className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-2 py-1 shadow-[2px_2px_0_#000]">
                      <button type="button" onClick={() => setDetailQty((q) => Math.max(1, q - 1))} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--sun)]" aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button>
                      <QtyInput
                        value={detailQty}
                        min={1}
                        ariaLabel={`Quantity for ${selected.name}`}
                        className="w-11 py-1 text-sm focus:bg-[var(--sun)]/40"
                        onCommit={setDetailQty}
                      />
                      <button type="button" onClick={() => setDetailQty((q) => q + 1)} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--sun)]" aria-label="Increase quantity"><Plus className="h-4 w-4" /></button>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        const src = detailImgRef.current ?? e.currentTarget;
                        addToCart(selected, detailQty, src, () => setCartOpen(true));
                        setSelected(null);
                      }}
                      className="neo-btn flex-1 cursor-pointer rounded-full border-2 border-black bg-[var(--blue)] px-5 py-3 text-center text-sm font-extrabold text-white shadow-[3px_3px_0_#000]"
                    >
                      Add to Cart • {formatIdr(selected.price * detailQty)}
                    </button>
                  </div>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Halo CURATED, saya mau tanya ${selected.name}`)}`} target="_blank" rel="noopener" className="flex-1 rounded-full bg-black px-5 py-3.5 text-center text-sm font-extrabold text-white shadow-[3px_3px_0_var(--blue)]">Ask About This Set on WhatsApp →</a>
                    <button type="button" onClick={() => setSelected(null)} className="rounded-full border-2 border-black bg-white px-5 py-3.5 text-sm font-extrabold">Back to Products</button>
                  </div>
                </div>
              </div>
            )}
          </dialog>

          <dialog
            ref={cartDialogRef}
            aria-labelledby="cart-drawer-title"
            onClose={() => setCartOpen(false)}
            onClick={(e) => {
              if (isOutsideDialog(e, e.currentTarget)) setCartOpen(false);
            }}
            className="cart-drawer m-auto ml-auto mr-0 my-0 h-dvh max-h-dvh w-full max-w-[500px] border-0 border-l-2 border-black bg-[var(--paper)] p-0 shadow-[-8px_0_0_#000] sm:my-0"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-3 border-b-2 border-black bg-white px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-black bg-[var(--sun)] shadow-[2px_2px_0_#000]">
                    <ShoppingBag className="h-5 w-5" />
                  </span>
                  <div>
                    <h1 id="cart-drawer-title" className="font-display text-xl font-extrabold leading-tight">Your Gift Cart</h1>
                    <p className="text-xs font-bold text-black/60 tabular-nums">{totalItems} {totalItems === 1 ? "item" : "items"} selected</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {cartItems.length > 0 && (
                    <button type="button" onClick={clearCartAnimated} disabled={clearingCart} className="rounded-full border-2 border-black/20 px-3 py-1.5 text-xs font-extrabold text-black/70 hover:border-black hover:bg-[var(--pink)] hover:text-black disabled:opacity-40">
                      Clear
                    </button>
                  )}
                  <button type="button" onClick={() => setCartOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-white shadow-[2px_2px_0_#000]" aria-label="Close cart">
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
                {cartItems.length === 0 ? (
                  <div className="rounded-[24px] border-2 border-dashed border-black/30 bg-white p-8 text-center">
                    <p className="font-display text-lg font-extrabold">Your cart is empty.</p>
                    <p className="mt-1.5 text-sm text-black/65">Pick corporate or seasonal gift sets to estimate your total & shipping.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false);
                        go("products");
                      }}
                      className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-black bg-[var(--blue)] px-5 py-2.5 text-sm font-extrabold text-white shadow-[3px_3px_0_#000]"
                    >
                      Browse Gift Sets <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      {cartItems.map(({ product, qty, lineTotal }, idx) => {
                        const isExiting = clearingCart || Boolean(removingNames[product.name]);
                        return (
                          <div
                            key={product.name}
                            style={clearingCart ? { transitionDelay: `${Math.min(idx, 6) * 45}ms` } : undefined}
                            className={`cart-row flex gap-3 rounded-[20px] border-2 border-black bg-white p-3 shadow-[3px_3px_0_#000] ${isExiting ? "cart-row-removing" : ""}`}
                          >
                            <img src={product.img} alt={product.name} className="h-20 w-20 shrink-0 rounded-xl border border-black/15 object-cover" />
                            <div className="flex min-w-0 flex-1 flex-col justify-between">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="text-[14px] font-extrabold leading-snug [overflow-wrap:anywhere]">{product.name}</p>
                                  <p className="mt-0.5 text-xs font-bold text-black/60 tabular-nums">{formatIdr(product.price)} / set</p>
                                </div>
                                <button type="button" onClick={() => removeCartItemAnimated(product.name)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/15 text-black/60 hover:border-black hover:bg-[var(--pink)] hover:text-black" aria-label={`Remove ${product.name} from cart`}>
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                              <div className="mt-2 flex items-center justify-between gap-2">
                                <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[var(--paper)] px-1.5 py-0.5">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      if (qty <= 1) {
                                        removeCartItemAnimated(product.name);
                                      } else {
                                        const r = e.currentTarget.getBoundingClientRect();
                                        setItemQty(product.name, qty - 1);
                                        if (cartDialogRef.current) {
                                          popBadgeAt(cartDialogRef.current, r.left + r.width / 2, r.top - 4, "-1", "#FF9EC6");
                                        }
                                      }
                                    }}
                                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black"
                                    aria-label={`Decrease quantity of ${product.name}`}
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <QtyInput
                                    value={qty}
                                    min={0}
                                    ariaLabel={`Cart quantity for ${product.name}`}
                                    className="w-10 py-0.5 text-xs"
                                    onCommit={(next) => {
                                      if (next <= 0) {
                                        removeCartItemAnimated(product.name);
                                      } else {
                                        setItemQty(product.name, next);
                                      }
                                    }}
                                  />
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      const r = e.currentTarget.getBoundingClientRect();
                                      addToCart(product, 1);
                                      if (cartDialogRef.current) {
                                        popBadgeAt(cartDialogRef.current, r.left + r.width / 2, r.top - 4, "+1", "#FFD84D");
                                      }
                                    }}
                                    className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white"
                                    aria-label={`Increase quantity of ${product.name}`}
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                                <p className="text-sm font-black text-[var(--blue)] tabular-nums">{formatIdr(lineTotal)}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div>
                      <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-black tracking-[0.2em] text-[var(--blue)]">
                        <Truck className="h-4 w-4" /> SELECT COURIER
                      </p>
                      <div className="space-y-2" role="radiogroup" aria-label="Courier selection">
                        {couriers.map((c) => {
                          const active = c.id === selectedCourier.id;
                          return (
                            <button
                              key={c.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setCourierId(c.id)}
                              className={`flex w-full items-center justify-between gap-3 rounded-[18px] border-2 p-3.5 text-left transition ${active ? "border-black bg-[var(--sun)] shadow-[3px_3px_0_#000]" : "border-black/20 bg-white hover:border-black"}`}
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[14px] font-extrabold">{c.name}</span>
                                  <span className="rounded-full border border-black/20 bg-white px-2 py-0.5 text-[10px] font-black">{c.eta}</span>
                                </div>
                                <p className="mt-0.5 text-xs text-black/70">{c.note}</p>
                              </div>
                              <span className="shrink-0 text-sm font-black tabular-nums">
                                {c.fee === 0 ? "Free" : formatIdr(c.fee)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="border-t-2 border-black bg-white p-4 sm:p-5">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-black/70">
                    <span className="font-semibold">Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</span>
                    <span className="font-bold text-black tabular-nums">{formatIdr(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-black/70">
                    <span className="font-semibold">Shipping ({selectedCourier.name})</span>
                    <span className="font-bold text-black tabular-nums">
                      {cartItems.length === 0 ? formatIdr(0) : shippingFee === 0 ? "Free (Rp 0)" : formatIdr(shippingFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t-2 border-black/10 pt-2.5">
                    <span className="font-display text-base font-extrabold">Estimated Total</span>
                    <span key={grandTotal} className="total-flash text-xl font-black text-[var(--blue)] tabular-nums">{formatIdr(grandTotal)}</span>
                  </div>
                </div>
                <p className="mt-2 text-[11px] font-medium text-black/60">*Placeholder estimate; final quote & custom branding confirmed on WhatsApp.</p>
                {cartItems.length > 0 ? (
                  <a
                    href={whatsappCheckoutUrl}
                    target="_blank"
                    rel="noopener"
                    className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-black px-5 py-3.5 text-sm font-extrabold text-white shadow-[4px_4px_0_var(--blue)]"
                  >
                    Checkout via WhatsApp <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="mt-3.5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-black/30 px-5 py-3.5 text-sm font-extrabold text-white"
                  >
                    Add items to checkout
                  </button>
                )}
              </div>
            </div>
          </dialog>

          {toast && (
            <div role="status" aria-live="polite" className="pop-in fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border-2 border-black bg-[var(--sun)] px-4 py-2.5 text-xs font-black shadow-[3px_3px_0_#000]">
              <Check className="h-4 w-4 text-[var(--blue)]" />
              <span>{toast}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
