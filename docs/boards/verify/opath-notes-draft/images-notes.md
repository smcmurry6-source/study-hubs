# opath images, batch 2: candidates considered

Licenses were read from each article's JATS XML (`<license>`, E-utilities efetch). Files came from the PMC open-data bucket
(pmc-oa-opendata.s3.amazonaws.com). All kept files were viewed after preparation.

## Kept

| id | subject | source | license | px | notes |
|---|---|---|---|---|---|
| img-opath-0005 | pseudomembranous candidiasis, soft palate | PMC9634540 Fig 1 | CC BY 4.0 | 600x401 | sharp, no labels |
| img-opath-0006 | minor recurrent aphthous ulcer, upper labial mucosa | PMC3546470 Fig 1 | CC BY 3.0 | 560x420 | white border cropped; ulcer is small and the photo a little soft, but readable |
| img-opath-0007 | irritation (traumatic) fibroma, buccal mucosa | PMC10676737 Fig 4 | CC BY 3.0 | 650x651 | classic; facial hair at the left edge cropped |
| img-opath-0008 | pyogenic granuloma, interdental gingiva | PMC9809440 Fig 26 | CC BY 4.0 | 426x306 | below the 500 px preference (source size) but clear |
| img-opath-0009 | dentigerous cyst around unerupted mandibular premolar (panoramic) | PMC4993826 Fig 3 | CC BY 3.0 | 600x400 | grayscale, slightly soft; lucency around the crown is clear |
| img-opath-0010 | odontogenic keratocyst, right posterior mandible/ramus (panoramic) | PMC11798619 Fig 1 | CC BY 4.0 | 520x335 | cropped to the right side; R kept, L marker cropped off with the left side |
| img-opath-0011 | geographic tongue | PMC9719625 Fig 1B | CC BY 4.0 | 657x678 | panel B only, panel letter cropped off; tongue is also fissured |
| img-opath-0012 | desquamative gingivitis (gingival lichen planus) | PMC9809440 Fig 17 | CC BY 4.0 | 426x230 | weakest keeper: small and low detail; cause is lichen planus, not pemphigoid/pemphigus. Drop it if a better one turns up |

## Dropped

- Candidiasis: PMC7151112 Fig 1 (CC BY 4.0, four panels, the thrush panel has saturated green color cast); PMC7775237 (CC BY-NC-ND); PMC8651523 (Elsevier COVID free-to-read, no CC license); PMC12570985 (CC BY-NC); PMC12576137 (CC BY-NC-ND, neonate); PMC9422683 (white plaques are dengue, not candidiasis); PMC9809440 Figs 8-9 (arrows on Fig 9; Fig 8 looks like coated tongue).
- Aphthous: PMC9809440 Fig 1 (arrow on the lesion); PMC9279792 (not checked further, ATM is usually NC-ND).
- SCC lateral tongue (none kept): PMC12706595 Figs 1-2 (CC BY 4.0, but a large yellow arrow touches the lesion and can't be cropped off); PMC11161867 Fig 4 (CC BY 4.0, arrow on the lesion, small panel); PMC9559884 (CC BY-NC); PMC11962576 (CC BY-NC-ND); PMC11649382 (CC BY-NC-ND); PMC5597873 (CC BY-NC); PMC8272499 (CC BY-NC-SA, carcinoma cuniculatum); PMC12675307 (verrucous carcinoma, white exophytic, not the classic ulcer); PMC5217610 (granular cell tumor); PMC9809440 Fig 7 (arrow, ventral tongue).
- Erythroplakia / speckled (none kept): PMC9450733 Figs 1-2 (CC BY 4.0, but grayscale files, useless for red); PMC11249374 Fig 1 (CC BY 2.5, eight small panels, none a clear erythroplakia); PMC8038516 (plasmacytoma, not checked further); PMC9809440 Fig 21 (arrow touches the lesion).
- Fibroma: PMC10676737 Fig 1 (gingival, Fig 4 better); PMC12684022 (CC BY-NC-ND); PMC5225370 (CC BY 4.0, very large gingival lesion, not classic; not downloaded).
- Pyogenic granuloma: PMC10864220 Fig 1 (CC BY 4.0, two arrows close to the lesion); PMC6755259 (CC BY-NC); PMC3474946 (CC BY-NC).
- Amalgam tattoo (none kept): PMC9809440 Fig 28 (CC BY 4.0, blurry, buccal mucosa); PMC10442241 (CMAJ, CC BY-NC-ND); PMC3564178 (CC BY-NC).
- Dentigerous cyst: PMC12575408 (red circle drawn over the lesion); PMC5650222 (three impacted teeth, complex); PMC3997871 (later malignant transformation; panel letters); PMC6784467 Figs 1-2 (unusual multilocular / too subtle); PMC8028169 (lateral periodontal cyst, not DC); PMC5770471 (CC BY-NC); PMC9314783 (CC BY-NC-ND); PMC3873319 (CC BY-NC); PMC10329544, PMC10934523, PMC5071551, PMC8654877 (looked at; PMC4993826 clearer).
- OKC: PMC10023237 Fig 1 (CC BY 4.0, ramus lesion ambiguous against overlapping shadows); PMC12540222 Figs 1, 5, 10 (lesion not evident on the panoramic); PMC10281079 (arrows, subtle); PMC11470984 Fig 4 (arrow).
- Periapical cemento-osseous dysplasia (none kept): PMC6617922 (CC BY 4.0, early lucent stage, not the mixed incisor picture); PMC8493495 (CC BY-NC-ND); PMC3892229 (florid COD, not periapical); PMC6085685 (NF1, arrows). Not downloaded; time ran out.
- Geographic tongue: PMC9740787 Fig 6 (single patch; panel b shows the face); PMC8658609 Fig 2 (nine tiny panels with letters); PMC10289774 (small, before/after panels); PMC9809440 Figs 18-19 (subtle).
- Desquamative gingivitis: PMC9809440 Fig 16 (lateral view, less clear than Fig 17).
- Not searched (stopped at 8): fibrous dysplasia, torus palatinus/mandibularis, intraoral recurrent herpes. Wikimedia Commons searches were refused with HTTP 429 and not retried.

Session review (2026-12-22): 0008 dropped (its pebbled surface reads as a papilloma as easily as a pyogenic granuloma); the other seven installed. The number 0008 stays unused.
