import type { Category } from "@/lib/types";

/**
 * Mock category catalog. Replace with CMS-driven data via the services layer
 * once the backend is connected. Imagery is retained from the original mockups.
 */
export const categories: Category[] = [
  {
    slug: "paints",
    name: "Paints & Mediums",
    description: "Professional acrylics, oils, watercolours and mediums.",
    tier: "general",
    count: 42,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBOmMJpb619CyUOiPezO3c64oV0NIc0tAh1t_HXlMplvvREj-CWbpYTZi_9HabQ9RSLe3TRQoa7LYfrBCnrgOtOyDjYoIpA1mpjAi8RKRDlZy5c8bt8IeW6qv_Vjrb0BVIP7TC-srlMcM1FuQu48bBLNdsCQ-8sHIzap4MhujRtEzw5PePESYpAFRrAgY4Se4YV3dwdNktr8yv-I9-UMA8CqLxTRQJd6KaJVzgjfC59Hkkc7OyD28OidMuSvBswVrLxGVetmE8fGw",
  },
  {
    slug: "brushes",
    name: "Brushes & Tools",
    description: "Finest sable, synthetic brushes and studio tools.",
    tier: "general",
    count: 18,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCvCBJKxC24Uh8Thh32pEt5oqqxQhd0SZyseDT2tWSb_wAxTdojsvDMRUioafY6tU4OVVPJ-qUx8s_2-UZhwWVP_YeRy3K3EoXHa0zjDJ-6_fbQX8Ib4f0XyoqRMI0v51HlS2LZwTr4IzUKLy5N_2BXFCrokr5sl3bgboWK8kYx-C0bB1fPFTZz5Jl2KTHTvh0P6qxfP_0KbJ5-OMyudfjkG4Hla-qdqJkspWfdHQw8xR7YbOkBcj66jaLaSUm-Cikvdp1XdaLJTw",
  },
  {
    slug: "canvas",
    name: "Canvas & Surfaces",
    description: "Stretched canvas, linen rolls and painting boards.",
    tier: "general",
    count: 24,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDb_H3raUbw-VhxiXtmLyAFvwLZucIIT6EJl-HfYQMoWgn-T_50FSu3vL0ISZWX4DH00roEy7cOFPiyctccRruiSo96kD5yqlvnf9zGWmmh3db5DpHlC3fNPueYQrmbAzIY0s3mkvY_y5cuw0H21WP50B_BevDlKBkW_YZCMUzHkQAq0HHydjxStJJa8jsF5hDHo5s4tXPiwvBU9hNAjrORtEO1YlcWkG9oB2CiGnFHcSV0AR6fE_xIbQ6IpXzBcsXHcA4RrL-sYg",
  },
  {
    slug: "paper",
    name: "Fine Papers",
    description: "Archival watercolour blocks, pads and sketchbooks.",
    tier: "general",
    count: 16,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD-5ge11_DkCfNx-JAwc2oTBE6EufwDmX4XmW5CX6w_RiWgL9Ah-gkX3zVCZqXuzxNekD1aWAU2vqZufnL6k0t5z4t5Z5AVsAs08WwdxVlb3J_WzIlm3kDf3u1NM9WXH27pbTYdlxiarSkwJReoOOX6UoMCgnGWe_rWme-fz7bgR2KSAm8NE3CLrMI-W0Lsp5DKcj25-R9UwZalpkSIibFujXgX3jTXivlDtC5NsH9-MEl1t99jmNAG6UzQasn2UeCDSsQRhshizQ",
  },
  {
    slug: "drawing",
    name: "Drawing & Sketching",
    description: "Pastels, graphite, charcoal and coloured pencils.",
    tier: "general",
    count: 21,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB5TpsLkSuT6SFNtxi8r8yW-wuLgr-Vk12glGRFpPK4Y4ACei4aKPJoLx0UP7lxUtL11Hk51KkAphNPjCL5u8I1le-EQnS_FlbT_4u5CTnRn57qw9Bw1W5UMBQzU4q0hDG9flAuk-uNBbuArXHoHtvhO26MZWd0I1GITNwouUScq0-S7xXb0gWAhvav3wbjhUAmiytioDWeqpmuFLwMa09cMHCD_mB1gWIrzalidcPCLiPC1uM7hUgUmEfHa7_Od0aMi4V7pgBzNw",
  },
  {
    slug: "easels",
    name: "Easels & Studio",
    description: "Field easels, studio furniture and storage.",
    tier: "professional",
    count: 9,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIKN4Jkg-n-M30pJaGyrNqMJN_vvZFtHBK6D8yFiBCHpGcXtL70JKXqmQLf4clQQqZlcKelDxVjBBUNgZzQudWj5RgiYrEGdttJpU6lBZegHicpdEbhnSqkBIeNkI97b4genRZu1xJfpdCAoxx4GqjaQhPjubguIKxvxqHHblryk1dnvndPWOOqYd9m3TDvkf823yWz6aNjE6DNR8nOW_caBq1zs0sagB_7Ym_sP-KGqOKfnelFuJ8PABY_WeAfj5eYXtda8lrzw",
  },
  {
    slug: "resin",
    name: "Resin Art",
    description: "Epoxy resins, pigments, moulds and finishing tools.",
    tier: "general",
    count: 14,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBzEDsna6_XaJVBkWUxFttQRoj478j4XnmHBsLLQFf6bF-zTOwCCuUq3kOSXHmr5t0kcoaXxTO_DwemVfG2wwBweYGl6pP_TcAT9I98-B1O5ns0T9guEijeLLK2oI8pKvbUu1RJbKdiwDvYWHIYQGm4Bm_k7U8Cet3keBIIHAXX9p3LglchBAD5KXehScsVkhh0tPtC_kAK7B8X7iD6NVC0HsgPewgfiILkihzytXhDS8b_9Dqg7WS4SHXYz-6Uhi20Hcou2OIMzw",
  },
  {
    slug: "school",
    name: "School Supplies",
    description: "Classroom packs and student-grade essentials.",
    tier: "general",
    count: 27,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDCw3nYfypUo8CiY0Fp4L7J3HdrzNOd1U07VWgsLr0q09pZsaFXrFjioa3AnY8UGHDP0KEeiLT_au0zvxjPRbTDpFrXzCXs4DekD_FAM2rqlFVf2Q2e1R7NIpBcS2DYZsjo3ZgI6zrNGAf6Sha9JwiJvJAOe8enMb2rYzyei9P_JykQcS6_YJF2P8FhhTbUJPmU25b2MOn40fp_6OfHe2hVTg1Ixxvx66xqO2QHCaITz6QefmqVWKlnuLYk1jTk2opwDKRln1PvsA",
  },
];
