// Everything the game says in words: customers, emails, and the clues that replace a tutorial.

export const NAMES = `Aisha Abel Adaeze Agnes Ahmad Aiko Alejandro Amara Amir Ana Anders Anika Arjun Astrid Ayo Beatriz Ben Bilal Bjorn Bronwyn
Carlos Chidi Chloe Ciara Dalia Daniel Dewi Diego Dmitri Ebele Elif Emeka Enzo Esi Eun-ji Farah Fatima Felix Freya Gabriela
Goran Greta Hana Haruto Hassan Helga Hugo Ibrahim Ines Ingrid Isabel Ivan Jamal Jasper Javier Jia Jin Joao Kai Kamala
Kateryna Keira Khadija Kofi Lars Layla Leila Lena Liam Linh Lucia Maja Malik Marek Mateo Mei Mila Minh Mohini Nadia
Naveen Ngozi Nikolai Noor Nora Obinna Olga Omar Oscar Paolo Pedro Petra Pia Priya Quinn Rafael Rania Ravi Rosa Ruth
Sam Sanjay Sanna Selam Siti Sofia Stefan Tala Tara Tariq Tomas Tuan Uma Valentina Victor Wei Yara Yusuf Zanele Zoe`.split(/\s+/);

// Regulars remember how their last visit went.
export const REGULARS = {
  'Mrs Okafor': { likes: ['virus', 'dust', 'tuneup', 'hifi'], hello: 'Dear young person,', warm: 'You did such a lovely job last time. I have told my whole choir.', cold: 'I am giving you one more chance. My nephew says I should not.', bye: 'Kind regards, Mrs Okafor', joy: 'Oh, you clever thing. I shall sing about this on Sunday.', cross: 'I see. I shall have to ring my nephew.' },
  'Big Dave': { likes: ['score', 'loud', 'hot', 'tune'], hello: 'ALRIGHT MATE', warm: 'LAST ONE WAS SPOT ON. TOP WORK', cold: 'NOT BEING FUNNY BUT LAST TIME WAS ROUGH', bye: 'CHEERS, DAVE', joy: 'GET IN! LOOK AT THAT! COME HERE, YOU!', cross: 'NAH MATE. NAH.' },
  'Professor Lindqvist': { likes: ['cpu', 'ram', 'storage', 'sluggish'], hello: 'To the technician.', warm: 'Your previous work was, statistically, excellent.', cold: 'I have documented the shortcomings of your previous work. Please improve upon them.', bye: 'Prof. E. Lindqvist', joy: 'Remarkable. I have no corrections.', cross: 'I shall be writing this down.' },
  Pixelpanda: { likes: ['score', 'case', 'style', 'lights', 'shrink', 'stream'], hello: 'hiii', warm: 'chat still talks about how good my pc runs now', cold: 'so last time was kind of not it?', bye: 'ok thx, pixelpanda', joy: 'omg. OMG. clip that', cross: 'oh. ok. that is a choice' },
  'Mr Tan': { likes: ['replace', 'diagnose', 'storage', 'nocable', 'archive'], hello: 'Hello.', warm: 'Last time was good. No complaints.', cold: 'Last time was not good.', bye: 'Tan.', joy: 'Good.', cross: 'Not good.' },
  'Aunt Marisol': { likes: ['dust', 'case', 'virus', 'rescue', 'gauge'], hello: 'Hola, my dear!', warm: 'Everyone at dinner asked who fixed it. I said, a genius.', cold: 'I am not angry. I am only disappointed.', bye: 'Kisses, Marisol', joy: 'Ay, precious! You are too thin. I will bring food.', cross: 'It is fine. No, no. It is fine.' },
  Vesper: { likes: ['double', 'diagnose', 'hot', 'mend', 'complaint'], hello: 'It is happening again.', warm: 'You silenced it last time. I was grateful.', cold: 'Last time, you did not listen to it.', bye: 'V.', joy: 'It is quiet now. Do you hear that? No. Exactly.', cross: 'It is still in there. I can tell.' },
  'Coach Bruno': { likes: ['ram', 'cpu', 'build'], hello: "Let's go, champ!", warm: 'You brought the A game last time!', cold: 'We lost that last one. Shake it off. Do better.', bye: 'Hustle, Coach Bruno', joy: 'THAT is what I am talking about! Bring it in!', cross: 'Walk it off. Both of us. Walk it off.' },
};

// Several ways to say the same thing. Words in {braces} are filled in by the job.
export const EMAILS = {
  virus: [
    ['Pop-ups everywhere', 'Every time I open anything, I win another free cruise. Please get rid of whatever this is.'],
    ['My mouse has opinions', 'The pointer moves by itself and opens adverts for hats. I do not even like hats.'],
    ['I clicked the thing', 'It said my PC was slow and offered to fix it for free. It is much slower now.'],
    ['Homepage changed itself', 'My browser speaks a language I do not, and it wants my card number.'],
  ],
  dust: [
    ['Sounds like a hairdryer', 'It has lived under my bed for three years. Could you give the inside a proper clean?'],
    ['Three cats, one PC', 'I looked through the vent and something looked back. Please clean it out.'],
    ['Workshop PC', 'It sits next to my table saw. I think it is mostly sawdust by now.'],
  ],
  tuneup: [
    ['Make it like new', 'It is slow, filthy and full of things I never installed. Give it the full treatment, please.'],
    ['Selling it to my brother', 'He will complain about everything, so I want it clean inside and out. Software too.'],
  ],
  ram: [
    ['Too many tabs', 'It crawls with a few programs open. I have {now} GB of memory. Please take it to at least {goal} GB.'],
    ['Photo editor keeps freezing', 'The help page says I need {goal} GB of memory. I have {now}. Can you sort it out?'],
    ['Slideshow mode', 'Switching windows takes so long I make tea. I was told {goal} GB of memory would cure it.'],
  ],
  storage: [
    ['Out of space again', 'I deleted every photo I could live without. Please swap the main drive for one of at least {goal}. I have a backup, so nothing needs copying.'],
    ['One game ate my drive', 'It wants another update and there is nothing left to delete. I would like a main drive of {goal} or more.'],
    ['Wedding videos', 'I film weddings and I have run out of room for the crying. A main drive of at least {goal}, please. Everything is backed up.'],
  ],
  replace: [
    ['Dead {part}', 'A friend tested it and says the {part} has died. It was a {name}. The same or something better, please.'],
    ['There was a smell', 'It was the {part}, a {name}. It is not coming back. Please fit another, no weaker than the old one.'],
  ],
  hot: [
    ['I can fry an egg on it', 'My legs are sweating from the thing under my desk. Can you get the processor to {goal} °C or lower when it is working hard?'],
    ['Slows down after ten minutes', 'It starts fast and then wades through glue. A forum told me to ask for {goal} °C or less.'],
    ['Attic office', 'It is warm up here before I even switch it on. I need the processor at {goal} °C or below.'],
  ],
  loud: [
    ['Neighbours have noticed', 'It sounds like a drone landing. I would like it at {goal} dB or quieter.'],
    ['Recording a podcast', 'Listeners asked who is vacuuming. It must be {goal} dB or less.'],
    ['Sleeping baby', 'The baby sleeps in the same room as my PC. For now. {goal} dB at most, please.'],
  ],
  cpu: [
    ['The program says no', 'My work software wants a processor with a speed of {goal} or more. Mine is a {name}. Do whatever you have to do.'],
    ['Spreadsheet of doom', 'It has forty thousand rows and it takes an hour. I need a processor rated {goal} or better.'],
  ],
  case: [
    ['It is ugly', 'The insides are fine. The outside looks like a filing cabinet. Please move everything into a case with at least {goal} for looks.'],
    ['It is on camera now', 'People can see my PC behind me in calls. It needs a new home. {goal} for looks or better, same insides.'],
  ],
  score: [
    ['I need more frames', 'It scores about {now} in FrameMark. My rival has {goal}. Get me there and I will never mention it again. (I will.)'],
    ['Tournament next week', 'The organisers want {goal} in FrameMark. I get {now} on a good day.'],
  ],
  build: [
    ['Build me a PC', 'I want a brand new PC, built by you. Pick whatever you like, as long as it does what I need.'],
    ['First ever PC', 'I have saved since spring. I do not know what any of the parts are called. I trust you.'],
    ['Starting a studio', 'I need a machine that will not embarrass me in front of clients.'],
  ],
  nocable: [
    ['No socket in the attic', 'My new room has everything except a hole in the wall for the network. Could it do without the cable? They tell me I need {goal}.'],
    ['Somebody will trip', 'The network cable runs down the stairs and across the cat. I want it gone, and I still want my internet. {goal} or better, please.'],
    ['Moving to the shed', 'The PC is going to the bottom of the garden, and a cable will not reach. {goal} should be plenty.'],
  ],
  archive: [
    ['Every photo since 1998', 'I throw nothing away. I need a big drive next to the one I have, {goal} or more. It may be slow. So am I.'],
    ['The choir archive', 'Forty years of concerts, and some of them are good. Please add a big drive for them, at least {goal}.'],
    ['My films are homeless', 'The quick drive is for working and should stay as it is. I want a second, big one for my films. {goal} at least.'],
  ],
  sluggish: [
    ['The kettle wins', 'I press the button, I make tea, I drink the tea, and then it is ready. They tell me I need a main drive that reads {goal}. I have a backup.'],
    ['Loading', 'I have read every tip on the loading screen. All nine. I want a main drive that reads {goal}. Everything is backed up.'],
    ['Big files, slow mornings', 'Opening one project takes until ten. Something that reads {goal} would give me my mornings back. The files are safe elsewhere.'],
  ],
  'gauge-temp': [['I worry about it', 'I would sleep better if I could see how warm it is. Could you put a little screen inside that tells me?']],
  'gauge-cat': [['The landlord said no pets', 'So I would like a cat inside my computer. On a little screen, I mean. Please do not make me explain it to anyone else.']],
  'gauge-fire': [['No chimney', 'I have always wanted a fireplace, and I live on the ninth floor. Is there a small screen that could burn quietly inside my PC?']],
  'gauge-sea': [['A window', 'My office has no window. If the PC had a small screen inside, with the sea on it, that would help more than you think.']],
  'no-space': [
    ['My films are gone', 'It starts as if nothing had happened, and all of my films have left. The big drive was there yesterday.'],
    ['Half of it is missing', 'My letters are here and my music is not. It all used to be in one computer.'],
    ['Where did the photos go', 'Twenty years of photos on the big drive, and today there is no big drive. Please tell me it is only sulking.'],
  ],
  hifi: [
    ['There is a hiss', 'It was always there. Now I cannot stop hearing it. I would like proper sound, {goal} or better.'],
    ['New speakers, old noise', 'I bought very good speakers, and now I hear exactly how bad the PC is. The man in the shop said {goal}.'],
    ['Granny sings', 'We are putting her songs on the computer before she forgets the words. It has to sound right. {goal} at least.'],
  ],
  stream: [
    ['I want to be live', 'My friends say people would watch me play. I need something that records the screen at {goal}. I already bought the chair.'],
    ['Lessons for everybody', 'I teach piano, and half of my pupils have moved away. Please make it record in {goal}, so they can see my hands.'],
    ['Old tapes', 'I have forty years of family films and one machine that still plays them. It has to record in {goal} while it still can.'],
  ],
  'no-wifi': [
    ['No internet', 'Everything works except the internet. I have shouted at it and I have asked it nicely.'],
    ['Off the map', 'It starts, it hums, it knows nobody. Everyone else in the house is online.'],
    ['It was fine on Tuesday', 'And on Wednesday it was not. I changed nothing. My cousin was here, but he is good with computers.'],
    ['Lonely computer', 'It used to have no wires and plenty of internet. Now it only has no wires.'],
  ],
  'no-sound': [
    ['Silent films', 'Every film is a silent film now. Some of them are better for it. Please fix it anyway.'],
    ['I have gone deaf, or it has', 'I had my ears checked. They are fine. So it must be the other thing.'],
    ['The sound is wrong', 'It is not right. I cannot describe it, and I tried, and my wife asked me to stop. Everything else works.'],
    ['After we tidied up', 'We cleaned behind the desk for the first time in years. The PC came out of it without its voice.'],
  ],
  broadcast: [
    ['The full studio', 'I am leaving my job to do this properly. A new PC that records in {capture}, with sound of {sound}, and no network cable, because the studio is a caravan.'],
    ['Radio with pictures', 'The town radio wants to be seen as well as heard. We need sound of {sound}, recording in {capture}, and wireless, all in one new PC. The last shop said it would not fit.'],
  ],
  double: [
    ['It got worse', 'I tried to fix it myself with a video. Now it is broken in a new way as well. Please do not laugh.'],
    ['Fell down the stairs', 'Only the last few steps. It has not been right since.'],
    ['Lightning', 'There was a storm. There was a bang. I would like my PC back.'],
  ],
  style: [
    ['Make it {theme}', 'The PC is fine. It is just so ugly. I want {words}. And {wish}, please. Change what you need to, but keep it as fast as it is.'],
    ['It is for my new room', 'I painted the whole room to match. The PC has to be {words}. I would love {wish} too.'],
    ['My stream needs a backdrop', 'Picture {words}. That is what I want behind me. Oh, and {wish}.'],
  ],
  showpiece: [
    ['A PC that stops people talking', 'Build me something from nothing: {words}. With {wish}. I want visitors to walk past the television to look at it.'],
    ['The {theme} build', 'I drew it on a napkin and lost the napkin. It was {words}. It had {wish}. It also needs to be a good PC.'],
  ],
  'lights-odd': [['One of them will not listen', 'All my lights do one thing and one strip does another. It is like a choir with one drunk.']],
  'lights-half': [['Half a rainbow', 'The rainbow runs along and stops in the middle, as if it hit a wall.']],
  'lights-plug': [['A strip went dark', 'I moved my desk, and one light strip has not come back on.']],
  liquid: [
    ['No more fans on fans', 'I want one of those coolers with the tubes. My {name} looks like a filing cabinet.'],
    ['Water. In a computer. On purpose.', 'My flatmate has liquid cooling and will not shut up about it. Give me the same, but better.'],
  ],
  loop: [
    ['The real thing', 'Not a box with two hoses. A proper water loop, with a tank, and tubes, and coolant I can see. I know what it costs.'],
    ['An aquarium without fish', 'I want to watch it move. Build me a water loop, and please make sure it does not leak on my carpet.'],
  ],
  'loop-murky': [['Pond water', 'My loop used to be clear pink. Now something is living in it, and the PC runs hot.']],
  'loop-leak': [['There is a stain on my desk', 'It is pink and it was not there on Monday. The PC keeps switching itself off.']],
  hush: [
    ['The last thing I can hear', 'I record birds, at night, at my desk. The fan on the processor is the last thing I can still hear. Take it away. The case may keep a slow one. {temp} °C or cooler, please.'],
    ['A monk asked me to write', 'We copy old books here, and we do not speak before noon. The PC does. Can its processor live without a fan? It should stay at {temp} °C or cooler.'],
  ],
  'loop-air': [['My PC is thirsty', 'It gurgles like a bath. I have looked everywhere for a puddle and there is none, but the tank used to be full.']],
  'loop-pump': [['Tick, tick, tick', 'The coolant used to dance about in the tank. Now it sits there and something ticks. The PC gives up after a minute.']],
  'loop-crust': [['It looks like my kettle', 'My cousin put in a new radiator, a cheaper and lighter one. Since then everything grows a white crust, and the PC gets hot. My cousin says it is not that.']],
  plumb: [
    ['All of it under water', 'I want the processor and the graphics card on one loop. Separate parts, not a kit, because I like to say the names. It should stay at {temp} °C or cooler when I work it hard.'],
    ['The deep end', 'My friends all have a kit. I want the real one: every part chosen by you, and the graphics card on the same water. Keep it at {temp} °C or cooler, please.'],
  ],
  'plumb-hard': [
    ['Pipes like an old submarine', 'Processor and graphics card on one loop, with hard tube. Straight lines and proper corners. I will pay for good bends, and I will look at every one. {temp} °C or cooler, please.'],
    ['For the front window', 'It goes in the window of my bar. One loop for the processor and the graphics card, in hard clear tube, bent as if a machine had done it. And no more than {temp} °C.'],
  ],
  keys: [
    ['I want to hear it', 'I have listened to four hours of people typing, and now mine sounds wrong. I want one that sounds {sound}, with {feel}. {size}.{colour}'],
    ['A keyboard, but a proper one', 'I write all day. Build me one that sounds {sound}. Under my fingers I want {feel}. {size}.{colour}'],
    ['My flatmate has opinions about my typing', 'So I need a new one: {sound}, with {feel}. {size}. And nothing in it should rattle.{colour}'],
  ],
  desk: [
    ['Everything in front of the PC', 'The PC is fine. What I touch is not. I need {list}.'],
    ['First day at the new job', 'They gave me a desk with nothing on it. Please find me {list}.'],
    ['A present', 'It is for somebody who has everything except {list}.'],
  ],
  cores: [
    ['It takes all night', 'I make films, and the PC needs a whole night for one minute. The {name} is flat out. I need at least {goal} cores.'],
    ['One hundred things at once', 'My {name} was fine until I started doing this for a living. Somebody told me to ask for {goal} cores, so I am asking.'],
  ],
  render: [
    ['It does not fit in the card', 'I build houses that do not exist yet, and they no longer fit in the memory of my {name}. I need a card for work, with {goal} GB or more. I do not care how it plays games.'],
    ['Two hours for one picture', 'I draw things for films. My {name} is lovely for games and hopeless for this. Please give me a workstation card with at least {goal} GB.'],
  ],
  shrink: [
    ['It has to be smaller', 'I moved. The PC did not get the message: it is bigger than the desk. Put everything in a case that is {size}, and do not make it slower.'],
    ['On the train with it', 'I carry my PC to a friend\'s house every Friday, and my arms are getting longer. Can it be {size}? Same speed, please.'],
    ['My flatmate calls it the fridge', 'I want something {size} on the shelf next to my plants. It has to be just as fast as it is now.'],
  ],
  letters: [
    ['The screen went black', 'My {name} has died. I do not play games. I write letters, and I read the ones I get back. Please do not spend a fortune on it.'],
    ['Something burnt', 'My grandson chose the {name}. It has gone black, and he has gone to university. I only need to see what I type.'],
    ['It hums, I see nothing', 'They told me the {name} is finished. All I do is send recipes to my sister. What is the least I need?'],
  ],
  lounge: [
    ['For next to the television', 'I want a PC in the living room that nobody notices. Tiny, quiet, and no big card in it. It should still run something light when the cousins visit.'],
    ['It has to live with my records', 'There is a gap on the shelf, and it is not a wide one. Build me something small and quiet for it, without a graphics card. A little game now and then would be nice.'],
    ['My partner said no fridge', 'We agreed on a PC in the living room. We also agreed on what it must not be: large, loud, or full of cards. Can you?'],
  ],
  mend: [
    ['There was a pop', 'There was a pop, and a smell, and now nothing. It is the {part}. Please do not sell me another one. I want mine, the {name}, back on its feet.'],
    ['It was my brother\'s', 'The {part} died last night. Everybody says to throw it away. My brother chose that {name}, and I am not throwing it away.'],
    ['They do not make it like this', 'I am fond of my {name}. It smells of burnt toast now. Can the {part} be saved? Not swapped. Saved.'],
  ],
  rescue: [
    ['Eleven years of photos', 'The PC says it has no drive. The drive has eleven years of photos on it. I do not care about the PC. All right, I do, but the photos first.'],
    ['My book was on there', 'It was nearly finished. No, there is no copy. Yes, I know. Please get it back, and put it on a {name} that works.'],
    ['Do not say the word backup', 'The drive is dead and everybody keeps saying the word. I need what was on it, on a {name} that works.'],
  ],
  tune: [
    ['Faster. Same parts.', 'I am not buying anything new to play on. I want {goal} in FrameMark from what is in there, and no hotter than {temp} °C.'],
    ['My friend got {goal}', 'He has the same PC as me and he got {goal} in FrameMark. The same PC! Do whatever he did, and keep it under {temp} °C.'],
  ],
  none: [['Completely dead', 'I press the button and nothing happens at all.'], ['It has gone quiet', 'Yesterday it worked. Today it is furniture.']],
  all: [['Blinks and dies', 'The lights blink once and then it gives up. My cousin says it is haunted.']],
  cpuLight: [['Fans but no picture', 'The fans spin and nothing else happens. I need it for work.'], ['Pretending to work', 'It makes all the right noises. The screen disagrees.']],
  dram: [['Black screen', 'The fans spin but the screen stays black. It was fine yesterday.'], ['Moved house', 'It survived the van. It has not shown a picture since.']],
  vga: [['No signal', 'I can hear it start up, but the screen says no signal.'], ['Monitor is asleep', 'The PC hums away and the monitor floats a little box around.']],
  boot: [['White text', 'It turns on, then shows white text about a missing device.'], ['It forgot everything', 'It starts and then asks me where its brain went.']],
  heat: [['Switches itself off', 'It runs for a minute and then stops. The side is too hot to touch.'], ['One minute wonder', 'I get exactly long enough to type my password.']],
};

// What people say when they get their PC back, by stars.
export const REACTIONS = {
  5: ['It works! It actually works!', 'You are a magician. I am telling everybody.', 'Is this really the same PC?', 'I nearly bought a new one. I nearly bought a new one!', 'My weekend is saved.'],
  4: ['That will do nicely. Thank you.', 'Good as it was. Cheers.', 'Lovely. I will be back when I break it again.'],
  3: ['Well, it is done, I suppose.', 'I did expect it a bit sooner.', 'Right. Thanks. I think.'],
  1: ['I have been typing on my phone for days.', 'You know there is another shop, don\'t you?', 'I will be honest with you. I am not happy.'],
  style: ['I am going to put this in the middle of the room.', 'Can I take a photo of it? I am going to take a photo of it.', 'That is the prettiest thing I own now.'],
};

export const SELLER_NOTES = [
  'Worked last time I tried it. That was a while ago.', 'My ex left it. Take it away.', 'House clearance. No idea.', 'Probably just needs a clean.',
  'Selling because I bought a console.', 'Bit temperamental. Lovely when it feels like it.', 'Sold as seen. Please do not call me.', 'It only did the smoke thing once.',
  'Son says it is broken. Son says a lot of things.', 'Found in the office when we moved in.',
];

// Sticky notes hidden around the workshop by the old owner. They hint, and never instruct.
export const NOTES = {
  monitor: { title: 'On the monitor', text: "They'll tell you what it does. They'll never tell you what's wrong. That's the job." },
  toolwall: { title: 'By the tools', text: 'Everything in there is held by something. Nothing worth taking comes out in one go.' },
  bench: { title: 'Under the lamp', text: 'If it won\'t come out, something is sitting on it. If it won\'t go in, read the label again.' },
  shelf: { title: 'On the shelf', text: 'Dust is a blanket. Computers do not want a blanket.' },
  door: { title: 'By the door', text: 'Parts come in the night. Patience is cheaper than a courier.' },
  window: { title: 'On the window frame', text: 'Metal on metal never quite touches. There is a grey paste for that. I once forgot it. Once.' },
  poster: { title: 'Behind the poster', text: 'Two sticks beat one. But when one goes bad, they look like twins. Send them in alone and see who lies.' },
  desk: { title: 'Under the desk', text: 'Quiet, cool, cheap. I could always find them two of the three.' },
};

// Added to the notebook the first time each fault is seen.
export const SYMPTOMS = {
  none: { title: 'No life at all', text: 'Power is a river. Follow it from the wall. It has to arrive somewhere before anything wakes.' },
  all: { title: 'One flash, then nothing', text: 'The river ran and the town did not wake. Do not blame the river.' },
  cpu: { title: 'First light stays on', text: 'The thinker is silent. Perhaps it is dead. Perhaps nobody fed it: it has a cable of its own, up in the corner.' },
  dram: { title: 'Second light stays on', text: 'It woke up and could not remember. There may be two of them. Only one may be guilty.' },
  vga: { title: 'Third light stays on', text: 'It thinks, it remembers, it cannot draw. Big artists need their own supply.' },
  boot: { title: 'Fourth light stays on', text: 'All of it works, and it has nowhere to go. Look for the smallest thing on the board.' },
  heat: { title: 'Runs, then stops', text: 'It is protecting itself. Heat has to climb: chip, paste, metal, fan, out. Find the missing rung.' },
  leak: { title: 'Drops where there should be none', text: 'Water always tells you where it has been. It never tells you before. Look for the ring that turns under your finger.' },
  trip: { title: 'Dies when it works hard', text: 'It idles happily and faints when asked to run. Add up what it eats. Then look at who is cooking.' },
};

// What the scanner turns up on an infected PC: [name, where it was, when it was last opened]. How a name ends says most.
export const JUNK = [
  ['free_cruise_winner.exe', 'Downloads', 'today, 03:12'], ['holiday_photos.jpg.exe', 'Downloads', 'today, 03:14'], ['hats4less_toolbar.exe', 'Browser add-ons', 'runs all the time'], ['pc_speed_booster_FREE.exe', 'Starts with the PC', 'runs all the time'],
  ['invoice_unpaid.pdf.exe', 'Email attachments', 'yesterday, 23:58'], ['definitely_not_a_virus.exe', 'Downloads', 'today, 04:01'], ['screensaver_kittens.scr', 'Downloads', 'runs all the time'], ['your_parcel_is_waiting.js', 'Email attachments', 'yesterday, 22:40'],
  ['winner_winner.bat', 'Temporary files', 'today, 03:13'], ['mouse_helper.exe', 'Starts with the PC', 'runs all the time'], ['homepage_fixer.exe', 'Browser add-ons', 'runs all the time'], ['read_me_urgent.txt.vbs', 'Desktop', 'yesterday, 23:59'],
];
export const OWN = [
  ['virus_essay_final_v3.docx', 'Documents', 'last week'], ['DO_NOT_OPEN.docx', 'Desktop', 'on Sunday, after the birthday'], ['weird_noise.mp3', 'Music', 'last month'], ['wedding_speech.docx', 'Documents', 'on Friday'],
  ['crack_in_the_wall.jpg', 'Pictures', 'on Tuesday'], ['bomb_recipe_chilli.txt', 'Documents', 'last week'], ['secret_santa.xlsx', 'Documents', 'in December'], ['grandad_1974.jpg', 'Pictures', 'yesterday'],
  ['tax_nightmare.pdf', 'Documents', 'in April'], ['killer_bassline.wav', 'Music', 'on Saturday'], ['trojan_horse_school_play.jpg', 'Pictures', 'in spring'], ['passwords_i_forgot.txt', 'Desktop', 'on Monday'],
];

// What people keep on their desktop. Regulars have their own.
export const DESKTOP = ['New folder', 'New folder (2)', 'cat.jpg', 'cat again.jpg', 'Taxes', 'sort this out', 'CV 2019', 'Recipes', 'Game saves', 'Untitled 7', 'holiday', 'Old PC stuff', 'budget', 'shopping list', 'Novel (chapter 1)', 'Band demos', 'garden plan', 'Mum', 'do later', 'Do later (old)', 'Fonts', 'screenshot 418'];
export const DESKTOPS = {
  'Mrs Okafor': { wall: ['#7a3f7a', '#e0a84f'], files: ['Choir rota', 'Hymns', 'HOW TO PRINT', 'My nephew', 'Funeral cakes'] }, 'Big Dave': { wall: ['#a82f2f', '#1f1f1f'], files: ['LADS', 'FANTASY LEAGUE', 'BBQ', 'VAN', 'PASSWORD IS DAVE'] },
  'Professor Lindqvist': { wall: ['#33473a', '#c9c4b6'], files: ['Corrections', 'Corrections to corrections', 'Lecture 114', 'Complaints (sent)', 'Moss'] }, Pixelpanda: { wall: ['#ff7ac2', '#5b4bd6'], files: ['clips', 'CLIPS real', 'overlay v9', 'emotes', 'taxes lol'] },
  'Mr Tan': { wall: ['#dcdcd6', '#b9bdbb'], files: ['Files'] }, 'Aunt Marisol': { wall: ['#e2683c', '#ffc83d'], files: ['Nietos', 'Recetas', 'Sobrina wedding', 'Sobrina wedding 2', 'Fotos fotos fotos'] },
  Vesper: { wall: ['#0c0b10', '#2a2140'], files: ['it', 'recordings', 'recordings (listening)', '3:33'] }, 'Coach Bruno': { wall: ['#2f7a4a', '#f4f1ea'], files: ['PLAYBOOK', 'Whistle sounds', 'Halftime speech', 'Knees', 'Champions 2011'] },
  'R.': { wall: ['#8a7a5c', '#d8cbb0'], files: ['First one', 'Notes', 'Notes (lost)', 'For whoever is next'] },
};
export const ADVERTS = [['YOU WON!', 'A free cruise. Again. Click before midnight.', 'CLAIM CRUISE'], ['HATS. HATS. HATS.', '90% off every hat. You looked at a hat once.', 'MORE HATS'], ['Your PC is SLOW', 'We made it slow. We can make it fast.', 'FIX MY PC'], ['Hot spanners in your area', 'They want to meet your bolts.', 'SHOW ME'], ['WARNING', 'Your mouse has expired. Renew it today.', 'RENEW MOUSE']];

// Mail that is not a job. Nobody needs to read any of it.
export const SPAM = [
  ['Royal Office of Funds', 'YOUR INHERITANCE OF 40 MILLION', 'Dear Beloved, I am a prince and also a lawyer. Kindly send one graphics card so I can release your money.'],
  ['Hats 4 Less', 'We miss you', 'You have never bought a hat from us. It is not too late. It is nearly too late.'],
  ['Synergy Dave', 'Quick question', 'Have you ever thought about scaling your repair journey? I have a course. The course is about selling courses.'],
  ['Cable Appreciation Society', 'Newsletter no. 214', 'This month: braided or plain? The debate that split the committee. Also, we need a new committee.'],
  ['Definitely Your Bank', 'Verify you\'re account', 'We noticed you have a account. Please reply with all your numbers, any order is fine.'],
  ['Thermal Paste Monthly', 'Pea, line, or cross?', 'Our readers have written in. Please stop writing in.'],
  ['Lost Property', 'Is this your screw?', 'Found one small screw. If you built a PC and had one left over, it is probably yours. You may want to check.'],
  ['The Kettle Museum', 'Half-price Tuesdays', 'See over eleven kettles. Some are hot.'],
];
export const THANKS = [['Thank you!', 'Still working. I check every morning, just to enjoy it.'], ['Quick note', 'My brother asked who fixed my PC. I said I would only tell him for ten dollars.'], ['You did it', 'I have not called it a rude name once this week.'], ['It is so quiet', 'I can hear my fridge now. Do you fix fridges?']];
// Dice that always fall the same way for the same name, so everybody keeps their face and their desktop.
export function dice(name) { let h = 2166136261; for (const c of name) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return () => { h = (Math.imul(h ^ (h >>> 15), 2246822519) + 3266489917) >>> 0; return ((h ^ (h >>> 13)) >>> 0) / 2 ** 32; }; }
