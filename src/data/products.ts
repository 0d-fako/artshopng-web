import type { Product } from "@/lib/types";

/**
 * Mock product catalog, retaining the imagery and pricing from the original
 * ArtShopNG mockups. Swap this for CMS/commerce data behind the services layer
 * — components never import this file directly, only `services/catalog`.
 */
export const products: Product[] = [
  {
    id: "p-master-series-acrylic",
    slug: "master-series-acrylic-set",
    name: "Master Series Acrylic Set (24 Colors)",
    price: 45000,
    compareAtPrice: 52000,
    category: "paints",
    brand: "ArtShopNG Studio",
    rating: 4.8,
    reviewCount: 128,
    badge: "bestseller",
    inStock: true,
    featured: true,
    shortDescription:
      "Heavy-body, lightfast acrylics in 24 vivid colours — studio quality for professionals and serious beginners.",
    description:
      "The Master Series Acrylic Set delivers exceptional pigment load, smooth buttery consistency, and museum-grade lightfastness. Each 60ml tube is milled for true colour fidelity and intermixability, making it the trusted choice of Nigeria's professional studios and art schools.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVMSs8NyN4WoIaZWXCPIv5lFmtFFUoQHIWbpPIrwv5eowQvDCpZgF3qfb79Gi6tYhh_jUMY0xs5zF7ZjQycfiQbAfDx-5xP4LCX49KdnwT5ihRt5Mpw0AfUtkUCJaikPEWsKkF6n5dMExIKPYn9sFmoU_6zNUwlI0HXVUdUXxDZM6oMCoUotw-g632UpYVVsmmJx1Gz1N7k7Er0qvQxZj_boGBK_DjyK5pGMCPIyFZzNF9K5WcY87vaBsucrzYTWOyNJcqHfxiCA",
        alt: "Master Series acrylic paint set with 24 vibrant tubes arranged in a studio",
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHgFdgZgcRXukbD2dyPQqfwQSpQBW92v6GgG1M8V6rRzK-TGyr9HxAu9VdFWNRI5RSaVE1nVQphTbHzn-AQQFXbPXYkoqw0iqrNl0Ak_Tr2xvueFyBoA63sCy4tr43jGoG5aCEEnH38h3MjHAD6SDv17ZjyAFtI4CB4KA4D-A6c4WoxXMcsCcSocEHxlWjmrv72p9nzuIskFDCv5LCm5y5i-o-V9NeKEd3lj4Xcd60WBPaJuMdieLaVVHlF6-6pOExKBxs1jzf6g",
        alt: "Close-up of acrylic paint tubes showing rich pigment",
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfqhGWkUs5SSMcO3b-y9X-SY96TA5Gyks0UQ9sqKDZgx9mBf8JuI1XUSrNhi5pQRY8LoWrK5nKjNtp4yudg2pHNN9j8_-AHAFguI_i90zIo_8_yOW7i2HkR0nw-jD_p-6vQEnzizgea_orLDh-JJOpKxc7s814s5hgNf0llqudbJ8UPpD3Uo-2B8AMmTv6xeQzkeG5lHaxsV8FLVt3s-SOcfyncFwBW6vJoI16Qixxw4moWKIh_lBkmVfhEqqurGbo6PkeHy_sWw",
        alt: "Acrylic colour swatches painted on paper",
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUJmamCa6g_ZbNIMYoJROyBVKdI_DbjmkXiSJzy8ave90vNyxD5s-2GPAnU00X-ddeGLXs-UnQwFfmr8B_MamkEGeQzxxnO4vz4SxCENtdDP-a2XCtixwx7QMPs5KmwJCZCmsQSRHmuv4opLLhWnHd8DP2mfIF5XcWHsmIhB7zK_vOSKRAeYpTFtWZng5mpkR6h931HYJ9woCp8HJA0oYiWCtQ0FKqL5LBvP7FGlavzxDmR_RlEobiRI9cXDET2gBAHR9P1GoMyg",
        alt: "Artist using Master Series acrylics on a canvas",
      },
    ],
    specs: [
      { label: "Set Size", value: "24 Colours × 60ml" },
      { label: "Type", value: "Heavy Body Acrylic" },
      { label: "Lightfastness", value: "ASTM I–II (Excellent)" },
      { label: "Finish", value: "Satin" },
      { label: "Origin", value: "Made for ArtShopNG" },
    ],
    relatedSlugs: [
      "precision-series-brush-set",
      "stainless-palette-knives",
      "tempered-glass-palette",
    ],
  },
  {
    id: "p-precision-brush-set",
    slug: "precision-series-brush-set",
    name: "Precision Series Brush Set (12pc)",
    price: 18500,
    category: "brushes",
    brand: "ArtShopNG Studio",
    rating: 4.7,
    reviewCount: 64,
    inStock: true,
    shortDescription:
      "A 12-piece set of balanced synthetic brushes for fine detail and bold strokes.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAOq8QhW0wA71YoMATIoKgw2sYMkSsw8zzEU90ydl4-HRc9VY4sftVN4kydPJYWuIlRZxaRZmyhQvdNHS26AmViPGomAJRM9smszFGRYyxejkuOn455yNej4zOXWoW832tMnJHmSXYPY8hvCVTBrO25n8QsKAwE6sFLlvsGLVB8Y5hYcDWCIVmNnlNUtdOlRp47ao6bQ_8tIFY5khgiHdF-E7U4vUoVnhEtM-u4cesJ7zqyi5yYnALOMK1ZNBifPbjQXcz7uOHBw",
        alt: "Precision Series brush set fanned out",
      },
    ],
    relatedSlugs: ["master-series-acrylic-set", "tempered-glass-palette"],
  },
  {
    id: "p-stainless-palette-knives",
    slug: "stainless-palette-knives",
    name: "Stainless Steel Palette Knife Set",
    price: 12000,
    category: "brushes",
    brand: "ArtShopNG Studio",
    rating: 4.6,
    reviewCount: 41,
    inStock: true,
    shortDescription:
      "Flexible, mirror-polished palette knives for impasto and mixing.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-Y8NV57tl1A1KA4L1VTHn4xZRZktiVCnBxnZkI0bMgn4_XRKfWKOJLdbu9zYtiE6xvP_-M0C2eypdGKjp6l2vYv7yKfpntZqGuIdJZcrQFq8cU8hOa8F3NhD6LTFsOEIag9UGfuIc6Dv-4MRsRVehGwv_GczHAjIrRbcucT8XuNpK4rKVKn8TbW7WLU1wQYvA1fnOWDiond2sE8JM6PfpFdzu0Tmg4chFPywjGPtUppXEpuThFBXas7_Tf2ipgXgJpnnXmSs8Tg",
        alt: "Set of stainless steel palette knives",
      },
    ],
    relatedSlugs: ["master-series-acrylic-set", "precision-series-brush-set"],
  },
  {
    id: "p-tempered-glass-palette",
    slug: "tempered-glass-palette",
    name: "Tempered Glass Palette",
    price: 9500,
    category: "brushes",
    brand: "ArtShopNG Studio",
    rating: 4.5,
    reviewCount: 33,
    inStock: true,
    shortDescription:
      "A durable, easy-clean tempered glass mixing surface for the studio.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD798HzkfwOXZkd231gvxUHOxny1G5o0ZUfsUad74UzJwl8DvVH1T_Dhucr0mgggO4dWnSboMJndAMisKIAUXuFcf411SUwuuk-pX2Yz7rFuDp8nVNoLZq3HxSC0Y5KvVay6RX9I2afqwedeXMX4AW3vgPtDON-N7DCiypMLOkJZ3UVyMoOjqbC84co2ZfiY8YLQ5i09rPg3XH56R7gBck6kSU4JRoO2Ud2Zob4_RM2MhxGV8C8pykPwr-TzpjAXryNsBptu5hFjA",
        alt: "Tempered glass mixing palette",
      },
    ],
    relatedSlugs: ["master-series-acrylic-set"],
  },
  {
    id: "p-classic-oil-masters",
    slug: "classic-oil-masters-set",
    name: "Classic Oil Masters Set - 12 Tubes",
    price: 124500,
    category: "paints",
    brand: "Maestro",
    rating: 4.9,
    reviewCount: 52,
    badge: "premium",
    inStock: true,
    shortDescription:
      "Traditional oil colours with exceptional tinting strength, in 12 essential hues.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZwYcQw4cvwgDcWuTV7_0XHKCMx8Zj57W_AXTBGuyxVyBaLrEWrsBo19kNDuis7_Fczll6Sb1ss7N21L2DJ4iD8AEU7UHFFCcrz8trEz8InTDLoK5ZCzUSYj_ymiKMmo_7kCcJd3iTdh1x1nDmk6P-980vWk8Qs9Ko-CGNpqaODKCtEXHfYUDdZYPh4ozacer6F9eEMeskTmL5KaYweXgkSkwQSURQ52ReuiFlHEcBXQcL3uOyBosphkZ4UWJ7nySv9KWGSAZ3rw",
        alt: "Classic oil paint masters set of 12 tubes",
      },
    ],
    relatedSlugs: ["raphael-kolinsky-sable-brush-kit", "belgian-linen-canvas-roll"],
  },
  {
    id: "p-raphael-kolinsky",
    slug: "raphael-kolinsky-sable-brush-kit",
    name: "Raphaël Kolinsky Sable Brush Kit",
    price: 68200,
    category: "brushes",
    brand: "Raphaël",
    rating: 4.9,
    reviewCount: 37,
    badge: "premium",
    inStock: true,
    shortDescription:
      "Legendary Kolinsky sable brushes with unmatched spring and point.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfjZVsJSi9Q0ntiZn8XlSA61l0BlUszNQQByAHO0jXeMrb1bae8Chr_KQhJmKtXIjXudY6Eq31pghF2hMNxfSDbYG8GdRxIH-tZFb8Z1ZOeJoBblJnhaNphDm3BnjBJvgh9t8AQYOzUr_5HLCQyfDTlUpbUE_1vqr1HvcQUxz_rp3DbF6nddyIe9rOvh0p_2M-2aIbVmX-mXSgAXeZrYKKpQac4hxWZOteRyLGhYtp-LooWnYcVxU1qnBW1aHAzLAcBzwauYLS5Q",
        alt: "Raphaël Kolinsky sable brush kit",
      },
    ],
    relatedSlugs: ["classic-oil-masters-set", "soft-pastel-wooden-box"],
  },
  {
    id: "p-belgian-linen-canvas",
    slug: "belgian-linen-canvas-roll",
    name: "Belgian Linen Canvas Roll - 210cm",
    price: 215000,
    category: "canvas",
    brand: "Claessens",
    rating: 4.8,
    reviewCount: 19,
    badge: "premium",
    inStock: true,
    shortDescription:
      "Universally primed Belgian linen for archival, professional work.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_mBTqQek9E5NDVhnzw_csenenY4Lod9wF1_6usWFb3xLopgWfEIz4yb7LExSISexU8a3z23m3-87UP5Vd9Uo_41-EexWN5CNhCknrIC2YAGUuyRq-FFwAq8E4CwbYkqmyqUIGC4QAxPQ3Dg3kr4yw_xUqoZeB-kNC8UbTMDIwGDhuqIKOJ6TIKgI42otbhdYsIzOuh37UvtKn1-Gv4xQSs9IvyRFu26TCq5cEsqB9JrwezrC1N5FMIpmZaxbn6psTq9qDa2aoVw",
        alt: "Roll of Belgian linen canvas",
      },
    ],
    relatedSlugs: ["classic-oil-masters-set", "elite-field-easel"],
  },
  {
    id: "p-soft-pastel-box",
    slug: "soft-pastel-wooden-box",
    name: "Soft Pastel Professional Wooden Box",
    price: 45000,
    category: "drawing",
    brand: "Maestro",
    rating: 4.7,
    reviewCount: 28,
    inStock: true,
    shortDescription:
      "Richly pigmented soft pastels presented in a handsome wooden box.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6bcC2fOa8SPUBKlK5mOXLIEvLSXGZ9WOl63ZLHJH2IkGaOoL_CEcs9ulsuNazawCpVb_sa9kQlTgn6_LC-py6Hwo_7gEWIah2E0AaSNbB54livAt9Ye-zrhiv2ooUk78Xe_LSjIAe2UbLMrVpB62iuhpB9dr2Gq9ex6JrYJjeO3xdP2nQI_Vk6aq-YBzVccgoi9mVlAPe-fMijz745hVC4WnBi49rtxxKILeD2COciu3KDIhR-pXDc6veAAi0y63EXr0rZkxiVg",
        alt: "Wooden box of professional soft pastels",
      },
    ],
    relatedSlugs: ["raphael-kolinsky-sable-brush-kit", "hot-pressed-watercolor-block"],
  },
  {
    id: "p-elite-field-easel",
    slug: "elite-field-easel",
    name: "Elite Lightweight Field Easel",
    price: 189900,
    category: "easels",
    brand: "Mabef",
    rating: 4.8,
    reviewCount: 22,
    badge: "premium",
    inStock: true,
    shortDescription:
      "A portable hardwood field easel built for plein-air and studio use.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5kTj8Hsk9D8AxV-zi8Ys0aBdYKrK65S2PUhYTthDo_aw118QV1lD7kIXJxauvX5sAC0MA5drbVZYoEKuEIE4pC9NYluL05fJsK80SuHP0AmbFk-4FKg1BGq07zqfAn_O-JXF93htvq_Jcv2795C3HG-Z_471NdCKoBFYknS0ce8aMMlhTRBbAmSokNuzYk-tW0nsTcGCYX1ZzbPZ2yWyP6ztfmRUArfx2wNKterqQZWOq6R2aIx7hOEG9gDHh2EpYhQjYkiZZJw",
        alt: "Lightweight wooden field easel",
      },
    ],
    relatedSlugs: ["belgian-linen-canvas-roll", "classic-oil-masters-set"],
  },
  {
    id: "p-hot-pressed-watercolor",
    slug: "hot-pressed-watercolor-block",
    name: "300gsm Hot Pressed Watercolor Block",
    price: 32500,
    category: "paper",
    brand: "Arches",
    rating: 4.7,
    reviewCount: 31,
    inStock: true,
    shortDescription:
      "Smooth 100% cotton watercolour block, glued on four sides.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaozOBzsiA8DsWQOveq4ma2Pkgt6wDEntfNrjh9cDWPFe2TnfcuxybQe7qXQ0vZqc8Pn77u-RtJ5DBWfGxHQbgA5VeiMFhQhdUuYVQzSX_hKmf5WC3zVB0XBnwXbkjVLPxEwaiiiIkl-GH3Sczjm0CLHqfHG1_iKh7jmRi9znNFg_8ySRhGN1kKX_Jjt-l-M2wAtNepEYXOgCauSNGw-_iE9Iv3TFXxtIp4mtQbmGuq8JTJdYmzUAHwhoQDBbILjlixp564TouWQ",
        alt: "Hot pressed watercolour paper block",
      },
    ],
    relatedSlugs: ["soft-pastel-wooden-box", "cold-pressed-pad-a2"],
  },
  {
    id: "p-heavy-body-cadmium-red",
    slug: "heavy-body-acrylic-cadmium-red",
    name: "Heavy Body Acrylic: Cadmium Red",
    price: 18500,
    category: "paints",
    brand: "ArtShopNG Pro",
    rating: 4.8,
    reviewCount: 45,
    inStock: true,
    shortDescription:
      "Intense, opaque cadmium red with a thick, retentive body.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDL2Y7XUoIo1a9rhJ1lcgHPT7PzQZLq5b752yP3wGxQdWlYaBp7LK8Z7fY3lENIxiqzrt0-EyTQB0gTwhlj2zoERqVmdApR2o03QgN6AlOcxLkUjgNVLMZhxQsFRyT5CcYXDpHfKutToo-M_7CSocnyONVDeCOBHRkzHCv8FTbkN5tk_IjSn_6rQaoUnw22qWy5opRtnTb5HHzZ6ckc2atLaC3lQ6ZjElnJ-JLDqftN4SEAQW_SrAqLekQPGaVWPShmociLnxG0HQ",
        alt: "Tube of heavy body cadmium red acrylic",
      },
    ],
    relatedSlugs: ["master-series-acrylic-set", "master-kolinsky-sable-set"],
  },
  {
    id: "p-master-kolinsky-set",
    slug: "master-kolinsky-sable-set",
    name: "Master Kolinsky Sable Set",
    price: 142000,
    category: "brushes",
    brand: "Raphaël",
    rating: 4.9,
    reviewCount: 26,
    badge: "premium",
    inStock: true,
    shortDescription:
      "A complete studio set of premium Kolinsky sable brushes.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsO4WcY_-arkZUx_7nC0Oolm99HFt5NzpdjfAAnkKaNJ3IT9jw1rqvftgptwlehq7H3HcnvjKnrr2pO6zYxyQODYEpOTm6-XJttvEpA8MPWBQoFX8WogUXGTSjgdro6tzmVDalKPQO9iem_yAYaTXdMdSl6TLduaHiOuOHTqSWpVBSfObVJn_sAn_5HhSrymx0ri5PWtVzB1tJeiBBAj4s62ivLwCKrGX6or1lZc-eosIH3Pp_CpfHnYtYpaRrxR_gPQtcRl9PhQ",
        alt: "Master Kolinsky sable brush set",
      },
    ],
    relatedSlugs: ["heavy-body-acrylic-cadmium-red", "cold-pressed-pad-a2"],
  },
  {
    id: "p-cold-pressed-pad",
    slug: "cold-pressed-pad-a2",
    name: "300gsm Cold Pressed Pad (A2)",
    price: 45900,
    category: "paper",
    brand: "Arches",
    rating: 4.6,
    reviewCount: 18,
    inStock: true,
    shortDescription:
      "Textured cold-pressed watercolour pad in a generous A2 format.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCw-5GNCpjK5Y9JY5xy1GNp8wsRAOftas1KXb3Fhbtg1eWcinxGXOWALerU_gSQiJdeklypJZhru2Wg-Jir8Pl95gXVITRdpyuBBTu4i9jm4SszcwLctytWqv3GiRHMGgWoSi43Mli6ul7v0XudmaHTZMKAd8v8HYyxp490yYGMjSGSvs4yFVT5AthHxMdDNYyR2ujRXzQ060IC30K_oJ9Ll9lGCncAdo2qkal2Ifa0bXK8mLF1t2nyS-FLPgBU6Wmb1HYiDnRDKQ",
        alt: "A2 cold pressed watercolour pad",
      },
    ],
    relatedSlugs: ["hot-pressed-watercolor-block", "master-kolinsky-sable-set"],
  },
  {
    id: "p-prime-cotton-canvas",
    slug: "prime-cotton-stretched-canvas",
    name: 'Prime Cotton Stretched Canvas (30x40")',
    price: 8200,
    category: "canvas",
    brand: "ArtShopNG Studio",
    rating: 4.5,
    reviewCount: 73,
    badge: "bestseller",
    inStock: true,
    shortDescription:
      "Triple-primed cotton canvas on a sturdy kiln-dried frame.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmPHCzC278Ur6rFwPdosLDd8ZW-diOUsJk8JYKAFdw4FOaKst924pqXShqLU3npvQgMoCytWrwq_T5zwQDPpRwYmFZw7TLSkVwsfQmeZSgqma9lWC9nmjxQgztn9ea9_fF7x9uzgNGrUtV-APst8ythiDacLF3dM6NjIH0hpWWcV_5mprZZr96VZKYbqXacIoI3hamsIReJNpVsV5H2qk7qbr49B15wrCc_el1yF8bpnuLvMT6Gk5fRs6kvqpIjqbVmoykIpoiCg",
        alt: "Stretched cotton canvas",
      },
    ],
    relatedSlugs: ["master-series-acrylic-set", "belgian-linen-canvas-roll"],
  },
];
