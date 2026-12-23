// Training content: exercises, poses, program rules, peaks, cards, gear.
// Pose space: metres. The figure faces +x, its right side is +z.
// Hands: ['s',fwd,up,out] from mid-shoulder in body axes, ['d',x,y,out] from own shoulder in world axes, ['w',x,y,z] world.
// Feet: [x, ankleHeight, z, toePitch, yaw]. toePitch > 0 lifts the heel, < 0 lifts the toes.
const DOWN=['d',.02,-.54,.05], GUARD=['s',.24,-.02,.1];
const st=(o={})=>({y:.97,x:0,z:0,lean:0,roll:0,yaw:0,h:DOWN,f:[0,.09,.13],...o});
const squatB={y:.52,x:-.12,lean:30,f:[0,.09,.2,0,14],kp:[1,0,.45]};
const EX={
/* knee dominant */
goblet:{n:'Goblet squat',pool:'knee',eq:'One kettlebell or dumbbell',m:['quads','glutes','core'],stat:'climb',w:35,inc:5,u:'lb',t:[3,1,1,0],first:'e',az:40,
 a:st({h:['s',.24,-.16,-.06],f:[0,.09,.2,0,14],kp:[1,0,.45]}),b:{...squatB,h:['s',.24,-.16,-.06]},props:[['kb','M']],
 cues:['Hold the weight against your chest, elbows down','Sit down between your heels, knees following your toes','Drive the floor away and stand tall'],miss:'Heels lifting. Sit back a little, or stop higher.',why:'Builds the quads and hips that push you up every steep step.'},
split:{n:'Dumbbell split squat',pool:'knee',eq:'Two dumbbells',m:['quads','glutes'],stat:'climb',side:1,w:15,inc:5,u:'lb each',t:[3,1,1,0],first:'e',az:12,
 a:st({y:.84,lean:6,f:[.36,.09,.1],fL:[-.44,.2,.1,48],kpL:[.7,-.6,0]}),b:st({y:.5,lean:12,f:[.36,.09,.1],fL:[-.44,.2,.1,55],kpL:[.7,-1,0]}),props:[['db','R'],['db','L']],
 cues:['Long stance, feet on train tracks rather than a tightrope','Lower straight down until the back knee is just off the floor','Push through the whole front foot'],miss:'Front heel popping up. Take a longer stance.',why:'Hiking is a one-leg sport. This evens out left and right.'},
latlunge:{n:'Lateral lunge',pool:'knee',eq:'One kettlebell',m:['glutes','quads','adductors'],stat:'climb',side:1,stairs:1,w:20,inc:5,u:'lb',t:[2,1,1,0],first:'e',az:78,
 a:st({h:['s',.24,-.16,-.06],f:[0,.09,.14]}),b:st({y:.56,x:-.14,z:.3,lean:34,h:['s',.24,-.16,-.06],f:[0,.09,.52,0,8],fL:[0,.09,.42],kp:[1,0,.15]}),props:[['kb','M']],
 cues:['Step wide and sit into that hip','Keep the other leg long and both feet flat','Push off hard to come back to the middle'],miss:'Knee caving in. Point it over your toes.',why:'Side strength for off-camber trail and rock scrambles.'},
stepup:{n:'Step-up, slow lower',pool:'knee',eq:'Sturdy step or flat bench, dumbbells',m:['quads','glutes'],stat:'climb',side:1,stairs:1,w:15,inc:5,u:'lb each',t:[3,0,1,0],first:'c',az:15,
 a:st({y:.86,x:.1,lean:14,f:[.36,.44,.1],fL:[-.02,.09,.1],kp:[1,0,0]}),b:st({y:1.33,x:.35,f:[.36,.44,.1],fL:[.28,.5,.1,20]}),props:[['box',.36,.175,0,.5,.35,.6],['db','R'],['db','L']],
 cues:['Whole foot on the step before you move','Stand up without pushing off the back foot','Take three full seconds to lower'],miss:'Bouncing off the floor leg.',why:'The closest gym copy of climbing and descending a trail.'},
legext:{n:'Leg extension, slow lower',pool:'knee2',eq:'Seated leg machine',m:['quads'],stat:'descend',w:50,inc:10,u:'lb',t:[4,0,1,1],first:'c',az:20,r:[10,12],
 a:st({y:.64,lean:-12,h:['w',.02,.52,.3],f:[.44,.21,.1],kp:[1,.4,0]}),b:st({y:.64,lean:-12,h:['w',.02,.52,.3],f:[.83,.66,.1,-60],kp:[.3,1,0]}),props:[['legmachine']],
 cues:['Line your knee up with the pivot of the machine','Straighten smoothly and pause for one second','Lower for a slow count of four'],miss:'Swinging the weight up. Go lighter.',why:'Slow lowering trains quads to brake, which is what hurts on long descents.'},
/* hinge */
rdl:{n:'Romanian deadlift',pool:'hinge',eq:'Two dumbbells',m:['hams','glutes','back'],stat:'descend',w:30,inc:5,u:'lb each',t:[3,1,1,0],first:'e',az:8,
 a:st({h:['d',.1,-.53,-.02]}),b:st({y:.87,x:-.22,lean:66,h:['d',-.13,-.52,-.02]}),props:[['db','R','z'],['db','L','z']],
 cues:['Soft knees, then push your hips straight back','Slide the weights down your legs with a flat back','Stop when hamstrings are tight, then squeeze up'],miss:'Rounding to reach the floor. Mid-shin is plenty.',why:'Hamstrings and glutes hold you steady under a pack and going downhill.'},
slrdl:{n:'Single-leg deadlift',pool:'hinge',eq:'One dumbbell',m:['hams','glutes','ankles'],stat:'descend',side:1,w:15,inc:5,u:'lb',t:[3,0,1,0],first:'e',az:10,
 a:st({f:[0,.09,.06],fL:[-.12,.13,.1,30],hL:['d',.1,-.53,-.02]}),b:st({y:.9,x:-.1,lean:72,f:[0,.09,.06],fL:[-.92,.98,.1,80],hL:['d',-.08,-.52,-.06],h:['d',-.05,-.5,.06],kpL:[0,-1,0]}),props:[['db','L','z']],
 cues:['Stand on one leg, weight in the opposite hand','Tip forward as one long line, hips level','Wobbly? Keep the back toes on the floor'],miss:'Hip opening to the side. Point both hip bones down.',why:'Balance, ankle control and hamstrings in one move.'},
pullthru:{n:'Cable pull-through',pool:'hinge',eq:'Cable tower, low, rope',m:['glutes','hams'],stat:'descend',w:40,inc:5,u:'lb',t:[2,1,1,1],first:'e',az:15,r:[10,12],
 a:st({f:[0,.09,.24,0,12],h:['d',.16,-.5,-.14]}),b:st({y:.84,x:-.24,lean:62,f:[0,.09,.24,0,12],h:['d',-.42,-.3,-.14]}),props:[['tower',-1.7,0,.3],['cable',[-1.62,.3,0],'M'],['rope']],
 cues:['Face away from the tower, rope between your legs','Let the cable pull your hips back','Snap your hips through and squeeze'],miss:'Pulling with your arms. They are just ropes.',why:'Teaches a strong hip drive with almost no load on your back.'},
hamcurl:{n:'Ball hamstring curl',lad:1,pool:'hinge2',eq:'Stability ball',m:['hams','glutes','core'],stat:'descend',w:0,inc:0,u:'',t:[3,0,1,1],first:'c',az:12,r:[8,12],
 a:st({y:.33,lean:-112,h:['w',-.02,.05,.36],f:[.77,.6,.09,-75],kp:[0,1,0]}),b:st({y:.42,lean:-122,h:['w',-.02,.05,.36],f:[.38,.62,.09,-40],kp:[0,1,0]}),props:[['swiss']],
 cues:['Heels on the ball, hips lifted','Pull the ball in without dropping your hips','Roll it out for three slow seconds'],miss:'Hips sagging on the way out.',why:'Protects hamstrings when your stride gets long on downhills.'},
/* pull */
dbrow:{n:'One-arm dumbbell row',pool:'pull',eq:'Dumbbell and bench',m:['back','arms'],stat:'pull',side:1,w:35,inc:5,u:'lb',t:[2,0,1,1],first:'c',az:20,
 a:st({y:.82,x:-.24,lean:68,h:['d',.02,-.52,0],hL:['w',.36,.5,-.2],f:[-.28,.09,.2],fL:[-.02,.09,.14]}),b:st({y:.82,x:-.24,lean:68,h:['d',-.24,-.12,.04],hL:['w',.36,.5,-.2],f:[-.28,.09,.2],fL:[-.02,.09,.14],ep:[-1,.6,.1]}),props:[['bench',.55,-.22,0],['db','R','x']],
 cues:['Hand on the bench, back flat like a table','Pull your elbow toward your back pocket','Pause one second, lower with control'],miss:'Twisting to heave it up.',why:'Pulling strength for ladders, roots and trekking poles.'},
trxrow:{n:'TRX row',lad:1,pool:'pull',eq:'TRX straps',m:['back','arms','core'],stat:'pull',w:0,inc:0,u:'',t:[3,0,1,1],first:'c',az:12,r:[10,15],
 a:st({x:-.55,y:.75,lean:-40,h:['w',-.53,1.53,.12],f:[0,.09,.1,-30]}),b:st({x:-.27,y:.91,lean:-18,h:['w',-.24,1.33,.16],f:[0,.09,.1,-15],ep:[-1,-.4,.35]}),props:[['frame',.1],['trx',[.1,2.35,0],'H']],
 cues:['Lean back, body straight as a plank','Pull your ribs to the handles','Walk your feet forward to make it harder'],miss:'Hips sagging. Squeeze your glutes.',why:'Back and trunk working together, as they do on a scramble.'},
pulldown:{n:'Lat pulldown',pool:'pull',eq:'Lat pulldown machine',m:['back','arms'],stat:'pull',w:90,inc:10,u:'lb',t:[3,0,1,1],first:'c',az:38,
 a:st({y:.58,lean:-8,h:['w',.06,1.62,.36],f:[.42,.09,.16],ep:[0,-1,.4]}),b:st({y:.58,lean:-14,h:['w',.08,1.12,.36],f:[.42,.09,.16],ep:[-.2,-1,.4]}),props:[['latmachine'],['latbar']],
 cues:['Thighs locked under the pads, chest tall','Drive your elbows down to your ribs','Let the bar up slowly, all the way'],miss:'Leaning back and yanking.',why:'Builds the hanging and hauling strength used on ladders.'},
facepull:{n:'Cable face pull',pool:'pull2',eq:'Cable tower, face height, rope',m:['shoulders','back'],stat:'pull',w:30,inc:5,u:'lb',t:[2,0,1,1],first:'c',az:35,r:[12,15],
 a:st({y:.92,f:[.12,.09,.12],fL:[-.2,.09,.12],h:['w',.54,1.5,.06]}),b:st({y:.92,lean:-4,f:[.12,.09,.12],fL:[-.2,.09,.12],h:['w',.16,1.56,.26],ep:[-.3,.15,1]}),props:[['tower',1.75,0,1.55],['cable',[1.67,1.55,0],'M'],['rope']],
 cues:['Pull the rope toward your eyebrows','Split the rope apart as it gets close','Elbows high, shoulders down'],miss:'Too heavy. This one should feel light and crisp.',why:'Offsets desk posture and pack straps.'},
/* push */
pushup:{n:'Slow push-up',pool:'push',eq:'Floor, or feet on the bench',m:['chest','arms','core'],stat:'push',w:0,inc:0,u:'',t:[3,1,1,0],first:'e',az:14,r:[12,20],
 a:st({x:-.1,y:.44,lean:69,h:['w',.4,.06,.26],f:[-.95,.14,.08,78]}),b:st({x:-.04,y:.215,lean:85,h:['w',.4,.06,.26],f:[-.95,.14,.08,78],ep:[-1,.5,.7]}),props:[],
 cues:['Body in one line from head to heels','Lower for three seconds, one second at the bottom','Easy at 20? Swap to the feet-raised version'],miss:'Hips dropping before your chest does.',why:'Catches you in a fall and drives your poles.'},
pushfeet:{n:'Feet-raised push-up',pool:'push',eq:'Flat bench',m:['chest','shoulders','arms','core'],stat:'push',w:0,inc:0,u:'',t:[3,1,1,0],first:'e',az:14,r:[10,15],lad:1,
 a:st({x:-.06,y:.6,lean:90,h:['w',.4,.06,.26],f:[-.93,.6,.08,80]}),b:st({x:-.1,y:.36,lean:106,h:['w',.4,.06,.26],f:[-.93,.6,.08,80],ep:[-1,.5,.7]}),props:[['bench',-1.38,0,0]],
 cues:['Toes on the bench, body in one line','Lower for three seconds, chest just off the floor','Too hard today? Finish the set with your feet down'],miss:'Hips sagging toward the floor.',why:'Pushing strength for poles and catching a fall, at a level that still challenges you.'},
incline:{n:'Incline dumbbell press',pool:'push',eq:'Adjustable bench, two dumbbells',m:['chest','shoulders','arms'],stat:'push',w:30,inc:5,u:'lb each',t:[3,0,1,0],first:'e',az:35,
 a:st({x:.05,y:.5,lean:-50,h:['d',.02,.54,-.04],f:[.58,.09,.2],kp:[.3,1,.3]}),b:st({x:.05,y:.5,lean:-50,h:['d',.1,.04,.12],f:[.58,.09,.2],ep:[.2,-1,.6],kp:[.3,1,.3]}),props:[['bench',0,0,42],['db','R','z'],['db','L','z']],
 cues:['Set the bench to a low incline','Lower to the sides of your chest, elbows at 45°','Press up until your arms are straight'],miss:'Elbows flared straight out.',why:'Balanced upper-body strength without adding much bulk.'},
hkpress:{n:'Half-kneeling press',pool:'push',eq:'One dumbbell, mat',m:['shoulders','core','arms'],stat:'push',side:1,w:20,inc:5,u:'lb',t:[2,0,1,0],first:'c',az:28,
 a:st({y:.52,h:['s',.1,.04,.24],hL:['s',.1,-.4,.2],f:[-.4,.1,.1,85],fL:[.42,.09,.12],kp:[.2,-1,0],kpL:[1,.4,0],ep:[.3,-1,.2]}),b:st({y:.52,h:['d',0,.55,0],hL:['s',.1,-.4,.2],f:[-.4,.1,.1,85],fL:[.42,.09,.12],kp:[.2,-1,0],kpL:[1,.4,0],ep:[.3,0,1]}),props:[['db','R','x']],
 cues:['Weight on the same side as the knee that is down','Squeeze that glute and keep ribs down','Press up beside your ear'],miss:'Leaning back to finish the rep.',why:'Overhead strength plus hip and trunk control.'},
cablepress:{n:'Standing cable press',pool:'push',eq:'Cable tower, chest height',m:['chest','core','arms'],stat:'push',side:1,w:25,inc:5,u:'lb',t:[2,0,1,1],first:'c',az:30,
 a:st({y:.88,lean:6,h:['s',.1,-.1,.24],hL:['s',.3,-.12,.05],f:[-.3,.12,.12,25],fL:[.28,.09,.12],ep:[-1,.1,.4]}),b:st({y:.88,lean:8,h:['s',.54,-.06,.06],hL:['s',.05,-.2,.22],f:[-.3,.12,.12,25],fL:[.28,.09,.12],ep:[0,-.3,1]}),props:[['tower',-1.75,.2,1.35],['cable',[-1.67,1.35,.2],'R']],
 cues:['Stand in a split stance facing away','Press without letting your trunk turn','Return slowly to your ribs'],miss:'Body twisting with the cable.',why:'Pushing power that starts from your feet.'},
/* carries */
farmer:{n:'Farmer carry',pool:'carry',kind:'time',sec:40,eq:'Two heavy dumbbells',m:['grip','core','shoulders'],stat:'carry',w:45,inc:5,u:'lb each',az:50,walk:1,h:DOWN,props:[['db','R','x'],['db','L','x']],
 cues:['Stand as tall as you can, shoulders down','Short, quick, quiet steps','Room full? March on the spot'],miss:'Leaning or shrugging.',why:'Grip, trunk and hips under load. This is backpacking in miniature.'},
suitcase:{n:'Suitcase carry',pool:'carry',kind:'time',sec:30,eq:'One heavy dumbbell',m:['core','grip'],stat:'carry',side:1,w:45,inc:5,u:'lb',az:68,walk:1,h:DOWN,props:[['db','R','x']],
 cues:['Weight in one hand only','Do not let it tip you sideways','Walk as if nothing is there'],miss:'Leaning away from the weight.',why:'Teaches your trunk to resist side-bending on uneven ground.'},
sandbag:{n:'Sandbag bear-hug carry',pool:'carry',kind:'time',sec:40,eq:'TRX sandbag',m:['core','back','grip'],stat:'carry',w:20,inc:10,u:'lb',az:50,walk:1,h:['s',.27,-.2,-.04],props:[['sand']],
 cues:['Hug the bag high on your chest','Breathe behind it, slow and low','Tall posture, steady steps'],miss:'Resting the bag on your belt.',why:'Front-loaded trunk strength and breathing under load.'},
/* core */
pallof:{n:'Pallof press',up:'Press',tt:'Hold each press for two seconds.',pool:'core',eq:'Cable tower, chest height',m:['core'],stat:'core',side:1,w:20,inc:5,u:'lb',t:[1,0,1,2],first:'c',az:62,r:[8,10],
 a:st({y:.87,h:['s',.16,-.18,-.15],f:[0,.09,.22],kp:[1,0,.2]}),b:st({y:.87,h:['s',.52,-.14,-.15],f:[0,.09,.22],kp:[1,0,.2]}),props:[['tower',0,1.75,1.25],['cable',[0,1.25,1.67],'M']],
 cues:['Stand side-on to the tower, hands at your chest','Press straight out and hold for two seconds','Do not let the cable turn you'],miss:'Standing too close. Step out until it tugs.',why:'Anti-rotation strength, the part crunches miss.'},
deadbug:{n:'Dead bug',tt:'Two slow seconds out, one second back.',pool:'core',eq:'Mat',m:['core'],stat:'core',w:0,inc:0,u:'',t:[2,1,1,0],first:'e',az:16,r:[10,16],alt:1,
 a:st({y:.13,lean:-90,h:['s',.54,.02,.18],f:[.43,.57,.1,-10],kp:[-.6,1,0]}),b:st({y:.13,lean:-90,h:['s',.16,.5,.2],hL:['s',.54,.02,.18],f:[.43,.57,.1,-10],fL:[.82,.22,.1,-60],kp:[-.6,1,0],kpL:[0,1,0]}),props:[],
 cues:['Press your lower back into the floor','Reach opposite arm and leg away, slowly','Breathe out as you reach. Count every reach'],miss:'Back arching. Do not reach as far.',why:'Keeps your spine quiet while arms and legs move.'},
chop:{n:'Low-to-high cable lift',pool:'core',eq:'Cable tower, low, rope or handle',m:['core','shoulders'],stat:'core',side:1,w:20,inc:5,u:'lb',t:[2,0,1,0],first:'c',az:64,r:[8,10],
 a:st({y:.78,lean:16,yaw:-32,h:['w',.24,.62,.36],hL:['w',.24,.62,.3],f:[0,.09,.24],kp:[1,0,.2]}),b:st({y:.92,yaw:30,h:['w',.36,1.56,-.3],hL:['w',.36,1.56,-.36],f:[0,.09,.24,10],kp:[1,0,.2]}),props:[['tower',0,1.75,.3],['cable',[0,.3,1.67],'M']],
 cues:['Start low beside your knee','Turn hips and shoulders together','Finish high across your body'],miss:'All arms. Let your hips lead.',why:'Rotational strength for twisting over rocks and for paddling.'},
sideplank:{n:'Side plank',pool:'core',kind:'time',sec:30,eq:'Mat',m:['core','glutes'],stat:'core',side:1,w:0,inc:0,u:'',az:82,hold:1,
 a:st({y:.36,roll:70,h:['w',.27,.05,.52],hL:['s',.1,-.4,.18],f:[0,.07,-.8,0],fL:[0,.19,-.78,0],fb:1,ep:[0,-1,0]}),b:st({y:.385,roll:70,h:['w',.27,.05,.52],hL:['s',.1,-.4,.18],f:[0,.07,-.8,0],fL:[0,.19,-.78,0],fb:1,ep:[0,-1,0]}),props:[],
 cues:['Elbow under your shoulder','Lift your hips until you are one line','Breathe normally'],miss:'Hips rolling back.',why:'Hip and side strength to keep your pelvis level on each step.'},
bodysaw:{n:'TRX body saw',lad:1,pool:'core',eq:'TRX straps, feet in cradles',m:['core','shoulders'],stat:'core',w:0,inc:0,u:'',t:[2,0,1,0],first:'e',az:14,r:[8,12],
 a:st({x:-.1,y:.4,lean:88,h:['w',.62,.05,.17],f:[-.95,.4,.08,80],ep:[-.4,-1,0]}),b:st({x:-.24,y:.39,lean:87,h:['w',.62,.05,.17],f:[-1.09,.4,.08,80],ep:[-.4,-1,0]}),props:[['frame',-.95],['trx',[-.95,2.35,0],'F']],
 cues:['Forearm plank with feet in the straps','Rock back a few inches, then forward','Keep your ribs tucked'],miss:'Lower back sagging. Shorten the rock.',why:'A harder plank for someone who already holds two minutes.'},
/* ankles */
calf:{n:'Single-leg calf raise',pool:'ankle',eq:'Step edge or weight plate, dumbbell',m:['calves','ankles'],stat:'descend',side:1,w:15,inc:5,u:'lb',t:[3,0,1,1],first:'c',az:10,r:[12,15],
 a:st({y:.98,f:[0,.13,.07,-10],fL:[-.16,.4,.1,45],hL:['w',.42,1.25,-.25]}),b:st({y:1.09,f:[.03,.25,.07,42],fL:[-.13,.5,.1,45],hL:['w',.42,1.25,-.25]}),props:[['box',.1,.05,0,.3,.1,.5],['db','R','x'],['post',.46,-.25]],
 cues:['Ball of your foot on the edge, light touch for balance','Rise high and pause','Lower for three seconds past level'],miss:'Bouncing. Slow is the point.',why:'Calves and ankles take the most steps of anything on a hike.'},
balance:{n:'BOSU balance reach',pool:'ankle',kind:'time',sec:30,eq:'BOSU, flat side down',m:['ankles','core'],stat:'descend',side:1,w:0,inc:0,u:'',az:35,
 a:st({y:1.1,f:[0,.26,.05],fL:[.2,.6,.12,20],h:['s',.1,-.05,.62],kpL:[1,0,0],ep:[-.3,-1,0]}),b:st({y:1.06,lean:12,f:[0,.26,.05],fL:[-.35,.5,.12,40],h:['s',.3,.0,.5],kpL:[1,-.3,0],ep:[-.3,-1,0]}),props:[['bosu']],
 cues:['Stand on one leg on the dome','Reach the free foot forward, then back','Stay near a wall. Too easy? Turn your head'],miss:'Locking the standing knee.',why:'Balance fades with age unless you train it, and roots do not wait.'},
/* power */
slam:{n:'Medicine ball slam',pool:'power',eq:'Textured slam ball',m:['core','back','shoulders'],stat:'core',w:12,inc:2,u:'lb',t:[.8,.3,.5,.3],first:'c',az:30,r:[6,6],fast:1,
 a:st({y:.64,x:-.12,lean:44,h:['w',.42,.32,.1],f:[0,.09,.22],kp:[1,0,.3]}),b:st({y:.98,h:['s',.12,.5,-.08],f:[0,.13,.22,18],kp:[1,0,.3]}),props:[['slam']],
 cues:['Reach tall with the ball overhead','Throw it down as hard as you can','Bend your legs to pick it up. Smooth balls bounce, so use a textured one'],miss:'Only using your arms.',why:'Fast force. Power fades sooner than strength as we age.'},
swing:{n:'Kettlebell swing',pool:'power',eq:'One kettlebell',m:['glutes','hams','back'],stat:'descend',w:35,inc:5,u:'lb',t:[.7,.1,.5,.1],first:'c',az:12,r:[8,10],fast:1,
 a:st({y:.82,x:-.22,lean:60,h:['d',-.46,-.24,-.13],f:[0,.09,.22,0,10],kp:[1,0,.3]}),b:st({y:.94,h:['s',.53,-.1,-.13],f:[0,.09,.22,0,10],kp:[1,0,.3]}),props:[['kb','M']],
 cues:['Hike the bell back like a football snap','Snap your hips, let the bell float','It is a hinge, not a squat'],miss:'Lifting with your arms.',why:'Hip power and heart rate at the same time.'},
/* finishers */
bag:{n:'Heavy bag combos',pool:'fin',kind:'fin',eq:'Heavy bag. Gloves or wraps, or go light with open palms',m:['shoulders','core','back'],stat:'push',az:28,fn:'bag',props:[['bag']],w:0,inc:0,u:'',
 cues:['Hands up, soft knees, breathe out on every punch','Hit when the call lands, then reset','Crisp beats hard'],miss:'Holding your breath.',why:'Fast hands, rotation and conditioning in short bursts.'},
ropes:{n:'Battle rope waves',pool:'fin',kind:'fin',eq:'TRX conditioning rope',m:['shoulders','core','grip'],stat:'carry',az:24,fn:'ropes',props:[['ropes']],w:0,inc:0,u:'',
 cues:['Quarter squat, chest proud','Quick alternating waves all the way to the anchor','Steady breathing'],miss:'Standing up straight as you tire.',why:'High effort with no pounding on your legs.'},
slamfin:{n:'Slam ball intervals',pool:'fin',kind:'fin',eq:'Textured slam ball',m:['core','back','shoulders'],stat:'core',az:30,like:'slam',w:0,inc:0,u:'',
 cues:['Tall reach, hard throw','Settle into a rhythm','Keep your back flat on the pick-up'],miss:'Rushing the pick-up.',why:'Full-body power when you are a little tired, like late in a hike.'},
/* tests */
hang:{n:'Dead hang',pool:'test',kind:'test',unit:'s',eq:'Pull-up bar',m:['grip','back','shoulders'],stat:'carry',az:40,hold:1,w:0,inc:0,u:'',
 a:st({y:1.24,h:['w',0,2.28,.24],f:[-.06,.4,.08,30],ep:[0,0,1]}),b:st({y:1.25,h:['w',0,2.28,.24],f:[.02,.4,.08,30],ep:[0,0,1]}),props:[['bar']],
 cues:['Full grip, shoulders gently pulled down','Hang and breathe','Step down before your grip gives out'],miss:'Swinging.',why:'Grip strength is one of the best-studied markers of healthy ageing.'},
stance:{n:'One-leg stand, weaker side',pool:'test',kind:'test',unit:'s',max:60,eq:'Floor, near a wall',m:['ankles','core'],stat:'descend',az:45,hold:1,w:0,inc:0,u:'',
 a:st({f:[0,.09,.03],fL:[.05,.42,.12,15],h:['s',.05,-.25,.5],kpL:[1,.2,0],ep:[-.3,-1,0]}),b:st({z:.02,f:[0,.09,.03],fL:[.05,.42,.12,15],h:['s',.05,-.22,.5],kpL:[1,.2,0],ep:[-.3,-1,0]}),props:[],
 cues:['Shoes off if the gym allows it','Hands free, eyes on one spot','Stops at 60 seconds. Then try eyes closed by the wall'],miss:'Hooking the free leg on the other.',why:'Ten seconds is the research cut-off. You are aiming well past it.'},
pushtest:{n:'Push-ups, stop with 1 left',pool:'test',kind:'test',unit:'reps',eq:'Floor',m:['chest','arms','core'],stat:'push',az:14,like:'pushup',w:0,inc:0,u:'',
 cues:['Chest to a fist off the floor','Steady pace, no resting at the top','Stop with one good rep left'],miss:'Half reps.',why:'A simple yearly marker for upper-body endurance.'},
/* warm-up and cool-down */
airsquat:{n:'Squat and reach',pool:'warm',kind:'flow',sec:35,m:['quads','glutes'],az:35,t:[1.5,.4,1.2,.4],first:'e',a:st({f:[0,.09,.2,0,14],h:['s',.1,.5,.02],kp:[1,0,.45]}),b:{...st(),...squatB,h:['s',.5,.05,-.02]},props:[],cues:['Easy squats, arms reaching. Go a little deeper each time']},
bridge:{n:'Glute bridge',pool:'warm',kind:'flow',sec:35,m:['glutes','hams'],az:14,t:[1.2,.2,1,1],first:'c',a:st({y:.13,lean:-90,h:['w',.03,.05,.3],f:[.42,.09,.12],kp:[0,1,0]}),b:st({y:.4,lean:-122,x:.04,h:['w',.03,.05,.3],f:[.42,.09,.12],kp:[0,1,0]}),props:[],cues:['Push through your heels, squeeze at the top']},
legswing:{n:'Leg swings',pool:'warm',kind:'flow',sec:35,m:['hams','ankles'],az:12,t:[.6,.05,.6,.05],first:'e',a:st({f:[-.45,.25,.1,40],fL:[0,.09,.07],hL:['w',.35,1.2,-.3]}),b:st({lean:-4,f:[.62,.42,.1,-20],fL:[0,.09,.07],hL:['w',.35,1.2,-.3]}),props:[['post',.4,-.3]],cues:['Relaxed swings, switch legs halfway']},
lungeturn:{n:'Lunge and open up',pool:'warm',kind:'flow',sec:40,m:['glutes','back'],az:42,t:[1.4,.8,1.2,.3],first:'c',a:st({y:.46,lean:58,f:[.4,.09,.14],fL:[-.48,.18,.08,60],h:['w',.42,.1,.34],hL:['w',.42,.1,-.2],kpL:[.5,-1,0]}),b:st({y:.46,lean:52,roll:0,yaw:0,f:[.4,.09,.14],fL:[-.48,.18,.08,60],h:['d',0,.55,.1],hL:['w',.42,.1,-.2],kpL:[.5,-1,0]}),props:[],cues:['Long lunge, open your chest to the ceiling. Switch halfway']},
hipflex:{n:'Hip flexor stretch',pool:'cool',kind:'flow',sec:50,m:['quads'],az:12,hold:1,t:[2,2,2,2],first:'e',a:st({y:.5,h:['s',.1,-.4,.2],f:[-.42,.1,.1,85],fL:[.44,.09,.12],kp:[.2,-1,0],kpL:[1,.4,0]}),b:st({y:.47,x:.08,lean:-6,h:['s',.1,-.4,.2],f:[-.42,.1,.1,85],fL:[.44,.09,.12],kp:[.2,-1,0],kpL:[1,.4,0]}),props:[],cues:['Squeeze the back glute, shift forward. Switch halfway']},
hamstretch:{n:'Hamstring stretch',pool:'cool',kind:'flow',sec:50,m:['hams','calves'],az:12,hold:1,t:[2,2,2,2],first:'e',a:st({y:.88,x:-.12,lean:38,f:[.36,.1,.1,-22],fL:[-.12,.09,.1],h:['w',.1,.78,.12]}),b:st({y:.86,x:-.16,lean:48,f:[.36,.1,.1,-22],fL:[-.12,.09,.1],h:['w',.12,.72,.12]}),props:[],cues:['Front heel down, toes up, hips back. Switch halfway']},
child:{n:'Child’s pose breathing',pool:'cool',kind:'flow',sec:50,m:['back'],az:14,hold:1,t:[4,0,4,0],first:'e',a:st({y:.3,x:-.1,lean:98,h:['w',.86,.06,.16],f:[-.2,.08,.1,88],kp:[1,-.4,.2]}),b:st({y:.27,x:-.12,lean:101,h:['w',.86,.06,.16],f:[-.2,.08,.1,88],kp:[1,-.4,.2]}),props:[],cues:['Breathe in for four, out for six']},
};
const CABLE=h=>[`Pull the knob on the sliding carriage and move it to ${h}. Let the knob click into a hole, then tug to check`,'Clip on the attachment and push the pin into the weight you want on the stack'];
// How to set each move up. art: a small diagram (cable height as a share of body height, bench angle, or strap length)
const SETUP={
goblet:{s:['Hold a kettlebell by the sides of its handle, or cup one end of an upright dumbbell','Stand on the mat, feet a little wider than your hips','Turn your toes out slightly']},
split:{s:['Hold one dumbbell in each hand, arms by your sides','Take one long step forward and stay there for the whole set','Let your back heel come up. Feet hip-width apart, not in one line']},
latlunge:{s:['Hold one kettlebell at your chest','Start with feet together and leave a wide step of clear floor on both sides']},
stepup:{s:['Set the bench flat and push down on it to check it does not rock','A lower step is better if your knee rises above your hip','Stand close, one dumbbell in each hand']},
legext:{s:['Sit with your back flat on the pad','Move the seat so your knees line up with the round pivot on the side','Set the roller just above your ankles, then pin the weight','The placard on the machine shows which pad goes where']},
rdl:{s:['Pick up two dumbbells by bending your legs','Stand with feet hip-width apart, weights resting on your thighs','Leave a step of clear floor behind you']},
slrdl:{s:['Hold one dumbbell in the hand opposite the leg you stand on','Stand near a wall or the rack so you can touch it if you wobble']},
pullthru:{art:['cable',.12],s:[...CABLE('the lowest hole'),'Use the rope. Face away, reach between your legs for it, then walk forward two steps']},
hamcurl:{s:['Lie on the mat with your heels on top of a stability ball','Arms flat on the floor for balance','Lift your hips before the first rep']},
dbrow:{art:['bench',0],s:['Set the bench flat','Put your left hand on the bench and step your feet back until your back is flat like a table','Dumbbell in your right hand, hanging straight down. Swap sides after']},
trxrow:{art:['trx','waist'],s:['Adjust the straps so the handles hang about waist height','Hold both handles, lean back and walk your feet forward','More upright is easier. More lean is harder']},
pulldown:{s:['Sit down and set the thigh pad so it holds your legs snugly','Pin the weight, then stand to grab the bar a bit wider than your shoulders','Keep hold of the bar as you sit']},
facepull:{art:['cable',.92],s:[...CABLE('face height'),'Use the rope, thumbs toward you. Step back until your arms are straight']},
pushup:{s:['Hands on the mat, just wider than your shoulders','Feet together or slightly apart']},
pushfeet:{art:['bench',0],s:['Set the bench flat, its long side pointing away from you. Check it does not slide','Hands on the mat first, then put your toes up on the end of the bench','Hands just wider than your shoulders']},
incline:{art:['bench',35],s:['Pull the pin behind the bench back and set it to a low slope, about 30 to 45 degrees','Sit with a dumbbell on each thigh, then lean back and let your knees help them up','When you finish, bring them back to your thighs before you sit up']},
hkpress:{s:['Kneel on the mat with one knee down and the other foot in front','Hold the dumbbell at your shoulder, on the same side as the knee that is down','Check you have clear space overhead']},
cablepress:{art:['cable',.72],s:[...CABLE('chest height'),'Use one handle. Face away from the tower, one foot in front of the other, and step out until the cable is tight']},
farmer:{s:['Pick a heavy pair of dumbbells and lift them with your legs','Clear a straight path. Short on space? March on the spot']},
suitcase:{s:['One heavy dumbbell, held at your side like a suitcase','Clear a straight path, or march on the spot']},
sandbag:{s:['Take a TRX sandbag from the rack. The weight is printed on it','Squat to pick it up, then hug it high on your chest']},
pallof:{art:['cable',.7],s:[...CABLE('chest height'),'Use one handle, both hands on it. Stand side-on to the tower and step out until it pulls you sideways']},
deadbug:{s:['Lie on your back on the mat','Arms straight up, knees bent above your hips']},
chop:{art:['cable',.15],s:[...CABLE('a low hole, below your knee'),'Hold the handle or rope with both hands. Stand side-on to the tower, one big step out']},
sideplank:{s:['Lie on your side on the mat, elbow right under your shoulder','Stack your feet, or put the top foot in front for balance']},
bodysaw:{art:['trx','calf'],s:['Lengthen the straps so the foot loops hang at mid-calf height','Sit facing the rack, put your toes in the loops, then roll over','Come up onto your forearms']},
calf:{s:['Stand with the ball of one foot on a step edge or a weight plate','Light touch on the rack for balance','Dumbbell in the other hand']},
balance:{s:['Place the BOSU dome side up, next to a wall or the rack','Step onto the middle of the dome, holding on until you feel steady']},
slam:{s:['Choose a textured ball. The smooth ones bounce back at you','Clear the floor around you and stand on the wood, not near the dumbbells']},
swing:{s:['Put the kettlebell on the floor about a foot in front of you','Feet wider than your hips','Check nobody is in front of you']},
bag:{s:['Put on gloves or wraps. Without them, go light with open palms','Stand one arm’s length away, one foot slightly ahead','Make sure the bag can swing freely']},
ropes:{s:['Pull both ends of the rope out until there is a little slack','Hold one end in each hand, thumbs up','Sink into a quarter squat']},
hang:{s:['Use the high bar on the TRX rack or the cable machine','Stand on something steady if you cannot reach it. Do not jump','Full grip, thumbs around the bar']},
stance:{s:['Stand next to a wall with your hands free','Use the leg that feels less steady']},
pushtest:{s:['Hands on the mat, just wider than your shoulders','Feet on the floor for this one, so scores stay comparable']}};
SETUP.slamfin=SETUP.slam;
// Which body area a move leans on: k knee, b lower back, s shoulder, w wrist or elbow
const LOADS={goblet:'kb',split:'k',latlunge:'k',stepup:'k',legext:'k',rdl:'b',slrdl:'b',pullthru:'b',dbrow:'b',pulldown:'s',facepull:'s',pushup:'sw',pushfeet:'sw',incline:'s',hkpress:'s',cablepress:'s',farmer:'bw',suitcase:'bw',sandbag:'b',chop:'bs',sideplank:'s',bodysaw:'sb',balance:'k',slam:'bs',slamfin:'bs',swing:'b',bag:'sw',ropes:'sw',hang:'sw',pushtest:'sw'};
const GENTLE=['hamcurl','pallof','deadbug','calf','facepull','trxrow','legext','sideplank'];
for(const k in EX){const e=EX[k];e.id=k;if(e.like){const s=EX[e.like];for(const p of['a','b','t','first','props','fast'])e[p]??=s[p]}e.t??=[2,0,1,0]}

const PEAKS=[['Cold Mountain',6030],['Sam Knob',6050],['Craggy Dome',6105],['Mount Hardy',6110],['Black Balsam Knob',6214],['Mount Kephart',6217],['Roan High Knob',6285],['Waterrock Knob',6292],['Celo Knob',6327],['Blackstock Knob',6359],['Richland Balsam',6410],['Mount Gibbes',6571],['Mount Le Conte',6593],['Kuwohi',6643],['Mount Craig',6647],['Mount Mitchell',6684]];
const CHAPTERS=[
{n:'Foothills',goal:'Learn the moves',r:[10,12],ecc:0,rest:70,note:'Lighter weights and clean reps while you learn each move.',boss:'Old Granite',skin:0,trophy:'gauntlets'},
{n:'Ridgeline',goal:'Build strength',r:[8,10],ecc:0,rest:75,note:'A bit heavier, a few fewer reps.',boss:'Mossback',skin:1,trophy:'mossbandana'},
{n:'Long descent',goal:'Own the downhill',r:[8,10],ecc:1,rest:75,note:'Every lowering gets one second slower to train your brakes.',boss:'The Rime King',skin:2,trophy:'rimebeanie'},
{n:'High country',goal:'Strong and quick',r:[6,8],ecc:0,rest:90,note:'Heaviest weights of the season, stood up fast.',boss:'Thunderhead',skin:3,trophy:'stormcape'}];
// Both days train the same four patterns; the order swaps so each pair gets a turn while fresh.
const DAYS=[{n:'Climb day',a:['knee','pull'],b:['hinge','push']},{n:'Descent day',a:['hinge','push'],b:['knee','pull']}];
// Main lifts hold for a whole four-session chapter. Later choices are used when stair-type moves are off.
const ANCHOR={knee:[['goblet'],['split'],['stepup','goblet'],['split']],hinge:[['rdl'],['rdl'],['slrdl'],['rdl']],pull:[['dbrow'],['pulldown'],['trxrow'],['pulldown']],push:[['pushfeet','pushup'],['incline'],['hkpress'],['incline']]};
// These rotate every session.
const POOLS={knee:['goblet','split','stepup','latlunge','legext'],hinge:['rdl','slrdl','pullthru','hamcurl'],pull:['dbrow','trxrow','pulldown','facepull'],push:['pushfeet','pushup','incline','hkpress','cablepress'],carry:['farmer','suitcase','sandbag'],core:['pallof','deadbug','chop','sideplank','bodysaw'],armor:['calf','facepull','balance','legext','calf','hamcurl'],power:['slam','swing'],fin:['bag','ropes','slamfin']};

const CARDS=[
{id:'clear',n:'Clear skies',d:'The plan as written. Good for a first try or a tired day.',ft:0,ic:'sun'},
{id:'slow',n:'Slow descent',d:'Every lowering takes one extra second.',ft:15,ic:'down'},
{id:'pause',n:'Quiet feet',d:'Pause one second at the hardest point of every rep.',ft:15,ic:'pause'},
{id:'push',n:'Summit push',d:'One extra round on your first pair.',ft:20,ic:'peak'},
{id:'grip',n:'Hold the line',d:'Carries last 10 seconds longer.',ft:10,ic:'grip'},
{id:'storm',n:'Rolling thunder',d:'One extra round on the finisher.',ft:15,ic:'bolt'},
{id:'quartz',n:'Quartz vein',d:'Rest breaks drop twice the quartz.',ft:0,ic:'gem'},
{id:'mystery',n:'Unmarked trail',d:'Your core and ankle moves are a surprise.',ft:15,ic:'q'}];

const GEAR=[
{id:'spruce',k:'shirt',n:'Spruce tee',c:'#2f6b5b',cost:0},{id:'rhodo',k:'shirt',n:'Rhodo tee',c:'#c22f6f',cost:20},{id:'blaze',k:'shirt',n:'Blaze orange tee',c:'#f0702a',cost:20},{id:'sky',k:'shirt',n:'Ridge blue tee',c:'#4b7fb8',cost:20},{id:'plaid',k:'shirt',n:'Buffalo plaid',c:'#b3261e',plaid:1,cost:70,rare:1},
{id:'nohat',k:'hat',n:'No hat',cost:0},{id:'cap',k:'hat',n:'Trail cap',c:'#d8c49a',cost:25},{id:'beanie',k:'hat',n:'Wool beanie',c:'#8a3b52',cost:25},{id:'brim',k:'hat',n:'Ranger hat',c:'#a98d5c',cost:60,rare:1},{id:'rimebeanie',k:'hat',n:'Rime King’s crown',c:'#bfe6ff',boss:1},
{id:'packgreen',k:'pack',n:'Day pack',c:'#48615a',cost:0},{id:'packred',k:'pack',n:'Red summit pack',c:'#b8352f',cost:30},{id:'stormcape',k:'pack',n:'Thunderhead’s cape',c:'#3d4a8f',cape:1,boss:1},
{id:'barehand',k:'hands',n:'Bare hands',cost:0},{id:'gloves',k:'hands',n:'Trail gloves',c:'#3b3f42',cost:20},{id:'gauntlets',k:'hands',n:'Granite gauntlets',c:'#8f979c',big:1,boss:1},
{id:'nobandana',k:'dog',n:'No bandana',cost:0},{id:'redbandana',k:'dog',n:'Red bandana',c:'#c62f3b',cost:15},{id:'bluebandana',k:'dog',n:'Blue bandana',c:'#2f66c6',cost:15},{id:'mossbandana',k:'dog',n:'Mossback’s ribbon',c:'#7ac94f',boss:1},
{id:'summer',k:'season',n:'Rhododendron bloom',cost:0},{id:'autumn',k:'season',n:'October colour',cost:50,rare:1},{id:'winter',k:'season',n:'First snow',cost:50,rare:1}];
const KINDS={shirt:'Shirts',hat:'Hats',pack:'Packs',hands:'Hands',dog:'Trail dog',season:'Season'};
const RANKS=['Day hiker','Trail regular','Ridge walker','Section hiker','Bald climber','Peak bagger','High-country guide','Thru-hiker','Sixer','Legend of the Blacks'];
const STATS={climb:['Climb','Steep steps up'],descend:['Descend','Brakes, hamstrings, ankles'],carry:['Carry','Grip and pack strength'],pull:['Pull','Ladders and scrambles'],push:['Push','Poles and catching a fall'],core:['Core','Staying steady on rock']};
const COMBOS=[['Jab'],['Jab','Cross'],['Jab','Jab','Cross'],['Jab','Cross','Hook'],['Cross','Hook','Cross'],['Jab','Cross','Hook','Cross'],['Body','Body','Hook'],['Double jab','Cross']];
const TIPS=['Slow breaths through your nose bring your heart rate down faster.','Muscle soreness is not a score. Showing up next week is.','Strength gains come early from your nervous system, so expect fast progress without size.','Next time you hike downhill, notice your quads. That is what the slow lowering is for.','If two sets in a row feel easy, the game raises the weight for you.','Shake your hands out. Grip recovers quickly.'];
const SCIENCE=[
['Two short sessions is a serious dose','In pooled long-term studies, people who did about 30 to 60 minutes of strength work a week had roughly 10 to 20% lower risk of early death. That is a link, not proof of cause, and more time did not clearly add to it.','Momma, 2022, British Journal of Sports Medicine','https://pubmed.ncbi.nlm.nih.gov/35228201/'],
['Strong without getting big','Growth responds to lots of weekly sets, around ten per muscle. This plan stays near six on two-day weeks. Expect firmer and stronger, with some of your muscle coming back if you have had time off. How lean you look depends mostly on food.','American College of Sports Medicine, 2026','https://acsm.org/resistance-training-guidelines-update-2026/'],
['Why you stop with 2 or 3 reps left','Strength improves about the same whether or not you grind to failure. Size is what goes up as you get closer to failure. So the game pays its bonus for stopping early, not for suffering.','Robinson, 2024, Sports Medicine','https://www.fau.edu/newsdesk/articles/muscle-growth-strength-study'],
['Fresh, but not random','Planned variety helps. Constant random change can hold progress back. Your main lifts stay for four sessions while carries, core work, ankles and finishers rotate.','Kassiano, 2022, Journal of Strength and Conditioning Research','https://pubmed.ncbi.nlm.nih.gov/35438660/'],
['Once a week still counts','With the same total work, one weekly session built strength about as well as three. On one-day weeks the game adds a round where time allows.','Ralston, 2018, Sports Medicine - Open','https://pmc.ncbi.nlm.nih.gov/articles/PMC6081873'],
['Pairs save time','Alternating two unrelated lifts roughly halves gym time for the same amount of work. That is how it all fits into 45 minutes.','Iversen, 2021, Sports Medicine','https://pmc.ncbi.nlm.nih.gov/articles/PMC8449772'],
['Legs, carries and hills','Ten weeks of strength work plus weighted walking made a loaded march feel easier in a small study of 15 young men. Your hikes supply the walking half.','Wills, 2019, Journal of Strength and Conditioning Research','https://pubmed.ncbi.nlm.nih.gov/31269002/'],
['Balance is trainable','Among adults aged 51 to 75, those who could not stand on one leg for ten seconds had a higher death rate over the next seven years. It is a marker rather than a cause, and it is cheap to practise.','Araújo, 2022, British Journal of Sports Medicine','https://www.bristol.ac.uk/news/2022/june/tne-second-one-legged-stance.html'],
['Games help people move','Across 16 trials, game features gave a small to medium boost to physical activity.','Mazéas, 2022, Journal of Medical Internet Research','https://jmir.org/2022/1/e26779']];
