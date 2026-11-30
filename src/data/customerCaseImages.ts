export interface CustomerCaseImageSource {
  src: string;
  srcset: string;
  width: number;
  height: number;
}

// Responsive web copies of the approved originals. Width descriptors are the
// actual file widths; the largest variant always retains the source dimensions.
// Content hashes in filenames prevent old cached images surviving a replacement.
export const customerCaseImages: Record<string, CustomerCaseImageSource> = {
  "/kundcase/ahlsell": {
    "src": "/kundcase/responsive/ahlsell-c24ea3b024-1920.webp",
    "srcset": "/kundcase/responsive/ahlsell-c24ea3b024-640.webp 640w, /kundcase/responsive/ahlsell-c24ea3b024-960.webp 960w, /kundcase/responsive/ahlsell-c24ea3b024-1280.webp 1280w, /kundcase/responsive/ahlsell-c24ea3b024-1920.webp 1920w, /kundcase/responsive/ahlsell-c24ea3b024-2560.webp 2560w, /kundcase/responsive/ahlsell-c24ea3b024-3840.webp 3840w, /kundcase/responsive/ahlsell-c24ea3b024-4800.webp 4800w",
    "width": 4800,
    "height": 2560
  },
  "/kundcase/steningevik": {
    "src": "/kundcase/responsive/steningevik-ddd7fb9ea3-1740.webp",
    "srcset": "/kundcase/responsive/steningevik-ddd7fb9ea3-640.webp 640w, /kundcase/responsive/steningevik-ddd7fb9ea3-960.webp 960w, /kundcase/responsive/steningevik-ddd7fb9ea3-1280.webp 1280w, /kundcase/responsive/steningevik-ddd7fb9ea3-1740.webp 1740w",
    "width": 1740,
    "height": 928
  },
  "/kundcase/harry-b-james": {
    "src": "/kundcase/responsive/harry-b-james-8c68014bab-1680.webp",
    "srcset": "/kundcase/responsive/harry-b-james-8c68014bab-640.webp 640w, /kundcase/responsive/harry-b-james-8c68014bab-960.webp 960w, /kundcase/responsive/harry-b-james-8c68014bab-1280.webp 1280w, /kundcase/responsive/harry-b-james-8c68014bab-1680.webp 1680w",
    "width": 1680,
    "height": 896
  },
  "/kundcase/ahlsell-utbildningsrum": {
    "src": "/kundcase/responsive/ahlsell-utbildningsrum-dde7c6530d-1920.webp",
    "srcset": "/kundcase/responsive/ahlsell-utbildningsrum-dde7c6530d-640.webp 640w, /kundcase/responsive/ahlsell-utbildningsrum-dde7c6530d-960.webp 960w, /kundcase/responsive/ahlsell-utbildningsrum-dde7c6530d-1280.webp 1280w, /kundcase/responsive/ahlsell-utbildningsrum-dde7c6530d-1920.webp 1920w, /kundcase/responsive/ahlsell-utbildningsrum-dde7c6530d-2560.webp 2560w, /kundcase/responsive/ahlsell-utbildningsrum-dde7c6530d-3840.webp 3840w, /kundcase/responsive/ahlsell-utbildningsrum-dde7c6530d-4800.webp 4800w, /kundcase/responsive/ahlsell-utbildningsrum-dde7c6530d-5988.webp 5988w",
    "width": 5988,
    "height": 3992
  },
  "/kundcase/ahlsell-ptz-kamera": {
    "src": "/kundcase/responsive/ahlsell-ptz-kamera-c3db1f0531-1920.webp",
    "srcset": "/kundcase/responsive/ahlsell-ptz-kamera-c3db1f0531-640.webp 640w, /kundcase/responsive/ahlsell-ptz-kamera-c3db1f0531-960.webp 960w, /kundcase/responsive/ahlsell-ptz-kamera-c3db1f0531-1280.webp 1280w, /kundcase/responsive/ahlsell-ptz-kamera-c3db1f0531-1920.webp 1920w, /kundcase/responsive/ahlsell-ptz-kamera-c3db1f0531-2560.webp 2560w, /kundcase/responsive/ahlsell-ptz-kamera-c3db1f0531-3840.webp 3840w, /kundcase/responsive/ahlsell-ptz-kamera-c3db1f0531-3936.webp 3936w",
    "width": 3936,
    "height": 2624
  },
  "/kundcase/ahlsell-mindre-motesrum": {
    "src": "/kundcase/responsive/ahlsell-mindre-motesrum-8f4e20946b-1920.webp",
    "srcset": "/kundcase/responsive/ahlsell-mindre-motesrum-8f4e20946b-640.webp 640w, /kundcase/responsive/ahlsell-mindre-motesrum-8f4e20946b-960.webp 960w, /kundcase/responsive/ahlsell-mindre-motesrum-8f4e20946b-1280.webp 1280w, /kundcase/responsive/ahlsell-mindre-motesrum-8f4e20946b-1920.webp 1920w, /kundcase/responsive/ahlsell-mindre-motesrum-8f4e20946b-2560.webp 2560w, /kundcase/responsive/ahlsell-mindre-motesrum-8f4e20946b-3840.webp 3840w, /kundcase/responsive/ahlsell-mindre-motesrum-8f4e20946b-4800.webp 4800w, /kundcase/responsive/ahlsell-mindre-motesrum-8f4e20946b-6000.webp 6000w",
    "width": 6000,
    "height": 4000
  },
  "/kundcase/ahlsell-motespanel": {
    "src": "/kundcase/responsive/ahlsell-motespanel-9ecd13b3ca-1920.webp",
    "srcset": "/kundcase/responsive/ahlsell-motespanel-9ecd13b3ca-640.webp 640w, /kundcase/responsive/ahlsell-motespanel-9ecd13b3ca-960.webp 960w, /kundcase/responsive/ahlsell-motespanel-9ecd13b3ca-1280.webp 1280w, /kundcase/responsive/ahlsell-motespanel-9ecd13b3ca-1920.webp 1920w, /kundcase/responsive/ahlsell-motespanel-9ecd13b3ca-2560.webp 2560w, /kundcase/responsive/ahlsell-motespanel-9ecd13b3ca-3840.webp 3840w, /kundcase/responsive/ahlsell-motespanel-9ecd13b3ca-4800.webp 4800w, /kundcase/responsive/ahlsell-motespanel-9ecd13b3ca-5738.webp 5738w",
    "width": 5738,
    "height": 3825
  },
  "/kundcase/ahlsell-styrelserum": {
    "src": "/kundcase/responsive/ahlsell-styrelserum-1379dc2cbe-1920.webp",
    "srcset": "/kundcase/responsive/ahlsell-styrelserum-1379dc2cbe-640.webp 640w, /kundcase/responsive/ahlsell-styrelserum-1379dc2cbe-960.webp 960w, /kundcase/responsive/ahlsell-styrelserum-1379dc2cbe-1280.webp 1280w, /kundcase/responsive/ahlsell-styrelserum-1379dc2cbe-1920.webp 1920w, /kundcase/responsive/ahlsell-styrelserum-1379dc2cbe-2560.webp 2560w, /kundcase/responsive/ahlsell-styrelserum-1379dc2cbe-3840.webp 3840w, /kundcase/responsive/ahlsell-styrelserum-1379dc2cbe-3936.webp 3936w",
    "width": 3936,
    "height": 2624
  }
};
