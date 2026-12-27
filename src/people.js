// Everything the game says in words: customers, emails, and the clues that replace a tutorial.

export const NAMES = `Aisha Abel Adaeze Agnes Ahmad Aiko Alejandro Amara Amir Ana Anders Anika Arjun Astrid Ayo Beatriz Ben Bilal Bjorn Bronwyn
Carlos Chidi Chloe Ciara Dalia Daniel Dewi Diego Dmitri Ebele Elif Emeka Enzo Esi Eun-ji Farah Fatima Felix Freya Gabriela
Goran Greta Hana Haruto Hassan Helga Hugo Ibrahim Ines Ingrid Isabel Ivan Jamal Jasper Javier Jia Jin Joao Kai Kamala
Kateryna Keira Khadija Kofi Lars Layla Leila Lena Liam Linh Lucia Maja Malik Marek Mateo Mei Mila Minh Mohini Nadia
Naveen Ngozi Nikolai Noor Nora Obinna Olga Omar Oscar Paolo Pedro Petra Pia Priya Quinn Rafael Rania Ravi Rosa Ruth
Sam Sanjay Sanna Selam Siti Sofia Stefan Tala Tara Tariq Tomas Tuan Uma Valentina Victor Wei Yara Yusuf Zanele Zoe`.split(/\s+/);

// Regulars remember how their last visit went. With several lines, a different one is used each time. `rush` is for those whose jobs can be urgent.
export const REGULARS = {
  'Mrs Okafor': { likes: ['virus', 'dust', 'tuneup', 'hifi'], bye: 'Kind regards, Mrs Okafor',
    hello: ["Dear young person,", "Hello dear, it's Mrs Okafor from the church."],
    warm: ["You did such a lovely job last time. I have told my whole choir.", "It's run beautifully since you had it, and half the choir wants your number."],
    cold: ["I'm giving you one more chance. My nephew says I shouldn't.", "My nephew wanted me to go to the big shop this time, but that's two buses."],
    joy: ["Oh, you clever thing. I shall sing about this on Sunday.", "Oh, that's lovely. Wait till I tell Grace.", "I've had you put in the parish newsletter, I hope you don't mind."],
    fine: ["That will do very well, dear, thank you.", "It's not quite how I had it, but it goes, and I'm grateful."],
    cross: ["I see. I shall have to ring my nephew.", "I'm sure you did your best, dear, but I had hoped for better."],
    rush: "I'm sorry to be a nuisance but I need it back by {by} today. I'll pay whatever the extra is.",
    thanks: [["Your jar", "There's a jar of chin chin with your name on it at the church hall, ask for Grace. The computer is behaving very well."]] },
  'Big Dave': { likes: ['score', 'loud', 'hot', 'tune'], bye: 'CHEERS, DAVE',
    hello: ["ALRIGHT MATE.", "NOW THEN.", "DAVE HERE."],
    warm: ["LAST ONE WAS SPOT ON. TOP WORK.", "TOLD ALL THE LADS ABOUT YOU, KEV MIGHT RING."],
    cold: ["NOT BEING FUNNY BUT LAST TIME WAS ROUGH.", "GIVING YOU ANOTHER GO. SHAZ SAID DONT BOTHER."],
    joy: ["GET IN! LOOK AT THAT! COME HERE, YOU!", "ABSOLUTE LEGEND. SENDING KEV A PHOTO NOW", "MATE. UNREAL"],
    fine: ["YEAH NOT BAD THAT", "DECENT. CHEERS PAL"],
    cross: ["NAH MATE. NAH.", "SHAZ SAID THIS WOULD HAPPEN"],
    thanks: [["CAPS LOCK", "ITS STUCK BEFORE YOU ASK AND IM NOT BUYING A NEW KEYBOARD. PC IS BRILLIANT THO"], ["OWE YOU A PINT", "RUNNING LOVELY. IF YOUR EVER IN THE ANCHOR ON A FRIDAY ILL GET YOU ONE"]] },
  'Professor Lindqvist': { likes: ['cpu', 'ram', 'storage', 'sluggish'], bye: 'Prof. E. Lindqvist',
    hello: ["To the technician.", "Good day."],
    warm: ["Your previous work was, statistically, excellent.", "I have had no cause to complain since your last repair, which I intend as praise."],
    cold: ["I have documented the shortcomings of your previous work. Please improve upon them.", "I return with reservations, chiefly because the university workshop is closed until further notice."],
    joy: ["Remarkable. I have no corrections.", "I looked for an error for some time and did not find one."],
    fine: ["Satisfactory. I have one or two remarks, which I shall send separately.", "Adequate, and in places better than adequate."],
    cross: ["I shall be writing this down.", "This falls short of what was agreed, and I have kept the letter in which it was agreed."],
    thanks: [["No reply necessary", "The machine continues to function. I mention it because I suspect people only write to you when something does not."]] },
  Pixelpanda: { likes: ['score', 'case', 'style', 'lights', 'shrink', 'stream'], bye: 'ok thx, pixelpanda',
    hello: ["hiii!!", "heyy its me."],
    warm: ["chat still talks about how good my pc runs now.", "last time was so good btw, i clipped it."],
    cold: ["so last time was kind of not it?", "giving this another go even tho last time was not great."],
    joy: ["omg. OMG. clip that", "screaming. its so good", "ok im actually going to cry a bit"],
    fine: ["ooh ok nice. ty", "its good!! like not perfect but good"],
    cross: ["oh. ok. that's a choice", "um. chat is being really mean about this so i wont read it out"],
    thanks: [["you got a shoutout", "said your shop name on stream and like 40 people asked where it is. sorry if its busy now. or youre welcome??"]] },
  'Mr Tan': { likes: ['replace', 'diagnose', 'storage', 'nocable', 'archive'], bye: 'Tan.',
    hello: ["Hello."],
    warm: ["Last time was good. No complaints.", "PC from last time still works. So I come back."],
    cold: ["Last time was not good.", "Last time, not good. Try again."],
    joy: ["Good.", "Very good.", "OK. Like this it should be."],
    fine: ["OK.", "It works. Fine."],
    cross: ["Not good.", "I paid for better."],
    rush: "Need it by {by} today. I pay extra.",
    thanks: [["PC", "Still OK."]] },
  'Aunt Marisol': { likes: ['dust', 'case', 'virus', 'rescue', 'gauge'], bye: 'Kisses, Marisol',
    hello: ["Hola, my dear!", "Hola corazón, it's Marisol!"],
    warm: ["Everyone at dinner asked who fixed it. I said, a genius.", "My sister still talks about you, and she's never even met you."],
    cold: ["I'm not angry. I'm only disappointed.", "Last time, well. We don't talk about last time."],
    joy: ["Ay, precious! You're too thin. I'll bring food.", "Ay, qué maravilla. I'm telling everyone, I've already started.", "Come here, let me look at you. So clever!"],
    fine: ["Very nice, thank you my love. It's nearly how I wanted it.", "Good, good. Next time you stay for coffee."],
    cross: ["It's fine. No, no. It's fine.", "I told my sister it went well. I don't like lying to my sister."],
    rush: "I need it by {by} today, there are people coming. I'll pay more, of course I'll pay more.",
    thanks: [["Are you eating?", "The computer is perfect, I'm asking about you. There are empanadas in my freezer with your name on. Lucía wrote it, so it's spelled wrong."]] },
  Vesper: { likes: ['double', 'diagnose', 'hot', 'mend', 'complaint'], bye: 'V.',
    hello: ["It's happening again.", "Vesper, from the top floor.", "I'd hoped I wouldn't need you again."],
    warm: ["You silenced it last time. I was grateful.", "It was quiet for a good while after you had it."],
    cold: ["Last time, you didn't listen to it.", "It came back the same night, last time."],
    joy: ["It's quiet now. Do you hear that? No. Exactly.", "I might sleep tonight. Thank you."],
    fine: ["It's better. I'll let you know if it changes.", "Mostly quiet. Thank you."],
    cross: ["It's still in there. I can tell.", "I'll sit up with it tonight and see, but I don't think you got it."],
    rush: "I'd like it back by {by} today, so it's in its place before dark. I'll pay extra for that.",
    thanks: [["Last night", "I sat up until four and it didn't do anything. I had my notebook ready and everything. I thought you'd want to know."]] },
  'Coach Bruno': { likes: ['ram', 'cpu', 'build'], bye: 'Hustle, Coach Bruno',
    hello: ["Let's go, champ!", "Champ! Bruno here."],
    warm: ["You brought the A game last time!", "Last one was textbook, I told the under-twelves about it."],
    cold: ["We lost that last one. Shake it off. Do better.", "Last time wasn't your best game and you know it."],
    joy: ["THAT is what I'm talking about! Bring it in!", "Player of the match. No contest!"],
    fine: ["A solid win. Not pretty, but we take the points!", "Good shift, champ. Little bit more next time."],
    cross: ["Walk it off. Both of us. Walk it off.", "That's not the result we trained for."],
    thanks: [["Signed ball", "The kids signed a ball for you. Well, four of them did. Come by on a Saturday and get it, and bring boots, we're always one short."]] },
};

// What each regular writes about, in their own way. The names of the letters are the same as in EMAILS, which is used for whatever is missing here.
export const LETTERS = {
  'Mrs Okafor': {
    virus: [
      ["The cruise people", "There's a box that comes up about a cruise, and I closed it, and then two more came, and now I can't see my hymn sheets behind them. I did press yes once because I thought it would make it stop."],
      ["Is this you?", "A man on the screen says he's from the computer and I must ring him, so I rang him. My nephew took the phone off me. He says nothing was paid but something was put on there, and would you take it off please."],
      ["It keeps going to hats", "When I look for anything it takes me to a page about hats, even when I type the name of the church. I've been writing everything out by hand since Sunday and Grace can't read my sevens."],
    ],
    dust: [
      ["A little clean", "I was dusting behind the desk and the cloth came back black from the little holes, so I can only think what it's like further in. I didn't want to open it myself. Would you give the inside a proper clean?"],
      ["From the vestry", "This one has stood on the vestry floor for I think six years, next to the heater, and nobody ever cleaned it because everybody thought somebody else had. There's dust hanging out of the back. Nothing else is wrong with it that I know of."],
      ["Mr Adeyemi's sneezing", "Mr Adeyemi in the basses sits beside my computer when we do the programmes, and he sneezes, and he says it's the computer and not my carpet. If you could get the dust out of it then we'll know."],
    ],
    tuneup: [
      ["Passing it on", "My nephew bought me a newer one and this is going to Blessing, who's fourteen and has her exams. It's full of dust and there are things on it I never put there. I'd be ashamed to hand it over like this. Could you do the inside and the programs as well?"],
      ["I've let it go", "It's slow, it's dirty, and it shows me adverts for a casino. I've let it go, I know I have, what with the concert. Please do whatever it needs, inside and out."],
    ],
    hifi: [
      ["The Easter recording", "We recorded the Easter concert, and when I play it on my computer there's a hiss all the way through, like a gas ring. The young man who recorded it says it isn't on his copy so it must be my end. He wrote down what I should ask for. It's {goal}, or better than that."],
      ["Choosing for the CD", "I'm choosing which songs go on the CD and I can't tell the altos from the noise the computer makes. Grace says hers is fine, she has a sound card, it says {goal} on the box. Please may I have that or better."],
    ],
  },
  'Big Dave': {
    score: [
      ["KEV", "KEV GOT {goal} ON THAT FRAMEMARK AND HE WONT SHUT UP ABOUT IT. IM ON {now}. I NEED TO AT LEAST MATCH HIM BEFORE HES NEXT ROUND MINE. WHATEVER IT TAKES"],
      ["GAME WONT RUN RIGHT", "GOT THE NEW RALLY GAME AND ITS LIKE LOOKING AT PHOTOS OF A RALLY. BOX SAYS {goal} FRAMEMARK, MINE DOES {now}. ALREADY TURNED EVERYTHING DOWN TO LOW AND THE TREES HAVE GONE SQUARE"],
    ],
    loud: [
      ["NOISE", "SHAZ CAN HEAR IT FROM UPSTAIRS WITH THE DOOR SHUT. SHE SAYS ITS ME OR THE COMPUTER. HER SISTERS ONE IS {goal} DB SO THATS WHAT IM AFTER, {goal} OR LESS"],
      ["SOUNDS LIKE THE VAN", "FANS GO MENTAL EVERY TIME I PLAY ANYTHING. LADS CAN HEAR IT DOWN THE MIC AND THEY KEEP ASKING IF IM DRIVING. CAN YOU GET IT TO {goal} DB OR UNDER"],
      ["BABY", "BABYS IN THE NEXT ROOM NOW AND THE PC WAKES HER UP. THEN SHE WAKES SHAZ UP. {goal} DB MAX PLEASE PAL"],
    ],
    hot: [
      ["BOILING", "THING IS ROASTING. PUT MY HAND ON THE SIDE AND TOOK IT OFF AGAIN SHARPISH. KEV RECKONS THE PROCESSOR WANTS TO BE {goal} °C OR UNDER WHEN YOUR PLAYING"],
      ["SLOWS RIGHT DOWN", "FINE FOR TEN MINUTES THEN IT SLOWS RIGHT DOWN, EVERY TIME, USUALLY WHEN IM WINNING. LAD AT WORK SAYS THE PROCESSORS COOKING ITSELF AND TO ASK FOR {goal} °C OR LESS FLAT OUT"],
      ["GARAGE", "HAD TO MOVE THE PC IN THE GARAGE COS OF THE BABY. NO WINDOW IN THERE. PROCESSOR NEEDS TO STAY AT {goal} °C OR UNDER, AT THE MINUTE IT DOESNT"],
    ],
    tune: [
      ["SHAZ HAS SEEN THE BANK", "RIGHT SO NO NEW GRAPHICS CARD. CAN YOU GET {goal} FRAMEMARK OUT OF WHATS IN THERE. KEV SAYS YOU CAN TURN THEM UP. {temp} °C TOPS THOUGH, DONT WANT A FIRE"],
      ["KEVS DONE HIS", "KEVS HAD HIS PC TUNED AND HES GETTING {goal} OUT OF IT. SAME CARD AS MINE SAME PROCESSOR SAME EVERYTHING. I WANT {goal} AS WELL. KEEP IT TO {temp} °C"],
    ],
  },
  'Professor Lindqvist': {
    cpu: [
      ["Processor, inadequate", "The department has adopted new software for counting spores, and it declines to start on my {name}. The requirement, which I found on page 41 of the manual, is a processor rated {goal} or higher. I assume you will know what else must change to accommodate it, and I would prefer to be told afterwards."],
      ["A calculation", "I set a calculation running on Friday evening and it had not finished on Monday. A colleague whose processor is rated {goal} completed the same one over lunch, and has mentioned it twice. Please replace my {name} with something of at least that rating."],
      ["Re: Re: Re: {name}", "The manufacturer of the {name} maintains that it is working as intended. It is, and that is the difficulty. I require a rating of {goal}. The correspondence is available should you wish to read it."],
    ],
    ram: [
      ["Sixty-one articles", "I keep every article open until I have finished with it, and there are at present sixty-one. The machine has {now} GB of memory. My assistant says that {goal} GB would allow this to continue, and that the alternative is to close some of them."],
      ["Insufficient memory", "The program which compares my photographs of moss stops at the four-hundredth photograph, and there are nine hundred. It reports insufficient memory and recommends {goal} GB, where I have {now}. Kindly bring it up to that figure."],
      ["Lecture 114", "During Lecture 114 the machine took so long to move from one slide to the next that a student offered to describe the slide from memory. It has {now} GB. I am told that {goal} would be usual."],
    ],
    storage: [
      ["Main drive, full", "My main drive is full. I have deleted what could be deleted, which was very little, as I label things properly. Please replace it with one of at least {goal}. The contents have been copied in duplicate and need not concern you."],
      ["Eleven angles", "I photograph each specimen from eleven angles, and the department has asked me to consider fewer. I would sooner have a larger main drive: {goal}, or more if that is sensible. A complete backup exists and has been tested."],
    ],
    sluggish: [
      ["Thirty mornings", "I have timed the machine on thirty consecutive mornings, and it now takes so long to be ready that I have begun reading the newspaper, which I do not enjoy. I am advised to ask for a main drive that reads {goal} or faster. I have a backup."],
      ["Opening files", "A single series of images takes eleven minutes to open, and the processor appears to work for perhaps one of them. Please fit a main drive that reads {goal} or faster. Everything on the present one is copied elsewhere."],
    ],
  },
  Pixelpanda: {
    score: [
      ["frames pls", "so the new season dropped and its basically a slideshow in big fights. framemark says {now} and everyone in my bracket is on {goal} or higher. can you get me there? i dont mind what you swap"],
      ["lost bc of lag", "not even being dramatic, it froze and i walked off the map in front of 300 people. i have {now} in framemark. the mods did some research and they say i want {goal}, so {goal} pls"],
    ],
    case: [
      ["the case :(", "got a new camera and now you can see the pc behind me and someone in chat asked if it was a bin. same insides is fine, it just needs to go in something nicer. {goal} for looks or up"],
      ["room makeover", "painted the wall, got the shelves up, got a plant that isnt dead yet, and then theres the pc. can everything move into a prettier case? thinking {goal} for looks minimum"],
      ["chair people", "a chair company wants to film my setup!!! but they asked if the pc could maybe not be in the shot. so can you put it in a case thats at least {goal} for looks, so it can"],
    ],
    style: [
      ["{theme} build??", "ok so i made a moodboard and basically its {words}. and i really want {wish} in there. it runs fine so pls dont make it slower, its just how it looks"],
      ["chat voted", "we hit the sub goal so chat got to pick what the pc looks like and they picked {theme}. so like, {words}. and then {wish} because i want that and its my pc. it has to stay as fast as it is now tho"],
    ],
    'lights-odd': [["one strip is doing its own thing", "all my lights change together except this one strip thats just doing whatever it wants. ive restarted it like 5 times. on camera its all you can see"]],
    'lights-half': [["rainbow stops halfway", "the rainbow goes along and then just stops?? it was ok before i think. i didnt touch anything (i moved it a bit)"]],
    'lights-plug': [["one of the strips died", "one light strip is just off. the others are fine. i did take the side off to show chat the inside and it was on before that so. yeah"]],
    shrink: [
      ["moving!!", "im moving in with two friends and my new room is basically a cupboard. can the pc be {size}? everything still has to run the same or chat will notice"],
      ["taking it on the train", "theres a lan thing and you bring your own pc, and mine weighs about the same as me. could you put it in a case thats {size}? needs to be just as fast pls"],
    ],
    stream: [
      ["retro week", "im doing a retro week and i need to get the old consoles on stream, so the pc has to be able to record from them. {goal} would be perfect. rn im pointing my phone at the tv"],
      ["chat says its blurry", "apparently my stream looks like its filmed through a sock. a friend records hers in {goal} with a thing inside her pc and it looks so good. can i have that, {goal} or better"],
    ],
  },
  'Mr Tan': {
    replace: [
      ["Broken {part}", "The {part} is dead, the {name}. My brother tried it in his PC, also dead. Same one or better."],
      ["{name}", "Stopped on Tuesday. It's the {part}. I want the same or better. Not a cheaper one."],
      ["Need new {part}", "Old one is {name}. Burnt smell, black mark. Please change it. Same level or higher is OK."],
    ],
    none: [["No power", "Press the button, nothing. No light, no fan. The wall socket is fine, I tried a lamp."]],
    all: [["Light comes, then goes", "All the small lights come on one time, then off. Then nothing. Three days like this."]],
    cpuLight: [["Fan turns, no picture", "Fans OK. Screen black. I changed the screen, still black."]],
    dram: [["Black screen", "Turns on, no picture. I opened it to look and closed it again. Did not touch."]],
    vga: [["No signal", "PC is running, I can hear it. Screen says no signal. The cable to the screen is good."]],
    boot: [["White words", "It starts, then white words. Something about no device. I took a photo but the photo is blurry."]],
    heat: [["Stops after one minute", "Starts normal. One minute, off. Start again, off again. The side is hot."]],
    storage: [
      ["Drive full", "Main drive is full. Put {goal} or more. I have a backup."],
      ["Shop accounts", "Twelve years of shop accounts, no more space. I need {goal} for the main drive, can be more. Backup is done already so nothing to copy."],
    ],
    nocable: [
      ["Cable by the door", "Moved the shop counter, now the network cable goes across the door and people step on it. I want it without the cable. {goal} or faster."],
      ["Wireless", "Upstairs has no network socket. Landlord will not drill. Make it wireless please, {goal}."],
    ],
    archive: [
      ["Second drive", "Camera in my shop records all day. I need a big drive for that, {goal}. Slow is OK. Leave the first drive alone."],
      ["More space", "Add one big drive. {goal} or more. The one inside stays, it is fine."],
    ],
  },
  'Aunt Marisol': {
    dust: [
      ["From the bakery", "This is the computer from my cousin's bakery, so what you're going to find in there is mostly flour. He says it's fine. It's not fine, it coughs. Clean it for me please, and don't tell him how bad it was."],
      ["Canela", "Canela sleeps against it because it's warm, and she's a big dog with a lot of hair, and now the hair is inside. I took a photo of it for you but my granddaughter says I sent it to the dentist."],
      ["Visitors", "My sister-in-law is coming for two weeks and I'm cleaning everything, the curtains, the oven, behind the fridge. I know nobody looks inside a computer. You don't know her."],
    ],
    case: [
      ["In my living room", "It's a good computer and it's so ugly, pobrecito, and it sits right next to the wedding photos. Can you put it in something pretty? There are stars for these things, no? At least {goal}. The inside you leave, the inside is fine."],
      ["Lucía showed me", "Lucía showed me the pretty ones on her phone, and the ones I liked all had {goal} or more for looks, so I want one of those. Just the outside, mi vida. The rest has never given me any trouble."],
    ],
    virus: [
      ["I only clicked once", "It said a parcel was waiting, and I'm always waiting for a parcel, so I clicked. Now the whole screen is adverts and one of them talks. Ramón tried to help and now there are more."],
      ["It's my brother's", "This is my brother's computer. He says he didn't look at anything, and I said I didn't ask. It opens pages by itself and it's got very slow. Get rid of all of it, please, and I don't need to know what it was."],
      ["They want money", "A message says my photos will be locked if I don't pay. I can still open them, I checked every one, it took me the whole afternoon and I cried twice, they're lovely. But take that thing off before it changes its mind."],
    ],
    rescue: [
      ["The baptism", "The computer says there's no drive. There is, it has the baptism on it, and the only video of my mother dancing. Somebody told me you've got a machine that can still read them. Put everything on a {name}, one that works."],
      ["My mother's recipes", "All my mother's recipes, I typed every one with two fingers, and this morning the drive is dead. Don't ask me about copies, my son already asked me about copies. Please get them back, and put them on a {name} that works."],
    ],
    'gauge-temp': [["Like with a baby", "It sits in the sun all afternoon and I worry, like with a baby. Is there a little screen you can put inside that shows how warm it is? Then I'd just look, and I wouldn't ring you."]],
    'gauge-cat': [["For Lucía", "Lucía can't have a cat because her father sneezes. So I thought, a cat inside the computer, on one of those little screens. She's seven. She's already told her whole class so please say yes."]],
    'gauge-fire': [["A little fire", "In my mother's house there was always a fire, and here we've got a radiator. My nephew says you can put a small screen inside the computer with a fire on it. Is that true? I want that."]],
    'gauge-sea': [["The sea", "I grew up by the water and now my window looks at a car park. Can you put the sea in the computer for me, on one of those small screens inside? I don't mind which sea."]],
  },
  Vesper: {
    double: [
      ["Two of them", "I thought there was one thing wrong with it. Now I think there are two, and they take turns. I wrote down everything it did, but the notes don't agree with each other."],
      ["Since the storm", "The lights went out in the whole building on Sunday, at 3:33. Everyone else's things came back on. Whatever got into mine, I don't think it came alone."],
    ],
    none: [["It stopped", "It was humming when I went to bed, and at 3:33 it stopped. I was awake. Since then the button does nothing, no light, no sound. I've moved it away from the wall in case."]],
    all: [["Eleven times", "I press the button and all its lights come on together, once, and go out. I've done it eleven times and it's always once. I've left it alone since then, I don't think it likes it."]],
    cpuLight: [["The screen stays black", "The fans go round but the screen stays black. I sat in front of it for an hour with the lamp off, to be sure."]],
    dram: [["It was normal on Monday", "The fans start and the screen never does. On Monday it was completely normal, it played my recordings. I haven't moved it and nobody else has a key."]],
    vga: [["NO SIGNAL", "The monitor says NO SIGNAL and the words drift about. The computer is running, I can hear it, and I'm fairly sure it's doing something. It just won't show me."]],
    boot: [["A message", "It starts, and then there's white writing about a device that's missing. I copied it all out by hand. I don't know which device it means and I don't have one missing that I know of."]],
    heat: [["About a minute", "It runs for about a minute and switches itself off, I've timed it. I put my hand on the side and it was much warmer than the room. My room isn't warm."]],
    hot: [
      ["A fever", "The processor gets hot when it works and I can smell it, like a hairdryer in another room. I looked up what's normal. {goal} °C or lower, when it's busy. Please make it normal."],
      ["The heating's off", "After about ten minutes it slows down and there's heat coming out of the back. I keep the heating off, so it isn't the flat. I'd like the processor at {goal} °C or less when it's busy."],
    ],
    mend: [
      ["Don't replace it", "There was a crack, like a knuckle, and a smell, and the {part} went. I know I could get another {name}. I don't want another one, this one's been here the whole time. Can you repair it?"],
      ["The {name}", "The {part} died on Thursday at twenty to four. My neighbour says bin it. I'd rather you mended the one that's in there. I'm used to it, and I don't know where a new one's been."],
    ],
    'no-space': [
      ["My recordings", "It starts normally, but the big drive with my recordings isn't there any more, and that's six hundred nights. The small one is still there. There's nothing on the small one."],
      ["The big drive", "Yesterday there were two drives and today there's one. Nobody's been in. If you get it back, please don't open any of the files."],
    ],
    'no-wifi': [
      ["The list is empty", "Everything works apart from the internet. All the neighbours' names used to come up in a list, nine of them, and now there aren't any."],
      ["Cut off", "No internet since the early hours. My phone's fine so it isn't the line. I didn't change anything. I did hear a click."],
    ],
    'no-sound': [
      ["I can't play them back", "I record the flat at night and play it back in the morning, and since yesterday it won't play them properly. The recordings are all right, I can see the shapes. It's the computer."],
      ["The sound", "The sound's gone wrong. I won't say how, because I'd like to know if you notice it too. Everything else is as it was."],
    ],
  },
  // One of the PCs the school sends, all five from the same office.
  'Hillside School': {
    virus: [
      ["Somebody clicked something", "Somebody in Year 9 has put something on this one, and nobody in Year 9 knows anything about it."],
      ["Adverts", "This one opens adverts by itself, in the library, during silent reading. Some of them have music."],
    ],
    dust: [
      ["From the art department", "Chalk, clay, and I think glitter. It only needs a good clean."],
      ["Needs a clean", "Nobody's cleaned this one since we got it. Could you do the inside please."],
    ],
    tuneup: [
      ["Everyone uses it", "Everyone uses this one and nobody looks after it. It needs cleaning inside, and there's a lot on it that shouldn't be there."],
      ["From the staff room", "Please clean it, and get rid of whatever people have put on it. The staff are worse than the pupils."],
    ],
    ram: [
      ["Slow in lessons", "By the time this one's ready the lesson is half over. It has {now} GB of memory, please take it to {goal}."],
      ["More memory", "Geography want more memory in this one for their maps. It has {now} GB and they've asked for {goal}."],
    ],
    storage: [
      ["Full drive", "The music department has filled the main drive with recordings. {goal} or more please, they've copied everything they want to keep."],
      ["No space left", "There's no room on the main drive and coursework starts soon. {goal} or more. The files are on the school server, so you needn't copy anything."],
    ],
  },
  'Coach Bruno': {
    ram: [
      ["Weak on the bench", "I've got the match video open, the team sheet, the league table, and the whole thing just lies down on the pitch. {now} GB of memory it's got. I want {goal} in there. No excuses, from you or from it."],
      ["Prize night", "I'm cutting the highlights for prize night, eleven kids, two minutes each, and it freezes every time I get to Tyler's goal. The program says it wants {goal} GB of memory and I'm on {now}. Can you sort me out?"],
      ["{goal} GB", "My daughter says the computer's fine and I've just got too much going on at once. Story of my life! She says go from {now} GB of memory to {goal}. She's usually right so do that."],
    ],
    cpu: [
      ["Time for a substitution", "The {name} has given me everything, six good seasons, and it's done. This new video program needs a processor rated {goal} or better. Do whatever you have to do around it, just get me a starter who can go ninety minutes."],
      ["Slow off the mark", "I press export, I go and run a whole training session, I come back, it's at forty per cent. Not good enough! They tell me I need a processor of {goal} or up. The {name} can have a nice retirement."],
    ],
    build: [
      ["New signing", "I want a brand new computer, built from nothing, by you. What it has to do is on the list and the list is not up for discussion! Which parts, I don't know and I don't need to know, that's why I've got you."],
      ["For the clubhouse", "The club finally voted me the money, five to four, so this has to go right. New PC for the clubhouse, you pick the team, as long as it does everything on the list. Somebody WILL spill orange squash near it."],
      ["For my daughter", "She's off to college and she did it all herself, the grades, the forms, the lot, I only drove the car. So I'm buying her a proper PC and I want you to build it. She wrote the list, so stick to the list."],
    ],
    showpiece: [
      ["For the trophy cabinet", "We've got an empty shelf where the cup should've been and I'm putting a computer on it. New build, {words}. And {wish}! When the other coaches come in I want them looking at that and not at me."],
      ["My daughter drew it", "She drew it for me and I've lost the drawing, so don't tell her. It was {words}, with {wish}, and a proper computer underneath. Build it from scratch."],
    ],
  },
};

// What everybody else writes. Words in {braces} are filled in by the job. Each letter is by a different person, so no two should share a habit: some are
// a few words long, some wander off, some cannot spell. Never write "a {name}" for a processor, cooler or board: some names need "an". Most jobs can also walk in at the counter, so a letter has to work when it is spoken.
export const EMAILS = {
  virus: [
    ["pop ups", "getting pop ups every few seconds, even when the browser is closed. ran a free cleaner i found and i think that made it worse"],
    ["Adverts for hats", "Hats, all day. My wife uses the same computer and she gets them as well, so it isn't something I looked up. Can you clear it out?"],
    ["Browser changed by itself", "My home page is now in a language I can't read and it wants my card number before it lets me search. I haven't given it. The whole PC is slow too, maybe that's the same thing, I don't know."],
    ["I opened the attachment", "I had an email about an unpaid invoice and I opened the attachment. Yes, I know. I do the wages on this machine so I need it clean, properly clean."],
    ["My son's PC", "He's eleven. He downloaded something to get free coins in a game and now the mouse opens things on its own. He's very sorry. I've said he's paying for half of it."],
  ],
  dust: [
    ["Needs a clean", "Three years under a bed and I've never opened it. Could you clean the inside?"],
    ["Cats", "We have three cats and they all sleep behind it. I had a look in there with a torch and I'm not putting my hand in, sorry. Just a clean please, as far as I know it works fine."],
    ["workshop pc", "its next to the table saw, so its sawdust mostly, maybe some glue. blow it out for me will you"],
    ["Dust allergy", "I'm allergic to dust and I've worked out that my nose starts about ten minutes after I switch the computer on. Can you clean it out thoroughly, the fans as well?"],
  ],
  tuneup: [
    ["Full service please", "It's slow, it's dirty, and there are programs on it I never installed. I'd like the lot done, inside and software."],
    ["Selling it to my brother", "I'm selling this to my brother and he's the type who rings you about it for months. So clean the inside, clean the software, get rid of anything dodgy. I want to be able to say a shop did it."],
    ["second hand", "bought it off someone online who said it was hardly used. its full of fluff and theres loads of weird stuff running. can you sort both"],
  ],
  ram: [
    ["More memory", "I've got {now} GB and need at least {goal}. Everything crawls once a few programs are open."],
    ["photo editor keeps freezing", "it freezes on big photos, every time, and then i lose the lot. help page says {goal} GB of memory. ive got {now}. thats probably it isnt it"],
    ["Is it the memory?", "When I go from one window to another it sits there thinking. My daughter had a look and said I have {now} GB of memory and that people have {goal} these days. I'll take her word for it, so could you do that."],
    ["Upgrade for work", "I'm working from home now and I have about thirty tabs, two spreadsheets and a video call going at any time. Currently {now} GB of memory. Please upgrade to {goal} or more. I'll need a receipt."],
  ],
  storage: [
    ["Disk full", "It tells me the disk is full every time I start it. I've deleted what I can. I'd like a main drive of {goal} or more. I have a backup, so nothing needs copying over."],
    ["one game", "one game takes up nearly the whole drive and it wants another update. can you put in a {goal} main drive or bigger. all my saves are online so dont worry about copying"],
    ["Wedding videos", "I film weddings. One wedding is about 200 GB before I've even touched it and I've got nine waiting, so I'm out of room on the main drive. {goal} minimum please. It's all backed up on my own drives, just give it to me empty."],
  ],
  replace: [
    ["Dead {part}", "A friend tested everything and it's the {part}, the {name}. Same again or something better please."],
    ["{part} gone", "there was a smell and then it went off. its the {part}, the {name}. can you put another one in, at least as good as the old one"],
    ["Replacement {part}", "My {name} has died and the other shop wants two weeks to get one. If you can do me the same {part}, or one that's at least as good, I'll leave it with you."],
  ],
  hot: [
    ["Overheating", "The heat coming off this thing is ridiculous. Please get the processor to {goal} °C or lower when it's working hard."],
    ["slows down after ten mins", "starts off quick and then after ten minutes its like wading. someone on a forum said its the temperature and to get the processor to {goal} °C or less"],
    ["Attic office", "My office is in the attic, so it's warm up there to begin with, and I've had the computer slow right down on me in the middle of calls. I'd like the processor kept to {goal} °C or below. I don't know if that's a big job or a small one."],
  ],
  loud: [
    ["Noise", "I can hear it through the wall. {goal} dB or quieter please."],
    ["Podcast", "I record a podcast in the same room and there's a whoosh under everything. I tried putting a blanket over it, which I now know you shouldn't. The person who edits it for me says the PC needs to be {goal} dB or less."],
    ["Night shifts", "I work nights, and my husband uses the computer during the day, in the bedroom, because that's where the desk fits. I've asked him to stop and now I'm asking you. {goal} dB at the most."],
  ],
  cpu: [
    ["Software won't run", "The new version of our software needs a processor rated {goal} or more. Mine's the {name}. Please do whatever's needed."],
    ["spreadsheet", "40,000 rows, takes an hour to recalculate, and if i touch anything it starts again. the IT person at my sisters work says processor, {goal} or better. ive got the {name}"],
    ["Accounts package", "I do the accounts for four small companies, and since the last update the program says my {name} isn't supported. I rang them and was on hold for fifty minutes. It wants a processor rated {goal} or higher."],
  ],
  case: [
    ["New case", "Nothing wrong with the PC, I just can't stand looking at it. Same insides, different case. At least {goal} for looks."],
    ["It's on camera now", "I'm on video calls all day and the PC is right behind me. A client asked if it was a boiler. Could you move it all into a better looking case? {goal} for looks or more."],
    ["Case swap", "The shop I bought it from only had the one case left and I've regretted it ever since. I'd like {goal} for looks or better. The rest can stay as it is."],
  ],
  score: [
    ["more fps", "i get {now} in framemark and need {goal}. thats it really"],
    ["Tournament", "I'm playing in a tournament and the organisers have a minimum, {goal} in FrameMark. The best I've had is {now} and that was with the window open. They do lend you a PC but I've tried that and I'm hopeless on somebody else's."],
    ["My brother-in-law", "My brother-in-law gets {goal} in FrameMark. I get {now}. He brings it up at every birthday. Please."],
  ],
  build: [
    ["New PC", "I'd like a new PC built. What it needs to do is on the list, I don't mind which parts you use."],
    ["First ever PC", "I've been saving since spring and I've read so many guides that I understand less than when I started. So I'm leaving the parts to you. What it has to be able to do is on the list."],
    ["Studio machine", "We're opening a small design studio, two of us, and clients will be coming in. I need a machine I don't have to apologise for. The numbers on the list came from the software we use, so please stick to them."],
    ["For my grandson", "He gave me this list and I don't understand a word of it, but he says a shop would. Could you build it for me? It's for his birthday, so if a tall boy with a skateboard comes in please don't say anything."],
  ],
  nocable: [
    ["No network socket", "New flat, and there's no network socket in the room I want to use. Can you make it work without the cable? {goal} or faster."],
    ["the cable has to go", "it goes down the stairs. ive tripped, my girlfriend has tripped, the cat chews it. wireless please, {goal} or better"],
    ["Garden office", "We've had an office put at the end of the garden and the electrician didn't run a network cable out there, which he says I never asked for. So it'll have to be wireless. I'm told {goal} is what I need."],
  ],
  archive: [
    ["Photos", "Every photo since 1998 and I'm not deleting any of them. I want a second drive next to the one that's in there, {goal} or more. It doesn't have to be fast."],
    ["second drive for films", "leave the quick drive as it is. i want a big one as well, {goal} at least, just for films"],
    ["Local history society", "We've scanned the parish registers, all of them, two volunteers and a borrowed scanner, and they're now spread over eleven memory sticks. We'd like one big drive added to the society's computer, {goal} minimum. The drive it has should stay where it is."],
  ],
  sluggish: [
    ["Takes ages to start", "I press the button and go and put the kettle on, and when I get back it still isn't ready. I'm told a main drive that reads {goal} would sort it. I've got a backup."],
    ["loading screens", "everyone else is already in the game when im still on the loading screen. need a faster main drive, one that reads {goal}. everythings backed up"],
    ["Large project files", "We do architecture and the files are huge. Opening one takes me until about ten in the morning. We had somebody look at it and they said the main drive should read {goal} at least. The files are all on the office server, so you can swap it."],
  ],
  'gauge-temp': [
    ["Temperature display", "Is it possible to have a small screen inside the case that shows the temperature? I keep opening a program to check it and I'd rather just look."],
    ["worrying about it", "my last pc cooked itself so now i worry. could you put one of those little screens in that says how warm it is"],
  ],
  'gauge-cat': [["A cat", "I can't have pets in this flat. I've seen that you can get a little screen that goes inside the PC, and that it can show a cat. I'd like that. I feel a bit silly asking."]],
  'gauge-fire': [["Fireplace", "I'm on the ninth floor so there's no fireplace. A friend has a small screen inside his PC with a log fire on it, and I sat and looked at it for most of the evening. Could I have the same please?"]],
  'gauge-sea': [["No window", "The office I've been given used to be a cupboard and it has no window. I'd like one of those small screens in the PC, with the sea on it."]],
  'no-space': [
    ["Films gone", "It starts fine but all my films have gone. The big drive was there yesterday."],
    ["Half my files are missing", "My letters are here, but my music isn't, and neither are the photos. My neighbour thinks they were on a different drive in the same computer. Is that possible? Please say you can get them back."],
    ["drive not showing", "second drive has disappeared. first one is fine and it starts up normally. havent changed anything that i know of"],
  ],
  hifi: [
    ["Hiss", "There's a hiss. It was always there, but now that I've noticed it I can't stop. I'd like better sound, {goal} or more."],
    ["New speakers", "I spent more than I should have on speakers, and all they've done is show me how bad the sound from the PC is. The man who sold me them wrote {goal} on the back of the receipt and said to ask for that, or better."],
    ["Recording my gran", "We're recording my gran's songs while she still remembers them, and when I play it back on the PC there's noise behind her. I want to hear it properly. {goal} at least."],
  ],
  stream: [
    ["streaming setup", "want to start streaming and need something that records the screen at {goal}. got the mic and the chair already"],
    ["Piano lessons", "I teach piano, and half of my pupils have moved away, so now we do it by video and they need to see my hands. Somebody told me to ask for recording in {goal}."],
    ["Old family tapes", "There are about sixty tapes in my mother's loft and one machine that still plays them. I'd like to copy them on to the computer before the machine gives up. It should record in {goal}."],
  ],
  'no-wifi': [
    ["No internet", "The internet's gone. Everything else works. It's fine on my phone."],
    ["cant get online", "pc starts up normal, just wont go online. everyone else in the house is so its not the router"],
    ["It was fine on Tuesday", "It worked on Tuesday and on Wednesday it didn't. My cousin was round on Tuesday evening and he was doing something behind the computer, but he says he didn't touch it. I'm not accusing anybody."],
    ["Wireless stopped working", "We had wireless put in so we could get rid of the cable, and we did get rid of the cable, and now the wireless has stopped. Could you find out what's wrong with it?"],
  ],
  'no-sound': [
    ["Sound problem", "The sound hasn't been right since the weekend. The speakers are fine, I tried them on the television."],
    ["something up with the audio", "videos play but i cant listen to them like this. tried two pairs of headphones and its the same with both"],
    ["My ears or the computer", "I thought it was my hearing, so I went and had it tested, and it's not my hearing. The picture's good, it starts as it should, it's only the sound."],
    ["After we moved the desk", "We moved the desk to paint behind it, and I put everything back where I thought it went, and there's been something wrong with the sound since. It could well be me. I looked at it for an hour and I can't see what I did."],
  ],
  broadcast: [
    ["New PC for my studio", "I'm leaving my job in the spring to do this properly, so I need a new PC. It has to record in {capture} and have sound of {sound}. And no network cable please, because the studio is a caravan. If I've forgotten something that's because I've never done this before."],
    ["Town radio, new PC", "Hello, I help run the town radio station (volunteers, two evenings a week). We'd like to be on video as well. We've been told we need recording in {capture}, sound of {sound}, and wireless, all of it in one new PC. The last shop said it wouldn't fit. Thank you for your time."],
  ],
  double: [
    ["I tried to fix it myself", "It had one thing wrong with it and I followed a video, and now I'm fairly sure it has two. Sorry. I kept all the screws."],
    ["fell down the stairs", "only the last four or five steps. it hasnt worked since and i think its more than one thing"],
    ["Lightning", "The storm was right over us and there was a bang from the study. The router and the doorbell went as well, so I expect there's more than one thing wrong with the PC."],
  ],
  style: [
    ["It works, it's just ugly", "What I've got in mind is {words}. With {wish}, if you can. It has to stay as fast as it is."],
    ["New room", "I've redone my room and the PC doesn't go with it any more. The idea is {words}. I'd also like {wish}. Change whatever you need to, as long as it doesn't end up slower."],
    ["Like one I saw", "I saw one online that was {words}, and now I can't find the picture again. It definitely had {wish}. Can you make mine look like that without making it any slower?"],
  ],
  showpiece: [
    ["Something to look at", "I'd like a PC built from scratch for the living room, and it's mostly there to be looked at. I'm thinking {words}. And {wish}. It does also have to be a good PC, my husband made me promise to put that in."],
    ["The {theme} build", "We run a small hotel and I want this on the front desk, where people wait. It's a new build. It should be {words}, and I'd like {wish} in it. People do nothing but look around while they're waiting, so please take care over the details."],
  ],
  'lights-odd': [
    ["Lights out of sync", "All the lights do the same thing except for one strip. I've been through the settings twice."],
    ["one strip wont behave", "one light strip does its own thing and the rest match. its driving me mad"],
  ],
  'lights-half': [["Rainbow stops halfway", "I've got the rainbow on and it runs along and then stops around the middle. I don't know if that's a setting or a fault."]],
  'lights-plug': [["Light strip not working", "One of the light strips hasn't come on since I moved my desk. The rest are fine."]],
  liquid: [
    ["Liquid cooling", "I'd like to change my {name} for liquid cooling. One of the ready made ones with the tubes is fine."],
    ["water cooling??", "my flatmate got water cooling and now thats all i hear about. can you take my {name} out and put one of those in. better than his if possible but i dont know which one he has"],
  ],
  loop: [
    ["Custom water loop", "I want a proper loop. Tank, tubes, coolant I can see. Not one of the sealed ones, I've had two of those. I know roughly what it costs and I've got it put by."],
    ["A real water loop", "I've wanted one of these since I saw one at a show eight or nine years ago, with the tank, and the coolant going round. We've just had new carpet, so if you could test it very well before I get it back my wife would appreciate it."],
  ],
  'loop-murky': [["Coolant has gone cloudy", "The coolant in my loop used to be clean and now it looks like a pond. The PC runs hotter than it did. I should probably have changed it last year."]],
  'loop-leak': [["Leak", "There's a wet patch under my PC. It's coming from the water cooling. It also keeps switching itself off. I've put a towel down for now."]],
  hush: [
    ["Fan on the processor", "I record birdsong at my desk, at night with the window open, and the processor fan is on every recording. I'd like it gone altogether. A slow fan in the case I can live with. {temp} °C or cooler please."],
    ["From the monastery", "We copy old books here and keep silence until noon, and Brother Anselm has pointed out that the computer doesn't. Is it possible for the processor to have no fan at all? We've been told it should stay at {temp} °C or below."],
  ],
  'loop-air': [["Gurgling", "The water cooling gurgles. The tank used to be full and it isn't now, but I can't find a leak anywhere. I've been all round it with a torch."]],
  'loop-pump': [["ticking, then it shuts down", "coolant used to move around in the tank and now its just sitting there. something ticks. pc gives up after about a minute"]],
  'loop-crust': [["White stuff in the loop", "My cousin changed the radiator for me, for a lighter one that was a lot cheaper. Since then there's been a white crust growing on things and the PC runs hot. He says it's got nothing to do with the radiator."]],
  plumb: [
    ["One loop for both", "I'd like the processor and the graphics card on the same loop. Separate parts please, not a kit. {temp} °C or lower when it's working hard."],
    ["doing it properly this time", "had a kit, sold it. now i want a real loop, all separate parts, you pick them, graphics card on the same water as the processor. {temp} °C max when its working hard. been saving for this since last christmas"],
  ],
  'plumb-hard': [
    ["Hard tube loop", "Processor and graphics card on one loop, in hard tube. I care about the bends. If they're neat I'll pay more, and I will be looking. {temp} °C or cooler."],
    ["For my bar", "I've got a bar on the corner and I want a PC in the window. One loop for the processor and the graphics card, hard tube, nice clean bends. I was a plumber for twenty years so I'll know. No more than {temp} °C please, that window gets the sun all afternoon."],
  ],
  keys: [
    ["custom keyboard", "hi, after a keyboard build. it should sound {sound}. feel: {feel}. {size}.{colour} thanks"],
    ["A keyboard for writing", "I write all day and I've worn the letters off two keyboards. I'd like one built for me. It should sound {sound}, with {feel}. {size}.{colour} I don't know the right words for these things so I hope that makes sense."],
    ["Keyboard, because of a video", "I watched one video of somebody typing and that was my Sunday gone, and now mine sounds awful. Could you build me one that sounds {sound}? I'd like {feel}. {size}.{colour} And it mustn't rattle, the video was very firm about rattling."],
  ],
  desk: [
    ["Things for my desk", "The PC itself is fine, I just need {list}."],
    ["Starting a new job on Monday", "They've given me a desk and a chair and said the rest is up to me. So I need {list}. Nothing too fancy, it's an insurance office."],
    ["present for my dad", "its his birthday soon and he never says what he wants, so i asked him straight out and wrote down exactly what he said. he said {list}"],
  ],
  cores: [
    ["Rendering takes all night", "I edit films. One finished minute takes the whole night, and the {name} is flat out the entire time. I need {goal} cores or more."],
    ["more cores", "guy at work says the {name} hasnt got enough cores for what i do, which is run about six things at once for customers. he said {goal}. so {goal} please, or more"],
  ],
  render: [
    ["Workstation card", "I make 3D models of buildings and they no longer fit in the memory of the {name}. I need a workstation card, {goal} GB or more. It's not for games, so I don't mind how it does there."],
    ["Two hours per picture", "I paint backgrounds for animated films, and at the moment one picture takes two hours, on a {name}, which everyone tells me is a good card. Just not for this, it turns out. Could you swap it for a workstation one with at least {goal} GB?"],
  ],
  shrink: [
    ["Smaller case", "I've moved, and the PC doesn't fit on the desk or under it. Please put everything in a case that's {size}. I don't want it any slower."],
    ["too heavy", "i carry it to a friends every friday and its killing my arms. can it be {size}. same speed tho"],
    ["To go on a shelf", "My flatmate calls it the fridge. I'd like to put it on the shelf between the plants, so it needs to be {size}. I did measure the shelf but I've lost the bit of paper. It has to be as quick as it is now."],
  ],
  letters: [
    ["Screen went black", "My {name} has died, or so I've been told. I don't play games. I write letters and I look at the news. Please put in something that does that and no more, I'm on a pension."],
    ["graphics card burnt out", "grandson put a {name} in it for me and now its burnt out and hes away at university. i only need to see what im typing. cheapest thing that works please"],
    ["What's the least I need?", "They tell me the {name} is finished. All I use it for is email, my sister and I send each other recipes. I really don't want to spend a lot on this."],
  ],
  lounge: [
    ["PC for the living room", "I'm looking for a very small, quiet PC to go beside the television. No graphics card. It should manage a light game for when my nephews are here. Can you do that?"],
    ["Narrow gap", "There's a gap on the shelf with my records and I've set my heart on a PC going in it. It has to be as small as they come, and quiet, because I'll be listening to the records. No graphics card. I might play something simple on it in the winter."],
    ["We've agreed on this", "My partner and I have talked about it a lot. I can have a PC in the living room if it's tiny, if you can't hear it, and if there's no graphics card in it. I'd like it to run small games too but I haven't mentioned that at home."],
  ],
  mend: [
    ["Repair, not replace", "There was a pop and a smell and now it won't start. It's the {part}, the {name}. I'd like it repaired please. I don't want a new one."],
    ["My brother's", "The {part} died last night. My brother picked out that {name} for me, and he isn't here any more, so I'd like to keep it if there's any way at all. Everyone's told me to just buy another."],
    ["Can this be saved?", "My {name} has gone. It smells of burnt toast. I'm fond of it and the last place I asked only does new parts. Do you still mend them? The {part} itself, I mean."],
  ],
  rescue: [
    ["Eleven years of photos", "The PC says there's no drive. All our photos are on it, eleven years. The rest of it can wait but I need those. Could you put them on a {name}, one that works?"],
    ["lost my book", "the drive died and my book was on it. 300 pages. no i havent got a copy. please please get it back and put it on a {name} that works"],
    ["Dead drive", "The drive's dead, and I know I should have had a backup, you don't need to tell me. I need what was on it moved to a {name} that works. It's mostly invoices."],
  ],
  tune: [
    ["More out of the same parts", "I want {goal} in FrameMark from what's in there. No new graphics card. And no hotter than {temp} °C."],
    ["same pc, lower score", "my friend has the exact same pc and gets {goal} in framemark. i dont. he did something to it and wont tell me what. needs to stay at {temp} °C or under"],
  ],
  none: [
    ["Won't turn on", "I press the button and nothing happens. No lights, no fans."],
    ["It was working yesterday", "It was fine when I went to bed, and this morning there's nothing at all, not a light. I've tried a different socket."],
    ["dead pc", "completely dead. swapped the power lead with the one from the monitor, still dead. need it for college"],
  ],
  all: [
    ["Flashes and goes off", "The lights flash once and it goes off again. That's all it does."],
    ["One blink", "When I press the button all the little lights come on together for a second, and then it gives up. My cousin says that's good because it means there's power getting in. I'm not so sure."],
  ],
  cpuLight: [
    ["Fans but no picture", "The fans spin but the screen stays black. I need this for work, so I'd be glad if you could have a look."],
    ["sounds normal, black screen", "it sounds like it always does but theres nothing on the screen. tried it on the tv as well, same"],
  ],
  dram: [
    ["Black screen", "Fans spin, nothing on the screen. It was all right yesterday."],
    ["Hasn't worked since we moved", "It came in the van with us, on my lap in fact, and it hasn't shown a picture since. The fans go. I was so careful with it."],
  ],
  vga: [
    ["No signal", "It starts up, I can hear it, but the monitor says no signal."],
    ["monitor goes to sleep", "monitor just says no signal and goes to sleep. pc is on. tried another cable and another monitor"],
  ],
  boot: [
    ["Missing device?", "It turns on, and then there's white text about a missing device. I don't know what device it means and I don't think I've lost one."],
    ["stuck on white writing", "doesnt get to the desktop, just white writing about a device. was working last night"],
  ],
  heat: [
    ["Keeps switching off", "It runs for a minute and switches itself off. The side's too hot to touch."],
    ["turns itself off", "turns on fine, i get about as far as typing my password and its off again. its really hot"],
  ],
};
// How people ask for a job to be done the same day. `small` is for letters that begin without a capital.
export const RUSH = {
  tidy: ["I need it back by {by} today. I'll pay extra.", "Could I have it back by {by} today? I don't mind paying more for that.", "It has to be done by {by} today, I'll pay whatever that costs."],
  small: ["need it by {by} today tho, ill pay extra", "any chance of getting it back by {by} today? can pay more"],
};

// What people say when they get their PC back, by stars.
export const REACTIONS = {
  5: ["It works! Thank you so much.", "That's brilliant, thanks.", "I honestly thought I'd have to buy a new one. Very happy.", "works perfect, cheers", "Is this really the same PC?", "My neighbour said to come here and now I see why.", "Good job. I'll be telling people."],
  4: ["That'll do nicely, thank you.", "Pretty good. Thanks.", "all good, thx", "Fine, yes. Thanks for sorting it out.", "Nice work. I'd come again."],
  3: ["Well, it's done, I suppose.", "It's OK.", "I was hoping for a bit more, to be honest.", "Right. Thanks."],
  1: ["I've been typing on my phone for days.", "There is another shop, you know.", "I'm not happy with this and I think you know that.", "would not use again"],
  style: ["I'm going to put this in the middle of the room.", "Can I take a photo of it?", "It's better than the picture I had in my head.", "wow ok. wow"],
};

// Mails for the jobs in oddjobs.js.
Object.assign(EMAILS, {
  'desk-socket': [["Second screen won't", "I've got one of those thin screens for the train. It charges, there's a little light. No picture. I've had it plugged in all weekend in case it needed longer."], ["portable screen", "new screen, plugged it in, light comes on, nothing else. cable is the one from the box. sending the lot"]],
  'desk-whisper': [["My microphone is shy", "I spent an awful lot on a microphone because a man on the internet has one, and on the recording I sound like somebody in the next house. I'm sending everything that came with it."], ["podcast", "We record on Thursdays. New mic, very expensive, you can barely hear Tom, and Tom is loud. Can you look at it before Thursday?"], ["quiet mic", "mic is quiet. turned everything up. now its quiet and hisses"]],
  'desk-cover': [["Camera is black", "The new camera shows a black picture. Not “no camera”, an actual black picture. My sister had the same and sent hers back, twice."], ["black square", "i'm a black square in every meeting. people have started to say it's an improvement"]],
  'desk-bow': [["The screen won't stay up", "I bought an arm for the screen and it sinks. Slowly, so you don't notice, and then by lunch I'm reading with my chin on the desk. Arm and screen are both in the box."], ["arm + monitor", "Arm droops. Is it faulty or is it me? Honest answer please, my husband has money on it being me."]],
  shield: [["Lightning", "It took next door's television and our toaster, and the PC was unplugged only because I was hoovering. Can you give it something, so I don't have to rely on hoovering?"], ["surge thing", "Do you sell the plug strips that stop lightning? Want one with the PC, set up properly."]],
  'shield-spent': [["Is this still good?", "We've had this strip since the big storm, the PC goes in it. My brother says they wear out. Do they? It still works, everything on it gets power, so I said no. Could you see to it either way."], ["old plug strip", "sending pc and the strip its plugged into. there used to be a green light on the strip i think"]],
  steady: [["Power cuts, again", "They've been digging in our road since March and every time the lights go I lose an hour of accounts. I want the PC to stay on long enough to save. I don't need it to run all evening."], ["battery for a pc", "is there a box with a battery that keeps the pc on when the power trips? our fuse goes when somebody does toast"]],
  wrongrow: [["The battery box did nothing", "I bought a battery box so this wouldn't happen. The lights went out, the box beeped at me, and the PC went off like everything else. £200 for a beep! It's all in the parcel, plugged in exactly as it was."], ["box didnt work", "power went. box stayed on. pc didnt. whats the point of the box"]],
  fastnet: [["The slow bit is us", "They put fast internet in the building, {goal} they say, and there's a cable in the wall and everything. My PC doesn't seem to have noticed. Can you make it notice?"], ["moving video", "I shift video files to a server all day and I spend most of it looking at a bar. The other end can do {goal}. Mine can't."]],
  'fastnet-box': [["Fast at the wall, slow at the desk", "We've got {goal} coming out of the wall, the man tested it in front of me. By the time it's gone through our little grey box and into the PC it's nothing. I'm sending the PC and the little grey box, as I don't know which of them is guilty."], ["network", "pc + the box it goes through. wall gives {goal}. i want that at the pc please, all of it"]],
  faraway: [["Mum's PC, 300 miles", "I look after my mum's PC and she lives 300 miles away. When it won't start I get it described to me over the phone. I want to see its screen from here, even when it's not started properly, and there won't be a screen on it at her end, she watches telly on that."], ["remote box", "this one goes in a cupboard at the allotment society, no monitor. I need to see it and switch it on from home. Is there a card for that?"]],
  deadbutton: [["Now it won't switch on", "A friend put a card in so he can help me from his house, which is kind. Since then the power button does nothing. It clicks. He says it's not the card. It's a bit of a coincidence, though, isn't it?"], ["button dead since card", "had a remote card fitted. button on the front hasnt worked since. everything else was fine before"]],
  clever: [["Cats and burglars", "The camera on our shed sends me a message every time a cat goes by. I've read that there are cards that can tell a cat from a burglar. We have a lot of cats round here. Hardly any burglars."], ["the clever card", "I want the PC to recognise birds at the feeder by itself. Someone at the club has a little card that does it. {goal}, he said, and looked at me as if I should whistle."]],
  sockets: [["Run out of holes", "Printer, other printer, keyboard, mouse, the scales, the label thing. I'm unplugging one to use another all day. More sockets on the back please, and ones that can keep up."], ["usb", "need more usb. fast ones"]],
  upstairs: [["Every slot is full", "It has {now} GB, and every slot has something in it. The model I work on needs {goal}. Somebody at work said you can put memory on a card now. Is that a joke? If it isn't, I'd like one."]],
  twosticks: [["Two sticks, one counts", "I bought a second stick of memory to go with the first one and fitted it myself. It lights up beautifully. The PC says {now} GB, same as before. It should say {goal}."], ["only sees half the ram", "2 sticks in. shows {now}. tried them the other way round. shows {now}. one of them must be dead?? want {goal}"], ["Birthday present", "My daughter gave me memory for my birthday, with lights in it, and I don't have the heart to tell her that it doesn't do anything. Could you make it {goal} GB, however you do it?"]],
  cuckoo: [["Works in its box, not in the PC", "Bargain: a 14 TB drive in a plastic box, cheaper than the drive on its own. So I opened the box and took the drive out. In the box it worked. In the PC it doesn't even spin. Did I kill it?"], ["dead 14tb", "drive was fine in the usb box yesterday. in the pc: nothing, no sound, nothing. same drive. how"]],
  usedchip: [["Too good a price", "I found a used workstation chip for a third of what they cost. The seller says it worked the day he took it out, and I believe him, he's sold hundreds. In my PC nothing happens. Please get it going, with that chip or a different one."], ["used cpu", "Bought a second-hand Forge out of an office clearance. Doesn't start. Pins look perfect. I need this machine by next week so put in whatever works."]],
  blindcard: [["Card arrived dead", "£90 for a graphics card! I know, I know. It's in, the fans go round, and I get no picture. There's nowhere to plug the screen in either, but I thought maybe that was round the other side."], ["graphics card, no picture", "got a cheap card off a man who had about four hundred of them. no picture. can you fix it or put a proper one in"]],
  stranger: [["Slow since the move", "We lost the power brick when we moved offices, so I found another one in a drawer. It fits, it starts, and it's been like treacle ever since. We've had it cleaned, we've had it scanned. It used to be perfectly good."], ["office pc slow", "the little pc at reception. dead slow since about march. nothing changed apart from the charger, had to use a different one"]],
  whine: [["It sings", "When I play a game the PC sings. One note, quite high. My wife can hear it in the kitchen. I've cleaned the fans, it's not the fans. It stops the moment I stop."], ["high pitched noise", "mosquito noise from the graphics card when gaming. is it dying? do i need a new one? be honest, i was going to buy one anyway"]],
  stutter: [["The mouse has hiccups", "The pointer stops and jumps, but only at my desk. If I sit on the sofa with it, it's fine. New batteries, new mat. I've bought a second mouse and that one does it as well."], ["wireless mouse lag", "mouse stutters. worse since i got the backup drive but that cant have anything to do with it"]],
  sharing: [["Three out of four are dead", "I bought a card that holds four drives, and four drives. The PC finds one. One! I've swapped them round and it's always just the first place that works. So either I have three dead drives or the card is broken."], ["4 drives, sees 1", "card with 4 drives in. only 1 shows up. shop says send it back. thought id ask you first"]],
  'sharing-half': [["Half a graphics card", "It's a card with two chips on it, and it cost more than my car. The software sees one chip. I've rung the makers and I'm number forty in the queue."]],
  butter: [["Never again", "Every two years this PC gets hot, and every two years somebody puts new paste in it and charges me. I've heard there's a pad that you put in once and never think of again. That, please."], ["paste pad", "want the melting pad instead of paste. do it right, i read you have to warm it"]],
  coldest: [["As cold as it goes", "I want liquid metal under the cooler. Yes, I know what it does. Yes, I know people say not to. If the cooler's no good for it then change the cooler."]],
  nowires: [["Not one wire", "I've got it behind glass, and whatever anybody does with the cables I can still see the cables. There are boards now with all the plugs on the back, and cases to go with them. I'd like both. Everything else can stay as it is."], ["cable free build", "saw a pc with no cables. none. want mine like that. keep the cpu and the card"]],
  'gasping-gpu': [["Fine for a minute", "It has a big server card in it for the drawings. The first minute is wonderful, and after that it crawls. If I switch it off and have a coffee, I get another wonderful minute. I'm having a lot of coffee."]],
  'gasping-ssd': [["Fast, then not", "New drive from a server, longer than my hand, with fins on it. Copies start at full speed and then fall off a cliff. Always after about a minute. Is it faulty?"]],
  soldered: [["More memory, please", "It's a lovely little thing and I use it for everything. It has {now} GB, and I'd like {goal}. My last PC took you ten minutes, I remember, so I'm hoping for the same again."], ["ram upgrade", "{now} to {goal} please. small white box, you cant miss it"]],
  redlight: [["A red light", "The box in the cupboard, the {name}, has four drives in it, and one of the lights has gone red. All our files are on there. Everything still seems to work, so I nearly didn't write. Is red bad?"], ["one of the four", "{name}, 4 drives, one red. was told i could lose one and keep everything. id like to not find out about two"], ["Our whole practice is on this", "The {name} has started showing a red light on one of the drawers. Please be careful with the others, there are eleven years of patients on them."]],
  slowteam: [["Repairing for nine days", "One of the drives in our {name} died and my nephew put a new one in. That was nine days ago, and it's still blinking. The office is going at walking pace. He says the drive is fine, and he's shown me that it is."], ["still rebuilding", "{name}. new drive went in last monday, box has been “rebuilding” since. drive tests ok. how long is this supposed to take"]],
  beeping: [["It won't stop beeping", "The PC works. It works perfectly. It also beeps, every ten seconds, day and night, and has done since Tuesday. We've put a cushion on it."], ["beep", "beeps. runs fine. beeps. please"]],
  letterc: [["The tape machine is stuck", "We bought a tape machine for the backups and put in the first tape. It says c. That's all it says. I've taken the tape out and put it back a few times, and it starts with the c again. We've been told that tapes are reliable."], ["tape drive hangs", "New drive, new tape, letter C on the front for ages. Ejected it four times, no change. Assume it's faulty."]],
  caravan: [["The big card outside", "Little PC, big graphics card in a dock next to it. It worked once. Now the PC says there's no card. I've had it plugged and unplugged while I was watching the screen, and nothing."], ["dock not found", "egpu dock, mini pc. dock light is off i think? switched it on with the pc running, still not found"]],
  henhouse: [["One of the four is asleep", "It's four tiny computers in one box, for the school. Three of them answer. The fourth has nothing to say. I can't tell which is which from the outside, and the caretaker carried it upstairs by its lid."], ["cluster, 1 node down", "4 nodes, 1 not answering. transported by car. on a bad road"]],
  copy: [["Bigger drive, same everything", "The drive is full. I want one of {goal}, and when I switch it on I want to see exactly what I see now, down to the picture of the dog. My cousin offered to do it, and he once did it the wrong way round."], ["clone my drive", "full. want {goal} or more. everything copied over, dont want to install anything again"]],
  hotspot: [["Something in there is hot", "It switches itself off now and then. The temperatures all look fine, I've been watching them for a week. But if I hold my hand over it there's one place that isn't fine. I can't tell you where, I burnt my hand and stopped."], ["hot smell", "smells hot. all the numbers say its not hot. nose disagrees"]],
  sleeper: [["It said do not switch off", "It was doing an update and it said not to switch it off. I didn't. The cat did. Now every light is on and all the fans are screaming and that's it. Two shops have told me I need a new {name}. I'd rather keep mine."], ["bios update failed", "update stopped halfway. board is a {name}, nothing wrong with it before. can it be saved?"]],
});
export const FOUND_OUT = ["My neighbour asked what you'd done, so I read him the bill, and he laughed. It was a switch! You could have said so.", "It works again, thank you. It turns out it was never broken. You charged me full price and didn't mention that.", "I've since looked up what was wrong with it. Ten seconds, it said. I paid you for an afternoon."];
export const FOR_NOTHING = ["“Nothing was broken, so there's nothing to pay.” I've never heard that in a shop. I've told everybody.", "Wouldn't take any money! Showed me what it was, so I can do it myself next time.", "I came in ready to buy a new one, and left with the old one and a full purse."];
export const HONEST = ["It can't be done, and this is the first place that told me so. I'd much rather know.", "I'd been to two other shops, and one of them had ordered the parts. You just told me the truth.", "Not what I wanted to hear, but very kindly explained. It does everything else I need."];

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
  back: { title: 'On the power strip', text: "They all have a back, and that's where the wall comes in. Mind where the picture leaves. It isn't always the first hole that fits." },
  desk: { title: 'Under the desk', text: 'Quiet, cool, cheap. I could always find them two of the three.' },
};

// Added to the notebook the first time each fault is seen.
// One about each of the stranger things, in his notebook once somebody has met it. `job` says with which kinds of job.
export const LESSONS = {
  desk: { title: 'Things on a desk', job: ['deskfix', 'desk'], text: 'Buttons, sliders and springs. Half of what is broken in this town is switched off.' },
  wall: { title: 'Before the PC', job: ['shield', 'steady', 'wrongrow'], text: "The river comes from the wall, and the wall isn't always kind. Look which row the plug is in. And a light that's out is saying something." },
  cards: { title: 'Cards with ideas', job: ['fastnet', 'faraway', 'deadbutton', 'clever', 'sockets', 'upstairs'], text: 'A chain of fast things is as fast as the slow one. And count the wires before you count the money.' },
  label: { title: 'Read the label', job: ['twosticks', 'cuckoo', 'usedchip', 'blindcard', 'stranger'], text: "It fits, it's healthy, and it still won't. Take it out, hold it up to the lamp and turn it over. Somebody has usually written down why." },
  harmless: { title: 'Nothing wrong', job: ['whine', 'stutter', 'letterc', 'caravan'], text: "Some days the cure is to move a plug, or to wait, or to do things in the right order. Decide for yourself what that costs. I always knew what I'd be asked about in heaven." },
  board: { title: 'What the board believes', job: ['sharing'], text: "A board only finds what it has been told to look for. There's a page for that. You get in while it starts." },
  paste: { title: 'Pads and mirrors', job: ['butter', 'coldest'], text: 'The butter has to melt once. The mirror eats the cheap metal. Look at the bottom of the cooler first. I still have the biscuit crumbs.' },
  behind: { title: 'Wires behind the wall', job: ['nowires'], text: 'If you see no plugs, walk round.' },
  breeze: { title: 'Some need a breeze', job: ['gasping'], text: 'A thing with fins and no fan is asking for company. Any wind will do, as long as it comes from the front.' },
  no: { title: 'Saying no', job: ['soldered'], text: "If there's no slot, there's no slot. Say so. They come back to the shop that said so." },
  team: { title: 'Four drives, one set of files', job: ['redlight', 'slowteam'], text: 'One may die. Two may not. Pull the red one, only the red one, and leave the rest alone until they are all green. Tiles are for roofs.' },
  halves: { title: 'Things you change while it runs', job: ['beeping', 'henhouse'], text: 'Some boxes are built so that you never have to switch them off. It still feels wrong. Do it anyway.' },
  tools: { title: 'On copying, warming and waking', job: ['copy', 'hotspot', 'sleeper'], text: 'Old on the left, new on the right. Say it out loud before you press. Red to the dot. Say that as well.' },
};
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
export const THANKS = [
  ["Thank you!", "Just to say it's still working. I've told the people at work about you."],
  ["Quick note", "My brother asked who fixed my PC so I gave him your address. He's a nice man but he does talk, so sorry in advance."],
  ["pc", "works great, thanks again"],
  ["Found a screw", "There was a small screw in the car when I got home. It might be nothing to do with the computer, which is running fine. I've kept it in case you want it back."],
  ["All good here", "I meant to say this at the time but I was in a rush. Thank you, it's made my week a lot easier."],
];
// Dice that always fall the same way for the same name, so everybody keeps their face and their desktop.
export function dice(name) { let h = 2166136261; for (const c of name) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return () => { h = (Math.imul(h ^ (h >>> 15), 2246822519) + 3266489917) >>> 0; return ((h ^ (h >>> 13)) >>> 0) / 2 ** 32; }; }
