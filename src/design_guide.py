# The guide "What is protein design?": an Introductory guide in series 4.
# Read by compose.py. Its figures are in design.js. See walk_guide.py for the pattern of an Introductory guide.
FIG['ds_hero']=_panel('designHeroCv','Animation: a block of letters, the order of the amino acids of a protein, and the folded chain of the protein, with an arrow between them that points first from the letters to the shape and then from the shape to the letters',None,None,
 "Nature goes from the order of the amino acids to the shape. Design goes the other way: it starts from a shape that someone wants and looks for an order that will fold into it. The protein drawn is myoglobin, a natural one, standing in for a design.")
FIG['ds_dir']=_panel('gDirCv','Animation with two buttons. Prediction: the order of the amino acids is typed out as a block of letters, and a chain of the same length, laid out back and forth in rows, folds into the shape of a protein. Design: an orange piece of chain appears alone; a cloud of grey dots around it settles, step by step, into a folded chain that holds the orange piece; then five rows of letters appear, each a different order of amino acids, with the same letters in orange in every row where the orange piece is',
 [_choice('gD','Show',[('0','Prediction'),('1','Design')],'0')],
 [('It starts from','gDs'),('It ends with','gDe')],
 "Prediction is given one order of amino acids and works out one shape. Design starts from a part that should do a job, shown in orange, and grows a backbone around it out of random noise, refining it step by step, much as some programs make a picture out of noise. Then it proposes many orders of amino acids that should fold into that backbone. They differ almost everywhere except at the part that does the job. Many orders can fold into nearly the same shape, which is why design has many answers. The protein drawn is myoglobin, standing in for a design; the noise and the proposed orders are made up for the picture.")
FIG['ds_try']=_panel('gTryCv','Interactive: 69 small squares, each with a tiny drawing of a protein chain in it, one square for each designed enzyme. Two buttons: as designed, all are the same pale blue; as tested, the squares are turned over one by one, and 13 of them turn green with a check mark, the ones that worked, while the drawings in the other 56 fade to grey. A tally counts the two',
 [_choice('gT','The designs',[('0','From the computer'),('1','Made and tested')],'0')],
 [('Designs that worked','gTn')],
 "One recent set of designs from David Baker's laboratory at the University of Washington: 69 enzymes designed to cut a chosen bond in a short chain of amino acids. When they were made, 13 worked. All 13 came from just 3 of the 12 backbones the designs were built on. Which squares turn green is chosen for the picture; the numbers are from the published work. The small drawing in every square is the same designed enzyme, the one at the last stop, turned different ways; it stands in for each of the 69.")
FIG['ds_check']=_panel('gCheckCv','Interactive: a folded protein chain drawn as a blue tube, the measured structure, with a thin orange line over it, the design. A slider sets the average distance between the two, from nothing to eight angstroms. At small distances the orange line runs along the middle of the blue tube; at large ones it wanders off it',
 [_slw('gO','Average distance between design and measurement','1.2 Å',0,8,0.1,1.2)],
 [('What it means','gOv')],
 "The test of a design is a measurement. The blue tube is the measured structure; the thin orange line is what was designed. The slider sets how far apart they are, averaged along the backbone. Up to about 1 to 1.5 Å, a little less than the width of an atom, the design has come true: Top7, the first design of a new shape, agreed with its crystal structure to 1.2 Å. The chain is myoglobin, standing in for a designed protein, and the differences are made up, scaled so that their average matches the slider. An ångström, written Å, is a ten-millionth of a millimeter.")
FIG['ds_use']=_panel('gUseCv','Interactive: four designed proteins drawn from their measured structures, chosen by buttons, each turning slowly. An enzyme: a compact bundle of helices holding an orange ring with a red iron atom at its center. A binder: a small yellow protein pressed against a larger grey one. A cage: a hollow ball made of 120 chains, blue and yellow. A switch: a long bundle of six helices, the last one yellow',
 [_choice('gU','A designed',[('0','Enzyme'),('1','Binder'),('2','Cage'),('3','Switch')],'0')],
 [('What it is','gUw')],
 "Four designed proteins, each drawn from its structure in the Protein Data Bank in the same way as myoglobin. Enzyme: entry 9CTE, a designed enzyme holding an iron-containing ring. Binder: 7OPB, a designed binder on the IL-7 receptor. Cage: 5IM5, the designed cage I53-40, 120 chains made of two different designed proteins; its structure was measured on 24-ID-C. Switch: 7JH5, the designed switch Co-LOCKR, with its latch in yellow; the key is not in this structure. Each turns slowly so that its shape can be seen.")

DESIGN=dict(key='design',title='What Is Protein Design?',name='What is protein design?',kicker='NE-CAT guides · protein design in five minutes',h1='What is protein design?',level='Introductory',
  lede="Every protein in nature was shaped by evolution. In the last twenty-five years scientists have learned to make proteins that never existed: to decide on a shape and a job, and work out a chain of amino acids that will do it. This guide shows how design turns the usual question around, why most designs still have to be thrown away, how a measured structure shows whether one came true, and what designed proteins are for.",
  hero='ds_hero',table='none',bar='',
  sections=[
   dict(id='dir',nav='Backwards',h2='Design runs the question backwards',prose=[
     "A protein is a chain of amino acids, and the order of the amino acids decides the shape it folds into. The guide {guide:prot} shows how.",
     "Working out the shape from the order is prediction, and computers now do it well for many proteins. Design asks the reverse. Here is a shape that would do a useful job: what order of amino acids would fold into it?",
     "There are far more possible chains than there are atoms in the universe, and nature has tried only a tiny share of them. Design opens up the rest.",
     "The first protein with a shape never seen in nature, called Top7, was made in 2003 in David Baker's laboratory at the University of Washington. Its crystal structure matched the design closely. In 2024 Baker shared the Nobel Prize in Chemistry with Demis Hassabis and John Jumper: Baker for computational protein design, and Hassabis and Jumper for predicting protein structures.",
     "Design starts from a part that should do a job and builds a shape around it. Many different orders of amino acids can fold into nearly the same shape, so design does not have one answer. It looks for orders that will fold into that shape and no other."],
    items=[('fig','ds_dir')]),
   dict(id='try',nav='Trial',h2='A computer proposes, and the laboratory decides',prose=[
     "Design today uses a family of programs built alongside the ones that predict structures. One grows a backbone with the wanted shape out of random noise. A second chooses amino acids to fit it, and proposes many different orders. Then a prediction program acts as the examiner: it predicts how each proposed chain would fold, and designs that do not fold into the intended shape are dropped.",
     "What comes out is a list of candidates, not a finished protein. Each has to be made, by putting its gene into bacteria, and tested. Many do not fold, or fold and do nothing.",
     "The share that work has risen quickly, though enzymes are still the hardest case. In recent work from the Baker laboratory, 13 of 69 designed enzymes cut their target as intended. All 13 came from 3 of the 12 backbones the designs were built on.",
     _here("Some of the crystal structures for that work were measured on 24-ID-E at NE-CAT.")],
    items=[('fig','ds_try')]),
   dict(id='check',nav='The test',h2='The test is a measured structure',prose=[
     "A designed protein that works is good news, but it does not show that the design was right. It may work for some other reason. The way to know whether the chain folded as intended is to measure its structure.",
     "For most designed proteins that means growing a crystal and taking it to an X-ray beam, like any other protein. Large assemblies, such as the cages below, are often measured with an electron microscope instead. The measured structure is laid over the design. If the two agree closely, the method that made the design can be trusted for the next one. If they differ, the difference shows what the method got wrong.",
     "Designed proteins are often unusually stable, which can help them crystallize.",
     _here("Designed proteins from the Baker laboratory and its Institute for Protein Design are measured on both NE-CAT beamlines. Each structure is a mark for or against the method that proposed it.")],
    items=[('fig','ds_check')]),
   dict(id='use',nav='Uses',h2='What designed proteins are for',prose=[
     "Designed enzymes can be built to order for a chosen chemical reaction, and are being aimed at jobs such as breaking down a plastic or a pollutant. So far they are much slower than the enzymes that evolution has had billions of years to refine.",
     "Designed binders grip one chosen protein, as antibodies do, and can be far smaller and tougher. Some are being developed as medicines.",
     "Designed cages are hollow shells that build themselves from many copies of one or two designed proteins. Studded with pieces of a virus, a cage makes a vaccine. One built this way against COVID-19 was approved in South Korea in 2022.",
     "Designed switches change shape when they meet their target, and are being made into sensors.",
     "None of this replaces measurement. The guide {guide:why} explains why predicting and measuring go together.",
     _here("The structure of the cage in the figure, I53-40, was measured on 24-ID-C.")],
    items=[('fig','ds_use')]),
  ],
  remember="Protein design starts from a wanted shape and works back to a chain of amino acids. A computer proposes many designs, some of them work, and a measured structure shows whether a design came true.",
  closing="For how a crystal structure is measured, start with the guide {guide:see}.",
  classroom=["Many different orders of amino acids can fold into nearly the same shape. What does that mean for design?",
             "A designed enzyme works in the test tube. Why is that not enough to say the design was right?",
             "Why might a protein that was designed be easier to crystallize than one from nature?",
             "Try it: at the second stop, how many of the 69 designs did not work?"],
  further='')
G.append(DESIGN)
UPDATED['design']='December 14, 2026'
