# The guide "Why do we still measure protein structures?": an Introductory guide in series 4, on X-rays, electron microscopes and prediction.
# Read by compose.py. Its figures are in why.js. See walk_guide.py for the pattern of an Introductory guide.
FIG['wy_hero']=_panel('whyHeroCv','Animation in three parts, each ending in the folded chain of the protein myoglobin: from a pattern of X-ray spots, from a field of faint electron-microscope pictures, and from the letters that spell the order of its amino acids',None,None,
 "Three ways to the structure of a protein: measure it with X-rays, measure it with electrons, or predict it by computer from the order of its amino acids. The protein is myoglobin. The pictures on the left are drawn to show the idea.")
FIG['wy_ways']=_panel('yWaysCv','Interactive: on one side what a method starts from, on the other what it gives, for the protein myoglobin. Three buttons choose X-rays and a crystal, which start from a pattern of spots; the electron microscope, which starts from thousands of faint pictures; and prediction, which starts from the letters of the amino-acid order and gives the chain alone',
 [_choice('yW','The method',[('0','X-rays and a crystal'),('1','Electron microscope'),('2','Prediction')],'0')],
 [('What it needs','yWn'),('What it gives','yWg')],
 "What each method starts from and what it gives. Myoglobin is used for all three so that they can be compared, though it is too small to be a natural subject for the electron microscope, and the blur drawn for that case stands only for the loss of detail. The predicted structure is drawn as the measured chain without its heme. A real prediction of myoglobin is very close to that.")
FIG['wy_pred']=_panel('yPredCv','Interactive: the folded chain of myoglobin. Two buttons: as predicted from the order of its amino acids, the pocket is empty; as measured, the heme and its iron are in the pocket. Lists beside the drawing say what each one shows',
 [_choice('yP','Myoglobin, as',[('0','Predicted'),('1','Measured')],'0')],
 [('What is in the picture','yPs'),('How sure it is','yPc')],
 "The same protein, predicted and measured. The first prediction programs gave the chain and nothing else. Newer ones can place some partners such as a heme, a metal or a small molecule, with less certainty than for the chain. A measurement shows whatever was really there.")
FIG['wy_size']=_panel('ySizeCv','Interactive: three bars, one for each method, over a scale of molecular size that runs from insulin through myoglobin, hemoglobin and an antibody to a ribosome. Each bar is shaded strongly where its method works well. The X-ray bar is strong throughout; the electron-microscope bar is strong only for the larger molecules; the prediction bar is strong for the smaller ones and fades for the largest. A slider moves a marker along the scale',
 [_slw('yK','Size of the molecule','18 thousand daltons',0.7,3.6,0.02,1.26)],
 [('X-rays and a crystal','yKx'),('Electron microscope','yKe'),('Prediction','yKp')],
 "Where each method is at its best, by the size of the molecule. The scale is in thousands of daltons, the unit for the mass of molecules: one dalton is about the mass of a hydrogen atom. The shading is a rough guide. The limits move every year, and the nature of the molecule matters as much as its size.")
FIG['wy_screen']=_panel('yScreenCv','Interactive: a grid of 96 crystals of one protein, each soaked in a different small molecule. A slider measures them one after another. Most turn grey, meaning nothing was bound. A few turn yellow with a red dot, meaning the small molecule was found bound to the protein',
 [_slw('yN','Crystals measured','24 crystals',0,96,1,24)],
 [('Small molecules found bound','yNh')],
 "A screen for the starting points of a medicine. Each crystal has been soaked in a different small molecule. Measuring them all shows which few molecules bind, and exactly where and how. Which wells are hits is made up for the picture.")

WHY=dict(key='why',title='Why Do We Still Measure Protein Structures?',name='Why do we still measure protein structures?',kicker='NE-CAT guides · measuring and predicting in five minutes',h1='Why do we still measure protein structures?',level='Introductory',
  lede="Computers can now predict the shape of a protein from the order of its amino acids, and electron microscopes can show large molecules without any crystal at all. So why do scientists still bring crystals to an X-ray beam? This guide compares the three ways to a structure, shows what each does best, and explains how they have come to depend on one another.",
  hero='wy_hero',table='none',bar='',
  sections=[
   dict(id='ways',nav='Three ways',h2='Three ways to a structure',prose=[
     "The oldest is X-ray crystallography, the subject of these guides. The protein is grown into a crystal, the crystal is put in an X-ray beam, and the spots it gives are turned into a picture of the molecule.",
     "The second uses electrons in place of X-rays. In cryo-electron microscopy, cryo-EM for short, a thin film of the protein is frozen, and an electron microscope takes pictures of many thousands of separate molecules lying every way up. A computer sorts the faint pictures and combines them into one shape. It needs no crystal.",
     "The third measures nothing. A program such as AlphaFold has learned from the structures already measured, and predicts the shape of a new protein from the order of its amino acids alone.",
     "These are not the only ways. NMR measures small proteins in solution and gives full structures of them too. Small-angle X-ray scattering shows the overall shape of a molecule in solution, and mass spectrometry shows which parts of a protein are exposed or in contact. This guide follows the three used most.",
     _here("NE-CAT's two beamlines do the first of these. Many of the scientists who use them use the other two as well.")],
    items=[('fig','wy_ways')]),
   dict(id='pred',nav='Prediction',h2='A prediction is a very good guess',prose=[
     "For a single protein chain the predictions are now often close to the truth. That changed the field, and its makers shared a Nobel Prize in 2024.",
     "A prediction is still a guess, and it comes with its own estimate of how sure it is. Some parts of a protein are predicted well and some poorly. Only a measurement can say which.",
     "The harder limit is what a prediction leaves out. The questions that matter most are usually about change: where a medicine binds, what a mutation does, how the protein grips its partner, what moves when it works. These are the things prediction is least sure of, and they are what a measurement shows directly.",
     "The programs are getting better at all of these. Newer ones predict a protein together with its partners and the small molecules bound to it, and some can suggest more than one shape. Each version narrows the gap. For now, a measurement is still what settles the question.",
     "The programs also learned from measurements. Every structure they were trained on was measured first, most of them with X-rays.",
     _here("The structures measured at beamlines like NE-CAT's are placed in the Protein Data Bank, which is the library the prediction programs learned from.")],
    items=[('fig','wy_pred')]),
   dict(id='size',nav='What suits what',h2='Each method has its home ground',prose=[
     "The electron microscope is at its best with large things: assemblies of many chains, proteins set in membranes, molecules that will not crystallize. Small proteins are hard for it, because a small molecule is too faint to pick out in the pictures. That limit keeps moving: better detectors and better software let the microscope see smaller proteins, in finer detail, every year.",
     "X-rays do not care about size, as long as there is a crystal. They give the finest detail, often fine enough to see single atoms and the water around them, and they give it quickly.",
     "Prediction costs almost nothing and takes minutes, so it is now the first thing anyone tries. It is best for single chains and weaker for large assemblies, though that is improving too.",
     _here("The guide {guide:mx} explains what is meant by fine detail.")],
    items=[('fig','wy_size')]),
   dict(id='together',nav='Together',h2='They are used together',prose=[
     "The three have turned out to be partners. A predicted structure is now the usual starting point for working out a measured one, because it supplies what the X-ray measurement cannot record. The guide {guide:mx} explains.",
     "A map from the electron microscope shows how the parts of a large machine fit together, and crystal structures of the parts supply the fine detail inside it.",
     "And where X-rays have no rival is in measuring many crystals quickly. To find the starting point for a medicine, hundreds of crystals of one protein are each soaked in a different small molecule and measured one after another. The few that bind are seen in place, atom by atom.",
     _here("This is work the beamlines are built for. The robot on 24-ID-C holds 480 crystals, and the detector records hundreds of images a second. The guide {guide:ride} shows how a crystal gets to the beam.")],
    items=[('fig','wy_screen')]),
  ],
  remember="Prediction gives a fast first guess, the electron microscope shows large molecules without crystals, and X-rays give the finest detail for the most samples. Each does what the others cannot, and a prediction is only as good as the measurements that test it.",
  closing="To start from the beginning, with what a protein is, see the guide {guide:prot}. To see how a measured structure leads to a medicine, see the guide {guide:med}. Going the other way, from a shape that is wanted to a sequence that folds into it, is the subject of the guide {guide:design}.",
  classroom=["A weather forecast and a thermometer both tell you the temperature. In what way is a predicted structure like the forecast?",
             "Why is a small protein harder to see in an electron microscope than a large one?",
             "The prediction programs learned from measured structures. What would happen to them if measuring stopped?",
             "Try it: at the last stop, measure all 96 crystals. How many small molecules were found bound?"],
  further='')
G.append(WHY)
UPDATED['why']='December 14, 2026'
