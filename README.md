# NE-CAT beamline guides

Illustrated, interactive guides to the Advanced Photon Source, the NE-CAT beamlines (24-ID-C and 24-ID-E), and macromolecular crystallography.

**Read them here: https://aps-24id.github.io/necat-guides/**

The guides are grouped in series. Each is marked with its level. Introductory guides take about five minutes and have no equations. In-depth guides include the equations and worked numbers.

| File | Series | Guide | Level |
| --- | --- | --- | --- |
| `index.html` | | Landing page: the list of guides by series | |
| `how-aps-works-intro.html` | 1. The machine | What is a synchrotron? How the APS makes X-rays, in five stops and five minutes | Introductory |
| `how-aps-works.html` | 1. The machine | How APS works: from the electron gun to the stored beam | In-depth |
| `how-necat-works-intro.html` | 2. The beamline | A walk down the beamline: the beamline in five stops and five minutes | Introductory |
| `how-necat-works.html` | 2. The beamline | How NE-CAT works: from the storage ring to the detector | In-depth |
| `polarization.html` | 2. The beamline | Why the X-ray beam is polarized | In-depth |
| `detector-intro.html` | 2. The beamline | How does an X-ray detector work? Pixels that count X-rays one at a time, in four stops and five minutes | Introductory |
| `detector.html` | 2. The beamline | Counting photons: inside the detector. What happens between an X-ray entering the EIGER2 XE 16M of 24-ID-C and a counter going up by one | In-depth |
| `shielded-room.html` | 2. The beamline | Why is the experiment in a shielded room? Stray X-rays, steel walls and the interlock, in four stops and five minutes | Introductory |
| `sample-to-beam.html` | 2. The beamline | How does a crystal get to the beam? The robot, centering the crystal, and running the experiment from a distance, in four stops and five minutes | Introductory |
| `how-a-structure-is-found.html` | 3. The experiment | How is a protein structure found? The whole experiment once through, following KRAS from its gene to a structure measured at NE-CAT, in five stops and five minutes | Introductory |
| `how-mx-works-intro.html` | 3. The experiment | How do we see a protein? How X-rays and a crystal show where the atoms are, in four stops and five minutes | Introductory |
| `how-mx-works.html` | 3. The experiment | How MX works: from a crystal to a structure that can be trusted | In-depth |
| `growing-crystals-intro.html` | 3. The experiment | How do you grow a protein crystal? From a drop of protein solution to a frozen crystal in a puck, in four stops and five minutes | Introductory |
| `radiation-damage-intro.html` | 3. The experiment | Why are we freezing our crystals? What X-rays do to a crystal and why cold makes it last, in four stops and five minutes | Introductory |
| `fluorescence.html` | 3. The experiment | X-ray fluorescence at NE-CAT: what it is, what it is used for, and where the detector goes | In-depth |
| `what-is-a-protein.html` | 4. The science | What is a protein? A chain of amino acids, how it folds and what its shape is for, in four stops and five minutes | Introductory |
| `why-measure.html` | 4. The science | Why do we still measure protein structures? X-ray crystallography, cryo-electron microscopy and prediction, and how they work together, in four stops and five minutes | Introductory |
| `structure-to-medicine.html` | 4. The science | How does a structure become a medicine? How the shape of a protein leads to a medicine, from crystal structures measured at NE-CAT, in four stops and five minutes | Introductory |
| `protein-design.html` | 4. The science | What is protein design? Making proteins that nature never made, why most designs fail, and why each is checked against a measured structure, in four stops and five minutes | Introductory |
| `necat-structures.html` | 4. The science | What has been found at NE-CAT? Five findings from crystals measured on the two beamlines, in five minutes | Introductory |

Each page is a single self-contained HTML file. The pages link to each other by file name, so keep the names unchanged and keep them all in the same folder.

The files whose names begin `NE-CAT_` are small redirect pages. They are the addresses the guides had before release 1.3, kept so that existing links still work.

The protein drawn in "How do we see a protein?" is sperm whale myoglobin. Its atomic positions are from entry [1MBN](https://www.rcsb.org/structure/1MBN) in the Protein Data Bank. The detector on 24-ID-C, an EIGER2 XE 16M made by DECTRIS, is drawn from the dimensions in the manufacturer's specification and a picture of it.

The other proteins drawn in "What is a protein?" are from Protein Data Bank entries [4INS](https://www.rcsb.org/structure/4INS) (insulin), [2LZT](https://www.rcsb.org/structure/2LZT) (lysozyme), [4HHB](https://www.rcsb.org/structure/4HHB) (hemoglobin) and [1IGT](https://www.rcsb.org/structure/1IGT) (an antibody).

Values that are assumed or calculated, and not taken from a published source, are marked in the notes of each guide. Corrections are welcome: please [open an issue](https://github.com/APS-24ID/necat-guides/issues/new/choose). [CONTRIBUTING.md](.github/CONTRIBUTING.md) says how to report an error, suggest a topic or change a guide.

## Building

The pages are built from the sources in [`src/`](src/). [src/README.md](src/README.md) says how. Nothing in that folder is needed to read the guides. The web site publishes the pages only: `_config.yml` keeps `src/` and the files in this folder that are not pages off it.

## Releases

Releases are tagged in this repository (`v1.0`, `v1.1`, ...) and described in [CHANGELOG.md](CHANGELOG.md). Each page shows its release number and the date it was last updated at its foot.

## Acknowledgment

The NE-CAT beamlines are funded by the National Institute of General Medical Sciences from the National Institutes of Health (P30 GM124165). This research used resources of the Advanced Photon Source, a U.S. Department of Energy (DOE) Office of Science User Facility operated for the DOE Office of Science by Argonne National Laboratory under Contract No. DE-AC02-06CH11357.

The text, figures and code of these guides were written with Claude, an AI model made by Anthropic, under the direction of NE-CAT, which reviews them. Every page says so at its foot, and the commits in this repository record Claude as co-author.

## License

Copyright (c) 2026 NE-CAT, Cornell University. Released under the [MIT License](LICENSE).
