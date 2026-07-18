import "dotenv/config";
import { db, pool } from "./index";
import { categories, products } from "./schema";
async function seed() {
  console.log("Seeding MONARCH maison…");

  const cats = await db
    .insert(categories)
    .values([
      {
        name: "Women",
        slug: "women",
        chapter: "01",
        tagline: "Le Vestiaire Femme",
        description:
          "Sculpted silhouettes in double-faced cashmere and fluid silk — a wardrobe composed like an architecture of light.",
        image: "/images/product-women-coat.webp",
      },
      {
        name: "Men",
        slug: "men",
        chapter: "02",
        tagline: "Le Vestiaire Homme",
        description:
          "Precise tailoring and quiet knits, cut in Biella cloth and finished entirely by hand in our ateliers.",
        image: "/images/product-men-overcoat.webp",
      },
      {
        name: "Leather Goods",
        slug: "leather-goods",
        chapter: "03",
        tagline: "La Maroquinerie",
        description:
          "Full-grain calfskin, saddle-stitched over nine hours by a single artisan. Objects built to be inherited.",
        image: "/images/product-bag-sovereign.webp",
      },
      {
        name: "High Jewelry",
        slug: "high-jewelry",
        chapter: "04",
        tagline: "La Haute Joaillerie",
        description:
          "18-karat gold, hand-set diamonds and mechanical calibres — heirlooms measured in generations, not seasons.",
        image: "/images/product-necklace.webp",
      },
      {
        name: "Fragrance",
        slug: "fragrance",
        chapter: "05",
        tagline: "Les Parfums",
        description:
          "Composed in Grasse from rare absolutes. An invisible signature, bottled in hand-faceted glass.",
        image: "/images/product-fragrance.webp",
      },
    ])
    .onConflictDoNothing({ target: categories.slug })
    .returning();

  if (cats.length === 0) {
    console.log("Already seeded — skipping.");
    await pool.end();
    return;
  }

  const bySlug = Object.fromEntries(cats.map((c) => [c.slug, c.id]));

  await db
    .insert(products)
    .values([
      {
        name: "Sculpted Cashmere Overcoat",
        slug: "sculpted-cashmere-overcoat",
        categoryId: bySlug["women"],
        price: 385000,
        description:
          "A double-breasted silhouette sculpted from double-faced Mongolian cashmere, draped to fall with architectural precision. Fully canvassed, entirely hand-finished, and lined in sand-washed silk twill.",
        materials: "100% double-faced cashmere, woven in Biella, Italy",
        details: [
          "Hand-padded lapels and pick-stitched edges",
          "Natural horn buttons, engraved by hand",
          "Sand-washed silk twill lining",
          "Made in Italy — Atelier N°4",
        ],
        image: "/images/product-women-coat.webp",
        featured: true,
      },
      {
        name: "Ivory Silk Draped Blouse",
        slug: "ivory-silk-draped-blouse",
        categoryId: bySlug["women"],
        price: 129000,
        description:
          "Cut on the bias from 22-momme mulberry silk, the blouse gathers into a sculptural collar that frames the décolletage. Voluminous poet sleeves close with a single mother-of-pearl button.",
        materials: "100% mulberry silk, 22 momme",
        details: [
          "Bias-cut for fluid movement",
          "Mother-of-pearl buttons",
          "French seams throughout",
          "Dry clean only",
        ],
        image: "/images/product-women-blouse.webp",
        featured: false,
      },
      {
        name: "Double-Faced Wool Overcoat",
        slug: "double-faced-wool-overcoat",
        categoryId: bySlug["men"],
        price: 325000,
        description:
          "A study in restraint — charcoal double-faced wool with sharp peak lapels and a clean, unstructured shoulder. The seams are sewn, split and pressed entirely by hand for an invisible finish.",
        materials: "100% double-faced virgin wool, Loro Piana cloth",
        details: [
          "Hand-split and pressed seams",
          "Unstructured half-canvas chest",
          "Cupro-lined sleeves",
          "Made in Italy — Atelier N°2",
        ],
        image: "/images/product-men-overcoat.webp",
        featured: true,
      },
      {
        name: "Fine Cashmere Crewneck",
        slug: "fine-cashmere-crewneck",
        categoryId: bySlug["men"],
        price: 145000,
        description:
          "Spun from Grade-A Inner Mongolian cashmere in a fine 16-gauge knit, the crewneck wears weightlessly against the skin. Fully-fashioned and linked by hand at every seam.",
        materials: "100% Grade-A cashmere, 16-gauge knit",
        details: [
          "Fully-fashioned construction",
          "Hand-linked seams",
          "Ribbed collar, cuffs and hem",
          "Knitted in Scotland",
        ],
        image: "/images/product-men-knit.webp",
        featured: false,
      },
      {
        name: "Sovereign Top Handle",
        slug: "sovereign-top-handle",
        categoryId: bySlug["leather-goods"],
        price: 420000,
        description:
          "The house signature — a structured top handle in box calfskin, saddle-stitched over nine hours by a single artisan. Polished gold hardware is cast, filed and finished in our own métier.",
        materials: "Full-grain box calfskin; 24k gold-plated solid brass",
        details: [
          "Nine hours of hand saddle-stitching",
          "Suede-lined interior with flat pocket",
          "Protective base studs",
          "Numbered and signed by the artisan",
        ],
        image: "/images/product-bag-sovereign.webp",
        featured: true,
      },
      {
        name: "Voyager Leather Tote",
        slug: "voyager-leather-tote",
        categoryId: bySlug["leather-goods"],
        price: 360000,
        description:
          "A generous open tote in cognac grained calfskin that softens beautifully with age. Rolled handles are stitched over a cord core for a carry that never tires.",
        materials: "Full-grain tumbled calfskin, vegetable-tanned",
        details: [
          "Hand-rolled corded handles",
          "Unlined single-panel construction",
          "Removable leather pouch",
          "Develops a rich patina over time",
        ],
        image: "/images/product-bag-voyager.webp",
        featured: false,
      },
      {
        name: "Héritage Gold Timepiece",
        slug: "heritage-gold-timepiece",
        categoryId: bySlug["high-jewelry"],
        price: 1280000,
        description:
          "An 18-karat gold dress watch housing an ultra-thin mechanical calibre, hand-wound and finished to haute-horlogerie standards. The eggshell dial carries hand-applied gold batons.",
        materials: "18k gold case; alligator strap; sapphire crystal",
        details: [
          "Calibre M-1921, hand-wound, 60h reserve",
          "Hand-lacquered eggshell dial",
          "Cognac alligator strap, gold pin buckle",
          "Five-year international warranty",
        ],
        image: "/images/product-watch.webp",
        featured: true,
      },
      {
        name: "Monarch Diamond Pendant",
        slug: "monarch-diamond-pendant",
        categoryId: bySlug["high-jewelry"],
        price: 590000,
        description:
          "A brilliant-cut diamond solitaire of 0.5 carats, hand-set in 18-karat gold on a whisper-fine chain. Each stone is selected by eye in our Place Vendôme salon.",
        materials: "18k gold; 0.5ct brilliant-cut diamond, D–F / VVS",
        details: [
          "Hand-set in our High Jewelry atelier",
          "Adjustable chain, 40–45cm",
          "Certified stone with dossier",
          "Presented in the signature lacquered coffret",
        ],
        image: "/images/product-necklace.webp",
        featured: false,
      },
      {
        name: "Ambre Noir Eau de Parfum",
        slug: "ambre-noir-eau-de-parfum",
        categoryId: bySlug["fragrance"],
        price: 38000,
        description:
          "Smoked amber, orris butter and a whisper of oud — composed in Grasse and matured for twelve weeks before bottling. The flacon is hand-faceted glass crowned with brushed gold.",
        materials: "Eau de parfum, 100ml — 22% parfum concentration",
        details: [
          "Composed in Grasse, France",
          "Notes of smoked amber, orris, oud",
          "Hand-faceted glass flacon",
          "Refillable for life at any boutique",
        ],
        image: "/images/product-fragrance.webp",
        featured: true,
      },
    ])
    .onConflictDoNothing({ target: products.slug });

  console.log("Seed complete: 5 chapters, 9 objets.");
  await pool.end();
}

seed().catch(async (err) => {
  console.error(err);
  await pool.end();
  process.exit(1);
});
