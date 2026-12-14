# Changelog

What changed in each release of the NE-CAT beamline guides, newest first. Every page shows its release number and the date it was last updated at its foot.

## 1.17.2 — 2026-12-14

- The index cards for *How does a structure become a medicine?* and *What has been found at NE-CAT?* are now drawn from measured positions: adagrasib settling into its pocket in KRAS (9O0R), and the five structures of the findings guide in turn. No guide's content changed.

## 1.17.1 — 2026-12-14

- The index card for *What is protein design?* now shows the letters of a designed protein being written out, then the protein they make: an enzyme designed from scratch, holding its iron-containing ring (entry 9CTE). No guide's content changed.

## 1.17 — 2026-12-14

- New guide: **What is protein design?** A five-minute guide, with no equations, in four stops: how a protein that nature never made is designed, from a backbone that is wanted to sequences that might fold into it; why most designs fail (13 of 69 designed enzymes worked); how a design is checked against a measured structure; and four uses, drawn from deposited coordinates (9CTE, 7OPB, 7JH5 and 5IM5, the last measured on 24-ID-C).
- *What is a protein?* and *Why do we still measure protein structures?* now link to it.

## 1.16 — 2026-12-14

- New guide: **How is a protein structure found?** A five-minute guide, with no equations, that follows one protein the whole way: KRAS, a switch inside our cells that drives many cancers when it is changed. Five stops: make the protein from its gene in bacteria, purify it, crystallize it, measure it at NE-CAT, and solve it, ending on the structure of KRAS with the medicine adagrasib (9O0R, measured on 24-ID-E). It opens series 3 on the index.
- *What is a protein?* and *How does a structure become a medicine?* now link to it.
- Every page now carries the acknowledgment for the Advanced Photon Source, a DOE Office of Science User Facility (Contract No. DE-AC02-06CH11357), beside the NIH acknowledgment.

## 1.15 — 2026-12-06

- New guide: **How does a structure become a medicine?** A five-minute guide, with no equations, in four stops, each drawn from crystal structures measured at NE-CAT. A medicine as a molecule that fits a pocket, shown with KRAS, a protein that drives many cancers, holding adagrasib (9O0R) or MRTX1133 (9O0N). How erythromycin stalls the ribosome only on certain chains, from a ribosome cut open along its tunnel and a close-up of where the next amino acid is joined on (9O3K and 9O3H). A pocket nobody had seen in topoisomerase II, and the molecules designed for it. A computer's search through 906,000 molecules for ones that latch on to BTK, checked against crystals.
- *What is a protein?*, *Why do we still measure protein structures?* and *What has been found at NE-CAT?* now link to it.

## 1.14 — 2026-12-05

- New guide: **Why do we still measure protein structures?** A five-minute guide to the three main routes to a protein's structure — X-ray crystallography, cryo-electron microscopy and computer prediction — what each does best, where each falls short and is improving, and how they now work together. It also names the other methods that add to them: NMR, small-angle X-ray scattering and mass spectrometry.
- *How MX works*, *What is a protein?* and *What has been found at NE-CAT?* now link to it.

## 1.13 — 2026-12-05

- New guide: **Counting photons: inside the detector**, the in-depth companion to *How does an X-ray detector work?* What happens between an X-ray entering the EIGER2 XE 16M of 24-ID-C and a counter going up by one: how much of the beam the silicon stops, the charge one photon frees and how it is shared between pixels, the two thresholds, the counters and how they are read without a pause, counting losses at high rates, the counting statistics that set the noise in every spot, and how far apart the spots land. With equations.
- *How does an X-ray detector work?* now matches it: the detector adds almost no noise of its own (it said none), the count rate of a pixel is given with its dependence on the photon energy, and the detector hardly stops between images (it said never).
- *How NE-CAT works* and *How MX works* link to the new guide. *A walk down the beamline* now links to *How does an X-ray detector work?*

## 1.12 — 2026-12-05

- New guide: **What has been found at NE-CAT?** Five findings from crystals measured on the two beamlines, in five minutes, with no equations: the sensor that raises the alarm when DNA is in the wrong place, the protein that marks a cancer switch for destruction, an enzyme that works inside a membrane, a drug jammed into the scissors of a virus, and an enzyme that cleans sugar off proteins.
- Every protein in it is drawn from measured positions, taken from the deposited entries 6CT9, 9MEY, 4OD5, 9CJP and 9CXW. Where a drawing shows something that was not measured — copies of a complex along a piece of DNA, or two proteins pulled apart — the figure says so.
- The drawing helpers that trace a chain as a tube and a small molecule from its atoms are now shared by the guides that need them, in src/introkit.js.

## 1.11 — 2026-11-26

- New guide: **How does a crystal get to the beam?** A five-minute guide to what happens between the shipping container and the X-ray beam: the thirty pucks in the robot's dewar, the robot arm that carries each pin to the goniometer inside a cold metal cylinder, how the crystal is centered by camera and by a scan with X-rays, and how the experiment is run from a distance over an encrypted connection that stays open.
- *A walk down the beamline*, *Why is the experiment in a shielded room?*, *Why are we freezing our crystals?* and *How do you grow a protein crystal?* now link to it.

## 1.10 — 2026-11-20

- New guide: **What is a protein?**, the first guide in the series on why structures matter. A chain of amino acids, how it folds, what myoglobin does with its shape and its heme, and five proteins drawn to one scale from their measured structures. The links of the chain can be clicked to see each amino acid.
- New guide: **How do you grow a protein crystal?** What a crystal is, how a drop is left to shrink until crystals form, why hundreds of recipes are tried, and how a crystal is frozen, packed and shipped to the beamline.
- Both are five-minute guides with no equations.
- *How do we see a protein?*, *How MX works*, *Why are we freezing our crystals?* and *Why is the experiment in a shielded room?* now link to the new guides. *How do we see a protein?* says "protein solution" where it said "protein in water".

## 1.9.2 — 2026-11-19

- Detector figures checked against the manufacturer's specification of the EIGER2 XE 16M. The guides now say 16 million pixels, the number that count X-rays, in place of 18 million, which included the gaps between the detector's modules: *How does an X-ray detector work?*, *A walk down the beamline* and the index.
- *How NE-CAT works*: the detector in the diffraction figure now moves over the range of 24-ID-C, 150 to 1,200 mm (it was 100 to 900 mm), and its caption names the EIGER2 XE 16M.

## 1.9.1 — 2026-11-17

- The picture on the index card for *How MX works* is redrawn to match the guide: a crystal turning in its loop, the images on the detector, and myoglobin.

## 1.9 — 2026-11-17

- New guide: **How MX works**, the in-depth guide to macromolecular crystallography. Why structures matter, why X-rays and why a crystal, where the spots fall, what a spot is (a wave in a Fourier series), the phase problem, the map and the model, refinement, and what limits a structure. Its figures use myoglobin, a simulated data collection on the detector of 24-ID-C, a map drawn as a wire mesh, and a model with mistakes that can be corrected against its difference map.
- *How do we see a protein?* now links to it as its longer partner. Its count of myoglobin's atoms is corrected to about 1,260, and "every atom" is reworded: hydrogen atoms and parts that move are usually not seen.
- *How NE-CAT works* and *X-ray fluorescence at NE-CAT* each gained one sentence pointing to the new guide.
- The index lists the new guide.

## 1.8.4 — 2026-11-16

- Every guide and the index now say how to report a mistake: by email to necat@cornell.edu, or with the correction form on GitHub. The email link fills in the name of the guide and its release.

## 1.8.3 — 2026-11-14

- The "Pause motion" button now remembers the reader's choice. It applies on every guide and on later visits. The choice is kept in the reader's own browser and is not sent anywhere.

## 1.8.2 — 2026-11-14

- Every page now states at its foot that the guides were written with Claude, an AI model made by Anthropic, under the direction of NE-CAT. The README says the same.

## 1.8.1 — 2026-11-14

- "What is a synchrotron?": the opening figure is back. Since release 1.5 its place had been taken by an empty frame, because a later guide reused the name of that figure. The build now refuses a reused name, and the test reports any figure that is never drawn.

## 1.8 — 2026-11-14

- New five-minute guide, "Why is the experiment in a shielded room?": the stray X-rays around the sample, how little steel it takes to stop them, how the door and the beam shutter are locked together, and how the experiment is run from outside. Four stops, no equations.
- The index lists it in the beamline series.

## 1.7 — 2026-11-13

- New five-minute guide, "Why are we freezing our crystals?": what X-rays do to a crystal, why keeping it at 173 degrees below zero makes it last, how a crystal that is half water is cooled without turning to ice, and how cold that is. Four stops, no equations.
- The index lists it in the experiment series.

## 1.6.1 — 2026-11-13

- "A walk down the beamline": the beamstop is now drawn where it is on the beamline, just behind the crystal, not on the detector. The text and the caption say so.
- "How does an X-ray detector work?": the grey disc in the middle of the detector in the opening figure is removed.

## 1.6 — 2026-11-13

- New five-minute guide, "How does an X-ray detector work?": 18 million pixels that each count X-rays one at a time, with no pause between images, at a distance chosen for each crystal. Four stops, no equations. Its opening figure is a simulated data collection, and its last figure shows which of the rays from the crystal the detector catches as it is moved.
- The detector on 24-ID-C, an EIGER2 XE 16M, is drawn as a cartoon of the real one in this guide and at the last stop of "A walk down the beamline".
- The index lists the new guide in the beamline series.

## 1.5.2 — 2026-11-13

- "How do we see a protein?": the helices of myoglobin are now colored from the HELIX records of entry 1MBN. One helix ends one amino acid earlier than before.

## 1.5.1 — 2026-11-13

- Corrections from a review of the open questions in the live guides.
- "How APS works": the beam lifetime for the two fill patterns in use now starts from 3 hours, the middle of the 2 to 4 hours reported in October 2025, in place of earlier guesses. The length of the accumulator ring, 30.7 m, is now taken from the APS parameters page.
- The detector on 24-ID-C is named as an EIGER2 XE 16M, with about 18 million pixels, in "How NE-CAT works" and "A walk down the beamline".
- "How do we see a protein?": one word changed in the note on beamline software.
- The build sources in `src/` are no longer served on the web site. They remain in the repository.

## 1.5 — 2026-11-13

- New five-minute guide, "How do we see a protein?": why light cannot show atoms, what the crystal is for, how the spots become a map, and how atoms are fitted into it. Four stops, no equations. It opens the series on the experiment.
- Its figures use a real protein, sperm whale myoglobin, drawn from entry 1MBN in the Protein Data Bank. One figure zooms from a hair down to two atoms of the protein, and two others pull back from the atoms of one helix to the whole molecule.
- The index lists it in the experiment series.

## 1.4 — 2026-11-13

- New five-minute guide, "A walk down the beamline": five stops from the magnets that make the X-rays to the detector, with no equations. It is the short companion to "How NE-CAT works", and each links to the other.
- The index lists it in the beamline series.

## 1.3 — 2026-11-13

- New guide, "What is a synchrotron?": the first five-minute guide. How electrons are brought to almost the speed of light, held in a ring, and made to give off X-rays, and what the APS Upgrade changed. Five stops, no equations. It is the short companion to "How APS works", and each links to the other.
- Guides now come at two levels, marked by color: yellow for the five-minute guides, black for the in-depth ones. The four earlier guides are in-depth.
- The landing page is now an index. It groups the guides in four series: the machine, the beamline, the experiment, and the science. Buttons at the top show everything, only the five-minute guides, or only the in-depth guides. Adding `?level=intro` or `?level=depth` to the address opens the page on one kind.
- Guides have new addresses with no numbers in them, such as `how-necat-works.html` and `fluorescence.html`, so that adding a guide no longer changes the address of another. Every earlier address redirects to the new one.

## 1.2.1 — 2026-11-11

- Links to the guides now show a card, with a title, a description and a picture, when they are shared in Messages, LinkedIn, Slack and similar apps.
- The site has an icon for browser tabs and home screens.
- No change to the content of the guides.

## 1.2 — 2026-11-11

- Guide 4 is reworked and retitled "X-ray fluorescence at NE-CAT". It now begins with what fluorescence is, which atoms in a protein crystal give it, the edges and lines within reach at 24-ID, the edge scan, and how to identify a metal from a spectrum. The earlier material on scatter and where to put the detector follows, shortened.
- Guide 4 has a new address, `NE-CAT_4_X-ray_Fluorescence.html`. Its earlier addresses redirect to it.
- Every page now shows when it was last updated and links to this file.

## 1.1 — 2026-11-11

- New guide 1, "How APS works": the electron gun and linac, the accumulator ring and booster, the storage-ring magnets and vacuum, the seven-bend lattice, RF and bunches, fill patterns, and swap-out injection.
- The existing guides are renumbered 2 to 4. Their earlier addresses redirect to the new ones.
- The NIH acknowledgment (P30 GM124165) is added to every page.

## 1.0 — 2026-11-11

- First release: a landing page and three guides, "How NE-CAT works", "Why the X-ray beam is polarized" and "Where to put the fluorescence detector".
- Released under the MIT License.
- Visitor counting with GoatCounter, which sets no cookies.
