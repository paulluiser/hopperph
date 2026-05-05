import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  Calendar,
  Camera,
  Check,
  ChevronDown,
  Clock,
  Coffee,
  Compass,
  CreditCard,
  Crown,
  Download,
  Gift,
  Grid2X2,
  Heart,
  Home,
  ImagePlus,
  KeyRound,
  LayoutDashboard,
  List,
  Lock,
  Map,
  MapPin,
  Menu as MenuIcon,
  Plus,
  QrCode,
  Search,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Star,
  Ticket,
  Upload,
  UserRound,
  Wallet,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { cafes, filterOptions } from "./data/cafes";

const userTabs = [
  { id: "home", label: "Home", icon: Home },
  { id: "discover", label: "Discover", icon: Compass },
  { id: "map", label: "Map", icon: Map },
  { id: "journal", label: "Journal", icon: Camera },
  { id: "saved", label: "Saved", icon: Bookmark },
  { id: "vouchers", label: "Vouchers", icon: Ticket },
];

const ownerTabs = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "profile", label: "Profile", icon: Building2 },
  { id: "menu", label: "Menu", icon: MenuIcon },
  { id: "media", label: "Media", icon: Camera },
  { id: "promo", label: "Featured", icon: Star },
  { id: "vouchers", label: "Vouchers", icon: Ticket },
];

const locationOptions = ["My Vicinity", "All Locations", "Metro Manila", "Makati", "Quezon City", "BGC", "Pasig", "San Juan", "Alabang", "Mandaluyong", "Taguig", "Marikina", "Intramuros"];

const tourSteps = [
  { role: "user", tab: "home", title: "Home", copy: "Start with a lighter mobile hero, animated search prompts, and personalized featured cafes based on the selected location." },
  { role: "user", tab: "discover", title: "Discover", copy: "Browse cafe cards with operating status, intent badges, filters, and compact or comfortable card density." },
  { role: "user", tab: "map", title: "Map", copy: "Preview nearby cafes spatially, switch between map and list views, and use premium filters for broader discovery." },
  { role: "user", tab: "journal", title: "Coffee Journal", copy: "Capture a cafe moment, apply a Hopper.ph cafe-profile overlay, and save the finished journal card to the device." },
  { role: "user", tab: "saved", title: "Saved", copy: "Keep cafes for later comparison when planning study sessions, work blocks, or catch-ups." },
  { role: "user", tab: "vouchers", title: "User Vouchers", copy: "Claim a daily voucher, tap the masked code like a scratch card, and show the QR for owner verification." },
  { role: "owner", tab: "dashboard", title: "Owner Dashboard", copy: "Review mock insights that help owners shape promos, media, and profile details around visitor behavior." },
  { role: "owner", tab: "profile", title: "Profile Management", copy: "Edit core cafe information, with premium controls for schedule, attributes, seating, and richer profile fields." },
  { role: "owner", tab: "menu", title: "Menu Management", copy: "Manage menu items and highlight up to five best sellers for stronger customer scanning." },
  { role: "owner", tab: "media", title: "Media Gallery", copy: "Upload gallery photos with plan-based limits: five on free, twenty on premium." },
  { role: "owner", tab: "promo", title: "Featured Slot", copy: "Buy premium featured cafe space to appear above regular listings for one week." },
  { role: "owner", tab: "vouchers", title: "Voucher Studio", copy: "Generate, distribute, and validate cafe vouchers through the owner-facing voucher module." },
];

const cafeData = cafes.map((cafe, index) => {
  const schedules = [
    { open: "7:00 AM", close: "10:00 PM", status: "Open now" },
    { open: "8:00 AM", close: "9:00 PM", status: "Closing soon" },
    { open: "9:00 AM", close: "11:00 PM", status: "Open late" },
    { open: "7:30 AM", close: "8:00 PM", status: "Busy now" },
    { open: "10:00 AM", close: "6:00 PM", status: "Closed now" },
  ];
  const extraAttributes = [
    ["Parking", "Accepts cards", "Private nooks"],
    ["Outdoor seats", "Pet-friendly", "Accepts cards"],
    ["Late night", "Private nooks", "Reservation-friendly"],
    ["Parking", "Group tables", "Fast service"],
  ];
  return {
    ...cafe,
    schedule: schedules[index % schedules.length],
    attributes: extraAttributes[index % extraAttributes.length],
    priceTier: ["PHP 150-250", "PHP 180-320", "PHP 120-220"][index % 3],
    distance: `${(0.7 + index * 0.35).toFixed(1)} km`,
    menu: cafe.menu.map((item, itemIndex) => ({
      ...item,
      bestSeller: itemIndex === 0 || (index % 3 === 0 && itemIndex === 1),
      description: item.category === "Coffee" ? "House espresso, balanced sweetness, clean finish." : item.category === "Brunch" || item.category === "Meals" ? "Filling cafe plate made for longer stays." : "Small-batch pairing for coffee or tea.",
    })),
  };
});

const ownerVouchers = [
  { code: "VERDE80", amount: "PHP 80 off", quantity: 40, claimed: 18, redeemed: 11, expired: 4, expires: "May 30, 2026", cafe: "Cafe Verde" },
  { code: "LATTE50", amount: "PHP 50 off", quantity: 25, claimed: 9, redeemed: 5, expired: 2, expires: "June 7, 2026", cafe: "Cafe Verde" },
];

const userVouchers = [
  { code: "HOP-9K2A", amount: "PHP 80 off", cafe: "Cafe Verde", distance: "0.9 km", expires: "Today", status: "available" },
  { code: "HOP-BREW5", amount: "Free size upgrade", cafe: "Sage Room", distance: "1.4 km", expires: "Tomorrow", status: "available" },
  { code: "HOP-STUDY", amount: "15% off pastry", cafe: "Paper Plane Coffee", distance: "2.1 km", expires: "May 12", status: "available" },
];

const ownerVoucherHistory = {
  redeemed: [
    { code: "VERDE80", amount: "PHP 80 off", user: "User 1042", date: "May 5, 2026" },
    { code: "LATTE50", amount: "PHP 50 off", user: "User 1188", date: "May 4, 2026" },
  ],
  expired: [
    { code: "MOCHA30", amount: "PHP 30 off", user: "Unclaimed", date: "May 1, 2026" },
    { code: "FOCUS15", amount: "15% off", user: "User 0941", date: "April 28, 2026" },
  ],
};

const userVoucherHistory = {
  redeemed: [
    { code: "HOP-R9X2", amount: "PHP 50 off", cafe: "Nook & Grain", date: "May 4, 2026" },
    { code: "HOP-LT22", amount: "Free size upgrade", cafe: "Common Desk", date: "May 2, 2026" },
  ],
  expired: [
    { code: "HOP-A7Q1", amount: "15% off pastry", cafe: "Amber Lane", date: "April 30, 2026" },
  ],
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function premiumPrice(role) {
  return role === "owner" ? 999 : 199;
}

function locationMatchesCafe(cafe, selectedLocation) {
  return (
    selectedLocation === "All Locations" ||
    selectedLocation === "Metro Manila" ||
    (selectedLocation === "My Vicinity" ? Number.parseFloat(cafe.distance) <= 2 : cafe.area === selectedLocation)
  );
}

function readable(cafe) {
  return [
    cafe.wifi >= 4 ? "Strong WiFi - good for work" : "Steady WiFi for light browsing",
    cafe.noise === "Quiet" ? "Quiet - ideal for focus" : cafe.noise === "Some chatter" ? "Some chatter - manageable" : "Lively room - better for meetups",
    cafe.outlets ? "Plenty of outlets" : "Charge before you arrive",
    cafe.schedule ? `${cafe.schedule.open} to ${cafe.schedule.close}` : null,
    cafe.attributes?.includes("Parking") ? "Parking available nearby" : null,
    cafe.stay,
  ].filter(Boolean);
}

function smartBadges(cafe) {
  const badges = [];
  if (cafe.tags.includes("Study-friendly")) badges.push("Best for studying");
  if (cafe.noise === "Quiet") badges.push("Quiet right now");
  if (cafe.wifi >= 4 && cafe.outlets) badges.push("Laptop-friendly");
  if (cafe.popularity) badges.push(cafe.popularity);
  return [...new Set(badges)].slice(0, 2);
}

function statusBadgeClass(status) {
  if (status === "Closed now") return "bg-neutral-900 text-white dark:bg-neutral-200 dark:text-neutral-950";
  if (status === "Closing soon") return "bg-[#f5c884] text-[#4b2b16]";
  return "bg-green-100 text-green-800";
}

function maskCode(code) {
  if (!code) return "•••• ••••";
  return `${code.slice(0, 3)}••••${code.slice(-2)}`;
}

function qrCells(value) {
  const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
  const size = 21;
  const matrix = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved = Array.from({ length: size }, () => Array(size).fill(false));
  const set = (row, col, filled, lock = true) => {
    if (row < 0 || col < 0 || row >= size || col >= size) return;
    matrix[row][col] = filled;
    if (lock) reserved[row][col] = true;
  };

  const addFinder = (rowStart, colStart) => {
    for (let row = -1; row <= 7; row += 1) {
      for (let col = -1; col <= 7; col += 1) {
        const r = rowStart + row;
        const c = colStart + col;
        const inFinder = row >= 0 && row <= 6 && col >= 0 && col <= 6;
        const filled = inFinder && (row === 0 || row === 6 || col === 0 || col === 6 || (row >= 2 && row <= 4 && col >= 2 && col <= 4));
        set(r, c, filled);
      }
    }
  };

  addFinder(0, 0);
  addFinder(0, 14);
  addFinder(14, 0);
  for (let i = 8; i < 13; i += 1) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  set(13, 8, true);

  const bits = [];
  const pushBits = (number, length) => {
    for (let shift = length - 1; shift >= 0; shift -= 1) bits.push((number >> shift) & 1);
  };
  const text = value.toUpperCase();
  pushBits(0b0010, 4);
  pushBits(text.length, 9);
  for (let i = 0; i < text.length; i += 2) {
    const first = alphabet.indexOf(text[i]);
    const second = alphabet.indexOf(text[i + 1]);
    if (second >= 0) pushBits(first * 45 + second, 11);
    else pushBits(first, 6);
  }
  pushBits(0, Math.min(4, 128 - bits.length));
  while (bits.length % 8) bits.push(0);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) data.push(Number.parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let padIndex = 0; data.length < 16; padIndex += 1) data.push(padIndex % 2 ? 0x11 : 0xec);

  const gfMul = (a, b) => {
    let product = 0;
    for (let i = 0; i < 8; i += 1) {
      if (b & 1) product ^= a;
      const high = a & 0x80;
      a = (a << 1) & 0xff;
      if (high) a ^= 0x1d;
      b >>= 1;
    }
    return product;
  };
  const generator = [1, 216, 194, 159, 111, 199, 94, 95, 113, 157, 193];
  const remainder = data.concat(Array(10).fill(0));
  data.forEach((_, dataIndex) => {
    const factor = remainder[dataIndex];
    generator.forEach((coefficient, generatorIndex) => {
      remainder[dataIndex + generatorIndex] ^= gfMul(coefficient, factor);
    });
  });
  const ecc = remainder.slice(-10);
  const codeBits = data.concat(ecc).flatMap((codeword) => Array.from({ length: 8 }, (_, index) => (codeword >> (7 - index)) & 1));

  let bitIndex = 0;
  let upward = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col -= 1;
    for (let step = 0; step < size; step += 1) {
      const row = upward ? size - 1 - step : step;
      for (let offset = 0; offset < 2; offset += 1) {
        const currentCol = col - offset;
        if (reserved[row][currentCol]) continue;
        const raw = codeBits[bitIndex] || 0;
        set(row, currentCol, Boolean(raw ^ ((row + currentCol) % 2 === 0)), false);
        bitIndex += 1;
      }
    }
    upward = !upward;
  }

  let format = 0 << 3;
  let bch = format << 10;
  for (let bit = 14; bit >= 10; bit -= 1) {
    if ((bch >> bit) & 1) bch ^= 0x537 << (bit - 10);
  }
  format = ((format << 10) | bch) ^ 0x5412;
  const formatBit = (index) => Boolean((format >> index) & 1);
  const firstFormat = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]];
  const secondFormat = [[20, 8], [19, 8], [18, 8], [17, 8], [16, 8], [15, 8], [14, 8], [8, 13], [8, 14], [8, 15], [8, 16], [8, 17], [8, 18], [8, 19], [8, 20]];
  firstFormat.forEach(([row, col], index) => set(row, col, formatBit(index)));
  secondFormat.forEach(([row, col], index) => set(row, col, formatBit(index)));

  return matrix;
}

function VoucherQr({ code, cafe }) {
  return (
    <div className="rounded-[8px] border border-[#e0cfb8] bg-white p-3 dark:border-white/10 dark:bg-neutral-950">
      <div className="grid aspect-square w-full grid-cols-[repeat(21,1fr)] gap-[2px] rounded-[6px] bg-white p-3">
        {qrCells(code).flatMap((row, rowIndex) =>
          row.map((filled, colIndex) => (
            <span key={`${rowIndex}-${colIndex}`} className={cn("aspect-square rounded-[1px]", filled ? "bg-neutral-950" : "bg-white")} />
          )),
        )}
      </div>
      <div className="mt-3 text-center text-xs font-semibold text-[#725d47] dark:text-[#cbb9a6]">{cafe} verification</div>
    </div>
  );
}

function ScratchVoucherCode({ code, enabled, revealed, onReveal }) {
  return (
    <button
      type="button"
      disabled={!enabled}
      onClick={onReveal}
      className={cn(
        "voucher-scratch mt-4 flex min-h-16 w-full items-center justify-center rounded-[8px] border border-[#e0cfb8] px-3 text-center font-mono text-lg font-semibold tracking-wide transition focus:outline-none focus:ring-2 focus:ring-[#8d623f]/30 dark:border-white/10",
        revealed ? "bg-[#f8f1e8] text-neutral-950 dark:bg-white/8 dark:text-white" : "text-[#4b2b16] shadow-inner dark:text-[#f5e8d8]",
        !enabled && "cursor-not-allowed opacity-60",
      )}
      aria-label={revealed ? `Voucher code ${code}` : "Tap to reveal voucher code"}
    >
      {enabled ? (revealed ? code : "Tap to reveal") : maskCode(code)}
    </button>
  );
}

function Button({ children, variant = "primary", className = "", ...props }) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-neutral-400/40 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-neutral-950 text-white shadow-sm hover:bg-neutral-800 dark:bg-white dark:text-neutral-950",
        variant === "secondary" && "border border-neutral-200 bg-white text-neutral-950 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white",
        variant === "ghost" && "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function Chip({ active, children, onClick, icon: Icon }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition",
        active
          ? "border-neutral-950 bg-neutral-950 text-white shadow-sm dark:border-white dark:bg-white dark:text-neutral-950"
          : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200",
      )}
    >
      {Icon ? <Icon size={15} /> : null}
      {children}
    </button>
  );
}

function TierSwitch({ tier, setTier, role }) {
  return (
    <div className="grid grid-cols-2 rounded-full border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-950">
      {["free", "premium"].map((level) => (
        <button
          key={level}
          onClick={() => setTier(level)}
          className={cn(
            "flex min-h-9 items-center justify-center gap-1 rounded-full px-2 py-2 text-[11px] font-semibold capitalize transition sm:px-3 sm:text-xs",
            tier === level ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "text-neutral-500 dark:text-neutral-300",
          )}
          title={level === "premium" ? `${role === "owner" ? "Owner" : "User"} premium is PHP ${premiumPrice(role)}/month` : "Free tier"}
        >
          {level === "premium" ? <Crown size={13} /> : null}
          <span>{level}</span>
        </button>
      ))}
    </div>
  );
}

function RoleTourRibbon({ role, roleOptions, switchRole, onStartTour, tourActive, compact = false }) {
  return (
    <div
      className={cn(
        "role-tour-ribbon flex items-center rounded-full border border-neutral-200 bg-white/92 p-1 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/92",
        compact ? "gap-1" : "gap-1.5",
      )}
    >
      <div className="grid grid-cols-2 rounded-full bg-neutral-100 p-0.5 dark:bg-white/8">
        {roleOptions.map(([id, label, Icon]) => (
          <button
            key={id}
            onClick={() => switchRole(id)}
            className={cn(
              "flex min-h-9 items-center justify-center gap-1 rounded-full text-xs font-semibold transition",
              compact ? "px-2.5" : "px-3.5",
              role === id ? "bg-neutral-950 text-white shadow-sm dark:bg-white dark:text-neutral-950" : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white",
            )}
          >
            <Icon size={compact ? 13 : 14} />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <button
        onClick={onStartTour}
        disabled={tourActive}
        className={cn(
          "app-tour-button relative isolate inline-flex min-h-9 items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#211a14] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#f5eadc] dark:text-[#15120f]",
          compact ? "px-3 text-xs" : "px-4 text-sm",
        )}
      >
        <Sparkles size={compact ? 13 : 15} />
        <span>App tour</span>
      </button>
    </div>
  );
}

function LocationSelect({ selectedLocation, setSelectedLocation, compact = false }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={cn("relative", compact ? "w-[8.75rem]" : "w-[13rem]")}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "flex min-h-10 w-full items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 text-sm font-semibold text-neutral-700 shadow-sm outline-none transition hover:border-neutral-400 focus:ring-2 focus:ring-neutral-400/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white",
          compact && "gap-1.5 px-2.5 text-xs",
        )}
        aria-label="Select feed location"
        aria-expanded={open}
      >
        <MapPin className="shrink-0 text-[#8d623f]" size={compact ? 14 : 16} />
        <span className="min-w-0 flex-1 truncate text-left">{selectedLocation}</span>
        <ChevronDown className={cn("shrink-0 text-neutral-400 transition", open && "rotate-180")} size={compact ? 14 : 16} />
      </button>
      {open ? (
        <div className={cn("absolute right-0 top-[calc(100%+0.5rem)] z-[70] w-64 overflow-hidden rounded-[12px] border border-neutral-200 bg-white p-1.5 shadow-soft dark:border-neutral-800 dark:bg-neutral-950", compact && "right-0 w-56")}>
          <div className="max-h-72 overflow-y-auto">
            {locationOptions.map((location) => {
              const selected = selectedLocation === location;
              return (
                <button
                  key={location}
                  type="button"
                  onClick={() => {
                    setSelectedLocation(location);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex min-h-10 w-full items-center gap-2 rounded-[8px] px-3 text-left text-sm font-semibold transition",
                    selected ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900",
                  )}
                >
                  <MapPin size={15} className={cn("shrink-0", selected ? "text-current" : "text-[#8d623f]")} />
                  <span className="min-w-0 flex-1 truncate">{location}</span>
                  {selected ? <Check size={15} className="shrink-0" /> : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Shell({ role, setRole, tab, setTab, selectedLocation, setSelectedLocation, tier, setTier, isLoggedIn, setLoginPrompt, onStartTour, tourActive, children }) {
  const tabs = role === "user" ? userTabs : ownerTabs;
  const roleOptions = [
    ["user", "User", UserRound],
    ["owner", "Owner", BriefcaseBusiness],
  ];
  const switchRole = (nextRole) => {
    setRole(nextRole);
    setTab(nextRole === "user" ? "home" : "dashboard");
  };

  return (
    <div className="safe-bottom min-h-screen bg-[#f6f6f3] text-neutral-950 transition dark:bg-neutral-950 dark:text-white md:pb-0">
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-[#f6f6f3] dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center justify-center border-b border-neutral-200/70 px-3 py-2 dark:border-neutral-800 md:hidden">
          <RoleTourRibbon role={role} roleOptions={roleOptions} switchRole={switchRole} onStartTour={onStartTour} tourActive={tourActive} compact />
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button onClick={() => setTab(role === "user" ? "home" : "dashboard")} className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 sm:size-10">
              <Coffee size={19} />
            </span>
            <span className="text-lg font-semibold tracking-tight sm:text-xl">Hopper.ph</span>
          </button>
          <nav className="hidden rounded-full border border-neutral-200 bg-white p-1 shadow-sm dark:border-neutral-800 dark:bg-neutral-950 md:flex">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
                  tab === id ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white",
                )}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <LocationSelect selectedLocation={selectedLocation} setSelectedLocation={setSelectedLocation} compact />
            <button
              onClick={() => setLoginPrompt({ role, redirect: tab })}
              className="grid size-10 place-items-center rounded-full border border-neutral-200 bg-white text-xs font-semibold text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
              title={isLoggedIn ? "Account" : "Login"}
            >
              <KeyRound size={17} />
            </button>
          </div>
          <div className="hidden items-center gap-2 md:flex md:w-auto md:min-w-0">
            <TierSwitch tier={tier} setTier={setTier} role={role} />
            <RoleTourRibbon role={role} roleOptions={roleOptions} switchRole={switchRole} onStartTour={onStartTour} tourActive={tourActive} />
            <LocationSelect selectedLocation={selectedLocation} setSelectedLocation={setSelectedLocation} />
            <button
              onClick={() => setLoginPrompt({ role, redirect: tab })}
              className="grid size-10 place-items-center rounded-full border border-neutral-200 bg-white text-xs font-semibold text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white sm:w-auto sm:px-3"
              title={isLoggedIn ? "Account" : "Login"}
            >
              <KeyRound className="sm:hidden" size={17} />
              <span className="hidden sm:inline">{isLoggedIn ? "Account" : "Login"}</span>
            </button>
          </div>
        </div>
      </header>
      {children}
      <nav className="bottom-nav-safe fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-[#f6f6f3] px-2 pt-2 shadow-[0_-12px_36px_-28px_rgba(0,0,0,.75)] dark:border-neutral-800 dark:bg-neutral-950 md:hidden">
        <div className="mx-auto grid max-w-md gap-1" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-semibold transition",
                tab === id ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "text-neutral-500 active:bg-neutral-100 dark:text-neutral-400 dark:active:bg-neutral-900",
              )}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function SearchBar({ value, setValue, placeholder = "Search cafes, areas, or vibes" }) {
  return (
    <div className="flex min-h-12 items-center gap-3 rounded-full border border-neutral-200 bg-white px-4 py-3 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
      <Search className="text-neutral-400" size={19} />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-neutral-400"
      />
    </div>
  );
}

function CafeCard({ cafe, saved, onSave, onOpen, density = "comfortable" }) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft dark:border-neutral-800 dark:bg-neutral-950",
        density === "compact" && "grid grid-cols-[112px_1fr] min-[380px]:grid-cols-[128px_1fr]",
      )}
    >
      <button onClick={() => onOpen(cafe)} className={cn("relative block w-full overflow-hidden", density === "compact" ? "h-full min-h-36" : "aspect-[4/3]")}>
        <img src={cafe.image} alt={cafe.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {smartBadges(cafe).map((badge) => (
            <span key={badge} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-950 shadow-sm">
              {badge}
            </span>
          ))}
        </div>
        {cafe.schedule?.status ? (
          <span className={cn("absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm", statusBadgeClass(cafe.schedule.status))}>
            {cafe.schedule.status}
          </span>
        ) : null}
      </button>
      <div className={cn("space-y-4 p-4", density === "compact" && "space-y-2 p-3 min-[380px]:space-y-3 min-[380px]:p-4")}>
        <div className="flex items-start justify-between gap-3">
          <button onClick={() => onOpen(cafe)} className="text-left">
            <h3 className={cn("font-semibold tracking-tight", density === "compact" ? "text-base min-[380px]:text-lg" : "text-lg")}>{cafe.name}</h3>
            <p className="text-sm font-medium text-[#7b6650] dark:text-[#cbb9a6]">{cafe.area}</p>
          </button>
          <button
            onClick={() => onSave(cafe.id)}
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-full border transition active:scale-90",
              saved ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950" : "border-neutral-200 bg-white text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300",
            )}
            aria-label={`Save ${cafe.name}`}
          >
            <Heart size={18} className={saved ? "fill-current" : ""} />
          </button>
        </div>
        <div className={cn("flex flex-wrap gap-2", density === "compact" && "hidden min-[380px]:flex")}>
          {cafe.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600 dark:bg-neutral-900 dark:text-neutral-200">
              {tag}
            </span>
          ))}
        </div>
        <div className="grid gap-2 text-xs font-medium text-neutral-600 dark:text-neutral-300 min-[380px]:text-sm">
          {readable(cafe).slice(0, density === "compact" ? 2 : 3).map((line) => (
            <div key={line} className="flex items-center gap-2">
              <Check size={15} className="text-neutral-400" />
              <span>{line}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function SkeletonCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="overflow-hidden rounded-[8px] border border-[#e3d4c0] bg-white dark:border-white/10 dark:bg-white/7">
          <div className="skeleton aspect-[4/3]" />
          <div className="space-y-3 p-4">
            <div className="skeleton h-5 w-2/3 rounded-full" />
            <div className="skeleton h-4 w-1/2 rounded-full" />
            <div className="skeleton h-9 w-full rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

function LoginModal({ prompt, onClose, onLogin }) {
  const [selectedRole, setSelectedRole] = useState(prompt?.role || "user");
  if (!prompt) return null;
  return (
    <div className="fixed inset-0 z-[80] grid place-items-end bg-[#211a14]/45 p-0 backdrop-blur-sm sm:place-items-center sm:p-4">
      <div className="w-full max-w-lg rounded-t-[18px] border border-[#e0cfb8] bg-[#fbf8f3] p-5 shadow-soft dark:border-white/10 dark:bg-[#17130f] sm:rounded-[12px] sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Login to Hopper.ph</h2>
            <p className="mt-2 text-sm leading-6 text-[#725d47] dark:text-[#cbb9a6]">This is a design-only login. Choose a role to preview the right flow.</p>
          </div>
          <button onClick={onClose} className="grid size-10 place-items-center rounded-full bg-[#efe4d3] dark:bg-white/10"><X size={18} /></button>
        </div>
        <div className="mb-4 grid grid-cols-2 gap-2 rounded-full border border-[#dfcfb9] bg-white/70 p-1 dark:border-white/10 dark:bg-white/7">
          {[
            ["user", "Common User", UserRound],
            ["owner", "Cafe Owner", BriefcaseBusiness],
          ].map(([id, label, Icon]) => (
            <button key={id} onClick={() => setSelectedRole(id)} className={cn("flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold", selectedRole === id ? "bg-[#211a14] text-white dark:bg-[#f5eadc] dark:text-[#15120f]" : "text-[#6d5b47] dark:text-[#d7c6b2]")}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
        <div className="grid gap-3">
          <input className="min-h-12 rounded-full border border-[#dfcfb9] bg-white px-4 outline-none dark:border-white/10 dark:bg-white/8" placeholder="Email or username" />
          <input className="min-h-12 rounded-full border border-[#dfcfb9] bg-white px-4 outline-none dark:border-white/10 dark:bg-white/8" placeholder="Password" type="password" />
          <Button onClick={() => onLogin(selectedRole, prompt.redirect)}><KeyRound size={18} /> Login manually</Button>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" onClick={() => onLogin(selectedRole, prompt.redirect)}>Google</Button>
            <Button variant="secondary" onClick={() => onLogin(selectedRole, prompt.redirect)}>Apple ID</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentGatewayModal({ prompt, onClose, onPaymentSuccess }) {
  const [method, setMethod] = useState("card");
  if (!prompt) return null;
  const planName = prompt.role === "owner" ? "Owner Premium" : "User Premium";
  const price = premiumPrice(prompt.role);

  return (
    <div className="fixed inset-0 z-[90] grid place-items-end bg-[#211a14]/50 p-0 backdrop-blur-sm sm:place-items-center sm:p-4">
      <div className="w-full max-w-xl rounded-t-[18px] border border-[#e0cfb8] bg-[#fbf8f3] p-5 shadow-soft dark:border-white/10 dark:bg-[#17130f] sm:rounded-[12px] sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#f0e4d4] px-3 py-1 text-xs font-semibold text-[#68452d] dark:bg-white/10 dark:text-[#f1dcc5]">
              <CreditCard size={14} /> Mock payment gateway
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">Upgrade to {planName}</h2>
            <p className="mt-2 text-sm leading-6 text-[#725d47] dark:text-[#cbb9a6]">Complete this design-only checkout to activate premium preview features.</p>
          </div>
          <button onClick={onClose} className="grid size-10 shrink-0 place-items-center rounded-full bg-[#efe4d3] dark:bg-white/10" aria-label="Close payment gateway"><X size={18} /></button>
        </div>

        <div className="mb-4 rounded-[8px] border border-[#dfcfb9] bg-white p-4 dark:border-white/10 dark:bg-white/7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-[#725d47] dark:text-[#cbb9a6]">Monthly subscription</div>
              <div className="mt-1 text-xl font-semibold">{planName}</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-semibold">PHP {price}</div>
              <div className="text-xs font-semibold text-[#725d47] dark:text-[#cbb9a6]">per month</div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["card", "Card", CreditCard],
            ["gcash", "GCash", Wallet],
            ["bank", "Bank", Building2],
          ].map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setMethod(id)}
              className={cn(
                "flex min-h-12 items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold transition",
                method === id ? "border-[#211a14] bg-[#211a14] text-white dark:border-white dark:bg-white dark:text-neutral-950" : "border-[#dfcfb9] bg-white text-[#6b5139] dark:border-white/10 dark:bg-white/7 dark:text-[#eadfce]",
              )}
            >
              <Icon size={17} /> {label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3">
          {method === "card" ? (
            <>
              <input className="min-h-12 rounded-full border border-[#dfcfb9] bg-white px-4 outline-none dark:border-white/10 dark:bg-white/8" placeholder="Card number 4242 4242 4242 4242" />
              <div className="grid gap-3 sm:grid-cols-2">
                <input className="min-h-12 rounded-full border border-[#dfcfb9] bg-white px-4 outline-none dark:border-white/10 dark:bg-white/8" placeholder="MM / YY" />
                <input className="min-h-12 rounded-full border border-[#dfcfb9] bg-white px-4 outline-none dark:border-white/10 dark:bg-white/8" placeholder="CVC" />
              </div>
            </>
          ) : (
            <div className="rounded-[8px] border border-dashed border-[#cdb89d] bg-white/70 p-5 text-center text-sm font-semibold text-[#725d47] dark:border-white/15 dark:bg-white/7 dark:text-[#cbb9a6]">
              Mock {method === "gcash" ? "GCash" : "bank transfer"} authorization screen
            </div>
          )}
          <Button onClick={() => onPaymentSuccess(prompt.role)}><Crown size={18} /> Pay PHP {price} and activate premium</Button>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
        </div>
      </div>
    </div>
  );
}

function LocationPrompt({ locationStatus, onAllow, onDecline }) {
  if (locationStatus === "allowed") return null;
  if (locationStatus === "declined") {
    return (
      <button onClick={onAllow} className="fixed bottom-24 left-3 z-[55] flex max-w-[230px] items-center gap-2 rounded-full border border-[#dfcfb9] bg-white/95 px-3 py-2 text-xs font-semibold text-[#5c412a] shadow-soft backdrop-blur dark:border-white/10 dark:bg-[#17130f]/95 dark:text-[#eadfce] md:bottom-5">
        <MapPin size={15} /> Turn on location for better nearby picks
      </button>
    );
  }
  return (
    <div className="fixed inset-x-3 bottom-24 z-[55] mx-auto max-w-md rounded-[12px] border border-[#dfcfb9] bg-white/95 p-4 shadow-soft backdrop-blur dark:border-white/10 dark:bg-[#17130f]/95 md:bottom-5">
      <div className="flex gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f0e4d4] text-[#734d31] dark:bg-white/10 dark:text-[#f1dcc5]"><MapPin size={18} /></div>
        <div>
          <div className="font-semibold">Allow location access?</div>
          <p className="mt-1 text-xs leading-5 text-[#725d47] dark:text-[#cbb9a6]">Use mock location to rank nearby cafes and unlock voucher proximity.</p>
          <div className="mt-3 flex gap-2">
            <button onClick={onAllow} className="rounded-full bg-[#211a14] px-4 py-2 text-xs font-semibold text-white dark:bg-[#f5eadc] dark:text-[#15120f]">Allow</button>
            <button onClick={onDecline} className="rounded-full px-4 py-2 text-xs font-semibold text-[#725d47] dark:text-[#cbb9a6]">Not now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LockedPanel({ title, copy, action = "Switch to premium", onUpgrade }) {
  return (
    <div className="rounded-[8px] border border-dashed border-[#cdb89d] bg-white/70 p-6 text-center dark:border-white/15 dark:bg-white/7">
      <Lock className="mx-auto mb-3 text-[#8d623f]" size={30} />
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#725d47] dark:text-[#cbb9a6]">{copy}</p>
      {onUpgrade ? <Button className="mt-5" onClick={onUpgrade}><Crown size={18} /> {action}</Button> : null}
    </div>
  );
}

function TourOverlay({ step, index, total, onCancel, phase }) {
  if (!step) return null;
  if (phase === "splash") {
    return (
      <div className="fixed inset-0 z-[95] grid place-items-center bg-[#211a14]/70 p-6 backdrop-blur-md">
        <div className="tour-pop w-full max-w-md rounded-[16px] border border-[#d9c5aa] bg-[#fffaf2] p-7 text-center text-[#211a14] shadow-soft dark:border-[#6d5c4b] dark:bg-[#18120d] dark:text-[#fff6ea]">
          <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-[#211a14] text-white shadow-sm dark:bg-[#f5eadc] dark:text-[#15120f]">
            {step.role === "owner" ? <BriefcaseBusiness size={22} /> : <UserRound size={22} />}
          </div>
          <div className="text-xs font-bold uppercase tracking-wide text-[#8d623f] dark:text-[#e4bb86]">{step.role === "owner" ? "Owner demo" : "Common user demo"}</div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">{step.role === "owner" ? "Cafe owner experience" : "Common user experience"}</h2>
          <p className="mx-auto mt-3 max-w-xs text-base font-medium leading-7 text-[#4f3a28] dark:text-[#f1dcc5]">The tour is preparing the right point of view before showing the next feature.</p>
        </div>
      </div>
    );
  }

  if (phase === "intro") {
    return (
      <div className="fixed inset-0 z-[95] grid place-items-center bg-[#211a14]/62 p-4 backdrop-blur-md">
        <div className="tour-pop w-full max-w-lg rounded-[16px] border border-[#d9c5aa] bg-[#fffaf2] p-5 text-[#211a14] shadow-soft dark:border-[#6d5c4b] dark:bg-[#18120d] dark:text-[#fff6ea] sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#ead9bf] px-3 py-1 text-xs font-semibold text-[#5b3923] dark:bg-[#2a2119] dark:text-[#f5d6ae]">
                <Sparkles size={14} /> App tour
              </div>
              <h2 className="text-2xl font-semibold tracking-tight">{step.title}</h2>
              <p className="mt-3 text-base font-medium leading-7 text-[#4f3a28] dark:text-[#f1dcc5]">{step.copy}</p>
            </div>
            <button onClick={onCancel} className="grid size-9 shrink-0 place-items-center rounded-full bg-[#ead9bf] text-[#5c412a] dark:bg-[#2a2119] dark:text-[#eadfce]" aria-label="Cancel tour">
              <X size={17} />
            </button>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#eadfce] dark:bg-[#2a2119]">
            <div className="tour-progress h-full rounded-full bg-[#211a14] dark:bg-[#f5eadc]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-x-3 top-[5.75rem] z-[95] mx-auto max-w-md md:top-20">
      <div className="tour-collapse pointer-events-auto rounded-full border border-[#dfcfb9] bg-white/92 p-2 shadow-soft backdrop-blur dark:border-white/10 dark:bg-[#17130f]/92">
        <div className="flex items-center gap-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-full bg-[#211a14] text-white dark:bg-[#f5eadc] dark:text-[#15120f]">
            <Sparkles size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{step.title}</div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#eadfce] dark:bg-white/10">
              <div className="h-full rounded-full bg-[#211a14] transition-all dark:bg-[#f5eadc]" style={{ width: `${((index + 1) / total) * 100}%` }} />
            </div>
          </div>
          <span className="shrink-0 text-xs font-semibold text-[#725d47] dark:text-[#cbb9a6]">{index + 1}/{total}</span>
          <button onClick={onCancel} className="grid size-8 shrink-0 place-items-center rounded-full bg-[#efe4d3] text-[#5c412a] dark:bg-white/10 dark:text-[#eadfce]" aria-label="Cancel tour">
            <X size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

function PremiumNudge({ role, onUpgrade, tourActive }) {
  const [collapsed, setCollapsed] = useState(true);
  if (tourActive) return null;
  const owner = role === "owner";
  const perks = owner
    ? ["Full profile controls", "20 gallery photos", "Voucher studio and featured slots"]
    : ["All map results", "Premium Coffee Journal", "Daily free vouchers"];

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className="fixed bottom-24 right-3 z-[56] grid size-12 place-items-center rounded-full border border-[#dfcfb9] bg-[#211a14] text-white shadow-soft transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-[#f5eadc] dark:text-[#15120f] md:bottom-5"
        aria-label="Show premium perks"
      >
        <Crown size={19} />
      </button>
    );
  }

  return (
    <div className="fixed inset-x-3 bottom-24 z-[56] mx-auto max-w-sm rounded-[14px] border border-[#dfcfb9] bg-white/95 p-4 shadow-soft backdrop-blur dark:border-white/10 dark:bg-[#17130f]/95 md:inset-x-auto md:bottom-5 md:right-5">
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-[#211a14] text-white dark:bg-[#f5eadc] dark:text-[#15120f]">
          <Crown size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold tracking-tight">{owner ? "Owner Premium" : "User Premium"}</h3>
              <p className="mt-1 text-xs leading-5 text-[#725d47] dark:text-[#cbb9a6]">Unlock more Hopper.ph features for PHP {premiumPrice(role)}/month.</p>
            </div>
            <button onClick={() => setCollapsed(true)} className="grid size-8 shrink-0 place-items-center rounded-full bg-[#efe4d3] text-[#5c412a] dark:bg-white/10 dark:text-[#eadfce]" aria-label="Collapse premium badge">
              <X size={15} />
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {perks.map((perk) => (
              <span key={perk} className="rounded-full bg-[#f0e4d4] px-2.5 py-1 text-[11px] font-semibold text-[#68452d] dark:bg-white/10 dark:text-[#f1dcc5]">{perk}</span>
            ))}
          </div>
          <button onClick={onUpgrade} className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-[#211a14] px-4 text-sm font-semibold text-white transition hover:bg-neutral-800 dark:bg-[#f5eadc] dark:text-[#15120f]">
            <Sparkles size={16} /> See subscription
          </button>
        </div>
      </div>
    </div>
  );
}

function Landing({ setTab, featured, cafesForLocation, saved, onSave, onOpen, requestOwnerTools }) {
  const [heroSearch, setHeroSearch] = useState("");
  const [searchPrompt, setSearchPrompt] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Quiet cafes");
  const categoryCards = [
    {
      title: "Quiet cafes",
      copy: "Focus-friendly corners for reading, reviews, and deep work.",
      icon: Coffee,
      cafeIds: [3, 6, 10],
      matches: (cafe) => cafe.noise === "Quiet" || cafe.tags.includes("Quiet") || cafe.tags.includes("Study-friendly"),
    },
    {
      title: "Work-friendly cafes",
      copy: "Strong WiFi, outlets, and tables that fit the laptop day.",
      icon: Wifi,
      cafeIds: [5, 8, 2],
      matches: (cafe) => cafe.wifi >= 4 || cafe.outlets || cafe.tags.includes("Laptop-friendly"),
    },
    {
      title: "Aesthetic cafes",
      copy: "Polished interiors for slow mornings and photo-worthy breaks.",
      icon: Sparkles,
      cafeIds: [9, 4, 7],
      matches: (cafe) => cafe.tags.includes("Aesthetic") || cafe.tags.includes("Minimal"),
    },
    {
      title: "Social cafes",
      copy: "Lively rooms for casual meetings and easy catch-ups.",
      icon: UserRound,
      cafeIds: [4, 7, 9],
      matches: (cafe) => cafe.tags.includes("Social") || cafe.intent.includes("social") || cafe.intent.includes("meet"),
    },
  ];
  const selectedCategoryCard = categoryCards.find((category) => category.title === selectedCategory) || categoryCards[0];
  const categoryCafePool = selectedCategoryCard.cafeIds
    .map((id) => cafeData.find((cafe) => cafe.id === id))
    .filter(Boolean);
  const locationScopedCategoryCafes = categoryCafePool.filter((cafe) => cafesForLocation.some((locationCafe) => locationCafe.id === cafe.id));
  const matchedLocationCafes = cafesForLocation.filter(selectedCategoryCard.matches);
  const categoryCafes = [
    ...(locationScopedCategoryCafes.length ? locationScopedCategoryCafes : categoryCafePool),
    ...matchedLocationCafes,
  ].filter((cafe, index, list) => list.findIndex((item) => item.id === cafe.id) === index).slice(0, 3);

  useEffect(() => {
    const prompts = ["Quiet cafes nearby", "Study spots in Makati", "Cafes with outlets", "Late-night coffee"];
    let promptIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId;

    const tick = () => {
      const current = prompts[promptIndex];
      setSearchPrompt(current.slice(0, charIndex));

      if (!deleting && charIndex < current.length) {
        charIndex += 1;
        timeoutId = setTimeout(tick, 95);
        return;
      }
      if (!deleting && charIndex === current.length) {
        deleting = true;
        timeoutId = setTimeout(tick, 1300);
        return;
      }
      if (deleting && charIndex > 0) {
        charIndex -= 1;
        timeoutId = setTimeout(tick, 45);
        return;
      }

      deleting = false;
      promptIndex = (promptIndex + 1) % prompts.length;
      charIndex = 0;
      timeoutId = setTimeout(tick, 350);
    };

    timeoutId = setTimeout(tick, 200);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <main>
      <section className="relative overflow-hidden bg-neutral-950">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1800&q=85" alt="Warm cafe interior" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/58 to-black/20" />
        </div>
        <div className="relative mx-auto grid min-h-[54svh] max-w-7xl content-center px-4 py-8 sm:min-h-[68vh] sm:px-6 sm:py-16">
          <div className="max-w-3xl text-white">
            <span className="mb-4 hidden items-center gap-2 rounded-full border border-white/20 bg-white/12 px-3 py-2 text-xs font-semibold backdrop-blur sm:mb-5 sm:inline-flex sm:px-4 sm:text-sm">
              <Sparkles size={16} />
              Cafe discovery for every kind of day
            </span>
            <h1 className="max-w-[18rem] text-[2rem] font-semibold leading-[1.08] tracking-tight min-[390px]:text-[2.25rem] sm:max-w-none sm:text-6xl">Find the right cafe for work, study, or the vibe.</h1>
            <p className="mt-5 hidden max-w-2xl text-base font-medium leading-7 text-[#f1dfcb] sm:mt-6 sm:block sm:text-lg sm:leading-8">
              Hopper.ph turns WiFi, noise, outlets, seating, and atmosphere into fast decisions for students, remote workers, and weekend plans.
            </p>
            <div className="mt-5 flex min-h-11 max-w-sm items-center gap-2 rounded-full bg-white px-3 text-neutral-950 shadow-sm sm:hidden">
              <Search size={16} className="shrink-0 text-neutral-400" />
              <input
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder={searchPrompt || "Search cafes"}
                className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-neutral-400"
              />
            </div>
            <div className="mt-7 hidden max-w-2xl rounded-2xl bg-white p-2 sm:mt-8 sm:block">
              <SearchBar value={heroSearch} setValue={setHeroSearch} placeholder={searchPrompt || "Search cafes"} />
            </div>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
              <Button onClick={() => setTab("discover")} className="min-h-10 px-4 py-2 text-xs sm:min-h-11 sm:px-5 sm:py-3 sm:text-sm">
                Explore Cafes <ArrowRight size={18} />
              </Button>
              <Button variant="secondary" onClick={requestOwnerTools} className="hidden sm:inline-flex">
                For Cafe Owners <Building2 size={18} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-5 pt-9 sm:px-6 sm:pb-7 sm:pt-12">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Featured cafes</h2>
          <button onClick={() => setTab("featured")} className="shrink-0 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white">
            View all
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((cafe) => (
            <CafeCard key={cafe.id} cafe={cafe} saved={saved.includes(cafe.id)} onSave={onSave} onOpen={onOpen} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 pt-4 sm:px-6 sm:pb-14 sm:pt-6">
        <div className="no-scrollbar -mx-4 grid auto-cols-[62%] grid-flow-col gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid-flow-row sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
          {categoryCards.map(({ title, copy, icon: Icon }) => (
            <button
              key={title}
              onClick={() => setSelectedCategory(title)}
              className={cn(
                "group min-h-28 rounded-[8px] border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-neutral-400 dark:bg-neutral-950",
                selectedCategory === title ? "border-neutral-950 ring-2 ring-neutral-950/10 dark:border-white dark:ring-white/15" : "border-neutral-200 dark:border-neutral-800",
              )}
            >
              <div className={cn(
                "mb-3 grid size-9 place-items-center rounded-full border transition",
                selectedCategory === title ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950" : "border-neutral-200 bg-neutral-50 text-[#8d623f] dark:border-neutral-800 dark:bg-neutral-900 dark:text-[#e4bb86]",
              )}>
                <Icon size={16} />
              </div>
              <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
              <p className="mt-1 text-xs leading-5 text-neutral-500 dark:text-neutral-400">{copy}</p>
            </button>
          ))}
        </div>
        <div className="mt-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{selectedCategory}</h2>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Cafes matched to the selected category.</p>
            </div>
            <Button variant="secondary" onClick={() => setTab("discover")}>View more</Button>
          </div>
          {categoryCafes.length ? (
            <div key={selectedCategory} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categoryCafes.map((cafe) => (
                <CafeCard key={cafe.id} cafe={cafe} saved={saved.includes(cafe.id)} onSave={onSave} onOpen={onOpen} />
              ))}
            </div>
          ) : (
            <div className="rounded-[8px] border border-dashed border-[#cdb89d] bg-white/65 p-6 text-sm font-semibold text-[#725d47] dark:border-white/15 dark:bg-white/7 dark:text-[#cbb9a6]">
              No matching cafes in this location yet.
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mx-auto grid max-w-7xl gap-7 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-3">
          {[
            ["Find cafes by vibe", "Pick study, work, meetings, or social energy first."],
            ["Filter what matters", "WiFi, noise, outlets, seating, and stay comfort are visible upfront."],
            ["Match your intent", "Cards translate raw details into plain decisions before you go."],
          ].map(([title, copy]) => (
            <div key={title}>
              <div className="mb-4 grid size-11 place-items-center rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
                <Zap size={19} />
              </div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-7 text-neutral-500 dark:text-neutral-400">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-16">
        <div className="grid gap-6 rounded-2xl bg-neutral-950 p-5 text-white shadow-soft dark:bg-white dark:text-neutral-950 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Own a cafe people should discover?</h2>
            <p className="mt-3 max-w-2xl text-neutral-300 dark:text-neutral-600">Claim your listing, show what your space is best for, and turn the right visitors into regulars.</p>
          </div>
          <Button onClick={requestOwnerTools} className="w-full dark:bg-[#211a14] dark:text-white sm:w-auto">
            Open owner tools <ArrowRight size={18} />
          </Button>
        </div>
      </section>

      <footer className="border-t border-neutral-200 px-4 py-8 text-sm font-medium text-neutral-500 dark:border-neutral-800 dark:text-neutral-400 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <span>Hopper.ph</span>
          <span>Discover better cafe days in Metro Manila.</span>
        </div>
      </footer>
    </main>
  );
}

function Discover({ filtered, saved, onSave, onOpen, filters, toggleFilter, resetFilters, query, setQuery, density, setDensity, loading, tier, setTier, selectedLocation }) {
  const densityOptions = [
    ["comfortable", Grid2X2, "Comfortable card view"],
    ["compact", List, "Compact list view"],
  ];
  return (
    <PageWrap title="Discover" copy={`Browse cafes personalized for ${selectedLocation}. Every card is tuned for quick decisions.`}>
      <div className="mb-5 flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <SearchBar value={query} setValue={setQuery} placeholder="Search cafes, neighborhoods, or tags" />
        </div>
        <div className="flex shrink-0 rounded-full border border-[#e1d2bf] bg-white/70 p-1 dark:border-white/10 dark:bg-white/7">
          {densityOptions.map(([mode, Icon, label]) => (
            <button
              key={mode}
              onClick={() => setDensity(mode)}
              className={cn(
                "grid size-10 place-items-center rounded-full transition",
                density === mode ? "bg-[#211a14] text-white dark:bg-[#f5eadc] dark:text-[#15120f]" : "text-[#6b5844] hover:bg-[#eadfce] dark:text-[#d5c2ad] dark:hover:bg-white/10",
              )}
              title={label}
              aria-label={label}
            >
              <Icon size={17} />
            </button>
          ))}
        </div>
      </div>
      <FilterRow filters={filters} toggleFilter={toggleFilter} resetFilters={resetFilters} tier={tier} setTier={setTier} />
      {loading ? <SkeletonCards /> : filtered.length ? (
        <div className={cn("grid gap-4", density === "compact" ? "lg:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3")}>
          {filtered.map((cafe) => (
            <CafeCard key={cafe.id} cafe={cafe} saved={saved.includes(cafe.id)} onSave={onSave} onOpen={onOpen} density={density} />
          ))}
        </div>
      ) : <EmptyState reset={resetFilters} />}
    </PageWrap>
  );
}

function FeaturedCafeList({ cafesToShow, saved, onSave, onOpen, setTab, selectedLocation }) {
  return (
    <PageWrap title="Featured cafes" copy={`Featured cafes for ${selectedLocation}, curated for quick discovery.`}>
      <div className="mb-5 flex justify-end">
        <Button variant="secondary" onClick={() => setTab("home")}>Back home</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cafesToShow.map((cafe) => (
          <CafeCard key={cafe.id} cafe={cafe} saved={saved.includes(cafe.id)} onSave={onSave} onOpen={onOpen} />
        ))}
      </div>
    </PageWrap>
  );
}

function FilterRow({ filters, toggleFilter, resetFilters, tier = "premium", setTier }) {
  const freeFilters = ["Quiet", "Strong WiFi", "Study-friendly", "With outlets"];
  return (
    <div className="no-scrollbar -mx-4 mb-5 flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
      <span className="mr-1 inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#6b5844] dark:text-[#d5c2ad]">
        <SlidersHorizontal size={16} />
        Filters
      </span>
      {filterOptions.map((filter) => (
        <Chip
          key={filter}
          active={filters.includes(filter)}
          onClick={() => (tier === "free" && !freeFilters.includes(filter) ? setTier?.("premium") : toggleFilter(filter))}
        >
          {tier === "free" && !freeFilters.includes(filter) ? <Lock size={13} /> : null}
          {filter}
        </Chip>
      ))}
      {filters.length ? (
        <button onClick={resetFilters} className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-[#865637] hover:bg-[#eadfce] dark:text-[#f1d8bd] dark:hover:bg-white/10">
          <X size={15} />
          Reset
        </button>
      ) : null}
    </div>
  );
}

function EmptyState({ reset }) {
  return (
    <div className="rounded-[8px] border border-dashed border-[#cdb89d] bg-white/65 p-6 text-center dark:border-white/15 dark:bg-white/7 sm:p-10">
      <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-[#f0e4d4] text-[#734d31] dark:bg-white/10 dark:text-[#f1dcc5]">
        <Search size={20} />
      </div>
      <h3 className="text-xl font-semibold">No cafes match that mix yet.</h3>
      <p className="mx-auto mt-2 max-w-md text-[#725d47] dark:text-[#cbb9a6]">Try starting with Quiet, Strong WiFi, or Aesthetic to widen the results.</p>
      <Button className="mt-5" onClick={reset}>Reset filters</Button>
    </div>
  );
}

function MapCafePreview({ cafe, saved, onSave, onOpen }) {
  return (
    <article className="rounded-[10px] border border-[#dfcfb9] bg-white p-3 shadow-soft dark:border-white/10 dark:bg-[#17130f]">
      <div className="flex gap-3">
        <button onClick={() => onOpen(cafe)} className="shrink-0 overflow-hidden rounded-[8px]" aria-label={`Open ${cafe.name}`}>
          <img src={cafe.image} alt="" className="size-20 object-cover" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <button onClick={() => onOpen(cafe)} className="min-w-0 text-left">
              <h3 className="truncate text-base font-semibold tracking-tight">{cafe.name}</h3>
              <p className="mt-0.5 truncate text-xs font-semibold text-[#725d47] dark:text-[#cbb9a6]">{cafe.area} - {cafe.distance}</p>
            </button>
            <button
              onClick={() => onSave(cafe.id)}
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border transition active:scale-90",
                saved ? "border-[#211a14] bg-[#211a14] text-white dark:border-white dark:bg-white dark:text-neutral-950" : "border-[#dfcfb9] bg-white text-[#725d47] dark:border-white/10 dark:bg-white/7 dark:text-[#eadfce]",
              )}
              aria-label={`Save ${cafe.name}`}
            >
              <Heart size={15} className={saved ? "fill-current" : ""} />
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", statusBadgeClass(cafe.schedule.status))}>{cafe.schedule.status}</span>
            {smartBadges(cafe).slice(0, 1).map((badge) => (
              <span key={badge} className="rounded-full bg-[#f0e4d4] px-2.5 py-1 text-[11px] font-semibold text-[#68452d] dark:bg-white/10 dark:text-[#f1dcc5]">{badge}</span>
            ))}
          </div>
          <button onClick={() => onOpen(cafe)} className="mt-2 text-xs font-bold text-[#8d623f] dark:text-[#e4bb86]">
            View details
          </button>
        </div>
      </div>
    </article>
  );
}

function MapPage({ cafesToShow, saved, onSave, onOpen, filters, toggleFilter, resetFilters, tier, setTier, selectedLocation }) {
  const [selected, setSelected] = useState(cafesToShow[0]?.id || cafeData[0].id);
  const [moved, setMoved] = useState(false);
  const [view, setView] = useState("map");
  const selectedCafe = cafeData.find((cafe) => cafe.id === selected) || cafeData[0];
  const visibleCafes = tier === "free" ? cafesToShow.slice(0, 4) : cafesToShow;

  return (
    <PageWrap title="Map" copy={`A focused map for ${selectedLocation}, without losing the discovery flow.`}>
      <div className="mb-5 grid gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex rounded-full border border-[#e1d2bf] bg-white/70 p-1 dark:border-white/10 dark:bg-white/7">
            <button onClick={() => setView("map")} className={cn("flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold", view === "map" ? "bg-[#211a14] text-white dark:bg-[#f5eadc] dark:text-[#15120f]" : "text-[#6b5844] dark:text-[#d5c2ad]")}><Map size={16} />Map</button>
            <button onClick={() => setView("list")} className={cn("flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold", view === "list" ? "bg-[#211a14] text-white dark:bg-[#f5eadc] dark:text-[#15120f]" : "text-[#6b5844] dark:text-[#d5c2ad]")}><List size={16} />List</button>
          </div>
        </div>
        <FilterRow filters={filters} toggleFilter={toggleFilter} resetFilters={resetFilters} tier={tier} setTier={setTier} />
      </div>
      {tier === "free" ? (
        <div className="mb-4 rounded-[8px] border border-[#dfcfb9] bg-white/75 p-4 text-sm font-semibold text-[#6b5139] dark:border-white/10 dark:bg-white/7 dark:text-[#eadfce]">
          Free map preview shows a limited set of cafes. Premium unlocks the full area and all filters.
        </div>
      ) : null}
      {view === "list" ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {visibleCafes.map((cafe) => <CafeCard key={cafe.id} cafe={cafe} saved={saved.includes(cafe.id)} onSave={onSave} onOpen={onOpen} density="compact" />)}
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
          <div
            onMouseDown={() => setMoved(true)}
            onTouchStart={() => setMoved(true)}
            className="relative h-[calc(100svh-260px)] min-h-[520px] overflow-hidden rounded-[8px] border border-[#dfcfb9] bg-[#e7d6bf] shadow-soft dark:border-white/10 dark:bg-[#25211d] sm:h-[620px]"
          >
            <div className="absolute inset-0 opacity-70 dark:opacity-35" style={{ backgroundImage: "linear-gradient(90deg, rgba(126,93,58,.22) 1px, transparent 1px), linear-gradient(rgba(126,93,58,.22) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
            <div className="absolute left-[4%] top-[28%] h-28 w-[92%] rotate-[-10deg] rounded-full border-[14px] border-[#c7ad8c]/70 dark:border-white/10 sm:left-[10%] sm:h-32 sm:w-[78%] sm:border-[18px]" />
            <div className="absolute bottom-[12%] left-[10%] h-24 w-[76%] rotate-[18deg] rounded-full border-[12px] border-[#c7ad8c]/60 dark:border-white/10 sm:left-[18%] sm:h-28 sm:w-[55%] sm:border-[16px]" />
            <div className="absolute right-3 top-3 z-10 rounded-full bg-white/85 px-3 py-2 text-xs font-semibold text-[#5c412a] shadow-sm dark:bg-[#1a1714]/85 dark:text-[#eadfce] sm:right-8 sm:top-8 sm:px-4 sm:text-sm">Metro Manila mock map</div>
            {moved ? (
              <button onClick={() => setMoved(false)} className="absolute left-1/2 top-4 z-40 min-h-11 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#211a14] px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 dark:bg-[#f5eadc] dark:text-[#15120f]">
                Search this area
              </button>
            ) : null}
            <button onClick={() => setMoved(true)} className="absolute bottom-[11.25rem] left-3 z-20 min-h-10 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-[#5c412a] shadow-sm dark:bg-[#1a1714]/90 dark:text-[#eadfce] sm:bottom-5 sm:left-5">Move map</button>
            <div className="absolute left-[47%] top-[41%] z-10 rounded-full bg-[#211a14] px-3 py-1 text-xs font-semibold text-white shadow-soft dark:bg-[#f4d7ac] dark:text-[#15120f]">4 cafes</div>
            {visibleCafes.map((cafe, index) => {
              const left = 15 + ((index * 17) % 68);
              const top = 22 + ((index * 23) % 58);
              const isSelected = selected === cafe.id;
              return (
                <button
                  key={cafe.id}
                  onMouseEnter={() => setSelected(cafe.id)}
                  onClick={() => setSelected(cafe.id)}
                  className={cn("absolute z-10 grid size-10 place-items-center rounded-full border-4 border-white bg-[#a45d32] text-white shadow-lg transition hover:scale-110 dark:border-[#25211d] dark:bg-[#e2b37d] dark:text-[#15120f] sm:size-11", isSelected && "pin-selected ring-4 ring-[#e3b270]/40")}
                  style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -100%)" }}
                  aria-label={`Select ${cafe.name}`}
                >
                  <Coffee size={18} />
                </button>
              );
            })}
            <div className="absolute inset-x-3 bottom-3 z-30 mx-auto max-w-[22rem] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[min(320px,calc(100%-40px))]">
              <MapCafePreview cafe={selectedCafe} saved={saved.includes(selectedCafe.id)} onSave={onSave} onOpen={onOpen} />
            </div>
          </div>
          <aside className="hidden space-y-4 lg:block">
            {visibleCafes.slice(0, 5).map((cafe) => (
              <button key={cafe.id} onClick={() => setSelected(cafe.id)} className={cn("w-full rounded-[8px] border p-3 text-left transition", selected === cafe.id ? "border-[#9d6842] bg-[#f3dfc3] dark:border-[#e4bb86] dark:bg-white/12" : "border-[#e0cfb8] bg-white/70 hover:border-[#a87951] dark:border-white/10 dark:bg-white/7")}>
                <div className="flex gap-3">
                  <img src={cafe.image} alt="" className="size-16 rounded-[8px] object-cover" />
                  <div>
                    <div className="font-semibold">{cafe.name}</div>
                    <div className="text-sm font-medium text-[#735d47] dark:text-[#cbb9a6]">{readable(cafe)[0]}</div>
                    <div className="mt-1 text-xs font-semibold text-[#8d623f] dark:text-[#e4bb86]">{smartBadges(cafe)[0]}</div>
                  </div>
                </div>
              </button>
            ))}
          </aside>
        </div>
      )}
    </PageWrap>
  );
}

function CoffeeJournal({ cafesForLocation, onSaved }) {
  const [selectedCafeId, setSelectedCafeId] = useState(cafesForLocation[0]?.id || cafeData[0].id);
  const [cafeSearch, setCafeSearch] = useState("");
  const [overlayStyle, setOverlayStyle] = useState("clean");
  const selectedCafe = cafesForLocation.find((cafe) => cafe.id === selectedCafeId) || cafeData.find((cafe) => cafe.id === selectedCafeId) || cafeData[0];
  const journalDate = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const journalCaption = selectedCafe.noise === "Quiet" ? "A quiet coffee pause." : selectedCafe.tags.includes("Social") ? "Coffee with good company." : "Coffee stop worth remembering.";
  const overlayOptions = [
    ["clean", "Clean", "Small bottom label"],
    ["stats", "Stats", "Compact side metrics"],
    ["stamp", "Stamp", "Tiny postcard mark"],
  ];
  const cafeSuggestions = cafesForLocation
    .filter((cafe) => {
      const query = cafeSearch.trim().toLowerCase();
      if (!query) return true;
      return [cafe.name, cafe.area, cafe.noise, cafe.stay, ...cafe.tags].join(" ").toLowerCase().includes(query);
    })
    .slice(0, 3);

  const drawRoundedRect = (ctx, x, y, width, height, radius) => {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  };

  const saveJournalPhoto = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1440;
    const ctx = canvas.getContext("2d");
    const bg = ctx.createLinearGradient(0, 0, 1080, 1440);
    bg.addColorStop(0, "#7a5438");
    bg.addColorStop(0.45, "#c99f6d");
    bg.addColorStop(1, "#201711");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1440);

    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#fff5e8";
    for (let i = 0; i < 18; i += 1) {
      ctx.beginPath();
      ctx.arc(140 + ((i * 191) % 860), 180 + ((i * 137) % 980), 56 + (i % 4) * 24, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = "#5c3c25";
    drawRoundedRect(ctx, 78, 86, 924, 1050, 54);
    ctx.fill();
    ctx.strokeStyle = "#f5d8b8";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.shadowColor = "rgba(0, 0, 0, .85)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = "#fffaf2";
    ctx.strokeStyle = "rgba(255, 250, 242, .86)";
    ctx.lineWidth = 3;
    if (overlayStyle === "stats") {
      drawRoundedRect(ctx, 650, 900, 300, 250, 32);
      ctx.stroke();
      ctx.font = "800 34px Inter, sans-serif";
      ctx.fillText(selectedCafe.name, 680, 965);
      ctx.font = "700 24px Inter, sans-serif";
      ctx.fillText(selectedCafe.area, 680, 1008);
      ctx.fillText(journalDate, 680, 1048);
      ctx.font = "600 24px Inter, sans-serif";
      ctx.fillText(journalCaption, 680, 1092);
      ctx.font = "800 20px Inter, sans-serif";
      ctx.fillText("Hopper.ph", 680, 1132);
    } else if (overlayStyle === "stamp") {
      drawRoundedRect(ctx, 110, 930, 360, 210, 30);
      ctx.stroke();
      ctx.font = "800 36px Inter, sans-serif";
      ctx.fillText(selectedCafe.name, 140, 995);
      ctx.font = "700 24px Inter, sans-serif";
      ctx.fillText(`${selectedCafe.area} / ${journalDate}`, 140, 1038);
      ctx.font = "600 23px Inter, sans-serif";
      ctx.fillText(journalCaption, 140, 1080);
      ctx.font = "800 20px Inter, sans-serif";
      ctx.fillText("Hopper.ph", 140, 1120);
    } else {
      drawRoundedRect(ctx, 110, 1080, 560, 170, 30);
      ctx.stroke();
      ctx.font = "800 40px Inter, sans-serif";
      ctx.fillText(selectedCafe.name, 140, 1144);
      ctx.font = "700 24px Inter, sans-serif";
      ctx.fillText(`${selectedCafe.area} - ${journalDate}`, 140, 1188);
      ctx.font = "600 24px Inter, sans-serif";
      ctx.fillText(journalCaption, 140, 1228);
    }
    ctx.shadowColor = "transparent";

    const link = document.createElement("a");
    link.download = `hopper-journal-${selectedCafe.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    onSaved?.();
  };

  return (
    <PageWrap title="Coffee Journal" copy="Capture a cafe photo, apply an aesthetic Hopper.ph overlay, and save the finished image to your device.">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="overflow-hidden rounded-[8px] border border-[#dfcfb9] bg-[#17130f] shadow-soft dark:border-white/10">
          <div className="relative mx-auto aspect-[3/4] max-h-[720px] min-h-[520px] w-full max-w-[540px] overflow-hidden bg-[#211a14]">
            <img src={selectedCafe.image} alt="" className="h-full w-full object-cover saturate-[1.05] transition duration-500" />
            <div className="absolute left-4 top-4 rounded-full bg-[#fffaf2] px-3 py-1.5 text-xs font-bold text-[#5c412a] shadow-sm">
              Journal preview
            </div>
            <div
              className={cn(
                "absolute rounded-[12px] border border-white/75 bg-transparent p-3 text-white",
                overlayStyle === "stats" && "bottom-28 right-5 w-44",
                overlayStyle === "stamp" && "bottom-24 left-5 w-48 rotate-[-2deg]",
                overlayStyle === "clean" && "bottom-6 left-5 w-[min(18rem,calc(100%-2.5rem))]",
              )}
              style={{ textShadow: "0 2px 14px rgba(0,0,0,.95), 0 1px 2px rgba(0,0,0,.9)" }}
            >
              <div className="min-w-0">
                <div className={cn("truncate font-extrabold tracking-tight", overlayStyle === "clean" ? "text-lg sm:text-xl" : "text-base")}>{selectedCafe.name}</div>
                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-bold sm:text-xs">
                  <span>{selectedCafe.area}</span>
                  <span>{journalDate}</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold leading-5">{journalCaption}</p>
                <div className="mt-2 inline-flex rounded-full border border-white/70 px-2 py-0.5 text-[10px] font-extrabold">Hopper.ph</div>
              </div>
            </div>
          </div>
        </section>

        <aside className="grid content-start gap-4">
          <section className="rounded-[8px] border border-[#dfcfb9] bg-white p-4 dark:border-white/10 dark:bg-white/7">
            <h3 className="font-semibold">Cafe profile</h3>
            <div className="mt-3 flex min-h-11 items-center gap-2 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-3 dark:border-white/10 dark:bg-white/8">
              <Search size={16} className="shrink-0 text-[#8d623f]" />
              <input
                value={cafeSearch}
                onChange={(event) => setCafeSearch(event.target.value)}
                placeholder="Search cafe or city"
                className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none placeholder:text-[#9d8872] dark:placeholder:text-[#9d8b78]"
              />
            </div>
            <div className="mt-3 grid gap-2">
              {cafeSuggestions.map((cafe) => (
                <button
                  key={cafe.id}
                  onClick={() => {
                    setSelectedCafeId(cafe.id);
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-[8px] border p-2 text-left transition",
                    selectedCafe.id === cafe.id ? "border-[#9d6842] bg-[#f3dfc3] dark:border-[#e4bb86] dark:bg-white/12" : "border-[#e0cfb8] bg-white/70 hover:border-[#a87951] dark:border-white/10 dark:bg-white/7",
                  )}
                >
                  <img src={cafe.image} alt="" className="size-12 rounded-[8px] object-cover" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{cafe.name}</span>
                    <span className="block truncate text-xs font-medium text-[#725d47] dark:text-[#cbb9a6]">{cafe.area} - {cafe.distance}</span>
                  </span>
                </button>
              ))}
              {!cafeSuggestions.length ? (
                <div className="rounded-[8px] border border-dashed border-[#cdb89d] p-3 text-sm font-semibold text-[#725d47] dark:border-white/15 dark:text-[#cbb9a6]">
                  No cafe suggestions found.
                </div>
              ) : null}
            </div>
          </section>

          <section className="rounded-[8px] border border-[#dfcfb9] bg-white p-4 dark:border-white/10 dark:bg-white/7">
            <h3 className="font-semibold">Overlay style</h3>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {overlayOptions.map(([id, label, copy]) => (
                <button
                  key={id}
                  onClick={() => setOverlayStyle(id)}
                  className={cn(
                    "rounded-[8px] border p-2 text-left transition",
                    overlayStyle === id ? "border-[#211a14] bg-[#211a14] text-white dark:border-white dark:bg-white dark:text-neutral-950" : "border-[#dfcfb9] bg-white text-[#6b5139] dark:border-white/10 dark:bg-white/7 dark:text-[#eadfce]",
                  )}
                >
                  <span className="block text-xs font-bold">{label}</span>
                  <span className={cn("mt-1 block text-[10px] leading-4", overlayStyle === id ? "text-white/75 dark:text-neutral-600" : "text-[#725d47] dark:text-[#cbb9a6]")}>{copy}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[8px] border border-[#dfcfb9] bg-white p-4 dark:border-white/10 dark:bg-white/7">
            <Button className="w-full">
              <Camera size={18} /> Capture photo
            </Button>
            <Button variant="secondary" onClick={saveJournalPhoto} className="mt-3 w-full">
              <Download size={18} /> Save photo to device
            </Button>
          </section>
        </aside>
      </div>
    </PageWrap>
  );
}

function MenuPresentation({ cafe, tier, setTier }) {
  if (tier === "free") {
    return <LockedPanel title="Menu is a premium preview" copy="Upgrade to view full menu details, best sellers, and price ranges before visiting." onUpgrade={() => setTier("premium")} />;
  }
  const grouped = cafe.menu.reduce((acc, item) => {
    acc[item.category] = [...(acc[item.category] || []), item];
    return acc;
  }, {});
  return (
    <div className="rounded-[8px] border border-[#e0cfb8] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/7">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">Menu</h3>
        <span className="rounded-full bg-[#f0e4d4] px-3 py-1 text-xs font-semibold text-[#64452d] dark:bg-white/10 dark:text-[#f1ddc5]">{cafe.priceTier}</span>
      </div>
      <div className="space-y-5">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category}>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#8d623f]">{category}</h4>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.name} className="rounded-[8px] bg-[#f8f1e8] p-4 dark:bg-white/8">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">{item.name}</span>
                        {item.bestSeller ? <span className="inline-flex items-center gap-1 rounded-full bg-[#f5c884] px-2 py-1 text-[11px] font-semibold text-[#4b2b16]"><Star size={12} className="fill-current" /> Best seller</span> : null}
                      </div>
                      <p className="mt-1 text-sm leading-6 text-[#735d47] dark:text-[#cbb9a6]">{item.description}</p>
                    </div>
                    <div className="shrink-0 font-semibold">PHP {item.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfilePage({ cafe, saved, onSave, setTab, loading, tier, setTier }) {
  if (loading) {
    return <PageWrap title="Cafe Profile" copy="Loading cafe details."><SkeletonCards /></PageWrap>;
  }
  return (
    <PageWrap title={cafe.name} copy={`${cafe.area} - ${cafe.stay}`}>
      <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          <img src={cafe.image} alt={cafe.name} className="h-64 w-full rounded-[8px] object-cover sm:col-span-2 sm:h-80" />
          {cafe.gallery.map((image) => <img key={image} src={image} alt="" className="h-36 w-full rounded-[8px] object-cover sm:h-44" />)}
        </div>
        <div className="space-y-5">
          <div className="rounded-[8px] border border-[#e0cfb8] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/7">
            <div className="flex flex-wrap gap-2">
              {cafe.tags.map((tag) => <span key={tag} className="rounded-full bg-[#f0e4d4] px-3 py-1 text-xs font-semibold text-[#64452d] dark:bg-white/10 dark:text-[#f1ddc5]">{tag}</span>)}
              {cafe.attributes?.map((tag) => <span key={tag} className="rounded-full bg-[#efe8dc] px-3 py-1 text-xs font-semibold text-[#64452d] dark:bg-white/10 dark:text-[#f1ddc5]">{tag}</span>)}
            </div>
            <div className="mt-5 grid gap-3">
              {readable(cafe).map((line) => (
                <div key={line} className="flex items-center gap-3 rounded-[8px] bg-[#f8f1e8] p-3 text-sm font-semibold text-[#5e4936] dark:bg-white/8 dark:text-[#eadfce]">
                  <Check size={17} className="text-[#8d623f]" />
                  {line}
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-3 min-[420px]:flex min-[420px]:flex-wrap">
              <Button onClick={() => onSave(cafe.id)} className="w-full min-[420px]:w-auto">{saved ? "Saved" : "Save"} <Heart size={18} className={saved ? "fill-current" : ""} /></Button>
              <Button variant="secondary" className="w-full min-[420px]:w-auto">Share <Share2 size={18} /></Button>
              <Button variant="ghost" onClick={() => setTab("discover")} className="w-full min-[420px]:w-auto">Back to Discover</Button>
            </div>
          </div>
          <MenuPresentation cafe={cafe} tier={tier} setTier={setTier} />
        </div>
      </div>
    </PageWrap>
  );
}

function SavedPage({ savedCafes, onSave, onOpen, resetFilters }) {
  return (
    <PageWrap title="Saved" copy="Your bookmarked cafes for future work sessions, review days, and catch-ups.">
      {savedCafes.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {savedCafes.map((cafe) => <CafeCard key={cafe.id} cafe={cafe} saved onSave={onSave} onOpen={onOpen} />)}
        </div>
      ) : (
        <div className="rounded-[8px] border border-dashed border-[#cdb89d] bg-white/65 p-10 text-center dark:border-white/15 dark:bg-white/7">
          <Bookmark className="mx-auto mb-4 text-[#8d623f]" size={34} />
          <h3 className="text-xl font-semibold">No saved cafes yet.</h3>
          <p className="mt-2 text-[#725d47] dark:text-[#cbb9a6]">Save a few places to compare where to study, work, or meet later.</p>
          <Button className="mt-5" onClick={resetFilters}>Browse cafes</Button>
        </div>
      )}
    </PageWrap>
  );
}

function OwnerDashboard() {
  return (
    <PageWrap title="Owner Dashboard" copy="Insight-style signals for shaping your listing around the visitors you want.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["Afternoon demand", "Most users visit your cafe between 1 PM and 5 PM.", "Lean into study promos and quiet table availability."],
          ["Student appeal", "Popular among students looking for dependable WiFi.", "Keep outlet details visible on your profile."],
          ["Atmosphere wins", "Quiet atmosphere drives saves this week.", "Feature calm corners in your media gallery."],
        ].map(([title, stat, tip]) => (
          <div key={title} className="rounded-[8px] border border-[#e0cfb8] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/7 sm:p-6">
            <div className="mb-5 grid size-11 place-items-center rounded-full bg-[#f0e4d4] text-[#734d31] dark:bg-white/10 dark:text-[#f1dcc5]"><Sparkles size={18} /></div>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mt-3 text-lg font-semibold text-[#5e4936] dark:text-[#eadfce]">{stat}</p>
            <p className="mt-3 text-sm leading-6 text-[#735d47] dark:text-[#cbb9a6]">{tip}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-[8px] border border-[#e0cfb8] bg-white p-5 dark:border-white/10 dark:bg-white/7 sm:p-6">
        <h3 className="text-xl font-semibold">Create a promo</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          <input className="min-h-12 min-w-0 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 py-3 outline-none dark:border-white/10 dark:bg-white/8" placeholder="Weekday study bundle" />
          <input className="min-h-12 min-w-0 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 py-3 outline-none dark:border-white/10 dark:bg-white/8" placeholder="Free size upgrade until 4 PM" />
          <Button className="w-full md:w-auto"><Plus size={18} /> Add promo</Button>
        </div>
      </div>
    </PageWrap>
  );
}

function OwnerRegister({ setTab }) {
  const attributeOptions = ["Quiet", "Strong WiFi", "With outlets", "Parking", "Late night", "Pet-friendly", "Outdoor seats", "Private nooks", "Group tables", "Accepts cards"];
  const [selectedAttributes, setSelectedAttributes] = useState(["Quiet", "Strong WiFi", "With outlets"]);
  const steps = [
    ["General cafe info", "Cafe name, address, contact number, and short description."],
    ["Attribute selection", "Choose vibe, WiFi, outlets, seating, parking, and schedule."],
    ["Upload images", "Add cover photo and atmosphere shots."],
    ["Create username and password", "Set owner access for future management."],
  ];
  return (
    <PageWrap title="Register your cafe" copy="A four-step mock onboarding flow for owners before they reach the full dashboard.">
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-3">
          {steps.map(([title], index) => (
            <div key={title} className="flex items-center gap-3 rounded-[8px] border border-[#e0cfb8] bg-white p-3 text-sm font-semibold dark:border-white/10 dark:bg-white/7">
              <span className="grid size-8 place-items-center rounded-full bg-[#211a14] text-white dark:bg-[#f5eadc] dark:text-[#15120f]">{index + 1}</span>
              {title}
            </div>
          ))}
        </aside>
        <div className="space-y-4">
          {steps.map(([title, copy], index) => (
            <section key={title} className="rounded-[8px] border border-[#e0cfb8] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/7">
              <h3 className="text-xl font-semibold">{index + 1}. {title}</h3>
              <p className="mt-1 text-sm text-[#725d47] dark:text-[#cbb9a6]">{copy}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {index === 0 ? ["Cafe name", "Address", "Contact number", "Short description"].map((field) => <input key={field} className="min-h-12 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 outline-none dark:border-white/10 dark:bg-white/8" placeholder={field} />) : null}
                {index === 1 ? (
                  <div className="col-span-full flex flex-wrap gap-2">
                    {attributeOptions.map((attribute) => {
                      const active = selectedAttributes.includes(attribute);
                      return (
                        <button
                          key={attribute}
                          type="button"
                          onClick={() => setSelectedAttributes((current) => current.includes(attribute) ? current.filter((item) => item !== attribute) : [...current, attribute])}
                          className={cn(
                            "inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition",
                            active ? "border-[#211a14] bg-[#211a14] text-white dark:border-white dark:bg-white dark:text-neutral-950" : "border-[#dfcfb9] bg-[#fbf8f3] text-[#6b5139] hover:border-[#9d6842] dark:border-white/10 dark:bg-white/8 dark:text-[#eadfce]",
                          )}
                        >
                          {active ? <Check size={13} /> : null}
                          {attribute}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
                {index === 2 ? (
                  <div className="col-span-full grid gap-3 sm:grid-cols-5">
                    {Array.from({ length: 5 }, (_, slot) => (
                      <button key={slot} type="button" className="grid aspect-square min-h-28 place-items-center rounded-[8px] border border-dashed border-[#b99b78] bg-[#fbf8f3] p-3 text-center text-xs font-semibold text-[#7d5133] transition hover:border-[#8d623f] dark:border-white/20 dark:bg-white/8 dark:text-[#eadfce]">
                        <span className="grid gap-2 place-items-center">
                          <ImagePlus size={22} />
                          Image {slot + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}
                {index === 3 ? ["Username", "Password"].map((field) => <input key={field} type={field === "Password" ? "password" : "text"} className="min-h-12 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 outline-none dark:border-white/10 dark:bg-white/8" placeholder={field} />) : null}
              </div>
            </section>
          ))}
          <Button onClick={() => setTab("dashboard")} className="w-full sm:w-auto"><BadgeCheck size={18} /> Complete mock registration</Button>
        </div>
      </div>
    </PageWrap>
  );
}

function OwnerProfile({ tier, setTier }) {
  const premiumOnly = tier === "free";
  return (
    <PageWrap title="Profile Management" copy="Free owners can edit core cafe info. Premium unlocks full profile control for PHP 999/month.">
      {premiumOnly ? <div className="mb-4 rounded-[8px] border border-[#dfcfb9] bg-white/75 p-4 text-sm font-semibold text-[#6b5139] dark:border-white/10 dark:bg-white/7 dark:text-[#eadfce]">Free tier: cafe name, description, WiFi, noise, and outlets are editable. Premium unlocks schedule, attributes, seating detail, media priority, and voucher tools.</div> : null}
      <div className="grid gap-4 lg:grid-cols-2">
        {[
          ["Cafe name", false],
          ["Description", false],
          ["WiFi", false],
          ["Noise", false],
          ["Outlets", false],
          ["Schedule", true],
          ["Attributes", true],
          ["Seating details", true],
        ].map(([label, locked]) => (
          <label key={label} className={cn("grid gap-2 text-sm font-semibold text-[#66523f] dark:text-[#d3c2ad]", locked && premiumOnly && "opacity-60")}>
            <span className="flex items-center gap-2">{label} {locked && premiumOnly ? <Lock size={14} /> : null}</span>
            <input disabled={locked && premiumOnly} defaultValue={label === "Cafe name" ? "Cafe Verde" : ""} placeholder={`Edit ${label.toLowerCase()}`} className="min-h-12 min-w-0 rounded-[8px] border border-[#dfcfb9] bg-white px-4 py-3 text-[#211a14] outline-none focus:border-[#9d6842] disabled:cursor-not-allowed dark:border-white/10 dark:bg-white/8 dark:text-white" />
          </label>
        ))}
      </div>
      {premiumOnly ? <Button className="mt-5" onClick={() => setTier("premium")}><Crown size={18} /> Upgrade to premium</Button> : null}
    </PageWrap>
  );
}

function OwnerMenu({ tier, setTier }) {
  const [items, setItems] = useState(cafeData[0].menu);
  const bestSellerCount = items.filter((item) => item.bestSeller).length;
  const toggleBestSeller = (name) => {
    setItems((current) => current.map((item) => {
      if (item.name !== name) return item;
      if (!item.bestSeller && bestSellerCount >= 5) return item;
      return { ...item, bestSeller: !item.bestSeller };
    }));
  };
  return (
    <PageWrap title="Menu Management" copy="Add menu items and tag up to five best sellers with a star. Full menu publishing is premium.">
      {tier === "free" ? <LockedPanel title="Menu control is limited on free" copy="Free owners can preview menu edits. Premium unlocks full menu publishing and best-seller highlighting." onUpgrade={() => setTier("premium")} /> : null}
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item.name} className="grid gap-3 rounded-[8px] border border-[#e0cfb8] bg-white p-4 dark:border-white/10 dark:bg-white/7 md:grid-cols-[1fr_1fr_120px_auto]">
            <input defaultValue={item.name} className="min-h-12 min-w-0 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 py-3 outline-none dark:border-white/10 dark:bg-white/8" />
            <input defaultValue={item.category} className="min-h-12 min-w-0 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 py-3 outline-none dark:border-white/10 dark:bg-white/8" />
            <input defaultValue={item.price} className="min-h-12 min-w-0 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 py-3 outline-none dark:border-white/10 dark:bg-white/8" />
            <button disabled={tier === "free"} onClick={() => toggleBestSeller(item.name)} className={cn("flex min-h-12 items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50", item.bestSeller ? "border-[#d89b4a] bg-[#f5c884] text-[#4b2b16]" : "border-[#dfcfb9] bg-[#fbf8f3] text-[#6b5139] dark:border-white/10 dark:bg-white/8 dark:text-[#eadfce]")}>
              <Star size={16} className={item.bestSeller ? "fill-current" : ""} /> Best seller
            </button>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold text-[#725d47] dark:text-[#cbb9a6]">{bestSellerCount}/5 best-seller slots used.</p>
      <Button className="mt-5 w-full sm:w-auto"><Plus size={18} /> Add item</Button>
    </PageWrap>
  );
}

function OwnerMedia({ tier, setTier }) {
  const galleryLimit = tier === "premium" ? 20 : 5;
  const starterImages = cafeData[0].gallery.concat(cafeData[0].image);
  const [galleryImages, setGalleryImages] = useState(starterImages);
  const uploadLocked = galleryImages.length >= galleryLimit;
  const addMockImage = () => {
    if (uploadLocked) return;
    const nextImage = cafeData[galleryImages.length % cafeData.length].image;
    const separator = nextImage.includes("?") ? "&" : "?";
    setGalleryImages((current) => [...current, `${nextImage}${separator}gallery=${current.length + 1}`]);
  };

  return (
    <PageWrap title="Media Management" copy="Mock upload states for profile images and atmosphere shots.">
      <section className="mb-5 rounded-[8px] border border-[#e0cfb8] bg-white p-5 dark:border-white/10 dark:bg-white/7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">Gallery photos</h3>
            <p className="mt-1 text-sm text-[#725d47] dark:text-[#cbb9a6]">
              {galleryImages.length}/{galleryLimit} photos used on the {tier} plan.
            </p>
          </div>
          {tier === "free" ? <Button variant="secondary" onClick={() => setTier("premium")}><Crown size={18} /> Upgrade for 20 photos</Button> : null}
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image, index) => (
          <div key={`${image}-${index}`} className="overflow-hidden rounded-[8px] border border-[#e0cfb8] bg-white dark:border-white/10 dark:bg-white/7">
            <img src={image} alt="" className="aspect-[4/3] w-full object-cover" />
            <div className="flex items-center justify-between p-4 text-sm font-semibold">
              <span>Gallery image {index + 1}</span>
              <Upload size={17} />
            </div>
          </div>
        ))}
        <button
          disabled={uploadLocked}
          onClick={addMockImage}
          className="grid min-h-56 place-items-center rounded-[8px] border border-dashed border-[#b99b78] bg-white/60 p-6 text-center font-semibold text-[#7d5133] transition hover:border-[#7d5133] hover:bg-white disabled:cursor-not-allowed disabled:opacity-55 dark:border-white/20 dark:bg-white/7 dark:text-[#f1dcc5] dark:hover:bg-white/10 sm:min-h-64"
        >
          <span>
            <ImagePlus className="mx-auto mb-3" />
            {uploadLocked ? `${tier === "premium" ? "20" : "5"} photo limit reached` : "Upload new image"}
          </span>
        </button>
      </div>
    </PageWrap>
  );
}

function OwnerPromotions({ tier, setTier }) {
  return (
    <PageWrap title="Featured Slot" copy="Promote your cafe in discovery placements. Featured slot costs PHP 299 for one week.">
      {tier === "free" ? <LockedPanel title="Featured slots require owner premium" copy="Upgrade to premium for full promotion controls, then buy a one-week featured slot for PHP 299." onUpgrade={() => setTier("premium")} /> : null}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="rounded-[8px] border border-[#e0cfb8] bg-white p-5 dark:border-white/10 dark:bg-white/7">
          <h3 className="text-xl font-semibold">Featured placement</h3>
          <p className="mt-2 text-sm leading-6 text-[#725d47] dark:text-[#cbb9a6]">Appear above regular listings in Discover and landing page featured shelves for seven days.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <input disabled={tier === "free"} className="min-h-12 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 outline-none disabled:opacity-50 dark:border-white/10 dark:bg-white/8" placeholder="Campaign name" />
            <input disabled={tier === "free"} className="min-h-12 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 outline-none disabled:opacity-50 dark:border-white/10 dark:bg-white/8" placeholder="Start date" />
          </div>
          <Button disabled={tier === "free"} className="mt-5 w-full sm:w-auto"><CreditCard size={18} /> Buy featured slot</Button>
        </div>
        <div className="rounded-[8px] bg-[#211a14] p-5 text-white dark:bg-[#efe1cf] dark:text-[#15120f]">
          <div className="text-sm font-semibold opacity-80">One-week slot</div>
          <div className="mt-2 text-4xl font-semibold">PHP 299</div>
          <p className="mt-3 text-sm leading-6 opacity-80">Best for new menu launches, exam week study bundles, and weekend promos.</p>
        </div>
      </div>
    </PageWrap>
  );
}

function OwnerVoucherModule({ tier, setTier }) {
  const [validationCode, setValidationCode] = useState("");
  const [validatedCode, setValidatedCode] = useState("");
  const valid = ownerVouchers.some((voucher) => voucher.code.toLowerCase() === validationCode.trim().toLowerCase());
  const showValidated = validatedCode && valid;
  return (
    <PageWrap title="Voucher Studio" copy="Generate mock vouchers, set quantity and amount, then validate promo codes presented in store.">
      {tier === "free" ? <LockedPanel title="Voucher generation is premium" copy="Owner premium unlocks voucher creation, validation, and distribution controls." onUpgrade={() => setTier("premium")} /> : null}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="rounded-[8px] border border-[#e0cfb8] bg-white p-5 dark:border-white/10 dark:bg-white/7">
          <h3 className="text-xl font-semibold">Generate vouchers</h3>
          <div className="mt-4 grid gap-3">
            <input disabled={tier === "free"} className="min-h-12 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 outline-none disabled:opacity-50 dark:border-white/10 dark:bg-white/8" placeholder="Amount, e.g. PHP 80 off" />
            <input disabled={tier === "free"} className="min-h-12 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 outline-none disabled:opacity-50 dark:border-white/10 dark:bg-white/8" placeholder="Quantity, e.g. 50" />
            <input disabled={tier === "free"} className="min-h-12 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 outline-none disabled:opacity-50 dark:border-white/10 dark:bg-white/8" placeholder="Expiration date" />
            <Button disabled={tier === "free"}><Gift size={18} /> Generate mock vouchers</Button>
          </div>
        </section>
        <section className="rounded-[8px] border border-[#e0cfb8] bg-white p-5 dark:border-white/10 dark:bg-white/7">
          <h3 className="text-xl font-semibold">Validate promo code</h3>
          <div className="mt-4 flex gap-2">
            <input value={validationCode} onChange={(e) => setValidationCode(e.target.value)} disabled={tier === "free"} className="min-h-12 min-w-0 flex-1 rounded-full border border-[#dfcfb9] bg-[#fbf8f3] px-4 outline-none disabled:opacity-50 dark:border-white/10 dark:bg-white/8" placeholder="Enter code" />
            <Button disabled={tier === "free"} onClick={() => setValidatedCode(validationCode)}>Validate</Button>
          </div>
          {validatedCode ? <div className={cn("mt-4 rounded-[8px] p-3 text-sm font-semibold", valid ? "bg-green-100 text-green-800" : "bg-[#f3dfc3] text-[#6b3a1f]")}>{valid ? `Valid voucher: ${validatedCode.toUpperCase()}. Apply discount in store.` : "No matching voucher found."}</div> : null}
        </section>
      </div>
      <div className="mt-4 grid gap-3">
        {ownerVouchers.map((voucher) => (
          <div key={voucher.code} className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#e0cfb8] bg-white p-4 dark:border-white/10 dark:bg-white/7">
            <div>
              <div className="font-semibold">{voucher.amount} · {showValidated && validatedCode.toLowerCase() === voucher.code.toLowerCase() ? voucher.code : maskCode(voucher.code)}</div>
              <div className="text-sm text-[#725d47] dark:text-[#cbb9a6]">{voucher.claimed}/{voucher.quantity} claimed · {voucher.redeemed} redeemed · {voucher.expired} expired · Expires {voucher.expires}</div>
            </div>
            <Ticket className="text-[#8d623f]" />
          </div>
        ))}
      </div>
      <VoucherHistory title="Owner voucher history" redeemed={ownerVoucherHistory.redeemed} expired={ownerVoucherHistory.expired} />
    </PageWrap>
  );
}

function VoucherHistory({ title, redeemed, expired }) {
  return (
    <section className="mt-6 rounded-[8px] border border-[#e0cfb8] bg-white p-5 dark:border-white/10 dark:bg-white/7">
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {[
          ["Redemption history", redeemed, "Redeemed"],
          ["Expiration history", expired, "Expired"],
        ].map(([label, items, status]) => (
          <div key={label}>
            <h4 className="mb-2 text-sm font-semibold text-neutral-500 dark:text-neutral-400">{label}</h4>
            <div className="space-y-2">
              {items.map((item) => (
                <div key={`${item.code}-${item.date}`} className="rounded-[8px] bg-[#f8f1e8] p-3 dark:bg-white/8">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold">{item.amount}</div>
                      <div className="text-xs text-[#725d47] dark:text-[#cbb9a6]">{item.cafe || item.user} · {item.date}</div>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-600 dark:bg-neutral-950 dark:text-neutral-300">{status}</span>
                  </div>
                  <div className="mt-2 font-mono text-sm font-semibold tracking-wide text-neutral-500">{maskCode(item.code)}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function UserVouchers({ tier, setTier, locationStatus, onAllowLocation }) {
  const [claimedVoucher, setClaimedVoucher] = useState(null);
  const [revealedCodes, setRevealedCodes] = useState({});
  const [qrCode, setQrCode] = useState(null);
  if (tier === "free") {
    return <PageWrap title="Vouchers" copy="Premium users can redeem random nearby vouchers distributed daily."><LockedPanel title="Vouchers are premium-only" copy="Upgrade to premium to redeem location-based vouchers and promo codes." onUpgrade={() => setTier("premium")} /></PageWrap>;
  }
  if (locationStatus !== "allowed") {
    return <PageWrap title="Vouchers" copy="Turn on location to receive random nearby vouchers."><LockedPanel title="Location required for voucher matching" copy="Premium voucher drops are based on your vicinity, so location must be enabled before redeeming." action="Allow location" onUpgrade={onAllowLocation} /></PageWrap>;
  }
  return (
    <PageWrap title="Vouchers" copy="Claim one daily voucher based on your mock vicinity. Tap the masked voucher like a scratch card when you are ready to redeem.">
      <section className="mb-5 rounded-[8px] border border-[#e0cfb8] bg-white p-5 dark:border-white/10 dark:bg-white/7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">Daily voucher claim</h3>
            <p className="mt-1 text-sm text-[#725d47] dark:text-[#cbb9a6]">The system randomly awards one available owner-generated voucher per day.</p>
          </div>
          <Button disabled={!!claimedVoucher} onClick={() => setClaimedVoucher(userVouchers[Math.floor(Math.random() * userVouchers.length)])}>
            <Gift size={18} /> {claimedVoucher ? "Claimed today" : "Claim daily voucher"}
          </Button>
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {userVouchers.map((voucher) => {
          const isClaimed = claimedVoucher?.code === voucher.code;
          const isRevealed = !!revealedCodes[voucher.code];
          const qrVisible = qrCode === voucher.code;
          return (
            <div key={voucher.code} className="rounded-[8px] border border-[#e0cfb8] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/7">
              <div className="mb-4 flex items-center justify-between">
                <Gift className="text-[#8d623f]" />
                <span className="rounded-full bg-[#f5c884] px-3 py-1 text-xs font-semibold text-[#4b2b16]">{isClaimed ? "Claimed" : voucher.expires}</span>
              </div>
              <h3 className="text-xl font-semibold">{voucher.amount}</h3>
              <p className="mt-1 text-sm text-[#725d47] dark:text-[#cbb9a6]">{voucher.cafe} · {voucher.distance}</p>
              <ScratchVoucherCode
                code={voucher.code}
                enabled={isClaimed}
                revealed={isRevealed}
                onReveal={() => setRevealedCodes((current) => ({ ...current, [voucher.code]: true }))}
              />
              <Button
                variant="secondary"
                disabled={!isClaimed}
                onClick={() => setQrCode(qrVisible ? null : voucher.code)}
                className="mt-3 w-full"
              >
                <QrCode size={18} /> {qrVisible ? "Hide QR code" : "Show QR code"}
              </Button>
              {qrVisible ? <div className="mt-3"><VoucherQr code={voucher.code} cafe={voucher.cafe} /></div> : null}
            </div>
          );
        })}
      </div>
      <VoucherHistory title="Your voucher history" redeemed={userVoucherHistory.redeemed} expired={userVoucherHistory.expired} />
    </PageWrap>
  );
}

function LoginRequiredPage({ role, onLogin }) {
  return (
    <PageWrap title="Login required" copy={role === "owner" ? "Owner tools and business registration are available after login." : "Login to continue."}>
      <LockedPanel title="Continue with an account" copy="Choose manual login, Google, or Apple ID in the mock login prompt to preview this role." action="Open login" onUpgrade={onLogin} />
    </PageWrap>
  );
}

function PageWrap({ title, copy, children }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500 dark:text-neutral-400 sm:mt-3 sm:text-base">{copy}</p>
      </div>
      {children}
    </main>
  );
}

export default function App() {
  const [role, setRole] = useState("user");
  const [tab, setTab] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginPrompt, setLoginPrompt] = useState(null);
  const [paymentPrompt, setPaymentPrompt] = useState(null);
  const [locationStatus, setLocationStatus] = useState("unset");
  const [selectedLocation, setSelectedLocation] = useState("My Vicinity");
  const [tiers, setTiers] = useState({ user: "free", owner: "free" });
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState([]);
  const [saved, setSaved] = useState([1, 6]);
  const [selectedCafe, setSelectedCafe] = useState(null);
  const [toast, setToast] = useState("");
  const [density, setDensity] = useState("comfortable");
  const [loading, setLoading] = useState(true);
  const [tourStepIndex, setTourStepIndex] = useState(null);
  const [tourPhase, setTourPhase] = useState("intro");
  const tier = tiers[role];
  const tourActive = tourStepIndex !== null;
  const setTier = (nextTier) => {
    if (tiers[role] === "free" && nextTier === "premium") {
      setPaymentPrompt({ role });
      return;
    }
    setTiers((current) => ({ ...current, [role]: nextTier }));
  };

  useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(id);
  }, [query, filters, tab, selectedCafe, selectedLocation]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (!tourActive) return undefined;
    const step = tourSteps[tourStepIndex];
    const previous = tourStepIndex > 0 ? tourSteps[tourStepIndex - 1] : null;
    const roleSegmentStart = !previous || previous.role !== step.role;
    const splashDuration = roleSegmentStart ? 2000 : 0;
    const introDuration = 4000;
    const actingDuration = 2600;
    let cancelled = false;

    setTourPhase(roleSegmentStart ? "splash" : "intro");
    setLoginPrompt(null);
    setPaymentPrompt(null);

    const timers = [
      setTimeout(() => {
        if (cancelled) return;
        setTourPhase("intro");
      }, splashDuration),
      setTimeout(() => {
        if (cancelled) return;
        setTourPhase("acting");
        setRole(step.role);
        setTab(step.tab);
        setSelectedCafe(null);
        setIsLoggedIn(true);
        setLocationStatus("allowed");
        setSelectedLocation("All Locations");
        setTiers({ user: "premium", owner: "premium" });
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, splashDuration + introDuration),
      setTimeout(() => {
        if (cancelled) return;
        if (["discover", "map", "journal", "media", "vouchers"].includes(step.tab)) {
          window.scrollTo({ top: 220, behavior: "smooth" });
        }
      }, splashDuration + introDuration + 650),
      setTimeout(() => {
        if (cancelled) return;
        setTourStepIndex((current) => {
          if (current === null) return null;
          if (current >= tourSteps.length - 1) {
            setToast("Tour complete");
            return null;
          }
          return current + 1;
        });
      }, splashDuration + introDuration + actingDuration),
    ];

    return () => {
      cancelled = true;
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [tourActive, tourStepIndex]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cafeData.filter((cafe) => {
      const textMatch = !q || [cafe.name, cafe.area, ...cafe.tags, ...(cafe.attributes || []), cafe.noise].join(" ").toLowerCase().includes(q);
      const locationMatch = locationMatchesCafe(cafe, selectedLocation);
      const filterMatch = filters.every((filter) => {
        if (filter === "With outlets") return cafe.outlets;
        if (filter === "Quiet") return cafe.noise === "Quiet";
        return cafe.tags.includes(filter) || cafe.attributes?.includes(filter);
      });
      return textMatch && locationMatch && filterMatch;
    });
  }, [query, filters, selectedLocation]);
  const locationScopedCafes = useMemo(() => cafeData.filter((cafe) => locationMatchesCafe(cafe, selectedLocation)), [selectedLocation]);

  const toggleFilter = (filter) => setFilters((current) => current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter]);
  const resetFilters = () => {
    setFilters([]);
    setQuery("");
    if (tab === "saved") setTab("discover");
  };
  const onSave = (id) => {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    setToast("Saved for later ☕");
  };
  const onOpen = (cafe) => {
    setSelectedCafe(cafe);
    setTab("cafe");
  };
  const requestOwnerTools = () => {
    setRole("owner");
    if (!isLoggedIn) {
      setLoginPrompt({ role: "owner", redirect: "register" });
      return;
    }
    setTab("register");
  };
  const handleLogin = (nextRole, redirect) => {
    setIsLoggedIn(true);
    setRole(nextRole);
    setTab(redirect || (nextRole === "owner" ? "dashboard" : "home"));
    setLoginPrompt(null);
    if (locationStatus === "unset") setLocationStatus("prompt");
  };
  const handleRoleChange = (nextRole) => {
    setRole(nextRole);
    setTab(nextRole === "user" ? "home" : "dashboard");
  };
  const handlePaymentSuccess = (paidRole) => {
    setTiers((current) => ({ ...current, [paidRole]: "premium" }));
    setPaymentPrompt(null);
    setToast(`${paidRole === "owner" ? "Owner" : "User"} premium activated`);
  };
  const startTour = () => {
    setQuery("");
    setFilters([]);
    setDensity("comfortable");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTourStepIndex(0);
  };
  const cancelTour = () => {
    setTourStepIndex(null);
    setTourPhase("intro");
    setToast("Tour cancelled");
  };

  const content = role === "owner" ? (
    !isLoggedIn ? <LoginRequiredPage role="owner" onLogin={() => setLoginPrompt({ role: "owner", redirect: "dashboard" })} /> :
    tab === "register" ? <OwnerRegister setTab={setTab} /> :
    tab === "profile" ? <OwnerProfile tier={tier} setTier={setTier} /> :
    tab === "menu" ? <OwnerMenu tier={tier} setTier={setTier} /> :
    tab === "media" ? <OwnerMedia tier={tier} setTier={setTier} /> :
    tab === "promo" ? <OwnerPromotions tier={tier} setTier={setTier} /> :
    tab === "vouchers" ? <OwnerVoucherModule tier={tier} setTier={setTier} /> :
    <OwnerDashboard />
  ) : tab === "discover" ? (
    <Discover filtered={filtered} saved={saved} onSave={onSave} onOpen={onOpen} filters={filters} toggleFilter={toggleFilter} resetFilters={resetFilters} query={query} setQuery={setQuery} density={density} setDensity={setDensity} loading={loading} tier={tier} setTier={setTier} selectedLocation={selectedLocation} />
  ) : tab === "featured" ? (
    <FeaturedCafeList cafesToShow={(locationScopedCafes.length ? locationScopedCafes : cafeData)} saved={saved} onSave={onSave} onOpen={onOpen} setTab={setTab} selectedLocation={selectedLocation} />
  ) : tab === "map" ? (
    <MapPage cafesToShow={filtered.length ? filtered : locationScopedCafes} saved={saved} onSave={onSave} onOpen={onOpen} filters={filters} toggleFilter={toggleFilter} resetFilters={resetFilters} tier={tier} setTier={setTier} selectedLocation={selectedLocation} />
  ) : tab === "journal" ? (
    tier === "free" ? (
      <PageWrap title="Coffee Journal" copy="Premium users can capture cafe moments with Hopper.ph journal overlays.">
        <LockedPanel title="Coffee Journal is premium-only" copy="Upgrade to User Premium to unlock coffee journal capture, overlay styles, saved photo exports, and daily free vouchers." onUpgrade={() => setTier("premium")} />
      </PageWrap>
    ) : (
      <CoffeeJournal cafesForLocation={locationScopedCafes.length ? locationScopedCafes : cafeData} onSaved={() => setToast("Journal photo saved")} />
    )
  ) : tab === "saved" ? (
    <SavedPage savedCafes={cafeData.filter((cafe) => saved.includes(cafe.id))} onSave={onSave} onOpen={onOpen} resetFilters={resetFilters} />
  ) : tab === "vouchers" ? (
    <UserVouchers tier={tier} setTier={setTier} locationStatus={locationStatus} onAllowLocation={() => setLocationStatus("allowed")} />
  ) : tab === "cafe" && selectedCafe ? (
    <ProfilePage cafe={selectedCafe} saved={saved.includes(selectedCafe.id)} onSave={onSave} setTab={setTab} loading={loading} tier={tier} setTier={setTier} />
  ) : (
    <Landing setTab={(next) => {
      if (next === "dashboard") {
        requestOwnerTools();
      } else {
        setTab(next);
      }
    }} featured={(locationScopedCafes.length ? locationScopedCafes : cafeData).slice(0, 3)} cafesForLocation={locationScopedCafes.length ? locationScopedCafes : cafeData} saved={saved} onSave={onSave} onOpen={onOpen} requestOwnerTools={requestOwnerTools} />
  );

  return (
    <Shell role={role} setRole={handleRoleChange} tab={tab} setTab={setTab} selectedLocation={selectedLocation} setSelectedLocation={setSelectedLocation} tier={tier} setTier={setTier} isLoggedIn={isLoggedIn} setLoginPrompt={setLoginPrompt} onStartTour={startTour} tourActive={tourActive}>
      {content}
      <LoginModal prompt={loginPrompt} onClose={() => setLoginPrompt(null)} onLogin={handleLogin} />
      <PaymentGatewayModal prompt={paymentPrompt} onClose={() => setPaymentPrompt(null)} onPaymentSuccess={handlePaymentSuccess} />
      <TourOverlay step={tourActive ? tourSteps[tourStepIndex] : null} index={tourStepIndex || 0} total={tourSteps.length} onCancel={cancelTour} phase={tourPhase} />
      {isLoggedIn ? <LocationPrompt locationStatus={locationStatus} onAllow={() => setLocationStatus("allowed")} onDecline={() => setLocationStatus("declined")} /> : null}
      {tier === "free" ? <PremiumNudge role={role} onUpgrade={() => setPaymentPrompt({ role })} tourActive={tourActive} /> : null}
      {toast ? (
        <div className="toast-enter fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 whitespace-nowrap rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white shadow-soft dark:bg-white dark:text-neutral-950 md:bottom-5">
          {toast}
        </div>
      ) : null}
    </Shell>
  );
}
