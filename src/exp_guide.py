# The guide "How is a protein structure found?": an Introductory guide in series 3, the whole experiment once through.
# Read by compose.py. Its figures are in exp.js. One protein runs through every stop: KRAS, as in the guide on medicines,
# ending on entry 9O0R (KRAS with adagrasib, measured on 24-ID-E).
FIG['xp_hero']=_panel('expHeroCv','Animation: six pictures in a row light up one after another: a plasmid, a ring of DNA carrying the gene; three bacteria filling with protein; a tube of pure protein; a crystal in a drop; X-rays striking a crystal, with spots on a detector; and the folded protein KRAS, drawn from measured positions, with a medicine in it',None,None,
 "The whole road, from a gene to a structure. The last picture is the real result: KRAS, a protein that drives many cancers when it is changed, with the medicine adagrasib in it, from entry 9O0R in the Protein Data Bank, measured on 24-ID-E at NE-CAT.")
FIG['xp_make']=_panel('xMakeCv','Interactive: a flask of broth with bacteria in it. A slider moves through the hours: the bacteria multiply until the broth is cloudy, and after they are told to, each fills with blue dots, the protein KRAS. Beside the flask, a plasmid, a small ring of DNA carrying the gene for KRAS, and one bacterium carrying it',
 [_slw('xM','Hours in the flask','0 hours',0,16,1,0)],
 [('The cells','xMc'),('KRAS made','xMk')],
 "A cartoon of the first step. Bacteria are given the gene for the protein on a plasmid, a small ring of DNA that they copy as they divide, and grown in broth. When there are enough of them, a chemical in the broth tells them to start reading the gene, and each cell fills with the protein. The numbers are typical, not those of one experiment.")
FIG['xp_pure']=_panel('xPureCv','Interactive: a column packed with beads, and a mixture of proteins in many colors. Three buttons step through the purification: load the mixture from the broken cells, and the blue KRAS, with its tag, sticks to the beads while the rest runs through; wash, and everything else runs out; let go, and pure KRAS runs out at the bottom. Beside it, a gel: a ladder of marker proteins of known size, then a lane for each step, the crude mixture with many bands, what flowed through, the wash, and the eluted KRAS as a single band',
 [_choice('xP','Step',[('0','Load'),('1','Wash'),('2','Let go')],'0')],
 [('In the column','xPt'),('Coming out','xPb')],
 "A cartoon of the purification. The tag added to the gene acts as a handle: the beads grip it and let everything else pass. A gel, on the right, shows what came out at each step as bands, one for each kind of protein. Proteins run down the gel by size, and a ladder of marker proteins of known size, in kilodaltons (kDa), shows how big each band is; KRAS with its tag is about 21 kDa. A little KRAS is always lost in the flow-through and the wash. In practice there are often one or two more steps, but the idea is the same.")
FIG['xp_grow']=_panel('xGrowCv','Interactive: a plate of 96 small drops, each with a different recipe. A slider moves through the days: a few drops go cloudy, and in a few others crystals appear and grow. Beside the plate, one drop seen under a microscope',
 [_slw('xG','Days since the drops were set up','the day they are set up',0,21,1,0)],
 [('Drops with crystals','xGn'),('What it means','xGw')],
 "A cartoon of a screen. Each drop holds the protein mixed with a different recipe, and nobody can tell in advance which will work. Which drops give crystals, and when, is made up here; real screens may give none, or many. The guide {guide:grow} has more.")
FIG['xp_beam']=_panel('xBeamCv','Interactive: X-rays strike a frozen crystal in a loop. A slider turns the crystal through 180 degrees, and spots build up on the detector beside it',
 [_slw('xB','Turn the crystal','0°',0,180,1,0)],
 [('Images recorded','xBi'),('On the detector','xBs')],
 "At the beamline the crystal is turned a fraction of a degree for each image, here 0.2°, so half a turn gives 900 images. Each spot is a small part of the information about where the atoms are. The spots are drawn from a cartoon crystal, not from KRAS.")
FIG['xp_solve']=_panel('xSolveCv','Interactive: the pocket of the protein KRAS where the medicine adagrasib sits, drawn from measured positions with the rest of the protein faint behind it. Three buttons step from the map alone, a blue wire mesh; to the atoms of the protein built into it as sticks, with the patch of map they do not explain picked out in green; to adagrasib, in orange, fitted into that green patch. A slider, or dragging the figure, turns it, a button sets it rocking gently from side to side, and a second slider, or pinching, zooms in',
 [_choice('xS','On the screen',[('0','The map'),('1','The model'),('2','The answer')],'0'),_choice('xR','Rock it',[('0','Still'),('1','Rock')],'0'),_slw('xT','Turn it','0°',-180,180,1,0),_slw('xZ','Zoom','1.0×',1,4,0.05,1)],
 [('What it shows','xSw')],
 "From spots to a structure, in the pocket where the medicine sits. The atoms are from entry 9O0R, measured on 24-ID-E at NE-CAT by Dhirendra Simanshu and Andrew Stephen's group at the Frederick National Laboratory for Cancer Research, at 1.8 \u00c5: every atom of KRAS within 6.5 \u00c5 of the medicine. Map that the model does not yet explain is drawn in green, the color crystallographers use for it. The map is drawn as crystallographic programs draw one, as a wire mesh. A real map is calculated from the spots, which give the strength of each wave, together with a model of the atoms, which gives the phases. The one here is calculated from the final atoms alone, as an ideal map would look; a real one is noisier.")

EXP=dict(key='exp',title='How Is a Protein Structure Found?',name='How is a protein structure found?',kicker='NE-CAT guides · the whole experiment in five minutes',h1='How is a protein structure found?',level='Introductory',
  lede="Finding the shape of a protein takes months of work by many people, and a few minutes in an X-ray beam. This guide follows one protein the whole way: KRAS, a switch inside our cells. A small change in KRAS can jam the switch on, and that drives many cancers. The guide starts with the gene and ends with a structure measured at NE-CAT that shows a cancer medicine sitting in KRAS.",
  hero='xp_hero',table='none',bar='',
  sections=[
   dict(id='make',nav='Make it',h2='Start with a question, then make the protein',prose=[
     "Every structure starts with a question. Adagrasib is a medicine made for one faulty form of KRAS, found in many lung cancers, in which a single amino acid, number 12, has been changed. It locks that form switched off. But our bodies also make normal KRAS. Does the medicine fit the normal protein too, and how? That was the question for the structure in this guide, which is of normal KRAS.",
     "To answer it, a crystallographer needs milligrams of pure KRAS, far more than any tissue could give. So the protein is made to order. The gene for the working part of KRAS, about 170 amino acids, is placed on a plasmid, a small ring of DNA, and the plasmid is put into bacteria. They multiply in a flask of broth, and when there are enough of them they are told to make the protein.",
     "A short tag is usually added to the gene, so that the protein comes out with a handle on one end. It is for the next step."],
    items=[('fig','xp_make')]),
   dict(id='pure',nav='Purify',h2='Fish it out from everything else',prose=[
     "The bacteria are broken open. Now KRAS is one protein among thousands of the bacterium's own.",
     "The mixture is poured through a column of beads that grip the tag. KRAS stays on the beads, and everything else is washed away. Then KRAS is let go, and comes out pure.",
     "A gel shows whether it worked: one band where there were dozens. The protein is then concentrated into a small volume, ready to crystallize."],
    items=[('fig','xp_pure')]),
   dict(id='grow',nav='Crystallize',h2='Coax it into a crystal',prose=[
     "To see the medicine, the protein and the medicine must be in the crystal together. Often the two are mixed before crystals are grown; sometimes the medicine is soaked into crystals afterwards. Either way, small drops of protein are set up with hundreds of different recipes, 96 to a plate.",
     "Nobody can predict which recipe will work. Most drops stay clear or go cloudy. With luck, after days or weeks, a few hold crystals smaller than a grain of salt.",
     "The best crystals are scooped out in tiny loops, frozen in liquid nitrogen and shipped to the beamline."],
    items=[('fig','xp_grow')]),
   dict(id='beam',nav='Measure',h2='A few minutes in the X-ray beam',prose=[
     "At NE-CAT a robot sets each frozen crystal in the X-ray beam, and the scientist runs the experiment, often from far away. The guide {guide:ride} follows a crystal from the shipping container to the beam.",
     "The crystal turns steadily, and a detector with millions of pixels takes an image for every fraction of a degree. A full set of images takes a few minutes.",
     _here("The crystal of KRAS with adagrasib in this guide was measured on 24-ID-E in July 2020. Its spots reached out to 1.8 Å, fine enough to see how the medicine sits.")],
    items=[('fig','xp_beam')]),
   dict(id='solve',nav='Solve',h2='From spots to a structure, and the reward',prose=[
     "Computers measure every spot and combine them into a map of where the electrons are in the crystal. For KRAS, a structure solved earlier gives a good first guess at the part the spots cannot tell, the phases. The guide {guide:see} explains how spots become a map.",
     "Crystallographers then build a model of the atoms into the map, and improve it until model and spots agree. That can take days or weeks.",
     "And then the reward. On the screen is something nobody has seen before: the medicine, sitting in a pocket of KRAS, every atom in place. The guide {guide:med} tells what that view is good for."],
    items=[('fig','xp_solve')]),
  ],
  remember="A structure takes a question, a gene, a protein made and purified, a crystal, a few minutes in the beam and a great deal of computing. At the end is a picture of the protein, atom by atom, that nobody had seen before.",
  closing="For how X-rays and a crystal make a picture of a protein, see the guide {guide:see}. For what the picture is used for, see the guide {guide:med}.",
  classroom=["Why is the protein made in bacteria, and not taken from human tissue?",
             "Which step in this guide do you think fails most often? Why?",
             "Try it: at the fourth stop, how many images are recorded as the crystal turns through 180°?"],
  further='')
G.append(EXP)
UPDATED['exp']='December 14, 2026'
