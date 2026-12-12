window.ODALAR = window.ODALAR || {};
window.ODALAR["cinilikoy_giris"] = {
 "baslik": "Çiniliköy villası",
 "alt": "Giriş holü",
 "kisa": "Giriş",
 "en": 2000,
 "boy": 1600,
 "sahneler": [
  {
   "id": "aksam",
   "ad": "Akşam · tam ışık",
   "dosya": "aksam.jpg"
  },
  {
   "id": "gunduz",
   "ad": "Gündüz",
   "dosya": "gunduz.jpg"
  },
  {
   "id": "ambiyans",
   "ad": "Akşam · gizli LED",
   "dosya": "ambiyans.jpg"
  }
 ],
 "gruplar": [
  {
   "id": "kapi",
   "ad": "Giriş kapısı",
   "secenekler": [
    {
     "id": "taban",
     "ad": "Ceviz",
     "renk": "#5d4030",
     "katman": null
    },
    {
     "id": "kapi_antrasit",
     "ad": "Antrasit çelik",
     "renk": "#3b3e43",
     "katman": {
      "aksam": {
       "dosya": "aksam__kapi_antrasit.webp",
       "x": 27,
       "y": 504,
       "w": 1216,
       "h": 882
      },
      "gunduz": {
       "dosya": "gunduz__kapi_antrasit.webp",
       "x": 26,
       "y": 506,
       "w": 1217,
       "h": 885
      },
      "ambiyans": {
       "dosya": "ambiyans__kapi_antrasit.webp",
       "x": 28,
       "y": 508,
       "w": 1212,
       "h": 882
      }
     }
    },
    {
     "id": "kapi_mese",
     "ad": "Açık meşe",
     "renk": "#c9a878",
     "katman": {
      "aksam": {
       "dosya": "aksam__kapi_mese.webp",
       "x": 27,
       "y": 504,
       "w": 1216,
       "h": 882
      },
      "gunduz": {
       "dosya": "gunduz__kapi_mese.webp",
       "x": 26,
       "y": 506,
       "w": 1217,
       "h": 885
      },
      "ambiyans": {
       "dosya": "ambiyans__kapi_mese.webp",
       "x": 28,
       "y": 508,
       "w": 1212,
       "h": 882
      }
     }
    }
   ]
  },
  {
   "id": "ickapi",
   "ad": "İç kapılar",
   "secenekler": [
    {
     "id": "taban",
     "ad": "Beyaz lake",
     "renk": "#ece7df",
     "katman": null
    },
    {
     "id": "ickapi_ceviz",
     "ad": "Ceviz",
     "renk": "#6b4a33",
     "katman": {
      "aksam": {
       "dosya": "aksam__ickapi_ceviz.webp",
       "x": 706,
       "y": 216,
       "w": 1294,
       "h": 1384
      },
      "gunduz": {
       "dosya": "gunduz__ickapi_ceviz.webp",
       "x": 705,
       "y": 216,
       "w": 1295,
       "h": 1384
      },
      "ambiyans": {
       "dosya": "ambiyans__ickapi_ceviz.webp",
       "x": 704,
       "y": 218,
       "w": 1296,
       "h": 1382
      }
     }
    },
    {
     "id": "ickapi_antrasit",
     "ad": "Antrasit",
     "renk": "#3b3e43",
     "katman": {
      "aksam": {
       "dosya": "aksam__ickapi_antrasit.webp",
       "x": 706,
       "y": 216,
       "w": 1294,
       "h": 1384
      },
      "gunduz": {
       "dosya": "gunduz__ickapi_antrasit.webp",
       "x": 705,
       "y": 216,
       "w": 1295,
       "h": 1384
      },
      "ambiyans": {
       "dosya": "ambiyans__ickapi_antrasit.webp",
       "x": 704,
       "y": 218,
       "w": 1296,
       "h": 1382
      }
     }
    }
   ]
  },
  {
   "id": "zemin",
   "ad": "Zemin",
   "secenekler": [
    {
     "id": "taban",
     "ad": "Siyah beyaz desen",
     "renk": "#2a2826",
     "katman": null
    },
    {
     "id": "zemin_mermer",
     "ad": "Beyaz mermer",
     "renk": "#e9e4dc",
     "katman": {
      "aksam": {
       "dosya": "aksam__zemin_mermer.webp",
       "x": 0,
       "y": 1337,
       "w": 1396,
       "h": 263
      },
      "gunduz": {
       "dosya": "gunduz__zemin_mermer.webp",
       "x": 0,
       "y": 1334,
       "w": 1393,
       "h": 266
      },
      "ambiyans": {
       "dosya": "ambiyans__zemin_mermer.webp",
       "x": 0,
       "y": 1334,
       "w": 1403,
       "h": 266
      }
     }
    },
    {
     "id": "zemin_mese",
     "ad": "Meşe parke",
     "renk": "#c59a66",
     "katman": {
      "aksam": {
       "dosya": "aksam__zemin_mese.webp",
       "x": 0,
       "y": 1337,
       "w": 1396,
       "h": 263
      },
      "gunduz": {
       "dosya": "gunduz__zemin_mese.webp",
       "x": 0,
       "y": 1334,
       "w": 1393,
       "h": 266
      },
      "ambiyans": {
       "dosya": "ambiyans__zemin_mese.webp",
       "x": 0,
       "y": 1334,
       "w": 1403,
       "h": 266
      }
     }
    }
   ]
  }
 ],
 "duvar": {
  "maske": {
   "dosya": "duvar_maske.webp",
   "x": 0,
   "y": 0,
   "w": 2000,
   "h": 1600
  },
  "beyaz": [
   244,
   243,
   240
  ],
  "renkler": [
   [
    "Kırık beyaz",
    ""
   ],
   [
    "Kum beji",
    "#d6c4a8"
   ],
   [
    "Vizon",
    "#b3a492"
   ],
   [
    "Adaçayı",
    "#a9b7a1"
   ],
   [
    "Gök mavisi",
    "#a9bccb"
   ],
   [
    "Pudra",
    "#dcbcae"
   ],
   [
    "Kiremit",
    "#b8674a"
   ],
   [
    "Lacivert",
    "#27385a"
   ],
   [
    "Antrasit",
    "#4a4d52"
   ]
  ]
 },
 "once": {
  "dosya": "once.jpg",
  "ad": "Önce"
 }
};
