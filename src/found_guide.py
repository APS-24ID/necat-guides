# The guide "What has been found at NE-CAT?": an Introductory guide in series 4. Four stories taken from NE-CAT's own published
# reports (necat.chem.cornell.edu), as candidates for Frank to approve or replace. Read by compose.py. Its figures are in found.js,
# and the positions they are drawn from in founddata.js, made by mkfound.py from entries 6CT9, 9MEY, 4OD5 and 1RQW.
FIG['fd_hero']=_panel('foundHeroCv','Animation of five measured structures in turn: the protein cGAS clamped on a piece of DNA; the Kelch domain of LZTR1 holding the RAS protein RIT1; an enzyme standing in a membrane drawn as a band; the two halves of a virus protease with a drug in each; and the enzyme FN3K with a sugar and a phosphate source in it',None,None,
 "Five findings from crystals measured at NE-CAT, each told at one of the stops below. Every protein is drawn from its measured positions: the chain is traced through one point for each amino acid, and small molecules are drawn atom by atom.")
FIG['fd_gas']=_panel('fGasCv','Interactive: the protein cGAS drawn from its measured positions, clamped on a DNA double helix. Two buttons: on a short piece of DNA one copy sits quietly; on a long piece the same structure is drawn three times along the helix, and red dots, the alarm signal, rise from it',
 [_choice('fG','The DNA is',[('0','Short'),('1','Long')],'0')],
 [('Human cGAS','fGs'),('The alarm','fGa')],
 "DNA belongs in the nucleus of a cell. Loose in the rest of the cell it usually means an infection, and the protein cGAS is there to notice. The human form answers to long pieces of DNA and ignores short ones. Structures measured at NE-CAT by Philip Kranzusch's laboratory at Harvard Medical School and the Dana-Farber Cancer Institute traced that difference to two amino acids on the surface that holds the DNA. The drawing is of human cGAS on DNA, entry 6CT9, measured on 24-ID-C at 2.26 \u00c5. For the long piece the same structure is drawn three times along the helix: one copy was measured, and the copies show what the finding says happens.")
FIG['fd_ras']=_panel('fRasCv','Interactive: the Kelch domain of LZTR1, a six-bladed propeller, holding the RAS protein RIT1, both drawn from their measured positions, with the amino acids of RIT1 that touch LZTR1 in yellow and GDP drawn in RIT1. Two buttons: switched off, the two are together; switched on, they are drawn apart, which the figure marks as a state that was not measured',
 [_choice('fR','The RAS protein is',[('0','Switched off'),('1','Switched on')],'0')],
 [('Why','fRs'),('What happens to it','fRm')],
 "RAS proteins are switches that tell a cell to grow, and stuck in the on position they drive many cancers. The protein LZTR1 marks them for destruction. The structure showed that it grips a RAS protein only when the switch is off: switched on, two loops of the RAS protein stand out and get in the way. Drawn here: RIT1, a member of the RAS family, with GDP in it, held by the Kelch domain of LZTR1, entry 9MEY, measured on 24-ID-E at 2.95 \u00c5. The switched-on state was not measured, and the second button simply draws the two apart.")
FIG['fd_mem']=_panel('fMemCv','Interactive: an enzyme drawn from its measured positions, standing in a membrane drawn as a band, with water above and below. Two buttons: a small ring-shaped molecule drops in from the water to the place where it was found; a long oily molecule slides in from within the membrane to the place where it was found',
 [_choice('fM','The ingredient arriving is',[('0','The one from the water'),('1','The oily one')],'0')],
 [('What comes in, and how','fMw')],
 "An enzyme that works inside a membrane has a problem: one of its ingredients dissolves in water and the other only in oil. The structure showed how this one manages. It has a door in its side that opens into the membrane, through which the oily ingredient enters. The drawing is of the enzyme with both ingredients in it, entry 4OD5, measured on 24-ID-E. The band is drawn 30 \u00c5 thick about the middle of the enzyme, which is about where the membrane lies. Each molecule is shown moving in to the place where it was found; the movement is the drawing's, the places are measured.")
FIG['fd_cov']=_panel('fCovCv','Interactive: the two halves of the main protease of SARS-CoV-2, drawn from measured positions, with the drug nirmatrelvir in each. Two buttons: the drug, drawn in orange in both halves; and the four amino acids that differ from the natural protease, marked in yellow',
 [_choice('fC','Show',[('0','The drug'),('1','The four changes')],'0')],
 [('What is drawn','fCs'),('What it means','fCw')],
 "A drug caught in the enzyme it was made for. The protease of SARS-CoV-2 cuts the virus's own long protein into working parts, and nirmatrelvir, the active half of the pill, sits where the cutting happens. The form measured here carries four changed amino acids, among them the one numbered 166, which together make the drug far weaker; the entry itself records which four. Entry 9CJP, measured on 24-ID-C at 1.71 \u00c5 by Hideki Aihara's laboratory at the University of Minnesota, published in mBio in 2025. The protease works as a pair, and both halves are drawn.")
FIG['fd_fnk']=_panel('fFnkCv','Interactive: the enzyme FN3K drawn from measured positions, with two small molecules in it. Two buttons: a sugar, in orange, of the kind that sticks to a protein; and ADP, in blue, what is left of the molecule the enzyme takes a phosphate from',
 [_choice('fK','Show',[('0','The sugar'),('1','Where the phosphate comes from')],'0')],
 [('What is drawn','fKs'),('What happens','fKw')],
 "How a cell cleans sugar off its proteins. Sugar sticks to proteins on its own; this enzyme puts a phosphate on the stuck sugar, and the sugar then falls off by itself. The structure holds both halves of the job at once. Entry 9CXW, measured on 24-ID-E at 1.80 \u00c5 by Leemor Joshua-Tor's laboratory at Cold Spring Harbor Laboratory, published in Nature Communications in 2025. The sugar in the crystal is a stand-in for the sugar found on a protein.")

FOUND=dict(key='found',title='What Has Been Found at NE-CAT?',name='What has been found at NE-CAT?',kicker='NE-CAT guides · four findings in five minutes',h1='What has been found at NE-CAT?',level='Introductory',
  lede="Thousands of protein structures have been measured on the two NE-CAT beamlines by scientists from universities, hospitals and companies. This guide tells five of the stories: a sensor that guards our cells, a protein that disposes of a cancer switch, an enzyme hidden in a membrane, a drug jammed into the scissors of a virus, and an enzyme that cleans sugar off our proteins.",
  hero='fd_hero',table='none',bar='',
  sections=[
   dict(id='gas',nav='A sensor',h2='A sensor that knows when DNA is in the wrong place',prose=[
     "Every cell keeps its DNA in the nucleus. DNA loose in the rest of the cell is a warning. It usually means that a virus or a bacterium has got in.",
     "A protein called cGAS patrols for it. When cGAS finds DNA where it should not be, it makes a small signal molecule that sets off the cell's defenses.",
     "Mice have cGAS too, and much of what is known came from the mouse protein. The human one behaves differently: it responds to long pieces of DNA and ignores short ones. The crystal structures showed why. Of the 116 amino acids that differ between the two, just two account for the change.",
     "That matters to anyone designing a medicine to turn cGAS up, against cancer, or down, against diseases in which the body attacks itself. A medicine fitted to the mouse protein might not fit ours.",
     _here("The structures of human cGAS bound to DNA were measured on 24-ID-C and 24-ID-E by Philip Kranzusch's laboratory at Harvard Medical School and the Dana-Farber Cancer Institute, and published in 2018.")],
    items=[('fig','fd_gas')]),
   dict(id='ras',nav='A disposer',h2='A protein that disposes of a cancer switch',prose=[
     "RAS proteins are switches. Switched on, they tell a cell to grow and divide. In about a fifth of human cancers a RAS protein is stuck in the on position.",
     "Cells have a way of clearing RAS proteins out. A protein called LZTR1 seizes them and marks them for destruction. People born with a faulty LZTR1 have disorders of growth, among them Noonan syndrome.",
     "The structure showed LZTR1 holding a RAS protein, and showed that it takes hold only when the switch is off. The one measured at NE-CAT holds RIT1, a member of the RAS family whose faults also cause Noonan syndrome. Of 25 faulty forms of LZTR1 found in patients, 22 could no longer take hold at all.",
     "It also suggested an idea, not yet tested: a small molecule that glues LZTR1 to a RAS protein that is stuck on, so that the cell destroys it.",
     _here("The structure of LZTR1 with RIT1 was measured on 24-ID-E, to 2.95 Å, by scientists at the Frederick National Laboratory for Cancer Research and New York University, and published in 2025. Their structures with other RAS proteins were measured elsewhere.")],
    items=[('fig','fd_ras')]),
   dict(id='mem',nav='In a membrane',h2='An enzyme that works inside a membrane',prose=[
     "Every cell is wrapped in a membrane, a thin oily layer, and about a third of all proteins live in it. They are among the hardest to study, because a protein built for oil does not take kindly to the watery drops in which crystals are grown.",
     "One family of membrane enzymes joins a small ring-shaped molecule to a long oily tail. The products include coenzyme Q, which our cells need to draw energy from food.",
     "The structure of one of these enzymes showed how the two ingredients reach the same place. The ring arrives from the water. The tail arrives from inside the membrane, through an opening in the side of the enzyme.",
     "Faults in the human enzymes of this family cause disease, and the structure showed where those faults lie.",
     _here("The structures were measured on 24-ID-C and 24-ID-E by the laboratory of Weikai Li at Washington University in St. Louis, and published in 2014.")],
    items=[('fig','fd_mem')]),
   dict(id='drug',nav='A drug',h2='A drug jammed into the scissors of a virus',prose=[
     "A coronavirus arrives with its instructions in one long piece. The cell reads them and makes one long protein, which is of no use until it is cut into working parts. The virus brings its own scissors to do the cutting: an enzyme called the main protease. Block the scissors and the virus cannot copy itself.",
     "Nirmatrelvir, the active half of the COVID-19 pill, was designed to sit in those scissors and stay there. In the structure you can see it in place, in both halves of the enzyme, which works as a pair.",
     "Viruses change, though. The form measured here carries four amino acids that differ from the natural protease, one of them at the position numbered 166. The drug still sits in the crystal, but in the test tube it took hundreds of times more of it to stop the enzyme. Seeing where those four changes sit is how chemists work out what the next drug must do differently.",
     _here("The structure was measured on 24-ID-C, to 1.71 \u00c5, by Hideki Aihara's laboratory at the University of Minnesota with colleagues at the Howard Hughes Medical Institute, and published in mBio in 2025. The entry is 9CJP.")],
    items=[('fig','fd_cov')]),
   dict(id='sugar',nav='Sticky sugar',h2='An enzyme that cleans sugar off proteins',prose=[
     "Sugar in the blood sticks to proteins by itself, with no enzyme to help it. Doctors make use of that: the test that tells someone with diabetes how the past few months have gone counts the sugar stuck to the protein that carries oxygen in blood.",
     "Stuck sugar gets in a protein's way, so cells carry a repair enzyme called FN3K. It puts a phosphate onto the stuck sugar, and the sugar, so marked, falls off on its own.",
     "The structure shows the enzyme holding both halves of that job at once: the sugar it has to mark, and what is left of the molecule the phosphate comes from. Faults in this kind of clean-up are part of what makes long-standing high blood sugar harmful.",
     _here("The structure was measured on 24-ID-E, to 1.80 \u00c5, by Leemor Joshua-Tor's laboratory at Cold Spring Harbor Laboratory with colleagues at Memorial Sloan Kettering Cancer Center, and published in Nature Communications in 2025. The entry is 9CXW.")],
    items=[('fig','fd_fnk')]),
  ],
  remember="The structures measured at NE-CAT explain how our cells detect infection, how they dispose of proteins that cause cancer, how enzymes work in places that are hard to reach, how a pill holds a virus still, and how a cell cleans up after sugar.",
  closing="The guide {guide:ride} shows how a crystal like these reaches the beam in the first place, the guide {guide:why} why structures are still measured now that computers can predict them, and the guide {guide:med} how a structure leads to a medicine.",
  classroom=["Why is DNA outside the nucleus a sign that something is wrong?",
             "A RAS protein stuck in the on position escapes LZTR1. Why does that make it more dangerous?",
             "Why are proteins that live in membranes hard to grow into crystals?",
             "A virus changes four of its amino acids and a pill stops working so well. Why does seeing where those changes sit help in making the next drug?",
             "Sugar sticks to proteins with no enzyme helping. Why would a cell still need an enzyme to get it off again?"],
  further='')
G.append(FOUND)
UPDATED['found']='December 6, 2026'
