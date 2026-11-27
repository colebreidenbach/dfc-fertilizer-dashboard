/* DFC soil N tables — versioned convenience copy of published NDSU SF882 tables.
 * SOURCE_EDITION and CALCULATOR_EDITION must stay in this header.
 * These numbers are a convenience copy for on-screen calculation. They are not a
 * replacement for the official calculators. Licensing (item 16, approved Nov 27,
 * 2026, 10:25 AM CT): internal DFC staff use only, with links to the official
 * NDSU and UMN calculators.
 *
 * Build rules for † cells: Sam, soil-logic-sam.md §3.1 and §3.4 (Nov 27, 2026).
 */
(function (root) {
  const SOIL_N_TABLES = 
{
  "version": "2026-11-27.11",
  "SOURCE_EDITION": "NDSU SF882, Revised Oct 2023",
  "CALCULATOR_EDITION": "NDSU Four-Crops N calculator, cornData.js last modified Feb 11, 2025",
  "LINKS": {
    "ndsu": "https://lamp.ndsu.edu/soils/FourCropsNitrogenCalculatorWebApp/",
    "umn_corn": "https://www.cornnratecalc.org/",
    "sf882": "https://www.ndsu.edu/agriculture/sites/default/files/2023-10/sf882.pdf",
    "umn_corn_page": "https://extension.umn.edu/agriculture/crop-production/nutrient-management-for-minnesota-crops/fertilizing-corn-in-minnesota",
    "umn_lime": "https://extension.umn.edu/agriculture/crop-production/nutrient-management-for-minnesota-crops/lime-needs-in-minnesota"
  },
  "tables": {
    "8-1": {
      "id": "8-1",
      "title": "SF882 Table 8-1 \u2014 West River (long-term no-till assumed)",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 195,
            "pub": 195,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 51,
            "pub": 51,
            "calc": null,
            "notes": []
          },
          {
            "use": 33,
            "pub": 33,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 73,
            "pub": 73,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 44,
            "pub": 44,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          },
          {
            "use": 51,
            "pub": 51,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 28,
            "pub": 28,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 199,
            "pub": 199,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 179,
            "pub": 179,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 67,
            "pub": 67,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 46,
            "pub": 46,
            "calc": null,
            "notes": []
          },
          {
            "use": 36,
            "pub": 36,
            "calc": null,
            "notes": []
          },
          {
            "use": 26,
            "pub": 26,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 203,
            "pub": 203,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 51,
            "pub": 51,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 198,
            "pub": 198,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 79,
            "pub": 79,
            "calc": null,
            "notes": []
          },
          {
            "use": 71,
            "pub": 71,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 216,
            "pub": 216,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 94,
            "pub": 94,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 217,
            "pub": 217,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 204,
            "pub": 204,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 200,
            "pub": 200,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "8-2": {
      "id": "8-2",
      "title": "SF882 Table 8-2 \u2014 East &amp; Central, long-term no-till",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 42,
            "pub": 42,
            "calc": null,
            "notes": []
          },
          {
            "use": 17,
            "pub": 17,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 190,
            "pub": 190,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 33,
            "pub": 33,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 200,
            "pub": 200,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 108,
            "pub": 108,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 55,
            "pub": 55,
            "calc": null,
            "notes": []
          },
          {
            "use": 44,
            "pub": 44,
            "calc": null,
            "notes": []
          },
          {
            "use": 31,
            "pub": 31,
            "calc": null,
            "notes": []
          },
          {
            "use": 17,
            "pub": 17,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 205,
            "pub": 205,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 79,
            "pub": 79,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 48,
            "pub": 48,
            "calc": null,
            "notes": []
          },
          {
            "use": 37,
            "pub": 37,
            "calc": null,
            "notes": []
          },
          {
            "use": 27,
            "pub": 27,
            "calc": null,
            "notes": []
          },
          {
            "use": 18,
            "pub": 18,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 202,
            "pub": 202,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 163,
            "pub": 163,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 61,
            "pub": 61,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 204,
            "pub": 204,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 190,
            "pub": 190,
            "calc": null,
            "notes": []
          },
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 181,
            "pub": 181,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 108,
            "pub": 108,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 215,
            "pub": 215,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 203,
            "pub": 203,
            "calc": null,
            "notes": []
          },
          {
            "use": 195,
            "pub": 195,
            "calc": null,
            "notes": []
          },
          {
            "use": 192,
            "pub": 192,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 181,
            "pub": 181,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 217,
            "pub": 217,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 205,
            "pub": 205,
            "calc": null,
            "notes": []
          },
          {
            "use": 198,
            "pub": 198,
            "calc": null,
            "notes": []
          },
          {
            "use": 195,
            "pub": 195,
            "calc": null,
            "notes": []
          },
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 179,
            "pub": 179,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 163,
            "pub": 163,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 203,
            "pub": 203,
            "calc": null,
            "notes": []
          },
          {
            "use": 198,
            "pub": 198,
            "calc": null,
            "notes": []
          },
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 204,
            "pub": 204,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 179,
            "pub": 179,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "8-3": {
      "id": "8-3",
      "title": "SF882 Table 8-3 \u2014 Central, conventional / minimal till",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 179,
            "pub": 179,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 79,
            "pub": 79,
            "calc": null,
            "notes": []
          },
          {
            "use": 46,
            "pub": 46,
            "calc": null,
            "notes": []
          },
          {
            "use": 13,
            "pub": 13,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 238,
            "pub": 238,
            "calc": null,
            "notes": []
          },
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 192,
            "pub": 192,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 81,
            "pub": 81,
            "calc": null,
            "notes": []
          },
          {
            "use": 62,
            "pub": 62,
            "calc": null,
            "notes": []
          },
          {
            "use": 37,
            "pub": 37,
            "calc": null,
            "notes": []
          },
          {
            "use": 14,
            "pub": 14,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 248,
            "pub": 248,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 163,
            "pub": 163,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 13,
            "pub": 13,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 200,
            "pub": 200,
            "calc": null,
            "notes": []
          },
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 94,
            "pub": 94,
            "calc": null,
            "notes": []
          },
          {
            "use": 81,
            "pub": 81,
            "calc": null,
            "notes": []
          },
          {
            "use": 67,
            "pub": 67,
            "calc": null,
            "notes": []
          },
          {
            "use": 53,
            "pub": 53,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 26,
            "pub": 26,
            "calc": null,
            "notes": []
          },
          {
            "use": 13,
            "pub": 13,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 248,
            "pub": 248,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 202,
            "pub": 202,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 192,
            "calc": 102,
            "notes": [
              "SF882 Table 8-3 typo at $6 / $1.60 (pub 192); use calculator 102 (Sam \u00a73.1)."
            ]
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 243,
            "pub": 243,
            "calc": null,
            "notes": []
          },
          {
            "use": 233,
            "pub": 233,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 203,
            "pub": 203,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 185,
            "pub": 185,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 248,
            "pub": 248,
            "calc": null,
            "notes": []
          },
          {
            "use": 239,
            "pub": 239,
            "calc": null,
            "notes": []
          },
          {
            "use": 231,
            "pub": 231,
            "calc": null,
            "notes": []
          },
          {
            "use": 222,
            "pub": 222,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 163,
            "pub": 163,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 244,
            "pub": 244,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 229,
            "pub": 229,
            "calc": null,
            "notes": []
          },
          {
            "use": 221,
            "pub": 221,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 198,
            "pub": 198,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 248,
            "pub": 248,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 234,
            "pub": 234,
            "calc": null,
            "notes": []
          },
          {
            "use": 228,
            "pub": 228,
            "calc": null,
            "notes": []
          },
          {
            "use": 222,
            "pub": 222,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 245,
            "pub": 245,
            "calc": null,
            "notes": []
          },
          {
            "use": 239,
            "pub": 239,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 225,
            "pub": 225,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 195,
            "pub": 195,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 248,
            "pub": 248,
            "calc": null,
            "notes": []
          },
          {
            "use": 242,
            "pub": 242,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 231,
            "pub": 213,
            "calc": 231,
            "notes": [
              "SF882 Table 8-3 transposition at $12 / $0.90 (pub 213); use calculator 231 (Sam \u00a73.1)."
            ]
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 208,
            "pub": 208,
            "calc": null,
            "notes": []
          },
          {
            "use": 202,
            "pub": 202,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "8-4": {
      "id": "8-4",
      "title": "SF882 Table 8-4 \u2014 Langdon region, conventional",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 49,
            "pub": 49,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 208,
            "pub": 208,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 73,
            "pub": 73,
            "calc": null,
            "notes": []
          },
          {
            "use": 51,
            "pub": 51,
            "calc": null,
            "notes": []
          },
          {
            "use": 32,
            "pub": 32,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 202,
            "pub": 202,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 67,
            "pub": 67,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 33,
            "pub": 33,
            "calc": null,
            "notes": []
          },
          {
            "use": 17,
            "pub": 17,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 211,
            "pub": 211,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 89,
            "pub": 89,
            "calc": null,
            "notes": []
          },
          {
            "use": 76,
            "pub": 76,
            "calc": null,
            "notes": []
          },
          {
            "use": 64,
            "pub": 64,
            "calc": null,
            "notes": []
          },
          {
            "use": 51,
            "pub": 51,
            "calc": null,
            "notes": []
          },
          {
            "use": 37,
            "pub": 37,
            "calc": null,
            "notes": []
          },
          {
            "use": 23,
            "pub": 23,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 94,
            "pub": 94,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 61,
            "pub": 61,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 39,
            "pub": 39,
            "calc": null,
            "notes": []
          },
          {
            "use": 28,
            "pub": 28,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 203,
            "pub": 203,
            "calc": null,
            "notes": []
          },
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          },
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 88,
            "pub": 88,
            "calc": null,
            "notes": []
          },
          {
            "use": 79,
            "pub": 79,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 192,
            "pub": 192,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 108,
            "pub": 108,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 199,
            "pub": 199,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 211,
            "pub": 211,
            "calc": null,
            "notes": []
          },
          {
            "use": 204,
            "pub": 204,
            "calc": null,
            "notes": []
          },
          {
            "use": 198,
            "pub": 198,
            "calc": null,
            "notes": []
          },
          {
            "use": 192,
            "pub": 192,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 163,
            "pub": 163,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 215,
            "pub": 215,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 202,
            "pub": 202,
            "calc": null,
            "notes": []
          },
          {
            "use": 195,
            "pub": 195,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "8-5": {
      "id": "8-5",
      "title": "SF882 Table 8-5 \u2014 Langdon region, long-term no-till",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 44,
            "pub": 44,
            "calc": null,
            "notes": []
          },
          {
            "use": 9,
            "pub": 9,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 55,
            "pub": 55,
            "calc": null,
            "notes": []
          },
          {
            "use": 33,
            "pub": 33,
            "calc": null,
            "notes": []
          },
          {
            "use": 11,
            "pub": 11,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 43,
            "pub": 43,
            "calc": null,
            "notes": []
          },
          {
            "use": 27,
            "pub": 27,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 76,
            "pub": 76,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          },
          {
            "use": 49,
            "pub": 49,
            "calc": null,
            "notes": []
          },
          {
            "use": 36,
            "pub": 36,
            "calc": null,
            "notes": []
          },
          {
            "use": 24,
            "pub": 24,
            "calc": null,
            "notes": []
          },
          {
            "use": 11,
            "pub": 11,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 88,
            "pub": 88,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 66,
            "pub": 66,
            "calc": null,
            "notes": []
          },
          {
            "use": 54,
            "pub": 54,
            "calc": null,
            "notes": []
          },
          {
            "use": 43,
            "pub": 43,
            "calc": null,
            "notes": []
          },
          {
            "use": 32,
            "pub": 32,
            "calc": null,
            "notes": []
          },
          {
            "use": 21,
            "pub": 21,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 163,
            "pub": 163,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 76,
            "pub": 76,
            "calc": null,
            "notes": []
          },
          {
            "use": 67,
            "pub": 67,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 48,
            "pub": 48,
            "calc": null,
            "notes": []
          },
          {
            "use": 39,
            "pub": 39,
            "calc": null,
            "notes": []
          },
          {
            "use": 29,
            "pub": 29,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 43,
            "pub": 43,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 76,
            "pub": 76,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 62,
            "pub": 62,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 89,
            "pub": 89,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "8-6": {
      "id": "8-6",
      "title": "SF882 Table 8-6 \u2014 East, high-clay (&gt;35% clay), low N-loss risk",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 29,
            "pub": 29,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 234,
            "pub": 234,
            "calc": 224,
            "notes": [
              "Approved Nov 27 (item 3, Adam’s pick): use printed 234. Note: calculator says 224."
            ]
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 39,
            "pub": 39,
            "calc": null,
            "notes": []
          },
          {
            "use": 21,
            "pub": 21,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 211,
            "pub": 211,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 44,
            "pub": 44,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 202,
            "pub": 202,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 235,
            "pub": 235,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 215,
            "pub": 215,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 233,
            "pub": 233,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 217,
            "pub": 217,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          },
          {
            "use": 185,
            "pub": 185,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 246,
            "pub": 246,
            "calc": null,
            "notes": []
          },
          {
            "use": 239,
            "pub": 239,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 217,
            "pub": 217,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 204,
            "pub": 204,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 190,
            "pub": 190,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 244,
            "pub": 244,
            "calc": null,
            "notes": []
          },
          {
            "use": 238,
            "pub": 238,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 200,
            "pub": 200,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 181,
            "pub": 181,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 163,
            "pub": 163,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 242,
            "pub": 242,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 231,
            "pub": 231,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 208,
            "pub": 208,
            "calc": null,
            "notes": []
          },
          {
            "use": 202,
            "pub": 202,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 246,
            "pub": 246,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 236,
            "pub": 236,
            "calc": null,
            "notes": []
          },
          {
            "use": 230,
            "pub": 230,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 204,
            "pub": 204,
            "calc": null,
            "notes": []
          },
          {
            "use": 199,
            "pub": 199,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 179,
            "pub": 179,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 244,
            "pub": 244,
            "calc": null,
            "notes": []
          },
          {
            "use": 239,
            "pub": 239,
            "calc": null,
            "notes": []
          },
          {
            "use": 235,
            "pub": 235,
            "calc": null,
            "notes": []
          },
          {
            "use": 230,
            "pub": 230,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 215,
            "pub": 215,
            "calc": null,
            "notes": []
          },
          {
            "use": 211,
            "pub": 211,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 192,
            "pub": 192,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "8-7": {
      "id": "8-7",
      "title": "SF882 Table 8-7 \u2014 East, high-clay, high N-loss risk (cap 150 pre-plant)",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 29,
            "pub": 29,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 39,
            "pub": 39,
            "calc": null,
            "notes": []
          },
          {
            "use": 21,
            "pub": 21,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 44,
            "pub": 44,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "8-8": {
      "id": "8-8",
      "title": "SF882 Table 8-8 \u2014 East, medium texture, low N-loss risk",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 231,
            "pub": 231,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 22,
            "pub": 22,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 22,
            "pub": 22,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 41,
            "pub": 41,
            "calc": null,
            "notes": []
          },
          {
            "use": 22,
            "pub": 22,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 245,
            "pub": 245,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 216,
            "pub": 216,
            "calc": null,
            "notes": []
          },
          {
            "use": 203,
            "pub": 203,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 64,
            "pub": 64,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 36,
            "pub": 36,
            "calc": null,
            "notes": []
          },
          {
            "use": 22,
            "pub": 22,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 243,
            "pub": 243,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 221,
            "pub": 221,
            "calc": null,
            "notes": []
          },
          {
            "use": 211,
            "pub": 211,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 181,
            "pub": 181,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 222,
            "pub": 222,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 204,
            "pub": 204,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 239,
            "pub": 239,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 215,
            "pub": 215,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 200,
            "pub": 200,
            "calc": null,
            "notes": []
          },
          {
            "use": 192,
            "pub": 192,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 245,
            "pub": 245,
            "calc": null,
            "notes": []
          },
          {
            "use": 238,
            "pub": 238,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 217,
            "pub": 217,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 203,
            "pub": 203,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 244,
            "pub": 244,
            "calc": null,
            "notes": []
          },
          {
            "use": 238,
            "pub": 238,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 199,
            "pub": 199,
            "calc": null,
            "notes": []
          },
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          },
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 243,
            "pub": 243,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 202,
            "pub": 202,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 190,
            "pub": 190,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "8-9": {
      "id": "8-9",
      "title": "SF882 Table 8-9 \u2014 East, medium texture, high N-loss risk (cap 150 pre-plant)",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 22,
            "pub": 22,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 22,
            "pub": 22,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 41,
            "pub": 41,
            "calc": null,
            "notes": []
          },
          {
            "use": 22,
            "pub": 22,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 64,
            "pub": 64,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 36,
            "pub": 36,
            "calc": null,
            "notes": []
          },
          {
            "use": 22,
            "pub": 22,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": 161,
            "notes": [
              "SF882 Table 8-9 pre-plant cap 150 (calculator is higher). Use 150 (Sam \u00a73.1)."
            ]
          }
        ],
        "11": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": 174,
            "notes": [
              "SF882 Table 8-9 pre-plant cap 150 (calculator is higher). Use 150 (Sam \u00a73.1)."
            ]
          }
        ],
        "12": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": 184,
            "notes": [
              "SF882 Table 8-9 pre-plant cap 150 (calculator is higher). Use 150 (Sam \u00a73.1)."
            ]
          }
        ]
      }
    },
    "8-10": {
      "id": "8-10",
      "title": "SF882 Table 8-10 \u2014 Irrigated (season total)",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        2.0,
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0
      ],
      "rows": {
        "2": [
          {
            "use": 255,
            "pub": 255,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 228,
            "pub": 228,
            "calc": null,
            "notes": []
          },
          {
            "use": 215,
            "pub": 215,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 44,
            "pub": 44,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 17,
            "pub": 17,
            "calc": null,
            "notes": []
          }
        ],
        "3": [
          {
            "use": 263,
            "pub": 263,
            "calc": null,
            "notes": []
          },
          {
            "use": 254,
            "pub": 254,
            "calc": null,
            "notes": []
          },
          {
            "use": 245,
            "pub": 245,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 228,
            "pub": 228,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 268,
            "pub": 268,
            "calc": null,
            "notes": []
          },
          {
            "use": 262,
            "pub": 262,
            "calc": null,
            "notes": []
          },
          {
            "use": 256,
            "pub": 256,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 244,
            "pub": 244,
            "calc": null,
            "notes": []
          },
          {
            "use": 238,
            "pub": 238,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 208,
            "pub": 208,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 195,
            "pub": 195,
            "calc": null,
            "notes": []
          },
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 272,
            "pub": 272,
            "calc": null,
            "notes": []
          },
          {
            "use": 267,
            "pub": 267,
            "calc": null,
            "notes": []
          },
          {
            "use": 262,
            "pub": 262,
            "calc": null,
            "notes": []
          },
          {
            "use": 257,
            "pub": 257,
            "calc": null,
            "notes": []
          },
          {
            "use": 252,
            "pub": 252,
            "calc": null,
            "notes": []
          },
          {
            "use": 247,
            "pub": 247,
            "calc": null,
            "notes": []
          },
          {
            "use": 242,
            "pub": 242,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 217,
            "pub": 217,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 273,
            "pub": 273,
            "calc": null,
            "notes": []
          },
          {
            "use": 268,
            "pub": 268,
            "calc": null,
            "notes": []
          },
          {
            "use": 263,
            "pub": 263,
            "calc": null,
            "notes": []
          },
          {
            "use": 258,
            "pub": 258,
            "calc": null,
            "notes": []
          },
          {
            "use": 253,
            "pub": 253,
            "calc": null,
            "notes": []
          },
          {
            "use": 248,
            "pub": 248,
            "calc": null,
            "notes": []
          },
          {
            "use": 243,
            "pub": 243,
            "calc": null,
            "notes": []
          },
          {
            "use": 238,
            "pub": 238,
            "calc": null,
            "notes": []
          },
          {
            "use": 233,
            "pub": 233,
            "calc": null,
            "notes": []
          },
          {
            "use": 230,
            "pub": 230,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 215,
            "pub": 215,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 274,
            "pub": 274,
            "calc": null,
            "notes": []
          },
          {
            "use": 269,
            "pub": 269,
            "calc": null,
            "notes": []
          },
          {
            "use": 264,
            "pub": 264,
            "calc": null,
            "notes": []
          },
          {
            "use": 259,
            "pub": 259,
            "calc": null,
            "notes": []
          },
          {
            "use": 254,
            "pub": 254,
            "calc": null,
            "notes": []
          },
          {
            "use": 249,
            "pub": 249,
            "calc": null,
            "notes": []
          },
          {
            "use": 244,
            "pub": 244,
            "calc": null,
            "notes": []
          },
          {
            "use": 239,
            "pub": 239,
            "calc": null,
            "notes": []
          },
          {
            "use": 234,
            "pub": 234,
            "calc": null,
            "notes": []
          },
          {
            "use": 231,
            "pub": 231,
            "calc": null,
            "notes": []
          },
          {
            "use": 227,
            "pub": 227,
            "calc": null,
            "notes": []
          },
          {
            "use": 225,
            "pub": 225,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 221,
            "pub": 221,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 216,
            "pub": 216,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 205,
            "pub": 205,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 275,
            "pub": 275,
            "calc": null,
            "notes": []
          },
          {
            "use": 270,
            "pub": 270,
            "calc": null,
            "notes": []
          },
          {
            "use": 265,
            "pub": 265,
            "calc": null,
            "notes": []
          },
          {
            "use": 260,
            "pub": 260,
            "calc": null,
            "notes": []
          },
          {
            "use": 255,
            "pub": 255,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 245,
            "pub": 245,
            "calc": null,
            "notes": []
          },
          {
            "use": 240,
            "pub": 240,
            "calc": null,
            "notes": []
          },
          {
            "use": 235,
            "pub": 235,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 228,
            "pub": 228,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 222,
            "pub": 222,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 217,
            "pub": 217,
            "calc": null,
            "notes": []
          },
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 276,
            "pub": 276,
            "calc": null,
            "notes": []
          },
          {
            "use": 271,
            "pub": 271,
            "calc": null,
            "notes": []
          },
          {
            "use": 266,
            "pub": 266,
            "calc": null,
            "notes": []
          },
          {
            "use": 261,
            "pub": 261,
            "calc": null,
            "notes": []
          },
          {
            "use": 256,
            "pub": 256,
            "calc": null,
            "notes": []
          },
          {
            "use": 251,
            "pub": 251,
            "calc": null,
            "notes": []
          },
          {
            "use": 246,
            "pub": 246,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 236,
            "pub": 236,
            "calc": null,
            "notes": []
          },
          {
            "use": 233,
            "pub": 233,
            "calc": null,
            "notes": []
          },
          {
            "use": 229,
            "pub": 229,
            "calc": null,
            "notes": []
          },
          {
            "use": 227,
            "pub": 227,
            "calc": null,
            "notes": []
          },
          {
            "use": 225,
            "pub": 225,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 215,
            "pub": 215,
            "calc": null,
            "notes": []
          },
          {
            "use": 211,
            "pub": 211,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 277,
            "pub": 277,
            "calc": null,
            "notes": []
          },
          {
            "use": 272,
            "pub": 272,
            "calc": null,
            "notes": []
          },
          {
            "use": 267,
            "pub": 267,
            "calc": null,
            "notes": []
          },
          {
            "use": 262,
            "pub": 262,
            "calc": null,
            "notes": []
          },
          {
            "use": 257,
            "pub": 257,
            "calc": null,
            "notes": []
          },
          {
            "use": 252,
            "pub": 252,
            "calc": null,
            "notes": []
          },
          {
            "use": 247,
            "pub": 247,
            "calc": null,
            "notes": []
          },
          {
            "use": 242,
            "pub": 242,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 234,
            "pub": 234,
            "calc": null,
            "notes": []
          },
          {
            "use": 230,
            "pub": 230,
            "calc": null,
            "notes": []
          },
          {
            "use": 228,
            "pub": 228,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 221,
            "pub": 221,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 216,
            "pub": 216,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 208,
            "pub": 208,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 278,
            "pub": 278,
            "calc": null,
            "notes": []
          },
          {
            "use": 273,
            "pub": 273,
            "calc": null,
            "notes": []
          },
          {
            "use": 268,
            "pub": 268,
            "calc": null,
            "notes": []
          },
          {
            "use": 263,
            "pub": 263,
            "calc": null,
            "notes": []
          },
          {
            "use": 258,
            "pub": 258,
            "calc": null,
            "notes": []
          },
          {
            "use": 253,
            "pub": 253,
            "calc": null,
            "notes": []
          },
          {
            "use": 248,
            "pub": 248,
            "calc": null,
            "notes": []
          },
          {
            "use": 243,
            "pub": 243,
            "calc": null,
            "notes": []
          },
          {
            "use": 238,
            "pub": 238,
            "calc": null,
            "notes": []
          },
          {
            "use": 235,
            "pub": 235,
            "calc": null,
            "notes": []
          },
          {
            "use": 231,
            "pub": 231,
            "calc": null,
            "notes": []
          },
          {
            "use": 229,
            "pub": 229,
            "calc": null,
            "notes": []
          },
          {
            "use": 227,
            "pub": 227,
            "calc": null,
            "notes": []
          },
          {
            "use": 225,
            "pub": 225,
            "calc": null,
            "notes": []
          },
          {
            "use": 222,
            "pub": 222,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 217,
            "pub": 217,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 279,
            "pub": 279,
            "calc": null,
            "notes": []
          },
          {
            "use": 274,
            "pub": 274,
            "calc": null,
            "notes": []
          },
          {
            "use": 269,
            "pub": 269,
            "calc": null,
            "notes": []
          },
          {
            "use": 264,
            "pub": 264,
            "calc": null,
            "notes": []
          },
          {
            "use": 259,
            "pub": 259,
            "calc": null,
            "notes": []
          },
          {
            "use": 254,
            "pub": 254,
            "calc": null,
            "notes": []
          },
          {
            "use": 249,
            "pub": 249,
            "calc": null,
            "notes": []
          },
          {
            "use": 244,
            "pub": 244,
            "calc": null,
            "notes": []
          },
          {
            "use": 239,
            "pub": 239,
            "calc": null,
            "notes": []
          },
          {
            "use": 236,
            "pub": 236,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 230,
            "pub": 230,
            "calc": null,
            "notes": []
          },
          {
            "use": 228,
            "pub": 228,
            "calc": null,
            "notes": []
          },
          {
            "use": 226,
            "pub": 226,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 221,
            "pub": 221,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "25-1": {
      "id": "25-1",
      "title": "SF882 Table 25-1 \u2014 Langdon region, conventional till, low productivity",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0,
        13.0,
        14.0,
        15.0
      ],
      "rows": {
        "3": [
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 62,
            "pub": 62,
            "calc": null,
            "notes": []
          },
          {
            "use": 37,
            "pub": 37,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 66,
            "pub": 66,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 42,
            "pub": 42,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 14,
            "pub": 14,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 71,
            "pub": 71,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 41,
            "pub": 41,
            "calc": null,
            "notes": []
          },
          {
            "use": 22,
            "pub": 22,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 94,
            "pub": 94,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 16,
            "pub": 16,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": 138,
            "notes": [
              "Differs from NDSU online calculator (pub 118, calc 138). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 73,
            "pub": 73,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 17,
            "pub": 17,
            "calc": null,
            "notes": []
          },
          {
            "use": 13,
            "pub": 13,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 56,
            "pub": 56,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 35,
            "pub": 35,
            "calc": null,
            "notes": []
          },
          {
            "use": 34,
            "pub": 34,
            "calc": null,
            "notes": []
          },
          {
            "use": 23,
            "pub": 23,
            "calc": null,
            "notes": []
          },
          {
            "use": 11,
            "pub": 11,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 66,
            "pub": 66,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 39,
            "pub": 39,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 89,
            "pub": 89,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 73,
            "pub": 73,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 42,
            "pub": 42,
            "calc": null,
            "notes": []
          },
          {
            "use": 33,
            "pub": 33,
            "calc": null,
            "notes": []
          }
        ],
        "13": [
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 73,
            "pub": 73,
            "calc": null,
            "notes": []
          },
          {
            "use": 66,
            "pub": 66,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 53,
            "pub": 53,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 46,
            "pub": 46,
            "calc": null,
            "notes": []
          }
        ],
        "14": [
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": 123,
            "notes": [
              "Differs from NDSU online calculator (pub 127, calc 123). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 67,
            "pub": 67,
            "calc": null,
            "notes": []
          },
          {
            "use": 61,
            "pub": 61,
            "calc": null,
            "notes": []
          },
          {
            "use": 55,
            "pub": 55,
            "calc": null,
            "notes": []
          },
          {
            "use": 48,
            "pub": 48,
            "calc": null,
            "notes": []
          }
        ],
        "15": [
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 62,
            "pub": 62,
            "calc": null,
            "notes": []
          },
          {
            "use": 56,
            "pub": 56,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "25-2": {
      "id": "25-2",
      "title": "SF882 Table 25-2 \u2014 Langdon region, conventional till, medium productivity",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0,
        13.0,
        14.0,
        15.0
      ],
      "rows": {
        "3": [
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 15,
            "pub": 15,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 25,
            "pub": 25,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 35,
            "pub": 35,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 25,
            "pub": 25,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 55,
            "pub": 55,
            "calc": null,
            "notes": []
          },
          {
            "use": 35,
            "pub": 35,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 15,
            "pub": 15,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          },
          {
            "use": 55,
            "pub": 55,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 25,
            "pub": 25,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 35,
            "pub": 35,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 62,
            "pub": 62,
            "calc": null,
            "notes": []
          },
          {
            "use": 54,
            "pub": 54,
            "calc": null,
            "notes": []
          },
          {
            "use": 46,
            "pub": 46,
            "calc": null,
            "notes": []
          }
        ],
        "13": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          }
        ],
        "14": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 67,
            "pub": 67,
            "calc": null,
            "notes": []
          }
        ],
        "15": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 81,
            "pub": 81,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "25-3": {
      "id": "25-3",
      "title": "SF882 Table 25-3 \u2014 Langdon region, conventional till, high productivity",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0,
        13.0,
        14.0,
        15.0
      ],
      "rows": {
        "3": [
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 163,
            "pub": 163,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 35,
            "pub": 35,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 76,
            "pub": 76,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 88,
            "pub": 88,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 89,
            "pub": 89,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 94,
            "pub": 94,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          }
        ],
        "13": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          }
        ],
        "14": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          }
        ],
        "15": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "25-4": {
      "id": "25-4",
      "title": "SF882 Table 25-4 \u2014 Eastern region, conventional till, low productivity",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0,
        13.0,
        14.0,
        15.0
      ],
      "rows": {
        "3": [
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 39,
            "pub": 39,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 34,
            "pub": 34,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 44,
            "pub": 44,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 71,
            "pub": 71,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 163,
            "pub": 163,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 46,
            "pub": 46,
            "calc": null,
            "notes": []
          },
          {
            "use": 29,
            "pub": 29,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 43,
            "pub": 43,
            "calc": null,
            "notes": []
          },
          {
            "use": 29,
            "pub": 29,
            "calc": null,
            "notes": []
          },
          {
            "use": 13,
            "pub": 13,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          },
          {
            "use": 64,
            "pub": 64,
            "calc": null,
            "notes": []
          },
          {
            "use": 53,
            "pub": 53,
            "calc": null,
            "notes": []
          },
          {
            "use": 41,
            "pub": 41,
            "calc": null,
            "notes": []
          },
          {
            "use": 28,
            "pub": 28,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 88,
            "pub": 88,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 88,
            "pub": 88,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          }
        ],
        "13": [
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 76,
            "pub": 76,
            "calc": null,
            "notes": []
          }
        ],
        "14": [
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": 110,
            "notes": [
              "Differs from NDSU online calculator (pub 112, calc 110). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          }
        ],
        "15": [
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "25-5": {
      "id": "25-5",
      "title": "SF882 Table 25-5 \u2014 Eastern region, conventional till, medium productivity",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0,
        13.0,
        14.0,
        15.0
      ],
      "rows": {
        "3": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 42,
            "pub": 42,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 33,
            "pub": 33,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 29,
            "pub": 29,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 49,
            "pub": 49,
            "calc": null,
            "notes": []
          },
          {
            "use": 28,
            "pub": 28,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 185,
            "pub": 185,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 76,
            "pub": 76,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 44,
            "pub": 44,
            "calc": null,
            "notes": []
          },
          {
            "use": 27,
            "pub": 27,
            "calc": null,
            "notes": []
          },
          {
            "use": 8,
            "pub": 8,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 81,
            "pub": 81,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 54,
            "pub": 54,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 26,
            "pub": 26,
            "calc": null,
            "notes": []
          },
          {
            "use": 11,
            "pub": 11,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 73,
            "pub": 73,
            "calc": null,
            "notes": []
          },
          {
            "use": 62,
            "pub": 62,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 38,
            "pub": 38,
            "calc": null,
            "notes": []
          },
          {
            "use": 26,
            "pub": 26,
            "calc": null,
            "notes": []
          },
          {
            "use": 13,
            "pub": 13,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 36,
            "pub": 36,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 179,
            "pub": 179,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 89,
            "pub": 89,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 71,
            "pub": 71,
            "calc": null,
            "notes": []
          },
          {
            "use": 61,
            "pub": 61,
            "calc": null,
            "notes": []
          },
          {
            "use": 53,
            "pub": 53,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          },
          {
            "use": 67,
            "pub": 67,
            "calc": null,
            "notes": []
          }
        ],
        "13": [
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 181,
            "pub": 181,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          }
        ],
        "14": [
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          }
        ],
        "15": [
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 94,
            "pub": 94,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "25-6": {
      "id": "25-6",
      "title": "SF882 Table 25-6 \u2014 Eastern region, conventional till, high productivity",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0,
        13.0,
        14.0,
        15.0
      ],
      "rows": {
        "3": [
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 202,
            "pub": 202,
            "calc": null,
            "notes": []
          },
          {
            "use": 185,
            "pub": 185,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 81,
            "pub": 81,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 35,
            "pub": 35,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 227,
            "pub": 227,
            "calc": null,
            "notes": []
          },
          {
            "use": 213,
            "pub": 213,
            "calc": null,
            "notes": []
          },
          {
            "use": 199,
            "pub": 199,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 15,
            "pub": 15,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 233,
            "pub": 233,
            "calc": null,
            "notes": []
          },
          {
            "use": 221,
            "pub": 221,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 227,
            "pub": 227,
            "calc": null,
            "notes": []
          },
          {
            "use": 216,
            "pub": 216,
            "calc": null,
            "notes": []
          },
          {
            "use": 205,
            "pub": 205,
            "calc": null,
            "notes": []
          },
          {
            "use": 195,
            "pub": 195,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 173,
            "pub": 173,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 88,
            "pub": 88,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 43,
            "pub": 43,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 231,
            "pub": 231,
            "calc": null,
            "notes": []
          },
          {
            "use": 222,
            "pub": 222,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 203,
            "pub": 203,
            "calc": null,
            "notes": []
          },
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 88,
            "pub": 88,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 244,
            "pub": 244,
            "calc": null,
            "notes": []
          },
          {
            "use": 235,
            "pub": 235,
            "calc": null,
            "notes": []
          },
          {
            "use": 227,
            "pub": 227,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 205,
            "pub": 205,
            "calc": null,
            "notes": []
          },
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 246,
            "pub": 246,
            "calc": null,
            "notes": []
          },
          {
            "use": 238,
            "pub": 238,
            "calc": null,
            "notes": []
          },
          {
            "use": 231,
            "pub": 231,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 215,
            "pub": 215,
            "calc": null,
            "notes": []
          },
          {
            "use": 207,
            "pub": 207,
            "calc": null,
            "notes": []
          },
          {
            "use": 199,
            "pub": 199,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 248,
            "pub": 248,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 234,
            "pub": 234,
            "calc": null,
            "notes": []
          },
          {
            "use": 227,
            "pub": 227,
            "calc": null,
            "notes": []
          },
          {
            "use": 220,
            "pub": 220,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 205,
            "pub": 205,
            "calc": null,
            "notes": []
          },
          {
            "use": 198,
            "pub": 198,
            "calc": null,
            "notes": []
          },
          {
            "use": 191,
            "pub": 191,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 243,
            "pub": 243,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 230,
            "pub": 230,
            "calc": null,
            "notes": []
          },
          {
            "use": 223,
            "pub": 223,
            "calc": null,
            "notes": []
          },
          {
            "use": 217,
            "pub": 217,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 203,
            "pub": 203,
            "calc": null,
            "notes": []
          },
          {
            "use": 197,
            "pub": 197,
            "calc": null,
            "notes": []
          },
          {
            "use": 190,
            "pub": 190,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 245,
            "pub": 245,
            "calc": null,
            "notes": []
          },
          {
            "use": 239,
            "pub": 239,
            "calc": null,
            "notes": []
          },
          {
            "use": 233,
            "pub": 233,
            "calc": null,
            "notes": []
          },
          {
            "use": 227,
            "pub": 227,
            "calc": null,
            "notes": []
          },
          {
            "use": 221,
            "pub": 221,
            "calc": null,
            "notes": []
          },
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 208,
            "pub": 208,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          }
        ],
        "13": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 247,
            "pub": 247,
            "calc": null,
            "notes": []
          },
          {
            "use": 241,
            "pub": 241,
            "calc": null,
            "notes": []
          },
          {
            "use": 235,
            "pub": 235,
            "calc": null,
            "notes": []
          },
          {
            "use": 230,
            "pub": 230,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 218,
            "pub": 218,
            "calc": null,
            "notes": []
          },
          {
            "use": 212,
            "pub": 212,
            "calc": null,
            "notes": []
          },
          {
            "use": 206,
            "pub": 206,
            "calc": null,
            "notes": []
          },
          {
            "use": 201,
            "pub": 201,
            "calc": null,
            "notes": []
          },
          {
            "use": 195,
            "pub": 195,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          }
        ],
        "14": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 247,
            "pub": 247,
            "calc": null,
            "notes": []
          },
          {
            "use": 243,
            "pub": 243,
            "calc": null,
            "notes": []
          },
          {
            "use": 237,
            "pub": 237,
            "calc": null,
            "notes": []
          },
          {
            "use": 232,
            "pub": 232,
            "calc": null,
            "notes": []
          },
          {
            "use": 227,
            "pub": 227,
            "calc": null,
            "notes": []
          },
          {
            "use": 221,
            "pub": 221,
            "calc": null,
            "notes": []
          },
          {
            "use": 216,
            "pub": 216,
            "calc": null,
            "notes": []
          },
          {
            "use": 210,
            "pub": 210,
            "calc": null,
            "notes": []
          },
          {
            "use": 205,
            "pub": 205,
            "calc": null,
            "notes": []
          },
          {
            "use": 199,
            "pub": 199,
            "calc": null,
            "notes": []
          },
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          }
        ],
        "15": [
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 250,
            "pub": 250,
            "calc": null,
            "notes": []
          },
          {
            "use": 245,
            "pub": 245,
            "calc": null,
            "notes": []
          },
          {
            "use": 239,
            "pub": 239,
            "calc": null,
            "notes": []
          },
          {
            "use": 235,
            "pub": 235,
            "calc": 234,
            "notes": [
              "Differs from NDSU online calculator (pub 235, calc 234). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 229,
            "pub": 229,
            "calc": null,
            "notes": []
          },
          {
            "use": 224,
            "pub": 224,
            "calc": null,
            "notes": []
          },
          {
            "use": 219,
            "pub": 219,
            "calc": null,
            "notes": []
          },
          {
            "use": 214,
            "pub": 214,
            "calc": null,
            "notes": []
          },
          {
            "use": 209,
            "pub": 209,
            "calc": null,
            "notes": []
          },
          {
            "use": 204,
            "pub": 204,
            "calc": null,
            "notes": []
          },
          {
            "use": 198,
            "pub": 198,
            "calc": null,
            "notes": []
          },
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          },
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "25-7": {
      "id": "25-7",
      "title": "SF882 Table 25-7 \u2014 Western region, conventional till, low productivity",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0,
        13.0,
        14.0,
        15.0
      ],
      "rows": {
        "3": [
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 76,
            "pub": 76,
            "calc": null,
            "notes": []
          },
          {
            "use": 59,
            "pub": 59,
            "calc": null,
            "notes": []
          },
          {
            "use": 55,
            "pub": 55,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": 0,
            "notes": [
              "Differs from NDSU online calculator (pub 30, calc 0). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 54,
            "pub": 54,
            "calc": null,
            "notes": []
          },
          {
            "use": 42,
            "pub": 42,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 71,
            "pub": 71,
            "calc": 72,
            "notes": [
              "Differs from NDSU online calculator (pub 71, calc 72). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 64,
            "pub": 64,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 33,
            "pub": 33,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 108,
            "pub": 108,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 66,
            "pub": 66,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 28,
            "pub": 28,
            "calc": null,
            "notes": []
          },
          {
            "use": 9,
            "pub": 9,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 51,
            "pub": 51,
            "calc": null,
            "notes": []
          },
          {
            "use": 39,
            "pub": 39,
            "calc": null,
            "notes": []
          },
          {
            "use": 26,
            "pub": 26,
            "calc": null,
            "notes": []
          },
          {
            "use": 11,
            "pub": 11,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 99,
            "pub": 99,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 64,
            "pub": 64,
            "calc": null,
            "notes": []
          },
          {
            "use": 66,
            "pub": 66,
            "calc": null,
            "notes": []
          },
          {
            "use": 57,
            "pub": 57,
            "calc": null,
            "notes": []
          },
          {
            "use": 55,
            "pub": 55,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 35,
            "pub": 35,
            "calc": null,
            "notes": []
          },
          {
            "use": 25,
            "pub": 25,
            "calc": null,
            "notes": []
          },
          {
            "use": 13,
            "pub": 13,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 72,
            "pub": 72,
            "calc": null,
            "notes": []
          },
          {
            "use": 73,
            "pub": 73,
            "calc": null,
            "notes": []
          },
          {
            "use": 64,
            "pub": 64,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 46,
            "pub": 46,
            "calc": null,
            "notes": []
          },
          {
            "use": 35,
            "pub": 35,
            "calc": null,
            "notes": []
          },
          {
            "use": 41,
            "pub": 41,
            "calc": null,
            "notes": []
          },
          {
            "use": 13,
            "pub": 13,
            "calc": 33,
            "notes": [
              "Differs from NDSU online calculator (pub 13, calc 33). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 11,
            "pub": 11,
            "calc": 15,
            "notes": [
              "Differs from NDSU online calculator (pub 11, calc 15). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 88,
            "pub": 88,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 62,
            "pub": 62,
            "calc": null,
            "notes": []
          },
          {
            "use": 59,
            "pub": 59,
            "calc": null,
            "notes": []
          },
          {
            "use": 54,
            "pub": 54,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 44,
            "pub": 44,
            "calc": 34,
            "notes": [
              "Differs from NDSU online calculator (pub 44, calc 34). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 23,
            "pub": 23,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 15,
            "pub": 15,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 116,
            "pub": 116,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 79,
            "pub": 79,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          },
          {
            "use": 56,
            "pub": 56,
            "calc": null,
            "notes": []
          },
          {
            "use": 47,
            "pub": 47,
            "calc": null,
            "notes": []
          },
          {
            "use": 42,
            "pub": 42,
            "calc": null,
            "notes": []
          },
          {
            "use": 38,
            "pub": 38,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 118,
            "pub": 118,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 94,
            "pub": 94,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 88,
            "pub": 88,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 79,
            "pub": 79,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 64,
            "pub": 64,
            "calc": null,
            "notes": []
          },
          {
            "use": 59,
            "pub": 59,
            "calc": null,
            "notes": []
          },
          {
            "use": 48,
            "pub": 48,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          }
        ],
        "13": [
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 114,
            "pub": 114,
            "calc": null,
            "notes": []
          },
          {
            "use": 108,
            "pub": 108,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 94,
            "pub": 94,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 73,
            "pub": 73,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 56,
            "pub": 56,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          }
        ],
        "14": [
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 61,
            "pub": 61,
            "calc": null,
            "notes": []
          },
          {
            "use": 58,
            "pub": 58,
            "calc": null,
            "notes": []
          }
        ],
        "15": [
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 108,
            "pub": 108,
            "calc": 103,
            "notes": [
              "Differs from NDSU online calculator (pub 108, calc 103). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 89,
            "pub": 89,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 82,
            "pub": 82,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 66,
            "pub": 66,
            "calc": null,
            "notes": []
          },
          {
            "use": 62,
            "pub": 62,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "25-8": {
      "id": "25-8",
      "title": "SF882 Table 25-8 \u2014 Western region, conventional till, medium productivity",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0,
        13.0,
        14.0,
        15.0
      ],
      "rows": {
        "3": [
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 15,
            "pub": 15,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 115,
            "pub": 115,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 60,
            "pub": 60,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 117,
            "pub": 117,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 80,
            "pub": 80,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 55,
            "pub": 55,
            "calc": null,
            "notes": []
          },
          {
            "use": 45,
            "pub": 45,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 10,
            "pub": 10,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 146,
            "pub": 146,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": 114,
            "notes": [
              "Differs from NDSU online calculator (pub 102, calc 114). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": 130,
            "notes": [
              "Differs from NDSU online calculator (pub 113, calc 130). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 96,
            "pub": 96,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 50,
            "pub": 50,
            "calc": null,
            "notes": []
          },
          {
            "use": 40,
            "pub": 40,
            "calc": null,
            "notes": []
          },
          {
            "use": 30,
            "pub": 30,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": 138,
            "notes": [
              "Differs from NDSU online calculator (pub 127, calc 138). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 76,
            "pub": 76,
            "calc": null,
            "notes": []
          },
          {
            "use": 48,
            "pub": 48,
            "calc": null,
            "notes": []
          },
          {
            "use": 35,
            "pub": 35,
            "calc": null,
            "notes": []
          },
          {
            "use": 25,
            "pub": 25,
            "calc": null,
            "notes": []
          },
          {
            "use": 15,
            "pub": 15,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 188,
            "pub": 188,
            "calc": null,
            "notes": []
          },
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": 139,
            "notes": [
              "Differs from NDSU online calculator (pub 136, calc 139). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": 125,
            "notes": [
              "Differs from NDSU online calculator (pub 124, calc 125). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          },
          {
            "use": 38,
            "pub": 38,
            "calc": null,
            "notes": []
          },
          {
            "use": 20,
            "pub": 20,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 190,
            "pub": 190,
            "calc": null,
            "notes": []
          },
          {
            "use": 181,
            "pub": 181,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": 139,
            "notes": [
              "Differs from NDSU online calculator (pub 137, calc 139). Using publication (Sam \u00a73.4)."
            ]
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 124,
            "pub": 124,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          },
          {
            "use": 71,
            "pub": 71,
            "calc": null,
            "notes": []
          },
          {
            "use": 53,
            "pub": 53,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 192,
            "pub": 192,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 148,
            "pub": 148,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 153,
            "pub": 153,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          }
        ],
        "13": [
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 150,
            "pub": 150,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 121,
            "pub": 121,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          }
        ],
        "14": [
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 176,
            "pub": 176,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 162,
            "pub": 162,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 135,
            "pub": 135,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          }
        ],
        "15": [
          {
            "use": 196,
            "pub": 196,
            "calc": null,
            "notes": []
          },
          {
            "use": 190,
            "pub": 190,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 139,
            "pub": 139,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 126,
            "pub": 126,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          }
        ]
      }
    },
    "25-9": {
      "id": "25-9",
      "title": "SF882 Table 25-9 \u2014 Western region, conventional till, high productivity",
      "colPrices": [
        0.2,
        0.3,
        0.4,
        0.5,
        0.6,
        0.7,
        0.8,
        0.9,
        1.0,
        1.1,
        1.2,
        1.3,
        1.4,
        1.5,
        1.6,
        1.7,
        1.8,
        1.9,
        2.0
      ],
      "rowPrices": [
        3.0,
        4.0,
        5.0,
        6.0,
        7.0,
        8.0,
        9.0,
        10.0,
        11.0,
        12.0,
        13.0,
        14.0,
        15.0
      ],
      "rows": {
        "3": [
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 61,
            "pub": 61,
            "calc": null,
            "notes": []
          },
          {
            "use": 25,
            "pub": 25,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "4": [
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          },
          {
            "use": 52,
            "pub": 52,
            "calc": null,
            "notes": []
          },
          {
            "use": 26,
            "pub": 26,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "5": [
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 159,
            "pub": 159,
            "calc": null,
            "notes": []
          },
          {
            "use": 141,
            "pub": 141,
            "calc": null,
            "notes": []
          },
          {
            "use": 123,
            "pub": 123,
            "calc": null,
            "notes": []
          },
          {
            "use": 104,
            "pub": 104,
            "calc": null,
            "notes": []
          },
          {
            "use": 85,
            "pub": 85,
            "calc": null,
            "notes": []
          },
          {
            "use": 66,
            "pub": 66,
            "calc": null,
            "notes": []
          },
          {
            "use": 46,
            "pub": 46,
            "calc": null,
            "notes": []
          },
          {
            "use": 26,
            "pub": 26,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "6": [
          {
            "use": 178,
            "pub": 178,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 75,
            "pub": 75,
            "calc": null,
            "notes": []
          },
          {
            "use": 59,
            "pub": 59,
            "calc": null,
            "notes": []
          },
          {
            "use": 43,
            "pub": 43,
            "calc": null,
            "notes": []
          },
          {
            "use": 26,
            "pub": 26,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "7": [
          {
            "use": 182,
            "pub": 182,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 165,
            "pub": 165,
            "calc": null,
            "notes": []
          },
          {
            "use": 158,
            "pub": 158,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 122,
            "pub": 122,
            "calc": null,
            "notes": []
          },
          {
            "use": 108,
            "pub": 108,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 81,
            "pub": 81,
            "calc": null,
            "notes": []
          },
          {
            "use": 68,
            "pub": 68,
            "calc": null,
            "notes": []
          },
          {
            "use": 54,
            "pub": 54,
            "calc": null,
            "notes": []
          },
          {
            "use": 27,
            "pub": 27,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "8": [
          {
            "use": 185,
            "pub": 185,
            "calc": null,
            "notes": []
          },
          {
            "use": 174,
            "pub": 174,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 132,
            "pub": 132,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 109,
            "pub": 109,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 63,
            "pub": 63,
            "calc": null,
            "notes": []
          },
          {
            "use": 51,
            "pub": 51,
            "calc": null,
            "notes": []
          },
          {
            "use": 39,
            "pub": 39,
            "calc": null,
            "notes": []
          },
          {
            "use": 27,
            "pub": 27,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "9": [
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 168,
            "pub": 168,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 130,
            "pub": 130,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 110,
            "pub": 110,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 90,
            "pub": 90,
            "calc": null,
            "notes": []
          },
          {
            "use": 79,
            "pub": 79,
            "calc": null,
            "notes": []
          },
          {
            "use": 69,
            "pub": 69,
            "calc": null,
            "notes": []
          },
          {
            "use": 59,
            "pub": 59,
            "calc": null,
            "notes": []
          },
          {
            "use": 48,
            "pub": 48,
            "calc": null,
            "notes": []
          },
          {
            "use": 38,
            "pub": 38,
            "calc": null,
            "notes": []
          },
          {
            "use": 27,
            "pub": 27,
            "calc": null,
            "notes": []
          },
          {
            "use": 0,
            "pub": 0,
            "calc": null,
            "notes": []
          }
        ],
        "10": [
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 156,
            "pub": 156,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 129,
            "pub": 129,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 102,
            "pub": 102,
            "calc": null,
            "notes": []
          },
          {
            "use": 92,
            "pub": 92,
            "calc": null,
            "notes": []
          },
          {
            "use": 83,
            "pub": 83,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 65,
            "pub": 65,
            "calc": null,
            "notes": []
          },
          {
            "use": 55,
            "pub": 55,
            "calc": null,
            "notes": []
          },
          {
            "use": 46,
            "pub": 46,
            "calc": null,
            "notes": []
          },
          {
            "use": 37,
            "pub": 37,
            "calc": null,
            "notes": []
          }
        ],
        "11": [
          {
            "use": 190,
            "pub": 190,
            "calc": null,
            "notes": []
          },
          {
            "use": 181,
            "pub": 181,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 167,
            "pub": 167,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 152,
            "pub": 152,
            "calc": null,
            "notes": []
          },
          {
            "use": 144,
            "pub": 144,
            "calc": null,
            "notes": []
          },
          {
            "use": 136,
            "pub": 136,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 120,
            "pub": 120,
            "calc": null,
            "notes": []
          },
          {
            "use": 111,
            "pub": 111,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          },
          {
            "use": 86,
            "pub": 86,
            "calc": null,
            "notes": []
          },
          {
            "use": 78,
            "pub": 78,
            "calc": null,
            "notes": []
          },
          {
            "use": 70,
            "pub": 70,
            "calc": null,
            "notes": []
          },
          {
            "use": 61,
            "pub": 61,
            "calc": null,
            "notes": []
          },
          {
            "use": 53,
            "pub": 53,
            "calc": null,
            "notes": []
          }
        ],
        "12": [
          {
            "use": 192,
            "pub": 192,
            "calc": null,
            "notes": []
          },
          {
            "use": 184,
            "pub": 184,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 170,
            "pub": 170,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 142,
            "pub": 142,
            "calc": null,
            "notes": []
          },
          {
            "use": 134,
            "pub": 134,
            "calc": null,
            "notes": []
          },
          {
            "use": 127,
            "pub": 127,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 103,
            "pub": 103,
            "calc": null,
            "notes": []
          },
          {
            "use": 97,
            "pub": 97,
            "calc": null,
            "notes": []
          },
          {
            "use": 89,
            "pub": 89,
            "calc": null,
            "notes": []
          },
          {
            "use": 81,
            "pub": 81,
            "calc": null,
            "notes": []
          },
          {
            "use": 74,
            "pub": 74,
            "calc": null,
            "notes": []
          },
          {
            "use": 66,
            "pub": 66,
            "calc": null,
            "notes": []
          }
        ],
        "13": [
          {
            "use": 193,
            "pub": 193,
            "calc": null,
            "notes": []
          },
          {
            "use": 186,
            "pub": 186,
            "calc": null,
            "notes": []
          },
          {
            "use": 180,
            "pub": 180,
            "calc": null,
            "notes": []
          },
          {
            "use": 172,
            "pub": 172,
            "calc": null,
            "notes": []
          },
          {
            "use": 166,
            "pub": 166,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 160,
            "pub": 160,
            "calc": null,
            "notes": []
          },
          {
            "use": 154,
            "pub": 154,
            "calc": null,
            "notes": []
          },
          {
            "use": 147,
            "pub": 147,
            "calc": null,
            "notes": []
          },
          {
            "use": 140,
            "pub": 140,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 128,
            "pub": 128,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 112,
            "pub": 112,
            "calc": null,
            "notes": []
          },
          {
            "use": 105,
            "pub": 105,
            "calc": null,
            "notes": []
          },
          {
            "use": 98,
            "pub": 98,
            "calc": null,
            "notes": []
          },
          {
            "use": 91,
            "pub": 91,
            "calc": null,
            "notes": []
          },
          {
            "use": 84,
            "pub": 84,
            "calc": null,
            "notes": []
          },
          {
            "use": 77,
            "pub": 77,
            "calc": null,
            "notes": []
          }
        ],
        "14": [
          {
            "use": 194,
            "pub": 194,
            "calc": null,
            "notes": []
          },
          {
            "use": 187,
            "pub": 187,
            "calc": null,
            "notes": []
          },
          {
            "use": 181,
            "pub": 181,
            "calc": null,
            "notes": []
          },
          {
            "use": 175,
            "pub": 175,
            "calc": null,
            "notes": []
          },
          {
            "use": 169,
            "pub": 169,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 157,
            "pub": 157,
            "calc": null,
            "notes": []
          },
          {
            "use": 151,
            "pub": 151,
            "calc": null,
            "notes": []
          },
          {
            "use": 145,
            "pub": 145,
            "calc": null,
            "notes": []
          },
          {
            "use": 138,
            "pub": 138,
            "calc": null,
            "notes": []
          },
          {
            "use": 133,
            "pub": 133,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 106,
            "pub": 106,
            "calc": null,
            "notes": []
          },
          {
            "use": 100,
            "pub": 100,
            "calc": null,
            "notes": []
          },
          {
            "use": 93,
            "pub": 93,
            "calc": null,
            "notes": []
          },
          {
            "use": 87,
            "pub": 87,
            "calc": null,
            "notes": []
          }
        ],
        "15": [
          {
            "use": 195,
            "pub": 195,
            "calc": null,
            "notes": []
          },
          {
            "use": 189,
            "pub": 189,
            "calc": null,
            "notes": []
          },
          {
            "use": 183,
            "pub": 183,
            "calc": null,
            "notes": []
          },
          {
            "use": 177,
            "pub": 177,
            "calc": null,
            "notes": []
          },
          {
            "use": 171,
            "pub": 171,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 164,
            "pub": 164,
            "calc": null,
            "notes": []
          },
          {
            "use": 161,
            "pub": 161,
            "calc": null,
            "notes": []
          },
          {
            "use": 155,
            "pub": 155,
            "calc": null,
            "notes": []
          },
          {
            "use": 149,
            "pub": 149,
            "calc": null,
            "notes": []
          },
          {
            "use": 143,
            "pub": 143,
            "calc": null,
            "notes": []
          },
          {
            "use": 137,
            "pub": 137,
            "calc": null,
            "notes": []
          },
          {
            "use": 131,
            "pub": 131,
            "calc": null,
            "notes": []
          },
          {
            "use": 125,
            "pub": 125,
            "calc": null,
            "notes": []
          },
          {
            "use": 119,
            "pub": 119,
            "calc": null,
            "notes": []
          },
          {
            "use": 113,
            "pub": 113,
            "calc": null,
            "notes": []
          },
          {
            "use": 107,
            "pub": 107,
            "calc": null,
            "notes": []
          },
          {
            "use": 101,
            "pub": 101,
            "calc": null,
            "notes": []
          },
          {
            "use": 95,
            "pub": 95,
            "calc": null,
            "notes": []
          }
        ]
      }
    }
  }
}
  ;

  SOIL_N_TABLES.MANURE = {
    edition: '2026-11-27.10',
    spec: 'manure-credit-spec-sam.md',
    note: 'Year-one N credit factors and book values live in soil-rate-logic.js. N1–N5 and item 17 approved by Cole Nov 27, 2026 (year-one credit; year-2 = 0 per N5).'
  };
  const api = { SOIL_N_TABLES };
  if (typeof module !== 'undefined' &amp;&amp; module.exports) module.exports = api;
  root.DFCSoilNTables = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
