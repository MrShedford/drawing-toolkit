/* The course. Pictures live in pic/<exercise id>-<step>.webp, -m<mistake>, -page; lesson reading in pic/read-<lesson>-<n>.webp.
   step: [title, html, optional setup to open in a practice tool]. src: [what it is, link], shown at the foot of the lesson and on the home page. */
window.COURSE = [
{ id: 'lines', c: '#d9a441', src: [['Drawabox, Lesson 1: Lines, Ellipses and Boxes', 'https://drawabox.com/lesson/1'], ['Drawabox: Ghosted Lines', 'https://drawabox.com/lesson/1/ghostedlines'], ['Drawabox: Ghosted Planes', 'https://drawabox.com/lesson/1/ghostedplanes'], ['Ctrl+Paint: Drawing Shape, Contour', 'https://www.ctrlpaint.com/videos/drawing-shape-contour']],
  title: 'Lines and ellipses', blurb: 'Make one mark, on purpose, and have it land where you meant it to.', tool: 'a fineliner or ballpoint, and plain A4',
  read: [
   ['Move from the shoulder', `<p>Your wrist can only swing a short arc. Your shoulder swings a long, nearly straight one. For anything longer than a thumb, lock the wrist, let the elbow float and pull the whole arm.</p><p>It’ll feel clumsy for a week or two. Keep the wrist for small details, where a short arc is useful.</p>`],
   ['Smooth comes before accurate', `<p>A line that wobbles exactly onto its target still looks unsure. A clean line that misses by a few millimetres looks like a decision, and nobody will ever see the dot you missed.</p><p>So when the two compete, choose smooth. Accuracy follows from repeating smooth lines. It doesn’t work the other way round.</p>`]],
  ex: [
  { id: 'aimed', name: 'Aimed lines', n: 2, sum: 'Join pairs of dots with one stroke each.', lead: 'You’ll fill a page with pairs of dots and join each pair with a single straight stroke. Nearly all the work happens before the pen touches down.',
    steps: [
     ['Put down two dots', `<p>Decide where the line starts and where it ends, and mark both. Mix the lengths: some a few centimetres, some right across the page.</p><p>The dots do the deciding for you, so there’s nothing left to choose once you’re moving.</p>`],
     ['Turn the page, then rehearse', `<p>Everyone has one direction that comes easily. Turn the paper until this line runs that way.</p><p>Now hover just above the paper and swing from one dot to the other, over and back, until the movement feels dull. Look at the far dot, not at the pen.</p>`],
     ['Lower the pen and go', `<p>Same movement, same speed, with the tip down. Don’t steer. If it’s drifting off target, let it drift, and lift off as you pass the second dot.</p><p>One stroke only. Then leave it alone and start the next pair.</p>`]],
    why: `<p>This splits drawing into deciding, rehearsing and doing. Trying to do all three at once is where hairy, searching lines come from. Use it for every structural line in the rest of the course.</p>`,
    aims: ['The line is smooth from end to end, wherever it goes.', 'It heads straight for the second dot.', 'It starts and stops on the dots.'],
    wrong: [['The line wobbles', `<p>You slowed down to steer. Rehearse for longer, then go faster than feels safe.</p>`], ['The line bends', `<p>You pivoted from the wrist or elbow. Move from the shoulder, and if it still bends, aim to curve it very slightly the other way until it comes out straight.</p>`], ['You went over it again', `<p>A second pass never fixes the first. It only makes the miss thicker and pulls the eye to it.</p>`]],
    page: 'Overlaps are fine. Fill the sheet, and change length and direction as you go.', more: [['Ghosted Lines on Drawabox, the best-known version of this exercise', 'https://drawabox.com/lesson/1/ghostedlines']] },
  { id: 'planes', name: 'Planes', n: 2, sum: 'Turn four dots into a flat surface with a centre.', lead: 'Same strokes, but now they have to work together. Four dots become a flat panel, and two diagonals find its middle.',
    steps: [
     ['Four dots, any four-sided shape', `<p>Place them so the shape looks like a tile or a door seen from an angle. Make some wide, some tall and some squashed almost flat.</p>`],
     ['Join the edges', `<p>Rehearse and draw each side as its own line. Lift the pen at every corner, so you never swing round one.</p>`],
     ['Cross the corners', `<p>Draw both diagonals. Where they cross is the middle of the panel <em>as it sits in space</em>, which usually isn’t the middle you’d get with a ruler.</p>`],
     ['Divide it through the middle', `<p>Run one line through the crossing from side to side and one from top to bottom, following the lean of the edges. It should turn into a window you could push open.</p>`]],
    why: `<p>Each line now has two or three jobs, so you have to plan it against the ones already there. The crossed diagonals come back in Lesson 2, where they place doors, roofs and wheels.</p>`,
    aims: ['Every edge is one smooth stroke.', 'The corners meet without big gaps or tails.', 'The two dividing lines follow the edges, and it reads as a tilted panel.'],
    wrong: [['Corners drawn in one go', `<p>Swinging round a corner makes it round and drags the next line off course. Lift and start again from the dot.</p>`], ['Dividing lines that ignore the edges', `<p>If they’re simply upright and level, the panel goes flat. Each one should lean halfway between the edges on either side of it.</p>`]],
    page: 'Six to nine panels, all different.', more: [['Ghosted Planes on Drawabox', 'https://drawabox.com/lesson/1/ghostedplanes']] },
  { id: 'lanes', name: 'Ellipses in lanes', n: 2, sum: 'Fit ellipses between two edges, square to a centre line.', lead: 'An ellipse is a circle seen from an angle. You’ll pack them into lanes, so each one has something to touch and a line to sit square on.',
    steps: [
     ['Draw a lane with a centre line', `<p>Two edges and a line down the middle. Make some lanes straight, some that widen, some that bend.</p>`],
     ['Drop in the first ellipse', `<p>Rehearse the loop above the page, then go round twice without stopping. It should touch both edges, and the centre line should cut it into two matching halves.</p>`],
     ['Fill the lane', `<p>Each ellipse just touches the last. Keep the same rhythm, and don’t slow down for the tight ones.</p>`],
     ['Open them up as you go', `<p>Once the narrow ones feel steady, start thin at one end and get rounder towards the other. That’s what happens to the end of a tube as it turns to face you.</p>`]],
    why: `<p>Cups, wheels, necks, eye sockets and the ends of arms are all ellipses in lanes. The centre line is what makes them sit properly on the form.</p>`,
    aims: ['The loop is even and round, with no corners.', 'It touches both edges.', 'The centre line splits it into two mirror halves.'],
    wrong: [['Pointed ends', `<p>You slowed at the narrow turns. Keep the speed up all the way round, even if the loop gets bigger.</p>`], ['Leaning off the centre line', `<p>If the two halves don’t match, a cup built on it will look melted. Turn the page so the centre line runs straight away from you.</p>`], ['Floating in the lane', `<p>Without touching the edges there’s nothing to judge it by. Aim to brush both sides and accept the odd overshoot.</p>`]],
    page: 'Four or five lanes to a page.', more: [] }] },

{ id: 'boxes', c: '#4b5f78', src: [['Drawabox: 250 Box Challenge', 'https://drawabox.com/lesson/250boxes'], ['Drawabox, Lesson 2: Contour Lines, Texture and Construction', 'https://drawabox.com/lesson/2'], ['Ctrl+Paint: Constructive Form, part 1', 'https://www.ctrlpaint.com/videos/constructive-form-pt-1'], ['Ctrl+Paint: Constructive Form, part 2', 'https://www.ctrlpaint.com/videos/constructive-form-pt-2'], ['Ctrl+Paint: Horizon Line and Viewpoint', 'https://www.ctrlpaint.com/videos/horizon-line-and-viewpoint'], ['moderndayjames: Perspective, on YouTube', 'https://www.youtube.com/playlist?list=PLCIGm6amaRzvTt8TGNekIOWBf7oHC6DA0'], ['Ernest Norling: Perspective Made Easy, book', 'https://www.barnesandnoble.com/w/perspective-made-easy-ernest-r-norling/1003376671']],
  title: 'Boxes in space', blurb: 'Draw a box from any side, then cut it up and build on it.', tool: 'a fineliner, plus a coloured pen for checking',
  read: [
   ['Your eye level decides what you see', `<p>The horizon is simply the height of your eyes. A box below it shows you its top. A box above it shows its underside. If your eye level runs through the box, you see neither.</p><p>Settle this first and half of perspective is done.</p>`, ['objects', { id: 'cube', pitch: 24, yaw: -35, through: true }]],
   ['Edges that are parallel close in together', `<p>A box has three sets of edges. Uprights stay upright while you look straight ahead. The other two sets each close in on a point of their own, and for a box sitting on the floor both points are on your eye level.</p><p>You’ll rarely have those points on the page. What matters is that each set closes in <em>together</em>, and never spreads.</p>`, ['objects', { id: 'cube', pitch: 20, yaw: -40, extend: true, lens: 46 }]]],
  ex: [
  { id: 'nine', name: 'Nine boxes', n: 2, sum: 'Three below your eyes, three across them, three above.', lead: 'One eye level, two points, nine boxes. With the points marked you can’t get lost, so you’re free to notice which faces show and why.',
    steps: [
     ['Set the eye level', `<p>Draw a line right across the page and put a point at each end, as far out as the paper allows.</p>`],
     ['Start each box with its nearest edge', `<p>One upright line per box. Put three below the eye level, three crossing it and three above.</p>`],
     ['Send the tops and bottoms away', `<p>From both ends of the upright, draw towards each point. Two more uprights decide how deep the box is.</p>`],
     ['Close it, then draw through it', `<p>From the two new uprights, go to the <em>opposite</em> points. They cross at the back corner. Draw the hidden edges too, lightly, as if the box were glass.</p>`]],
    why: `<p>Drawing the hidden edges is how you find out if the box is really a box. It also gives you the floor it stands on, which you’ll need for shadows in Lesson 3.</p>`,
    aims: ['All the uprights are upright.', 'Every other line heads for the right point.', 'The hidden back corner lands in one place, with no triangle of missed lines.'],
    wrong: [['The back spreads out', `<p>The far edge should be shorter than the near one. If it’s longer, the lines were sent to the wrong point or to none.</p>`], ['Points too close together', `<p>The box looks stretched, as if you had your nose against it. Push the points to the edges of the paper, or past them.</p>`]],
    page: 'Three rows of three, sharing one eye level.', more: [] },
  { id: 'turning', name: 'A box that turns', n: 2, sum: 'Five views of one box, with no points to help you.', lead: 'Now take the points away. You’ll draw one box five times as it turns, judge every edge by eye, then check yourself in colour.',
    steps: [
     ['Draw the two ends', `<p>On the left, the box shows you mostly its left side. On the right, mostly its right side. Keep the size and eye level the same.</p>`],
     ['Fill in the turn', `<p>Three more boxes between them, turning in equal steps. As one side opens up, the other squeezes shut. The middle box shows both sides equally.</p>`],
     ['Check it in colour', `<p>Extend each set of edges back with a coloured pen. Lines of one colour should close in on each other. Where they spread or cross early, that’s the edge to fix on the next box.</p>`]],
    why: `<p>Real things don’t come with vanishing points. This builds the feel for edges closing in, and the colour check gives you an honest answer without needing a teacher.</p>`,
    aims: ['All five read as the same box.', 'The turn moves in even steps.', 'When you extend the edges, each set closes in gradually.'],
    wrong: [['The turn stalls', `<p>If neighbouring boxes look alike, you’re drawing a favourite angle from memory. Decide how wide each side is before you draw it.</p>`], ['One set of edges spreads', `<p>Usually the far top edge. Compare it with its partner on the near side before you commit.</p>`]],
    page: 'Three rows of five, with the check lines drawn on.', more: [['The 250 Box Challenge on Drawabox, if you want far more of this', 'https://drawabox.com/lesson/250boxes']] },
  { id: 'cut', name: 'Cut and add', n: 1, sum: 'Carve a box, then build something on it.', lead: 'A complicated object is a box with bits taken off and bits put on. You’ll find true middles, cut a piece out and add a new one.',
    steps: [
     ['Find the middles', `<p>Take a big box and cross the corners on two of its faces. An upright through the crossing is the true middle of that wall.</p>`],
     ['Cut a piece away', `<p>Mark the cut on one face, carry it across the top, then bring it down the other side. Every new edge runs with a set you already have.</p>`],
     ['Add a piece', `<p>For a roof, go straight up from the middle of each end wall to the same height, join the two peaks, then drop lines to the corners.</p>`]],
    why: `<p>This is construction: big simple form first, then smaller forms attached to it. It’s exactly how you’ll put a nose on a head in Lesson 5.</p>`,
    aims: ['Each new edge runs with one of the three sets.', 'Cuts meet up on the hidden side.', 'It still reads as one solid thing.'],
    wrong: [['Middles measured with a ruler', `<p>The far half of a wall looks narrower than the near half, so a ruler puts the middle too far back. Cross the corners.</p>`], ['Pieces that float', `<p>Anything you add needs a footprint on the surface below. Draw where it touches first.</p>`]],
    page: 'Four boxes, each cut and built on differently.', more: [] }] },

{ id: 'forms', c: '#b9684a', src: [['Ctrl+Paint: Form, Value and Light', 'https://www.ctrlpaint.com/videos/form-value-and-light'], ['Will Kemp: A Beginner’s Guide to Light and Shadow', 'https://willkempartschool.com/a-beginners-guide-to-shadow-light-part-1-drawing/'], ['Alphonso Dunn: Shading, on YouTube', 'https://www.youtube.com/playlist?list=PLhBKkQX9XSgf6zt8NbD1FNWTF6FLoRXZN']],
  title: 'Light on simple forms', blurb: 'Learn how light behaves on a ball and a box before you try it on a face.', tool: 'a soft pencil or brush pen, and the Objects tool',
  read: [
   ['Two families', `<p>Every spot on a form either faces the light or doesn’t. Highlight, light and halftone all belong to the light family. The core of the shadow, the reflected light and the cast shadow belong to the shadow family.</p><p>The one rule: nothing in the shadow is as light as anything in the light.</p>`, ['objects', { id: 'sphere', la: 62, lc: 138, refl: .38 }]],
   ['The form makes the edge', `<p>On a cube the light stops dead at a corner. On a cylinder it fades across the curve. On the table, a shadow starts sharp beside the object and softens as it gets further away.</p><p>So the edge of a shadow tells the viewer what shape they’re looking at.</p>`, ['objects', { id: 'still', la: 66, lc: 140 }]]],
  ex: [
  { id: 'two', name: 'Two-value forms', n: 2, sum: 'One flat shadow shape on every object.', lead: 'You’ll draw simple objects from the Objects tool using only paper and black. No shading, just the border between light and shadow.',
    steps: [
     ['Set one up', `<p>Pick an object, turn it and move the light until about a third of it is in shadow. Squint. The detail goes and two shapes are left.</p>`, ['objects', { id: 'still', la: 66, lc: 140 }]],
     ['Draw the outline and the border', `<p>Lightly draw the object, then the line where light turns to shadow. Carry straight on into the cast shadow, because the two usually join up.</p>`],
     ['Fill it, flat', `<p>One even dark for everything in shadow, including the cast shadow. Let the edge between object and shadow vanish where both are dark.</p>`],
     ['Compare', `<p>Press <b>Two values</b> in the tool and hold your drawing beside it. Look at the shape of the shadow first and its darkness last.</p>`, ['objects', { id: 'still', la: 66, lc: 140, steps: 2 }]]],
    why: `<p>If a drawing reads in two values, it’ll survive anything you do to it afterwards. If it doesn’t, no amount of blending will rescue it.</p>`,
    aims: ['You can tell which object it is from the shadow alone.', 'The shadow is one connected shape.', 'The border is curved on round things and straight on flat ones.'],
    wrong: [['Shading instead of deciding', `<p>Greys creep in when you’re unsure where the border is. Pick a side for every patch: light or shadow.</p>`], ['The cast shadow left out', `<p>Without it the object floats. It’s part of the same dark shape, so draw it at the same time.</p>`]],
    page: 'Six objects to a page, each with the light somewhere new.', more: [] },
  { id: 'cast', name: 'Cast shadows', n: 2, sum: 'Work out where a shadow lands, then check it.', lead: 'A cast shadow isn’t a guess. Follow the light past each corner of a box and mark where it lands on the floor.',
    steps: [
     ['One stick, one shadow', `<p>Stand a stick on the floor. Choose a direction for the shadow along the ground and an angle for the light coming over the top. They cross at the tip of the shadow.</p>`],
     ['Do it for each corner', `<p>A box is four sticks. Keep the ground directions parallel and the light angles parallel, and mark where each top corner lands.</p>`],
     ['Join them up', `<p>Connect the landing points to each other and back to the base. Fill the shape in, but only where the box doesn’t hide it.</p>`],
     ['Check against the tool', `<p>Set the cube up at a similar angle and move the light to match. Then try a cylinder: its shadow is the same idea with a row of sticks round the rim.</p>`, ['objects', { id: 'cube', yaw: -32, pitch: 26, la: 70, lc: 128, soft: 0 }]]],
    why: `<p>Once you can place the shadow of a box you can place the shadow of a nose. It’s the same construction on a smaller, stranger floor.</p>`,
    aims: ['The shadow touches the base of the object.', 'All the ground directions agree.', 'A higher light gives a shorter shadow.'],
    wrong: [['The shadow has come loose', `<p>It has to start where the object meets the floor. A gap means the object is in the air.</p>`], ['Every shadow goes its own way', `<p>Two objects under one lamp or one sun can’t have shadows pointing in unrelated directions. Set the direction once for the whole picture.</p>`]],
    page: 'Three boxes and three other objects, with the working left in.', more: [] },
  { id: 'five', name: 'Five values', n: 1, sum: 'Add the greys back, one at a time.', lead: 'Now you can have greys, but only in order. You’ll take one egg from two values to five, and stop.',
    steps: [
     ['Two values', `<p>Begin as before: paper for the light, one mid-dark for the shadow. Don’t go to full black yet, because you need room below it.</p>`, ['objects', { id: 'egg', steps: 2, table: true }]],
     ['Add the halftone', `<p>A light grey where the form begins to turn away from the light. It belongs to the light family, so keep it clearly lighter than the shadow.</p>`, ['objects', { id: 'egg', steps: 3 }]],
     ['Darken the core, leave the bounce', `<p>Press harder just inside the border, where neither the light nor the table’s bounce can reach. Leave the outer edge of the shadow alone and it’ll read as reflected light.</p>`, ['objects', { id: 'egg', refl: .36 }]],
     ['One highlight, one accent', `<p>The lightest light is the bare paper facing the lamp. The darkest dark is the thin line where the egg meets the table. One of each is plenty.</p>`, ['objects', { id: 'egg', refl: .3, zoom: 1.3 }]]],
    why: `<p>Going in order keeps the two families apart. Skin is only a more complicated egg.</p>`,
    aims: ['Squint, and it still falls into two groups.', 'The darkest part of the shadow is near the border, not at the outline.', 'The reflected light stays darker than the halftone.'],
    wrong: [['Reflected light too bright', `<p>The most common one of all. It looks bright only because it sits beside the core. Compare it with the halftone, not with its neighbour.</p>`], ['Dark all round the edge', `<p>That’s an outline, not light. The side facing the lamp should hardly have an edge at all.</p>`]],
    page: 'Four eggs or balls, each finished further than the last.', more: [] }] },

{ id: 'figure', c: '#7f5a72', src: [['Steven Michael Hampton: Gesture Drawing, on YouTube', 'https://www.youtube.com/playlist?list=PLQOGKNmiKFwVNYwIlrUIlmGFT2QlB9hVz'], ['Kimon Nicolaides: The Natural Way to Draw, book', 'https://profilebooks.com/work/the-natural-way-to-draw/']],
  title: 'People in action', blurb: 'Get the movement and the weight down in under a minute.', tool: 'anything that makes a long line, and photos of people',
  read: [
   ['Draw what they’re doing', `<p>These two figures have the same parts at the same sizes. One is a diagram of a person. The other is somebody doing something.</p><p>The difference is made in the first few seconds, so that’s what this lesson practises.</p>`],
   ['Three masses that don’t change shape', `<p>The head, ribcage and pelvis are the hard parts of the body. They tip and turn, but they don’t bend. All the bending happens in the neck and waist between them.</p><p>Place these three and most of the pose is already there.</p>`]],
  ex: [
  { id: 'masses', name: 'One line, three masses', n: 2, sum: 'A pose in four strokes, 30 seconds each.', lead: 'Pick a photo and set a timer for 30 seconds. You’ll put down one long line and three simple shapes, then move on whether you’re finished or not.',
    steps: [
     ['The long line', `<p>Find a curve from the head, through the body, to the foot carrying the weight. Draw it in one go, from the shoulder, and bend it a little more than you see.</p>`],
     ['Hang three masses on it', `<p>An egg for the head, a bigger egg for the ribcage, a flatter one for the pelvis. Leave gaps for the neck and the waist.</p>`],
     ['Mark which way they face', `<p>A curved line down the front of each. If those lines agree, the body faces one way. If they don’t, it’s twisting, and that’s the interesting part of the pose.</p>`]],
    why: `<p>Thirty seconds is too short to draw an outline, which is the point. You’re practising seeing the whole body at once.</p>`,
    aims: ['One clear curve, not three or four small ones.', 'The masses sit on the curve and tip with it.', 'You could take up the pose from the drawing.'],
    wrong: [['The line snakes', `<p>If it changes direction more than twice, you’re following the outline. Look for one simple C or S.</p>`], ['The line is straight', `<p>Even someone standing in a queue has a curve. Look at the side of the body that’s stretched.</p>`]],
    page: 'Ten poses to a page, 30 seconds each.', more: [['Your Art References site, for photos to work from', 'https://art-references.vercel.app/']] },
  { id: 'poses', name: 'Weight and tilt', n: 3, sum: 'Shoulders against hips, then the limbs.', lead: 'Two minutes a pose now. You’ll add the two tilts that show where the weight is, then let the arms and legs carry the movement on.',
    steps: [
     ['Two tilts', `<p>Draw a line through the shoulders and one through the hips. When the weight is on one leg, that hip rides up and the shoulders usually tip the other way to balance.</p>`],
     ['Drop a plumb line', `<p>Straight down from the pit of the neck. In a balanced standing pose it lands on or near the foot carrying the weight. If it lands outside both feet, they’re moving, or falling.</p>`],
     ['Limbs in long curves', `<p>One curve for the whole arm and one for the whole leg, then thicken them. Always put in hands and feet as simple shapes, because they show what the pose is for.</p>`]],
    why: `<p>Weight is what makes a figure stand on the ground instead of hanging in the air. Two tilts and a plumb line catch nearly all of it.</p>`,
    aims: ['You can see which foot carries the weight.', 'One side of the waist is pinched and the other is stretched.', 'The hands and feet are there, even as mittens and wedges.'],
    wrong: [['Level shoulders and hips', `<p>This is how we remember people, not how they stand. Check both tilts against something level, like a door frame.</p>`], ['No feet', `<p>Running out of page is a planning problem. Mark the top of the head and the soles of the feet before anything else.</p>`]],
    page: 'Five poses to a page, two minutes each.', more: [['Your Art References site, for photos to work from', 'https://art-references.vercel.app/']] }] },

{ id: 'head', c: '#3f7470', src: [['Andrew Loomis: Drawing the Head and Hands, book. The ball and jaw is his method', 'https://www.penguinrandomhouse.com/books/209826/drawing-the-head-and-hands-by-andrew-loomis/'], ['Proko: How to Draw the Head from Any Angle', 'https://proko.com/course-lesson/how-to-draw-the-head-from-any-angle/notes'], ['Proko: How to Draw the Head from Extreme Angles', 'https://www.proko.com/course-lesson/how-to-draw-the-head-from-extreme-angles/comments'], ['John Asaro: Planes of the Head, the original planes model', 'https://planesofthehead.com/about.php']],
  title: 'Building a head', blurb: 'A ball, a jaw and a centre line, from any angle.', tool: 'a pencil, and the Faces tool',
  read: [
   ['A ball with the sides sliced off', `<p>Seen from the front a skull looks like an egg. From the side it’s nearly as deep as it is tall. So start with a ball, slice a flat side off it for the temple, and hang a jaw from the front.</p><p>The back of the head is the part everyone makes too small.</p>`, ['faces', { id: 'neutral', yaw: -90, pitch: 0 }]],
   ['Planes before features', `<p>Under the softness a head turns corners like a box does: front to side, forehead to brow, nose to cheek. If you know where the corners are, you know where the light will change.</p><p>Switch <b>Planes</b> on and off in the Faces tool to see it.</p>`, ['faces', { id: 'neutral', yaw: -34, planes: true }]]],
  ex: [
  { id: 'ball', name: 'Ball and jaw', n: 2, sum: 'Build the head before you look at the features.', lead: 'You’ll build a head from the ball up. Leave the eyes, nose and mouth out entirely. The head has to work without them.',
    steps: [
     ['Ball, then slice the side', `<p>Draw a ball. On the side facing you, add an oval about two thirds of its height. That’s the flat side of the head, and its width tells you how far the head has turned.</p>`, ['faces', { id: 'neutral', yaw: -38, pitch: 6, guide: true }]],
     ['Wrap the brow and the centre', `<p>The brow line runs round the ball through the middle of the oval. The centre line runs down the front of the face. Both are curves, because they go round something.</p>`],
     ['Measure the face down the centre line', `<p>Hairline to brow, brow to the base of the nose, nose to chin: three roughly equal steps. Drop the jaw from the oval to the chin, and set the ear just behind the middle of the oval.</p>`]],
    why: `<p>A likeness hangs on this structure. When a portrait looks off and you can’t say why, it’s nearly always the ball, the tilt or the centre line, and hardly ever the eyes.</p>`,
    aims: ['You can tell which way the head faces with no features at all.', 'The centre line bends round the form.', 'There’s enough skull behind the ear.'],
    wrong: [['A straight centre line', `<p>It makes a mask. On a turned head the line sits towards the far side and curves with the ball.</p>`], ['No back to the head', `<p>From the side, the ear sits about halfway between the face and the back of the skull. Measure it before you draw it.</p>`]],
    page: 'Eight heads to a page. Take the angles from Random setup in the Faces tool.', more: [] },
  { id: 'corners', name: 'Corners of the head', n: 2, sum: 'Simplify a face to its big planes.', lead: 'You’ll draw the head as if it were carved with a wide chisel. Big corners first, then the nose and the sockets.',
    steps: [
     ['Front and side', `<p>Find the long corner that runs from the temple, past the outside of the eye, over the cheekbone and down to the chin. It splits the head into a front and a side.</p>`, ['faces', { id: 'neutral', yaw: -36, planes: true, steps: 2, la: 76, lc: 150 }]],
     ['The sockets and the nose', `<p>The brow is a shelf with two hollows under it. The nose is a wedge with a front, two sides and an underneath. Four planes, no nostrils.</p>`, ['faces', { id: 'neutral', yaw: -30, planes: true, zoom: 1.9, fy: -.2, fx: -.3, la: 66, lc: 128 }]],
     ['One value for each plane', `<p>Top planes lightest, side planes in the middle, undersides darkest. Fill each one flat and don’t blend across a corner.</p>`, ['faces', { id: 'neutral', yaw: -34, planes: true, steps: 3 }]],
     ['Try it on someone else', `<p>Change the face and find the same corners. They move, but every head has them.</p>`, ['faces', { id: 'old-man', yaw: -34, planes: true }]]],
    why: `<p>Planes turn “what colour is this bit of cheek?” into “which way does it face?”, and you already know how to answer that one.</p>`,
    aims: ['The front and side read as two different directions.', 'The underside of the nose, the top lip and the area under the chin are the darkest.', 'Fewer than 25 planes in all.'],
    wrong: [['Every plane the same grey', `<p>If neighbours match, the corner between them is gone. Push them apart, even if it’s more than you can see.</p>`], ['Too many facets', `<p>Small planes everywhere just make a rough surface. Join any two that face nearly the same way.</p>`]],
    page: 'Four heads to a page, two of them from faces you haven’t used yet.', more: [] },
  { id: 'turn', name: 'Turn the head', n: 1, sum: 'One face, five angles, same measurements.', lead: 'Keep one face and move the head. The features stay on their guide lines, and it’s the lines that change.',
    steps: [
     ['Level, facing you', `<p>Brow, eyes, nose and mouth are straight across. This is the only view where they are.</p>`, ['faces', { id: 'neutral', yaw: 0, pitch: 0, guide: true }]],
     ['Turned', `<p>The centre line slides towards the far side. The far eye, far cheek and far half of the mouth all get narrower.</p>`, ['faces', { id: 'neutral', yaw: -40, pitch: 0, guide: true }]],
     ['Tipped back', `<p>The guide lines curve upwards in the middle, like the hoops on a barrel above your eyes. The nose covers more of the brow, and you see under the chin.</p>`, ['faces', { id: 'neutral', yaw: -24, pitch: -30, guide: true }]],
     ['Tipped forward', `<p>Now they curve downwards. There’s more forehead and less chin, and the ears sit higher than the eyes.</p>`, ['faces', { id: 'neutral', yaw: -24, pitch: 32, guide: true }]]],
    why: `<p>Most portraits are of heads that are tipped as well as turned. This stops you drawing a level face on a tilted head.</p>`,
    aims: ['The guide lines curve the right way.', 'The far side is narrower than the near side.', 'It looks like the same person each time.'],
    wrong: [['A level face on a tipped head', `<p>The outline tips but the eyes stay straight across. Draw the curved lines first and sit the features on them.</p>`], ['Both halves the same width', `<p>On a turned head, measure from the centre line to each edge. The far side is always less.</p>`]],
    page: 'Five views of one face, guide lines left in.', more: [] }] },

{ id: 'light', c: '#7d8c68', src: [['Proko: Portrait Drawing Fundamentals', 'https://www.proko.com/portrait'], ['Ctrl+Paint: Shadow Shapes', 'https://www.ctrlpaint.com/videos/shadow-shapes']],
  title: 'Light on the head', blurb: 'Bring it together: shadow shapes on a real face.', tool: 'a soft pencil or brush pen, and the Faces tool',
  read: [
   ['Find the nose shadow first', `<p>The nose works like the pin on a sundial. Its shadow points away from the light, so one glance tells you how high the light is and which side it’s on.</p><p>Every other shadow on the face has to agree with it.</p>`, ['faces', { id: 'neutral', yaw: 0, pitch: 0, la: 58, lc: 130, zoom: 1.25, fy: -.12 }]],
   ['The lights have names', `<p>Portrait painters and photographers use the same few set-ups again and again. Learn these six and you’ll spot them everywhere.</p>`, ['faces', { id: 'neutral', yaw: 0, pitch: 0, la: 70, lc: 134 }]]],
  ex: [
  { id: 'shapes', name: 'Shadow shapes', n: 2, sum: 'A head in one dark shape.', lead: 'No outlines round the eyes, no lips, no shading. If the shadow shapes are right, the face turns up by itself.',
    steps: [
     ['Light it from one side', `<p>In the Faces tool, move the light up and to one side until the nose shadow reaches towards the corner of the mouth.</p>`, ['faces', { id: 'neutral', yaw: -24, la: 68, lc: 134 }]],
     ['Draw the border', `<p>Start at the forehead and follow the edge of the shadow down: temple, socket, nose, lips, chin, neck. Draw it as one journey, not feature by feature.</p>`],
     ['Fill it flat', `<p>One dark. The eye socket, the side of the nose and the cheek often join into a single shape. Let them.</p>`],
     ['Check with Two values', `<p>Compare the shapes, and pay attention to the small islands of light inside the shadow. The one just under the eye is the easiest to miss.</p>`, ['faces', { id: 'neutral', yaw: -24, la: 68, lc: 134, steps: 2 }]]],
    why: `<p>It’s Lesson 3 again on a harder object. Portraits fall apart when features get drawn as symbols, and here you’re not allowed to draw any.</p>`,
    aims: ['It reads as a face from across the room.', 'The shadow is one or two big shapes, not ten small ones.', 'You could name the light from the drawing.'],
    wrong: [['Drawing the features', `<p>An almond for the eye and a line for the mouth are symbols. If it isn’t in shadow, leave the paper blank.</p>`], ['Shadow in scattered pieces', `<p>Separate patches under the brow, nose and lip usually mean the big shadow that joins them has been missed. Squint harder.</p>`]],
    page: 'Four heads to a page, ten minutes each.', more: [] },
  { id: 'six', name: 'One head, six lights', n: 1, sum: 'Same face, same angle, six set-ups.', lead: 'The head doesn’t move, so every difference you draw is the light’s doing. Six small heads on one sheet.',
    steps: [
     ['Front light and loop light', `<p>From the front there’s almost no shadow, only thin darks at the edges. Move the light up and across a little, and a small loop appears beside the nose.</p>`, ['faces', { id: 'neutral', yaw: 0, pitch: 0, la: 52, lc: 122 }]],
     ['Rembrandt and split light', `<p>Further round, the nose shadow joins the dark cheek and leaves a triangle of light under the eye. At a full right angle the face divides in half.</p>`, ['faces', { id: 'neutral', yaw: 0, pitch: 0, la: 70, lc: 134 }]],
     ['Overhead and from below', `<p>Straight above, the sockets fill up and the nose shadow covers the lip. From below, every shadow you know turns upside down.</p>`, ['faces', { id: 'neutral', yaw: 0, pitch: 0, la: 78, lc: 90 }]]],
    why: `<p>You’re building a memory of what each light does, so you can light a head you’ve invented or fix a photo that was lit badly.</p>`,
    aims: ['All six heads are the same size and shape.', 'You can name each light without a label.', 'The nose shadow, chin shadow and sockets agree with each other.'],
    wrong: [['Shadows from two lights at once', `<p>The nose says left, the chin says right. Check every cast shadow against the nose before you fill it.</p>`], ['Six different heads', `<p>Draw one outline, then trace or copy it six times. The outline isn’t what you’re practising here.</p>`]],
    page: 'Six heads, two rows of three.', more: [] },
  { id: 'six-faces', name: 'Same light, six faces', n: 2, sum: 'Now keep the light and change the person.', lead: 'This is the last step before portraits. Choose six faces from the list, leave the light alone, and see how age, weight and bone change the shadow.',
    steps: [
     ['Fix the light', `<p>Set it once, then don’t touch it. Only change the face.</p>`, ['faces', { id: 'neutral', yaw: -24, la: 68, lc: 134 }]],
     ['Look for what changed', `<p>An older man has deep sockets and a broken shadow edge. A child has a big forehead, a small face and hardly a hard edge anywhere. Say the difference in words before you draw it.</p>`, ['faces', { id: 'old-man', yaw: -24, la: 68, lc: 134 }]],
     ['Draw the difference', `<p>Two values again. Exaggerate the one thing you noticed by about a tenth. That’s where likeness comes from.</p>`, ['faces', { id: 'child', yaw: -24, la: 68, lc: 134 }]]],
    why: `<p>With the light and the angle fixed, whatever is left is that person’s structure. That’s what you’re looking for when you paint a portrait.</p>`,
    aims: ['A friend could match each drawing to its face in the tool.', 'The light is clearly the same in all six.', 'Each head has one thing that’s its own.'],
    wrong: [['Everyone gets the same face', `<p>If the six drawings could be cousins, you’re drawing from memory. Compare each one with the neutral head before you start.</p>`], ['Age drawn as lines', `<p>Wrinkles are small planes with a light side and a dark side. Draw the shadow and leave the crease out.</p>`]],
    page: 'Three faces to a page.', more: [] }] }];
/* sits after the last lesson */
window.CHALLENGE = { id: 'fifty', c: '#0d0d0f', name: '50 heads', n: 10, sum: 'Ten pages of five, spread over as long as you like.' };
/* sources for the course as a whole, shown at the foot of the home page */
window.SOURCES = [
 ['The structure', [['Drawabox: all lessons', 'https://drawabox.com/lessons'], ['Drawabox, Lesson 0: warm-ups and how to use the course', 'https://drawabox.com/lesson/0/3'], ['Drawabox, Lesson 1: a homework page', 'https://drawabox.com/lesson/1/4']]],
 ['The site', [['MakeHuman: the head shapes, CC0', 'http://www.makehumancommunity.org'], ['three.js: the 3D', 'https://threejs.org'], ['Open Sans: the typeface', 'https://fonts.google.com/specimen/Open+Sans']]]];
