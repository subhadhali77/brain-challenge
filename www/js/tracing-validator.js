/**
 * Brain Challenge — Authentic Bengali Handwriting Stroke-Order Tracing Engine (হাতেখড়ি)
 * - ZERO broken top-left-to-bottom-right font raster sorting!
 * - Hand-authored authentic Bengali stroke-order paths for Vowels (অ–ঔ),
 *   Consonants (ক–ঁ), and Bengali Digits (১–১০).
 * - For 'অ': Stroke 1 starts inside the central circular eye (মাঝের গোল বিন্দু),
 *   curves clockwise down and up to the vertical stem; Stroke 2 draws the vertical
 *   stem; Stroke 3 (FINAL) draws the top মাত্রা (matra) separately left-to-right.
 * - Strict corridor validation rejects random scribbles with:
 *   "ভুল পথে গেছে! দাগ বরাবর আবার চেষ্টা করো"
 * - Celebrates accurate completion with:
 *   "ঠিক আছে, একদম সঠিক হয়েছে!" + LeoMascot + Stars + warm acoustic chime.
 */
(function (root) {
  'use strict';

  const MIN_ACCURACY = 70;
  const PATH_TOLERANCE_PX = 32;
  const CHECKPOINT_HIT_RADIUS = 36;
  const FONT_SPEC = 'bold 162px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';

  const MSG_WRONG = 'ভুল পথে গেছে! দাগ বরাবর আবার চেষ্টা করো';
  const MSG_CORRECT = 'ঠিক আছে, একদম সঠিক হয়েছে!';

  // Helper: standard top matra left-to-right as FINAL stroke
  const M_FULL = [[0.24, 0.24], [0.52, 0.24], [0.78, 0.24]];
  const M_HALF = [[0.28, 0.24], [0.50, 0.24], [0.68, 0.24]];

  // Authentic Bengali stroke order definitions: each stroke is an array of [nx, ny] in glyph box
  const BENGALI_STROKES = {
    // --- স্বরবর্ণ (11 Vowels) ---
    // অ: starts inside central eye -> clockwise loop -> down belly -> up to connector -> right stem -> FINAL matra left-to-right
    'অ': [
      [[0.40, 0.36], [0.35, 0.29], [0.43, 0.28], [0.48, 0.36], [0.42, 0.44], [0.31, 0.45], [0.30, 0.60], [0.40, 0.73], [0.54, 0.66], [0.58, 0.50], [0.68, 0.50]],
      [[0.69, 0.25], [0.69, 0.52], [0.69, 0.76]],
      M_FULL
    ],
    'আ': [
      [[0.34, 0.36], [0.30, 0.29], [0.37, 0.28], [0.41, 0.36], [0.36, 0.44], [0.26, 0.45], [0.26, 0.60], [0.35, 0.72], [0.47, 0.66], [0.50, 0.50], [0.58, 0.50]],
      [[0.59, 0.25], [0.59, 0.76]],
      [[0.74, 0.25], [0.74, 0.76]],
      [[0.20, 0.24], [0.50, 0.24], [0.80, 0.24]]
    ],
    'ই': [
      [[0.42, 0.34], [0.38, 0.28], [0.47, 0.28], [0.50, 0.37], [0.41, 0.46], [0.35, 0.56], [0.46, 0.66], [0.56, 0.76]],
      [[0.48, 0.24], [0.58, 0.14], [0.68, 0.10]],
      M_FULL
    ],
    'ঈ': [
      [[0.40, 0.34], [0.36, 0.28], [0.45, 0.28], [0.48, 0.37], [0.39, 0.46], [0.33, 0.56], [0.44, 0.66], [0.54, 0.76]],
      [[0.58, 0.28], [0.66, 0.44], [0.60, 0.60]],
      [[0.46, 0.24], [0.58, 0.12], [0.70, 0.14]],
      M_FULL
    ],
    'উ': [
      [[0.36, 0.26], [0.34, 0.46], [0.46, 0.58], [0.58, 0.48], [0.54, 0.38], [0.42, 0.44], [0.36, 0.64], [0.50, 0.74], [0.64, 0.66]],
      [[0.48, 0.24], [0.58, 0.12], [0.68, 0.16]],
      M_HALF
    ],
    'ঊ': [
      [[0.34, 0.26], [0.32, 0.46], [0.44, 0.58], [0.54, 0.48], [0.44, 0.42], [0.36, 0.64], [0.48, 0.74], [0.62, 0.66]],
      [[0.58, 0.52], [0.68, 0.64], [0.64, 0.74]],
      [[0.48, 0.24], [0.58, 0.12], [0.68, 0.16]],
      M_HALF
    ],
    'ঋ': [
      [[0.30, 0.36], [0.38, 0.50], [0.30, 0.64], [0.42, 0.70], [0.52, 0.54], [0.52, 0.28]],
      [[0.52, 0.44], [0.66, 0.36], [0.72, 0.50], [0.62, 0.62], [0.70, 0.74]]
    ],
    'এ': [
      [[0.42, 0.36], [0.36, 0.28], [0.46, 0.26], [0.50, 0.36], [0.44, 0.46], [0.34, 0.56], [0.38, 0.72], [0.56, 0.74], [0.66, 0.56], [0.66, 0.26]]
    ],
    'ঐ': [
      [[0.40, 0.38], [0.34, 0.30], [0.44, 0.28], [0.48, 0.38], [0.38, 0.52], [0.40, 0.72], [0.58, 0.72], [0.66, 0.54], [0.66, 0.28]],
      [[0.56, 0.26], [0.64, 0.12], [0.74, 0.18]]
    ],
    'ও': [
      [[0.38, 0.38], [0.34, 0.28], [0.46, 0.28], [0.52, 0.38], [0.44, 0.50], [0.32, 0.54], [0.38, 0.72], [0.58, 0.72], [0.68, 0.54], [0.68, 0.26]]
    ],
    'ঔ': [
      [[0.36, 0.38], [0.32, 0.28], [0.44, 0.28], [0.50, 0.38], [0.42, 0.50], [0.30, 0.54], [0.36, 0.72], [0.56, 0.72], [0.66, 0.54], [0.66, 0.28]],
      [[0.58, 0.26], [0.66, 0.12], [0.78, 0.18]]
    ],

    // --- ব্যঞ্জনবর্ণ (39 Consonants — body first, stem, matra LAST when applicable) ---
    'ক': [
      [[0.54, 0.34], [0.34, 0.50], [0.54, 0.68]],
      [[0.54, 0.26], [0.54, 0.76]],
      [[0.54, 0.44], [0.72, 0.40], [0.72, 0.56], [0.60, 0.58]],
      M_FULL
    ],
    'খ': [
      [[0.34, 0.36], [0.44, 0.28], [0.50, 0.40], [0.36, 0.54], [0.48, 0.68], [0.64, 0.56]],
      [[0.64, 0.26], [0.64, 0.76]]
    ],
    'গ': [
      [[0.36, 0.44], [0.30, 0.34], [0.42, 0.28], [0.48, 0.44], [0.36, 0.62], [0.52, 0.68], [0.64, 0.50]],
      [[0.64, 0.26], [0.64, 0.76]]
    ],
    'ঘ': [
      [[0.34, 0.26], [0.46, 0.38], [0.34, 0.54], [0.46, 0.70], [0.64, 0.58]],
      [[0.64, 0.26], [0.64, 0.76]],
      M_FULL
    ],
    'ঙ': [
      [[0.38, 0.36], [0.46, 0.26], [0.54, 0.38], [0.44, 0.48], [0.32, 0.58], [0.48, 0.74], [0.68, 0.62], [0.62, 0.44]]
    ],
    'চ': [
      [[0.36, 0.26], [0.36, 0.60], [0.50, 0.72], [0.66, 0.58], [0.54, 0.46], [0.38, 0.54]],
      M_FULL
    ],
    'ছ': [
      [[0.34, 0.26], [0.34, 0.54], [0.50, 0.54], [0.52, 0.42], [0.66, 0.54], [0.50, 0.72], [0.36, 0.66]],
      M_FULL
    ],
    'জ': [
      [[0.34, 0.30], [0.34, 0.58], [0.48, 0.70], [0.60, 0.54], [0.46, 0.46], [0.66, 0.42], [0.72, 0.66]],
      M_FULL
    ],
    'ঝ': [
      [[0.46, 0.26], [0.28, 0.48], [0.46, 0.68]],
      [[0.46, 0.36], [0.46, 0.74]],
      [[0.46, 0.50], [0.66, 0.42], [0.66, 0.70]],
      M_FULL
    ],
    'ঞ': [
      [[0.34, 0.40], [0.44, 0.28], [0.52, 0.42], [0.40, 0.56], [0.50, 0.72], [0.66, 0.60]],
      [[0.52, 0.46], [0.70, 0.42], [0.70, 0.64]]
    ],
    'ট': [
      [[0.38, 0.28], [0.36, 0.58], [0.50, 0.72], [0.64, 0.58], [0.54, 0.44], [0.40, 0.52]],
      [[0.48, 0.24], [0.58, 0.12], [0.68, 0.16]],
      M_FULL
    ],
    'ঠ': [
      [[0.50, 0.28], [0.36, 0.46], [0.38, 0.66], [0.54, 0.72], [0.66, 0.56], [0.58, 0.38]],
      [[0.48, 0.24], [0.58, 0.12], [0.68, 0.16]],
      M_HALF
    ],
    'ড': [
      [[0.34, 0.28], [0.34, 0.56], [0.48, 0.48], [0.48, 0.70], [0.66, 0.58], [0.64, 0.30]],
      M_FULL
    ],
    'ঢ': [
      [[0.36, 0.28], [0.36, 0.60], [0.50, 0.72], [0.64, 0.58], [0.56, 0.44], [0.46, 0.54]],
      M_FULL
    ],
    'ণ': [
      [[0.36, 0.40], [0.48, 0.28], [0.56, 0.40], [0.42, 0.52], [0.48, 0.64], [0.64, 0.52]],
      [[0.64, 0.26], [0.64, 0.76]]
    ],
    'ত': [
      [[0.46, 0.42], [0.38, 0.32], [0.50, 0.30], [0.56, 0.46], [0.42, 0.58], [0.36, 0.48]],
      [[0.54, 0.34], [0.68, 0.48], [0.58, 0.70], [0.40, 0.68]],
      M_FULL
    ],
    'থ': [
      [[0.38, 0.38], [0.34, 0.28], [0.46, 0.28], [0.46, 0.44], [0.34, 0.56], [0.46, 0.70], [0.64, 0.54]],
      [[0.64, 0.26], [0.64, 0.76]]
    ],
    'দ': [
      [[0.34, 0.26], [0.34, 0.58], [0.48, 0.44], [0.62, 0.56], [0.58, 0.76]],
      M_FULL
    ],
    'ধ': [
      [[0.46, 0.28], [0.30, 0.44], [0.46, 0.56], [0.36, 0.70], [0.62, 0.58]],
      [[0.64, 0.26], [0.64, 0.76]]
    ],
    'ন': [
      [[0.38, 0.50], [0.32, 0.40], [0.44, 0.38], [0.50, 0.52], [0.64, 0.52]],
      [[0.64, 0.26], [0.64, 0.76]],
      M_FULL
    ],
    'প': [
      [[0.32, 0.36], [0.42, 0.54], [0.52, 0.38], [0.64, 0.52]],
      [[0.64, 0.26], [0.64, 0.76]]
    ],
    'ফ': [
      [[0.52, 0.26], [0.52, 0.74]],
      [[0.52, 0.38], [0.32, 0.48], [0.46, 0.64]],
      [[0.52, 0.48], [0.70, 0.40], [0.70, 0.58], [0.58, 0.60]],
      M_FULL
    ],
    'ব': [
      [[0.58, 0.32], [0.32, 0.50], [0.58, 0.68]],
      [[0.60, 0.26], [0.60, 0.76]],
      M_FULL
    ],
    'ভ': [
      [[0.42, 0.40], [0.34, 0.32], [0.44, 0.28], [0.52, 0.42], [0.42, 0.58], [0.36, 0.70], [0.56, 0.72], [0.66, 0.52]],
      M_FULL
    ],
    'ম': [
      [[0.34, 0.28], [0.34, 0.52], [0.46, 0.62], [0.36, 0.70], [0.48, 0.58], [0.64, 0.58]],
      [[0.64, 0.26], [0.64, 0.76]],
      M_FULL
    ],
    'য': [
      [[0.34, 0.30], [0.34, 0.52], [0.48, 0.64], [0.64, 0.50]],
      [[0.64, 0.26], [0.64, 0.76]],
      M_FULL
    ],
    'র': [
      [[0.58, 0.32], [0.32, 0.50], [0.58, 0.68]],
      [[0.60, 0.26], [0.60, 0.76]],
      [[0.44, 0.78], [0.44, 0.80]],
      M_FULL
    ],
    'ল': [
      [[0.34, 0.58], [0.34, 0.42], [0.46, 0.42], [0.48, 0.56], [0.58, 0.42], [0.66, 0.54]],
      [[0.66, 0.26], [0.66, 0.76]],
      M_FULL
    ],
    'শ': [
      [[0.34, 0.38], [0.42, 0.28], [0.50, 0.40], [0.36, 0.52], [0.48, 0.66], [0.64, 0.54]],
      [[0.64, 0.26], [0.64, 0.76]]
    ],
    'ষ': [
      [[0.34, 0.28], [0.34, 0.60], [0.48, 0.70], [0.64, 0.56]],
      [[0.38, 0.42], [0.58, 0.56]],
      [[0.64, 0.26], [0.64, 0.76]],
      M_FULL
    ],
    'স': [
      [[0.34, 0.30], [0.46, 0.44], [0.34, 0.60], [0.48, 0.68], [0.64, 0.52]],
      [[0.64, 0.26], [0.64, 0.76]],
      M_FULL
    ],
    'হ': [
      [[0.42, 0.36], [0.38, 0.28], [0.50, 0.28], [0.54, 0.40], [0.42, 0.50], [0.34, 0.56], [0.46, 0.70], [0.64, 0.74]],
      M_FULL
    ],
    'ড়': [
      [[0.34, 0.28], [0.34, 0.56], [0.48, 0.48], [0.48, 0.70], [0.66, 0.58], [0.64, 0.30]],
      [[0.48, 0.80], [0.50, 0.81]],
      M_FULL
    ],
    'ঢ়': [
      [[0.36, 0.28], [0.36, 0.60], [0.50, 0.72], [0.64, 0.58], [0.56, 0.44]],
      [[0.50, 0.80], [0.52, 0.81]],
      M_FULL
    ],
    'য়': [
      [[0.34, 0.30], [0.34, 0.52], [0.48, 0.64], [0.64, 0.50]],
      [[0.64, 0.26], [0.64, 0.76]],
      [[0.48, 0.80], [0.50, 0.81]],
      M_FULL
    ],
    'ৎ': [
      [[0.38, 0.36], [0.46, 0.28], [0.52, 0.38], [0.42, 0.48], [0.40, 0.66], [0.56, 0.72], [0.68, 0.56]]
    ],
    'ং': [
      [[0.50, 0.34], [0.42, 0.42], [0.50, 0.50], [0.58, 0.42], [0.50, 0.34]],
      [[0.46, 0.54], [0.52, 0.68], [0.66, 0.68]]
    ],
    'ঃ': [
      [[0.50, 0.30], [0.44, 0.36], [0.50, 0.42], [0.56, 0.36], [0.50, 0.30]],
      [[0.50, 0.58], [0.44, 0.64], [0.50, 0.70], [0.56, 0.64], [0.50, 0.58]]
    ],
    'ঁ': [
      [[0.30, 0.42], [0.44, 0.58], [0.60, 0.58], [0.72, 0.42]],
      [[0.50, 0.36], [0.52, 0.38]]
    ],

    // --- বাংলা সংখ্যা (1–10) ---
    '১': [[[0.38, 0.38], [0.48, 0.28], [0.58, 0.40], [0.52, 0.58], [0.44, 0.70], [0.64, 0.70]]],
    '২': [[[0.36, 0.34], [0.50, 0.26], [0.62, 0.38], [0.48, 0.56], [0.36, 0.68], [0.56, 0.72], [0.68, 0.62]]],
    '৩': [[[0.44, 0.34], [0.38, 0.28], [0.52, 0.26], [0.58, 0.40], [0.44, 0.50], [0.58, 0.64], [0.42, 0.74], [0.32, 0.60]]],
    '৪': [[[0.50, 0.28], [0.36, 0.42], [0.50, 0.56], [0.64, 0.42], [0.50, 0.28]], [[0.50, 0.56], [0.36, 0.70], [0.50, 0.76], [0.64, 0.70], [0.50, 0.56]]],
    '৫': [[[0.38, 0.28], [0.36, 0.52], [0.48, 0.64], [0.60, 0.52], [0.52, 0.40], [0.40, 0.48]], [[0.62, 0.34], [0.62, 0.74]]],
    '৬': [[[0.42, 0.28], [0.38, 0.56], [0.48, 0.72], [0.62, 0.60], [0.56, 0.48], [0.46, 0.56]]],
    '৭': [[[0.46, 0.32], [0.38, 0.28], [0.54, 0.28], [0.60, 0.42], [0.46, 0.52], [0.38, 0.66], [0.56, 0.72], [0.66, 0.62]]],
    '৮': [[[0.38, 0.28], [0.38, 0.62], [0.52, 0.72], [0.64, 0.56], [0.52, 0.44], [0.40, 0.56]]],
    '৯': [[[0.54, 0.36], [0.44, 0.28], [0.36, 0.40], [0.48, 0.54], [0.62, 0.44], [0.56, 0.68], [0.44, 0.74]]],
    '১০': [
      [[0.26, 0.38], [0.34, 0.28], [0.40, 0.44], [0.32, 0.66], [0.44, 0.70]],
      [[0.66, 0.30], [0.54, 0.48], [0.64, 0.70], [0.76, 0.52], [0.66, 0.30]]
    ]
  };

  // Authentic English stroke orders (A–Z)
  const ENGLISH_STROKES = {
    'A': [[[0.50, 0.20], [0.24, 0.78]], [[0.50, 0.20], [0.76, 0.78]], [[0.34, 0.56], [0.66, 0.56]]],
    'B': [[[0.30, 0.20], [0.30, 0.78]], [[0.30, 0.20], [0.64, 0.22], [0.66, 0.46], [0.30, 0.48]], [[0.30, 0.48], [0.68, 0.52], [0.68, 0.76], [0.30, 0.78]]],
    'C': [[[0.72, 0.30], [0.50, 0.20], [0.28, 0.48], [0.50, 0.78], [0.74, 0.68]]],
    'D': [[[0.30, 0.20], [0.30, 0.78]], [[0.30, 0.20], [0.62, 0.26], [0.74, 0.49], [0.62, 0.72], [0.30, 0.78]]],
    'E': [[[0.30, 0.20], [0.30, 0.78]], [[0.30, 0.20], [0.72, 0.20]], [[0.30, 0.48], [0.64, 0.48]], [[0.30, 0.78], [0.72, 0.78]]],
    'F': [[[0.30, 0.20], [0.30, 0.78]], [[0.30, 0.20], [0.72, 0.20]], [[0.30, 0.49], [0.62, 0.49]]],
    'G': [[[0.72, 0.30], [0.50, 0.20], [0.28, 0.49], [0.50, 0.78], [0.72, 0.68], [0.72, 0.50]], [[0.52, 0.50], [0.74, 0.50]]],
    'H': [[[0.28, 0.20], [0.28, 0.78]], [[0.72, 0.20], [0.72, 0.78]], [[0.28, 0.49], [0.72, 0.49]]],
    'I': [[[0.34, 0.20], [0.66, 0.20]], [[0.50, 0.20], [0.50, 0.78]], [[0.34, 0.78], [0.66, 0.78]]],
    'J': [[[0.36, 0.20], [0.72, 0.20]], [[0.58, 0.20], [0.58, 0.68], [0.42, 0.78], [0.28, 0.66]]],
    'K': [[[0.30, 0.20], [0.30, 0.78]], [[0.72, 0.22], [0.30, 0.52]], [[0.38, 0.48], [0.74, 0.78]]],
    'L': [[[0.32, 0.20], [0.32, 0.78]], [[0.32, 0.78], [0.74, 0.78]]],
    'M': [[[0.22, 0.78], [0.22, 0.20]], [[0.22, 0.20], [0.50, 0.58]], [[0.50, 0.58], [0.78, 0.20]], [[0.78, 0.20], [0.78, 0.78]]],
    'N': [[[0.26, 0.78], [0.26, 0.20]], [[0.26, 0.20], [0.74, 0.78]], [[0.74, 0.78], [0.74, 0.20]]],
    'O': [[[0.50, 0.20], [0.26, 0.49], [0.50, 0.78], [0.74, 0.49], [0.50, 0.20]]],
    'P': [[[0.30, 0.20], [0.30, 0.78]], [[0.30, 0.20], [0.66, 0.24], [0.68, 0.44], [0.30, 0.50]]],
    'Q': [[[0.50, 0.20], [0.26, 0.49], [0.50, 0.76], [0.74, 0.49], [0.50, 0.20]], [[0.56, 0.60], [0.78, 0.80]]],
    'R': [[[0.30, 0.20], [0.30, 0.78]], [[0.30, 0.20], [0.66, 0.24], [0.66, 0.46], [0.30, 0.50]], [[0.46, 0.50], [0.74, 0.78]]],
    'S': [[[0.70, 0.28], [0.50, 0.20], [0.30, 0.34], [0.52, 0.49], [0.72, 0.64], [0.50, 0.78], [0.28, 0.68]]],
    'T': [[[0.22, 0.20], [0.78, 0.20]], [[0.50, 0.20], [0.50, 0.78]]],
    'U': [[[0.28, 0.20], [0.28, 0.62], [0.50, 0.78], [0.72, 0.62], [0.72, 0.20]]],
    'V': [[[0.24, 0.20], [0.50, 0.78]], [[0.50, 0.78], [0.76, 0.20]]],
    'W': [[[0.18, 0.20], [0.34, 0.78]], [[0.34, 0.78], [0.50, 0.42]], [[0.50, 0.42], [0.66, 0.78]], [[0.66, 0.78], [0.82, 0.20]]],
    'X': [[[0.26, 0.20], [0.74, 0.78]], [[0.74, 0.20], [0.26, 0.78]]],
    'Y': [[[0.26, 0.20], [0.50, 0.50]], [[0.74, 0.20], [0.50, 0.50]], [[0.50, 0.50], [0.50, 0.78]]],
    'Z': [[[0.26, 0.20], [0.74, 0.20]], [[0.74, 0.20], [0.26, 0.78]], [[0.26, 0.78], [0.74, 0.78]]]
  };

  // Authentic Hindi Devanagari stroke orders (अ–अः, क–ज्ञ) — body first, stem, top shirorekha left-to-right LAST
  const SH_FULL = [[0.22, 0.24], [0.52, 0.24], [0.80, 0.24]];
  const SH_HALF = [[0.54, 0.24], [0.80, 0.24]];
  const HINDI_STROKES = {
    'अ': [[[0.26, 0.34], [0.42, 0.28], [0.46, 0.42], [0.34, 0.50], [0.48, 0.62], [0.34, 0.74], [0.22, 0.62]], [[0.46, 0.50], [0.66, 0.50]], [[0.66, 0.24], [0.66, 0.76]], SH_HALF],
    'आ': [[[0.22, 0.34], [0.38, 0.28], [0.42, 0.42], [0.30, 0.50], [0.42, 0.62], [0.30, 0.74]], [[0.42, 0.50], [0.58, 0.50]], [[0.58, 0.24], [0.58, 0.76]], [[0.74, 0.24], [0.74, 0.76]], [[0.52, 0.24], [0.80, 0.24]]],
    'इ': [[[0.52, 0.24], [0.52, 0.34]], [[0.52, 0.34], [0.34, 0.40], [0.54, 0.54], [0.36, 0.66], [0.56, 0.78]], SH_FULL],
    'ई': [[[0.50, 0.24], [0.50, 0.34]], [[0.50, 0.34], [0.34, 0.40], [0.52, 0.54], [0.34, 0.66], [0.54, 0.78]], [[0.50, 0.24], [0.58, 0.12], [0.68, 0.14]], SH_FULL],
    'उ': [[[0.34, 0.32], [0.52, 0.28], [0.56, 0.44], [0.40, 0.50], [0.58, 0.64], [0.40, 0.74], [0.28, 0.62]], SH_FULL],
    'ऊ': [[[0.32, 0.32], [0.50, 0.28], [0.52, 0.44], [0.38, 0.50], [0.52, 0.64], [0.36, 0.74]], [[0.52, 0.48], [0.68, 0.54], [0.68, 0.72]], SH_FULL],
    'ऋ': [[[0.32, 0.32], [0.48, 0.50], [0.30, 0.66]], [[0.48, 0.24], [0.48, 0.76]], [[0.48, 0.48], [0.68, 0.38], [0.60, 0.56], [0.72, 0.72]], SH_FULL],
    'ए': [[[0.34, 0.24], [0.34, 0.54], [0.46, 0.74]], [[0.58, 0.24], [0.58, 0.48], [0.44, 0.52]], SH_FULL],
    'ऐ': [[[0.34, 0.24], [0.34, 0.54], [0.46, 0.74]], [[0.58, 0.24], [0.58, 0.48], [0.44, 0.52]], [[0.54, 0.24], [0.44, 0.10]], SH_FULL],
    'ओ': [[[0.22, 0.34], [0.38, 0.28], [0.42, 0.42], [0.30, 0.50], [0.42, 0.64], [0.28, 0.74]], [[0.42, 0.50], [0.56, 0.50]], [[0.56, 0.24], [0.56, 0.76]], [[0.72, 0.24], [0.72, 0.76]], [[0.72, 0.24], [0.60, 0.10]], [[0.50, 0.24], [0.80, 0.24]]],
    'औ': [[[0.22, 0.34], [0.38, 0.28], [0.42, 0.42], [0.30, 0.50], [0.42, 0.64], [0.28, 0.74]], [[0.42, 0.50], [0.56, 0.50]], [[0.56, 0.24], [0.56, 0.76]], [[0.72, 0.24], [0.72, 0.76]], [[0.72, 0.24], [0.58, 0.10]], [[0.72, 0.24], [0.66, 0.12]], [[0.50, 0.24], [0.80, 0.24]]],
    'अं': [[[0.26, 0.34], [0.42, 0.28], [0.46, 0.42], [0.34, 0.50], [0.48, 0.62], [0.34, 0.74]], [[0.46, 0.50], [0.64, 0.50]], [[0.64, 0.24], [0.64, 0.76]], [[0.56, 0.14], [0.58, 0.15]], SH_HALF],
    'अः': [[[0.22, 0.34], [0.38, 0.28], [0.42, 0.42], [0.30, 0.50], [0.42, 0.62], [0.30, 0.74]], [[0.42, 0.50], [0.56, 0.50]], [[0.56, 0.24], [0.56, 0.76]], [[0.72, 0.38], [0.74, 0.40]], [[0.72, 0.62], [0.74, 0.64]], [[0.50, 0.24], [0.66, 0.24]]],
    'क': [[[0.50, 0.24], [0.50, 0.76]], [[0.50, 0.38], [0.28, 0.50], [0.50, 0.62]], [[0.50, 0.44], [0.72, 0.40], [0.72, 0.64]], SH_FULL],
    'ख': [[[0.30, 0.28], [0.42, 0.40], [0.28, 0.56], [0.46, 0.70], [0.64, 0.54]], [[0.64, 0.24], [0.64, 0.76]], [[0.62, 0.40], [0.46, 0.48], [0.62, 0.56]], SH_FULL],
    'ग': [[[0.38, 0.24], [0.38, 0.62], [0.28, 0.56], [0.38, 0.50]], [[0.64, 0.24], [0.64, 0.76]], SH_FULL],
    'घ': [[[0.44, 0.30], [0.28, 0.42], [0.44, 0.52], [0.30, 0.66], [0.54, 0.66], [0.66, 0.50]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'ङ': [[[0.52, 0.24], [0.52, 0.34]], [[0.52, 0.34], [0.32, 0.42], [0.54, 0.56], [0.34, 0.72]], [[0.68, 0.50], [0.70, 0.52]], SH_FULL],
    'च': [[[0.26, 0.46], [0.48, 0.46]], [[0.48, 0.46], [0.38, 0.64], [0.56, 0.68], [0.66, 0.54]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'छ': [[[0.44, 0.32], [0.28, 0.46], [0.44, 0.56], [0.32, 0.70], [0.58, 0.70], [0.68, 0.54], [0.52, 0.48]], [[0.58, 0.24], [0.58, 0.48]], SH_FULL],
    'ज': [[[0.66, 0.24], [0.66, 0.76]], [[0.48, 0.48], [0.66, 0.48]], [[0.28, 0.46], [0.32, 0.66], [0.48, 0.66], [0.50, 0.48]], SH_FULL],
    'झ': [[[0.44, 0.24], [0.44, 0.34]], [[0.44, 0.34], [0.26, 0.42], [0.46, 0.54], [0.28, 0.68], [0.48, 0.76]], [[0.46, 0.50], [0.66, 0.50]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'ञ': [[[0.26, 0.38], [0.44, 0.34], [0.46, 0.54], [0.28, 0.62]], [[0.46, 0.48], [0.66, 0.48]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'ट': [[[0.52, 0.24], [0.52, 0.36]], [[0.52, 0.36], [0.32, 0.52], [0.38, 0.72], [0.64, 0.70]], SH_FULL],
    'ठ': [[[0.50, 0.24], [0.50, 0.36]], [[0.50, 0.36], [0.30, 0.54], [0.50, 0.72], [0.70, 0.54], [0.50, 0.36]], SH_FULL],
    'ड': [[[0.52, 0.24], [0.52, 0.34]], [[0.52, 0.34], [0.32, 0.42], [0.54, 0.56], [0.36, 0.72], [0.28, 0.64]], SH_FULL],
    'ढ': [[[0.52, 0.24], [0.52, 0.34]], [[0.52, 0.34], [0.32, 0.52], [0.38, 0.72], [0.62, 0.68], [0.54, 0.56]], SH_FULL],
    'ण': [[[0.28, 0.24], [0.28, 0.58], [0.44, 0.62], [0.54, 0.50], [0.54, 0.24]], [[0.70, 0.24], [0.70, 0.76]], SH_FULL],
    'त': [[[0.32, 0.74], [0.32, 0.48], [0.64, 0.48]], [[0.64, 0.24], [0.64, 0.76]], SH_FULL],
    'थ': [[[0.34, 0.36], [0.26, 0.28], [0.42, 0.28], [0.44, 0.44], [0.30, 0.54], [0.46, 0.66], [0.66, 0.54]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'द': [[[0.52, 0.24], [0.52, 0.36]], [[0.52, 0.36], [0.30, 0.52], [0.46, 0.68], [0.64, 0.58], [0.54, 0.52], [0.66, 0.76]], SH_FULL],
    'ध': [[[0.36, 0.36], [0.28, 0.28], [0.44, 0.28], [0.46, 0.42], [0.30, 0.52], [0.46, 0.68], [0.66, 0.56]], [[0.66, 0.24], [0.66, 0.76]], SH_HALF],
    'न': [[[0.36, 0.56], [0.28, 0.48], [0.44, 0.48], [0.66, 0.48]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'प': [[[0.34, 0.24], [0.34, 0.56], [0.66, 0.56]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'फ': [[[0.34, 0.24], [0.34, 0.54], [0.54, 0.54]], [[0.54, 0.24], [0.54, 0.76]], [[0.54, 0.44], [0.74, 0.40], [0.74, 0.68]], SH_FULL],
    'ब': [[[0.64, 0.24], [0.64, 0.76]], [[0.64, 0.38], [0.32, 0.44], [0.32, 0.62], [0.64, 0.66]], [[0.40, 0.44], [0.58, 0.62]], SH_FULL],
    'भ': [[[0.32, 0.36], [0.26, 0.28], [0.40, 0.28], [0.40, 0.62], [0.28, 0.58], [0.66, 0.54]], [[0.66, 0.24], [0.66, 0.76]], SH_HALF],
    'म': [[[0.34, 0.24], [0.34, 0.62], [0.24, 0.56], [0.66, 0.54]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'य': [[[0.30, 0.26], [0.44, 0.38], [0.30, 0.56], [0.50, 0.68], [0.66, 0.54]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'र': [[[0.34, 0.26], [0.52, 0.38], [0.36, 0.54], [0.58, 0.76]], SH_FULL],
    'ल': [[[0.66, 0.24], [0.66, 0.76]], [[0.66, 0.42], [0.48, 0.48], [0.36, 0.40], [0.28, 0.56], [0.44, 0.72]], SH_FULL],
    'व': [[[0.64, 0.24], [0.64, 0.76]], [[0.64, 0.38], [0.32, 0.46], [0.34, 0.62], [0.64, 0.66]], SH_FULL],
    'श': [[[0.34, 0.36], [0.28, 0.28], [0.46, 0.28], [0.48, 0.44], [0.30, 0.58], [0.52, 0.74]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'ष': [[[0.34, 0.24], [0.34, 0.54], [0.66, 0.54]], [[0.38, 0.36], [0.62, 0.52]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'स': [[[0.30, 0.28], [0.46, 0.40], [0.28, 0.56], [0.48, 0.74]], [[0.44, 0.50], [0.66, 0.50]], [[0.66, 0.24], [0.66, 0.76]], SH_FULL],
    'ह': [[[0.52, 0.24], [0.52, 0.34]], [[0.52, 0.34], [0.34, 0.44], [0.56, 0.54], [0.38, 0.66], [0.58, 0.76]], SH_FULL],
    'क्ष': [[[0.66, 0.24], [0.66, 0.76]], [[0.34, 0.32], [0.44, 0.44], [0.28, 0.58], [0.46, 0.72]], [[0.44, 0.46], [0.66, 0.46]], SH_FULL],
    'त्र': [[[0.30, 0.38], [0.62, 0.48]], [[0.62, 0.48], [0.32, 0.72]], [[0.64, 0.24], [0.64, 0.76]], SH_FULL],
    'ज्ञ': [[[0.66, 0.24], [0.66, 0.76]], [[0.44, 0.48], [0.66, 0.48]], [[0.32, 0.46], [0.48, 0.56], [0.32, 0.68], [0.50, 0.76]], SH_FULL]
  };

  function getStrokeDef(ch) {
    if (BENGALI_STROKES[ch]) return BENGALI_STROKES[ch];
    if (HINDI_STROKES[ch]) return HINDI_STROKES[ch];
    const up = String(ch || '').toUpperCase();
    if (ENGLISH_STROKES[up]) return ENGLISH_STROKES[up];
    return null;
  }

  let _active = null;
  let _animRaf = null;

  function stopAnim() {
    if (_animRaf) { cancelAnimationFrame(_animRaf); _animRaf = null; }
  }

  function scaleStrokes(rawStrokes, bounds) {
    const bw = Math.max(80, bounds.maxX - bounds.minX);
    const bh = Math.max(80, bounds.maxY - bounds.minY);
    const padX = bounds.minX - bw * 0.22;
    const padY = bounds.minY - bh * 0.22;
    const fullW = bw * 1.44;
    const fullH = bh * 1.44;
    return rawStrokes.map((stroke) => stroke.map(([nx, ny]) => ({
      x: padX + nx * fullW,
      y: padY + ny * fullH
    })));
  }

  function flattenCheckpoints(scaledStrokes) {
    const cps = [];
    let order = 1;
    scaledStrokes.forEach((stroke, sIdx) => {
      const isFinalMatra = sIdx === scaledStrokes.length - 1 && scaledStrokes.length >= 2 &&
        stroke.length >= 2 && Math.abs(stroke[stroke.length - 1].y - stroke[0].y) < 12 &&
        stroke[stroke.length - 1].x - stroke[0].x > 40;
      const picked = [];
      if (stroke.length <= 3) {
        stroke.forEach((p) => picked.push(p));
      } else {
        picked.push(stroke[0]);
        const mid = Math.floor(stroke.length / 2);
        picked.push(stroke[Math.floor(mid * 0.55)]);
        picked.push(stroke[mid]);
        picked.push(stroke[Math.min(stroke.length - 1, Math.floor((mid + stroke.length - 1) * 0.55))]);
        picked.push(stroke[stroke.length - 1]);
      }
      // Deduplicate ultra-close consecutive points within the same stroke
      picked.forEach((p, idx) => {
        if (idx > 0) {
          const prev = cps[cps.length - 1];
          if (prev && Math.hypot(p.x - prev.x, p.y - prev.y) < 18) return;
        }
        cps.push({
          x: p.x,
          y: p.y,
          strokeIdx: sIdx,
          isMatra: isFinalMatra,
          order: order++,
          hit: false
        });
      });
    });
    return cps;
  }

  function buildGlyphMask(ch, width, height) {
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const octx = off.getContext('2d');
    octx.clearRect(0, 0, width, height);
    octx.font = FONT_SPEC;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.lineWidth = 6;
    octx.strokeStyle = '#ffffff';
    octx.fillStyle = '#ffffff';
    octx.fillText(ch, width / 2, height / 2 + 8);
    octx.strokeText(ch, width / 2, height / 2 + 8);
    const img = octx.getImageData(0, 0, width, height).data;

    const skeleton = [];
    let minX = width, maxX = 0, minY = height, maxY = 0;
    for (let y = 6; y < height - 6; y += 5) {
      for (let x = 6; x < width - 6; x += 5) {
        if (img[(y * width + x) * 4 + 3] > 110) {
          skeleton.push({ x, y, hit: false });
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (!skeleton.length) {
      minX = width * 0.25; maxX = width * 0.75;
      minY = height * 0.18; maxY = height * 0.82;
    }

    const bounds = { minX, maxX, minY, maxY };
    const rawStrokes = getStrokeDef(ch) || [
      [[0.36, 0.42], [0.46, 0.30], [0.58, 0.42], [0.44, 0.62], [0.64, 0.68]],
      [[0.66, 0.26], [0.66, 0.74]]
    ];
    const scaledStrokes = scaleStrokes(rawStrokes, bounds);
    const checkpoints = flattenCheckpoints(scaledStrokes);

    // Tolerance mask combines glyph silhouette + authentic stroke path corridor
    const hit = document.createElement('canvas');
    hit.width = width;
    hit.height = height;
    const hctx = hit.getContext('2d');
    hctx.lineWidth = PATH_TOLERANCE_PX * 2;
    hctx.lineJoin = 'round';
    hctx.lineCap = 'round';
    hctx.strokeStyle = '#ffffff';
    hctx.fillStyle = '#ffffff';
    hctx.font = FONT_SPEC;
    hctx.textAlign = 'center';
    hctx.textBaseline = 'middle';
    hctx.strokeText(ch, width / 2, height / 2 + 8);
    hctx.fillText(ch, width / 2, height / 2 + 8);
    scaledStrokes.forEach((st) => {
      if (st.length < 2) return;
      hctx.beginPath();
      hctx.moveTo(st[0].x, st[0].y);
      for (let i = 1; i < st.length; i++) hctx.lineTo(st[i].x, st[i].y);
      hctx.stroke();
    });
    const hitData = hctx.getImageData(0, 0, width, height).data;

    return { hitData, width, height, skeleton, checkpoints, scaledStrokes, bounds };
  }

  function isOnPath(mask, x, y) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= mask.width || iy >= mask.height) return false;
    return mask.hitData[(iy * mask.width + ix) * 4 + 3] > 70;
  }

  function markCoverageAndCheckpoints(state, x, y, onValidPath) {
    const rSq = 28 * 28;
    const sk = state.mask.skeleton;
    for (let i = 0; i < sk.length; i++) {
      if (sk[i].hit) continue;
      if ((sk[i].x - x) ** 2 + (sk[i].y - y) ** 2 <= rSq) sk[i].hit = true;
    }
    if (!onValidPath) {
      state.offPathCount = (state.offPathCount || 0) + 1;
      state.lastHintMsg = MSG_WRONG;
      return 'off';
    }

    const cps = state.mask.checkpoints;
    const nextIdx = state.nextCpIdx;
    if (nextIdx >= cps.length) return 'done';

    const target = cps[nextIdx];
    const prevCp = nextIdx > 0 ? cps[nextIdx - 1] : null;
    const isStrokeTransition = Boolean(prevCp && target.strokeIdx !== prevCp.strokeIdx);
    const effectiveRadius = isStrokeTransition ? CHECKPOINT_HIT_RADIUS * 1.38 : CHECKPOINT_HIT_RADIUS;
    const hitSq = effectiveRadius * effectiveRadius;
    const distSq = (target.x - x) ** 2 + (target.y - y) ** 2;

    if (distSq <= hitSq) {
      target.hit = true;
      state.nextCpIdx = nextIdx + 1;
      state.lastHintMsg = '';
      if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playChime) {
        root.NaturalAmbientAudio.playChime('checkpoint');
      }
      return 'hit';
    }

    // Forgiving transition: when moving between separate strokes (e.g. body loop -> stem or stem -> matra),
    // also allow catching the immediately following checkpoint if user glides smoothly past the start point.
    if (isStrokeTransition && nextIdx + 1 < cps.length && cps[nextIdx + 1].strokeIdx === target.strokeIdx) {
      const nextTarget = cps[nextIdx + 1];
      const dNextSq = (nextTarget.x - x) ** 2 + (nextTarget.y - y) ** 2;
      if (dNextSq <= (CHECKPOINT_HIT_RADIUS * 1.1) ** 2) {
        target.hit = true;
        nextTarget.hit = true;
        state.nextCpIdx = nextIdx + 2;
        state.lastHintMsg = '';
        if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playChime) {
          root.NaturalAmbientAudio.playChime('checkpoint');
        }
        return 'hit';
      }
    }

    const baseHitSq = CHECKPOINT_HIT_RADIUS * CHECKPOINT_HIT_RADIUS;
    for (let j = nextIdx + 1; j < cps.length; j++) {
      // Do not harshly reject when crossing near a future point on the same stroke transition corridor
      if (cps[j].strokeIdx === target.strokeIdx && isStrokeTransition) continue;
      if (prevCp && cps[j].strokeIdx === prevCp.strokeIdx) continue;
      if (!cps[j].hit && (cps[j].x - x) ** 2 + (cps[j].y - y) ** 2 <= baseHitSq * 0.65) {
        state.lastHintMsg = target.isMatra
          ? `শেষে বাম থেকে ডানে মাত্রা টানো (${nextIdx + 1} নম্বর বিন্দু)!`
          : `আগে ${nextIdx + 1} নম্বর বিন্দু ছুঁয়ে যাও!`;
        return 'skip';
      }
    }
    return 'on';
  }

  function computeStats(state) {
    const totalPts = state.strokes.reduce((acc, s) => acc + s.pts.length, 0);
    const validPts = state.strokes.reduce((acc, s) => acc + s.pts.filter((p) => p.valid).length, 0);
    const accuracy = totalPts > 0 ? Math.round((validPts / totalPts) * 100) : 0;
    const sk = state.mask.skeleton;
    const coverage = sk.length > 0 ? sk.filter((p) => p.hit).length / sk.length : 0;
    const cps = state.mask.checkpoints;
    const cpHit = cps.filter((c) => c.hit).length;
    return {
      totalPts,
      accuracy,
      coverage,
      coveragePct: Math.round(coverage * 100),
      cpHit,
      cpTotal: cps.length
    };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.6) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 16) return;
    const sx = x1 + Math.cos(ang) * 11;
    const sy = y1 + Math.sin(ang) * 11;
    const ex = x2 - Math.cos(ang) * 13;
    const ey = y2 - Math.sin(ang) * 13;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - Math.cos(ang - 0.5) * 9, ey - Math.sin(ang - 0.5) * 9);
    ctx.lineTo(ex - Math.cos(ang + 0.5) * 9, ey - Math.sin(ang + 0.5) * 9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function renderBoard(state) {
    const { ctx, width, height, ch, mask, strokes, mode, completed, guidePos, nextCpIdx, showDemo } = state;
    ctx.clearRect(0, 0, width, height);

    // Notebook ruling lines (matra / mid / base)
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([5, 6]);
    [0.26, 0.52, 0.78].forEach((f) => {
      ctx.beginPath(); ctx.moveTo(14, height * f); ctx.lineTo(width - 14, height * f); ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.restore();

    // Dotted target glyph outline
    if (mode === 'trace' || completed || showDemo) {
      ctx.save();
      ctx.font = FONT_SPEC;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = completed ? 'rgba(52,211,153,0.18)' : 'rgba(56,189,248,0.12)';
      ctx.fillText(ch, width / 2, height / 2 + 8);
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = completed ? 5 : 3.5;
      ctx.strokeStyle = completed ? 'rgba(52,211,153,0.95)' : 'rgba(125,211,252,0.72)';
      ctx.strokeText(ch, width / 2, height / 2 + 8);
      ctx.setLineDash([]);
      ctx.restore();
    }

    // User strokes
    for (let s = 0; s < strokes.length; s++) {
      const pts = strokes[s].pts;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 12;
        if (completed) {
          ctx.strokeStyle = '#34D399';
        } else if (mode === 'look' || b.valid) {
          ctx.strokeStyle = '#FACC15';
        } else {
          ctx.strokeStyle = 'rgba(248,113,113,0.88)';
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    // Directional guide arrows ONLY within the same stroke (no false jumps across pen-lifts!)
    const cps = mask.checkpoints;
    if (!completed && (mode === 'trace' || showDemo)) {
      for (let i = 0; i < cps.length - 1; i++) {
        if (cps[i].strokeIdx !== cps[i + 1].strokeIdx) continue;
        const isCurrentSeg = i === nextCpIdx - 1 || (nextCpIdx === 0 && i === 0);
        const col = cps[i + 1].hit
          ? 'rgba(52,211,153,0.78)'
          : isCurrentSeg
            ? 'rgba(253,224,71,0.95)'
            : cps[i].isMatra
              ? 'rgba(244,114,182,0.58)'
              : 'rgba(148,163,184,0.38)';
        drawArrow(ctx, cps[i].x, cps[i].y, cps[i + 1].x, cps[i + 1].y, col, isCurrentSeg ? 3 : 1.9);
      }
    }

    // Sequential NUMBERED catching points (1 -> 2 -> 3 -> ...)
    if (!completed && (mode === 'trace' || showDemo)) {
      cps.forEach((cp, idx) => {
        const isNext = idx === nextCpIdx;
        ctx.save();
        if (isNext) {
          ctx.beginPath();
          ctx.arc(cp.x, cp.y, 17, 0, Math.PI * 2);
          ctx.fillStyle = cp.isMatra ? 'rgba(244,114,182,0.35)' : 'rgba(250,204,21,0.30)';
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, isNext ? 11 : 9, 0, Math.PI * 2);
        ctx.fillStyle = cp.hit ? '#10B981' : isNext ? (cp.isMatra ? '#F472B6' : '#FACC15') : '#334155';
        ctx.fill();
        ctx.lineWidth = isNext ? 2.5 : 1.5;
        ctx.strokeStyle = cp.hit ? '#D1FAE5' : isNext ? '#FFFFFF' : 'rgba(255,255,255,0.45)';
        ctx.stroke();
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = cp.hit || isNext ? '#0F172A' : '#E2E8F0';
        ctx.fillText(String(idx + 1), cp.x, cp.y + 0.5);
        ctx.restore();
      });
    }

    // Animated hand/pen tracing demo guide
    if (showDemo && guidePos) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(guidePos.x, guidePos.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(253,224,71,0.38)';
      ctx.fill();
      ctx.font = '22px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✍️', guidePos.x + 10, guidePos.y - 10);
      ctx.restore();
    }
  }

  function updateMetricsUi(state) {
    const stats = computeStats(state);
    const stepEl = document.getElementById('kids-trace-steps');
    const accEl = document.getElementById('kids-trace-accuracy');
    const statusEl = document.getElementById('kids-trace-status');
    if (stepEl) stepEl.textContent = `${stats.cpHit}/${stats.cpTotal} · ${stats.coveragePct}%`;
    if (accEl) {
      accEl.textContent = `${stats.accuracy}%`;
      accEl.className = stats.accuracy >= MIN_ACCURACY
        ? 'font-black text-emerald-300 tabular-nums'
        : stats.totalPts > 0
          ? 'font-black text-amber-300 tabular-nums'
          : 'font-bold text-slate-300 tabular-nums';
    }
    if (statusEl && !state.completed) {
      if (state.lastHintMsg) {
        statusEl.textContent = `👉 ${state.lastHintMsg}`;
      } else if (state.nextCpIdx < state.mask.checkpoints.length) {
        const nextCp = state.mask.checkpoints[state.nextCpIdx];
        if (state.ch === 'অ' && state.nextCpIdx === 0) {
          statusEl.textContent = 'মাঝের গোল বিন্দু (১) থেকে শুরু করো, মাত্রা সবার শেষে!';
        } else if (nextCp && nextCp.isMatra) {
          statusEl.textContent = `এবার সবার শেষে বাম থেকে ডানে মাত্রা টানো (${state.nextCpIdx + 1})`;
        } else {
          statusEl.textContent = `ক্রম মেনে ${state.nextCpIdx + 1} নম্বর জ্বলন্ত বিন্দুতে আঙুল চালাও (${state.ch})`;
        }
      } else {
        statusEl.textContent = `দারুণ! "${state.ch}" সম্পূর্ণ করতে "হয়ে গেছে" চাপো ✨`;
      }
    }
    return stats;
  }

  function eraseAt(state, x, y) {
    const rSq = 22 * 22;
    const nextStrokes = [];
    for (const s of state.strokes) {
      let chunk = [];
      for (const p of s.pts) {
        if ((p.x - x) ** 2 + (p.y - y) ** 2 <= rSq) {
          if (chunk.length) { nextStrokes.push({ pts: chunk }); chunk = []; }
        } else {
          chunk.push(p);
        }
      }
      if (chunk.length) nextStrokes.push({ pts: chunk });
    }
    state.strokes = nextStrokes;
    state.mask.skeleton.forEach((p) => { p.hit = false; });
    state.mask.checkpoints.forEach((c) => { c.hit = false; });
    state.nextCpIdx = 0;
    state.lastHintMsg = '';
    state.strokes.forEach((s) => s.pts.forEach((p) => {
      if (p.valid) markCoverageAndCheckpoints(state, p.x, p.y, true);
    }));
  }

  function speakFeedback(msg) {
    if (root.HumanVoiceEngine) root.HumanVoiceEngine.speak(msg, 'bn-IN', { force: true, mode: 'rhyme' });
    else if (root.NaturalVoiceEngine) root.NaturalVoiceEngine.speak(msg, 'bn-IN', { force: true, mode: 'rhyme' });
    else if (root.VoiceEngine) root.VoiceEngine.speak(msg, 'bn-IN', { force: true, chime: false });
  }

  function finishSuccess(state, stats) {
    if (state.completed) return;
    state.completed = true;
    state.showDemo = false;
    state.guidePos = null;
    stopAnim();
    renderBoard(state);
    const statusEl = document.getElementById('kids-trace-status');
    if (statusEl) statusEl.textContent = `🎉 ${MSG_CORRECT} (+২ স্টার)`;
    if (root.NaturalAmbientAudio && root.NaturalAmbientAudio.playChime) {
      root.NaturalAmbientAudio.playChime('success');
    }
    if (root.LeoMascot && root.LeoMascot.reactCelebrate) {
      root.LeoMascot.reactCelebrate(MSG_CORRECT);
    }
    if (root.AchievementSystem && root.AchievementSystem.recordWin) {
      root.AchievementSystem.recordWin({ source: 'arcade', stars: 2, xp: 20 });
    }
    speakFeedback(MSG_CORRECT);
    if (typeof state.onComplete === 'function') {
      state.onComplete({ accuracy: stats.accuracy, coverage: stats.coveragePct, message: MSG_CORRECT });
    }
  }

  function playAnimatedGuide(state) {
    stopAnim();
    if (!state || !state.mask.checkpoints.length) return;
    const cps = state.mask.checkpoints;
    state.showDemo = true;
    const startTs = Date.now();
    const segMs = 540;
    const totalMs = Math.max(segMs, (cps.length - 1) * segMs);

    const tick = () => {
      if (_active !== state || state.completed) { stopAnim(); return; }
      const elapsed = Date.now() - startTs;
      if (elapsed >= totalMs + 350) {
        state.showDemo = false;
        state.guidePos = null;
        renderBoard(state);
        return;
      }
      const p = Math.min(1, elapsed / totalMs);
      const posF = p * (cps.length - 1);
      const idx = Math.min(cps.length - 2, Math.floor(posF));
      const frac = posF - idx;
      // Instant jump between separate strokes (pen lift), smooth slide inside same stroke
      if (cps[idx].strokeIdx !== cps[idx + 1].strokeIdx) {
        state.guidePos = frac < 0.5 ? { x: cps[idx].x, y: cps[idx].y } : { x: cps[idx + 1].x, y: cps[idx + 1].y };
      } else {
        state.guidePos = {
          x: cps[idx].x + (cps[idx + 1].x - cps[idx].x) * frac,
          y: cps[idx].y + (cps[idx + 1].y - cps[idx].y) * frac
        };
      }
      renderBoard(state);
      _animRaf = requestAnimationFrame(tick);
    };
    _animRaf = requestAnimationFrame(tick);
  }

  const TracingValidator = {
    MIN_ACCURACY,
    BENGALI_STROKES,
    ENGLISH_STROKES,
    HINDI_STROKES,
    getStrokeDef,
    MSG_WRONG,
    MSG_CORRECT,
    mode: 'trace',

    setMode(newMode) {
      this.mode = newMode === 'look' ? 'look' : 'trace';
      if (_active) {
        _active.mode = this.mode;
        renderBoard(_active);
      }
      document.querySelectorAll('[data-trace-mode]').forEach((btn) => {
        const active = btn.getAttribute('data-trace-mode') === this.mode;
        btn.className = active
          ? 'flex-1 py-1.5 rounded-xl text-[11px] font-black bg-amber-400 text-slate-950 shadow'
          : 'flex-1 py-1.5 rounded-xl text-[11px] font-bold glass-card text-sky-100';
      });
    },

    toggleEraser() {
      if (!_active) return false;
      _active.tool = _active.tool === 'eraser' ? 'pen' : 'eraser';
      const btn = document.getElementById('kids-eraser-btn');
      if (btn) {
        btn.className = _active.tool === 'eraser'
          ? 'btn-3d py-2 px-3 rounded-xl text-[11px] font-black bg-rose-500 text-white border border-rose-300'
          : 'btn-3d glass-card py-2 px-3 rounded-xl text-[11px] font-bold text-rose-200';
      }
      return _active.tool === 'eraser';
    },

    clear() {
      stopAnim();
      if (!_active) return;
      _active.strokes = [];
      _active.completed = false;
      _active.showDemo = false;
      _active.guidePos = null;
      _active.tool = 'pen';
      _active.nextCpIdx = 0;
      _active.offPathCount = 0;
      _active.lastHintMsg = '';
      _active.mask.skeleton.forEach((p) => { p.hit = false; });
      _active.mask.checkpoints.forEach((c) => { c.hit = false; });
      updateMetricsUi(_active);
      renderBoard(_active);
    },

    replay() {
      if (!_active) return;
      playAnimatedGuide(_active);
    },

    checkNow() {
      if (!_active || _active.completed) return;
      const stats = computeStats(_active);
      const allSequential = _active.nextCpIdx >= stats.cpTotal;
      const strictOk = _active.mode === 'look'
        ? (stats.totalPts >= 16 && stats.coverage >= 0.55 && stats.accuracy >= 55)
        : (allSequential && stats.totalPts >= 18 && stats.accuracy >= MIN_ACCURACY && stats.coverage >= 0.55);

      if (strictOk) {
        finishSuccess(_active, stats);
      } else {
        _active.lastHintMsg = (stats.accuracy < MIN_ACCURACY && stats.totalPts > 6)
          ? MSG_WRONG
          : allSequential
            ? MSG_WRONG
            : `${MSG_WRONG} (${_active.nextCpIdx + 1} নম্বর বিন্দু)`;
        updateMetricsUi(_active);
        renderBoard(_active);
        if (root.NaturalAmbientAudio) root.NaturalAmbientAudio.playChime('gentle');
        if (root.LeoMascot && root.LeoMascot.reactWrong) root.LeoMascot.reactWrong(MSG_WRONG);
        speakFeedback(MSG_WRONG);
      }
    },

    mount(canvas, ch, opts = {}) {
      stopAnim();
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      const mask = buildGlyphMask(ch, width, height);
      const lang = opts.lang || (root.getGlobalLang ? root.getGlobalLang() : 'bn');

      const state = {
        canvas, ctx, width, height, ch, lang, mask,
        mode: this.mode || 'trace',
        tool: 'pen',
        strokes: [],
        currentStroke: null,
        isDrawing: false,
        completed: false,
        nextCpIdx: 0,
        offPathCount: 0,
        lastHintMsg: '',
        showDemo: false,
        guidePos: null,
        onComplete: opts.onComplete || null
      };
      _active = state;
      updateMetricsUi(state);
      renderBoard(state);

      if (opts.autoGuide !== false) {
        setTimeout(() => { if (_active === state && !state.strokes.length) playAnimatedGuide(state); }, 250);
      }

      const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        const pt = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
        return {
          x: (pt.clientX - rect.left) * (width / rect.width),
          y: (pt.clientY - rect.top) * (height / rect.height)
        };
      };

      const start = (e) => {
        if (state.completed) return;
        e.preventDefault();
        stopAnim();
        state.showDemo = false;
        state.guidePos = null;
        state.isDrawing = true;
        const p = getPos(e);
        if (state.tool === 'eraser') {
          eraseAt(state, p.x, p.y);
          updateMetricsUi(state);
          renderBoard(state);
          return;
        }
        const valid = isOnPath(state.mask, p.x, p.y);
        state.currentStroke = { pts: [{ x: p.x, y: p.y, valid }] };
        state.strokes.push(state.currentStroke);
        const res = markCoverageAndCheckpoints(state, p.x, p.y, valid);
        if (res === 'off') state.lastHintMsg = MSG_WRONG;
        updateMetricsUi(state);
        renderBoard(state);
      };

      const move = (e) => {
        if (!state.isDrawing || state.completed) return;
        e.preventDefault();
        const p = getPos(e);
        if (state.tool === 'eraser') {
          eraseAt(state, p.x, p.y);
          updateMetricsUi(state);
          renderBoard(state);
          return;
        }
        if (!state.currentStroke) return;
        const prev = state.currentStroke.pts[state.currentStroke.pts.length - 1];
        if (prev && Math.hypot(p.x - prev.x, p.y - prev.y) < 2.2) return;
        const valid = isOnPath(state.mask, p.x, p.y);
        state.currentStroke.pts.push({ x: p.x, y: p.y, valid });
        markCoverageAndCheckpoints(state, p.x, p.y, valid);
        updateMetricsUi(state);
        renderBoard(state);
      };

      const end = () => {
        if (!state.isDrawing || state.completed) return;
        state.isDrawing = false;
        state.currentStroke = null;
        if (state.tool === 'eraser') return;
        const stats = computeStats(state);
        if (
          state.mode === 'trace'
          && stats.cpTotal >= 4
          && state.nextCpIdx >= stats.cpTotal
          && stats.coverage >= 0.58
          && stats.accuracy >= MIN_ACCURACY
        ) {
          finishSuccess(state, stats);
        } else if (stats.totalPts >= 10 && stats.accuracy < 52) {
          state.lastHintMsg = MSG_WRONG;
          updateMetricsUi(state);
          renderBoard(state);
          if (root.LeoMascot && root.LeoMascot.reactWrong) root.LeoMascot.reactWrong(MSG_WRONG);
          speakFeedback(MSG_WRONG);
        }
      };

      canvas.onmousedown = start;
      canvas.onmousemove = move;
      window.onmouseup = end;
      canvas.ontouchstart = start;
      canvas.ontouchmove = move;
      canvas.ontouchend = end;
    },

    getActiveState() { return _active; }
  };

  root.TracingValidator = TracingValidator;
})(window);
