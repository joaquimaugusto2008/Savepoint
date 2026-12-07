import type { Requirements } from "@/lib/types";

// Requisitos de PC por slug do jogo (mesmo slug da RAWG).
// Os nomes de CPU e GPU precisam existir em src/data/hardware.ts.
export const REQUISITOS: Record<string, Requirements> = {
  "elden-ring": {
    "min": {
      "cpu": "Core i5-8400",
      "gpu": "GTX 1060 6GB",
      "ram": 12
    },
    "rec": {
      "cpu": "Core i7-8700K",
      "gpu": "GTX 1070",
      "ram": 16
    },
    "diskGB": 60
  },
  "cyberpunk-2077": {
    "min": {
      "cpu": "Core i7-6700",
      "gpu": "GTX 1060 6GB",
      "ram": 12
    },
    "rec": {
      "cpu": "Core i7-12700",
      "gpu": "RTX 2060 Super",
      "ram": 16
    },
    "diskGB": 70
  },
  "red-dead-redemption-2": {
    "min": {
      "cpu": "Core i5-2500K",
      "gpu": "GTX 770",
      "ram": 8
    },
    "rec": {
      "cpu": "Core i7-4770K",
      "gpu": "GTX 1060 6GB",
      "ram": 12
    },
    "diskGB": 150
  },
  "the-witcher-3-wild-hunt": {
    "min": {
      "cpu": "Core i5-2500K",
      "gpu": "GTX 660",
      "ram": 8
    },
    "rec": {
      "cpu": "Core i5-7400",
      "gpu": "GTX 1070",
      "ram": 8
    },
    "diskGB": 50
  },
  "baldurs-gate-3": {
    "min": {
      "cpu": "Core i5-4690",
      "gpu": "GTX 970",
      "ram": 8
    },
    "rec": {
      "cpu": "Core i7-8700K",
      "gpu": "RTX 2060 Super",
      "ram": 16
    },
    "diskGB": 150
  },
  "god-of-war-ragnarok": {
    "min": {
      "cpu": "Core i5-4670K",
      "gpu": "GTX 1060 6GB",
      "ram": 8
    },
    "rec": {
      "cpu": "Core i5-8600",
      "gpu": "RTX 2060 Super",
      "ram": 16
    },
    "diskGB": 190
  },
  "forza-horizon-5": {
    "min": {
      "cpu": "Core i5-4460",
      "gpu": "GTX 970",
      "ram": 8
    },
    "rec": {
      "cpu": "Core i5-8400",
      "gpu": "GTX 1070",
      "ram": 16
    },
    "diskGB": 110
  },
  "black-myth-wukong": {
    "min": {
      "cpu": "Core i5-8400",
      "gpu": "GTX 1060 6GB",
      "ram": 16
    },
    "rec": {
      "cpu": "Core i7-9700",
      "gpu": "RTX 2060",
      "ram": 16
    },
    "diskGB": 130
  },
  "minecraft": {
    "min": {
      "cpu": "Core i3-3210",
      "gpu": "Intel HD 4000 (integrada)",
      "ram": 4
    },
    "rec": {
      "cpu": "Core i5-4690",
      "gpu": "GTX 770",
      "ram": 8
    },
    "diskGB": 4
  },
  "hollow-knight": {
    "min": {
      "cpu": "Core 2 Duo / Core 2 Quad",
      "gpu": "GeForce 9800 GT",
      "ram": 4
    },
    "rec": {
      "cpu": "Core i5-4460",
      "gpu": "GTX 560",
      "ram": 8
    },
    "diskGB": 9
  },
  "grand-theft-auto-v": {
    "min": {
      "cpu": "Core 2 Duo / Core 2 Quad",
      "gpu": "GeForce 9800 GT",
      "ram": 4
    },
    "rec": {
      "cpu": "Core i5-3470",
      "gpu": "GTX 660",
      "ram": 8
    },
    "diskGB": 110
  },
  "fortnite": {
    "min": {
      "cpu": "Core i3-3210",
      "gpu": "Intel HD 4000 (integrada)",
      "ram": 8
    },
    "rec": {
      "cpu": "Core i5-7300U",
      "gpu": "GTX 960",
      "ram": 16
    },
    "diskGB": 30
  },
  "marvels-spider-man-2": {
    "min": {
      "cpu": "Core i3-8100",
      "gpu": "GTX 1650",
      "ram": 16
    },
    "rec": {
      "cpu": "Core i5-8600",
      "gpu": "RTX 3060",
      "ram": 16
    },
    "diskGB": 155
  },
  "hogwarts-legacy": {
    "min": {
      "cpu": "Core i5-6600",
      "gpu": "GTX 960",
      "ram": 16
    },
    "rec": {
      "cpu": "Core i7-8700",
      "gpu": "GTX 1080 Ti",
      "ram": 16
    },
    "diskGB": 85
  },
  "resident-evil-4": {
    "min": {
      "cpu": "Core i5-7500",
      "gpu": "GTX 1050 Ti",
      "ram": 8
    },
    "rec": {
      "cpu": "Core i7-8700",
      "gpu": "GTX 1070",
      "ram": 16
    },
    "diskGB": 67
  },
  "ghost-of-tsushima": {
    "min": {
      "cpu": "Core i3-7100",
      "gpu": "GTX 960",
      "ram": 8
    },
    "rec": {
      "cpu": "Core i5-8600",
      "gpu": "RTX 2060",
      "ram": 16
    },
    "diskGB": 75
  },
  "stardew-valley": {
    "min": {
      "cpu": "Core 2 Duo / Core 2 Quad",
      "gpu": "Intel HD 4000 (integrada)",
      "ram": 4
    },
    "rec": {
      "cpu": "Core 2 Duo / Core 2 Quad",
      "gpu": "Intel HD 4000 (integrada)",
      "ram": 4
    },
    "diskGB": 1
  }
};
