// The stories of the eight regulars: three visits each, in order, and a last mail. Plain data; rules.js decides when the next part comes.
// `type` is the job, and `ok` picks one kind of it by its goals. `old` makes it an old PC, whatever the shop has grown into. `file` is what is new on their
// desktop from that visit on, and `desk` is the whole desktop, when the PC is somebody else's. `good` is the last mail, `cool` when a visit went badly.
// Ordinary letters can come before, between and after these, so nothing in people.js may contradict them.
export const TALES = {
  'Mrs Okafor': {
    visits: [
      { type: 'hifi', file: 'Easter concert', letter: ["The Easter recording", "We recorded the Easter concert, and when I play it on my computer there's a hiss all the way through, like a gas ring. The young man who recorded it says it isn't on his copy so it must be my end. He wrote down what I should ask for. It's {goal}, or better than that."] },
      { type: 'archive', file: 'Songs for the CD', letter: ["Grace's airing cupboard", "Now that I can hear properly, Grace tells me she has every concert since 1991 on tapes, in her airing cupboard. The young man is putting them all into my computer so we can choose the best ones for a CD. He says it won't hold them, and to ask you for a second drive, a big one, {goal}. We've only got as far as 1998."] },
      { type: 'tuneup', old: true, file: 'For Blessing', letter: ["Passing it on", "The CD is finished, and my nephew has bought me a newer computer. So the old one is going to Blessing, our youngest alto, who's fourteen and has her exams. It's full of dust and there are things on it I never put there. I'd be ashamed to hand it over like this. Could you do the inside and the programs as well?"] },
    ],
    good: ["From Blessing, really", "Blessing sat her first exam on Thursday and came straight to the hall to tell us it went well. She does her revision on that computer with our CD playing, all of us, back to 1991. Your shop is thanked on the back of it, between the organist and Grace's airing cupboard."],
    cool: ["The CD", "The CD is out and it's selling nicely after the service. Blessing has the old computer and says it does what she needs, mostly. I thought you'd like to know how it all came out."],
  },
  'Big Dave': {
    visits: [
      { type: 'score', file: 'BEAT KEV', letter: ["KEV", "KEV GOT {goal} ON THAT FRAMEMARK AND HE WONT SHUT UP ABOUT IT. IM ON {now}. I NEED TO AT LEAST MATCH HIM BEFORE HES NEXT ROUND MINE. WHATEVER IT TAKES"] },
      { type: 'loud', file: 'BABY PICS', letter: ["BABY", "BABYS IN THE NEXT ROOM NOW AND THE PC WAKES HER UP. THEN SHE WAKES SHAZ UP. {goal} DB MAX PLEASE PAL. NOT EVEN BOTHERED ABOUT KEV AT THE MINUTE, HE CAN HAVE IT"] },
      { type: 'double', desk: { who: 'Kev', wall: ['#1f5f9a', '#f2c230'], files: ['BEAT DAVE', 'cv', 'cv new', 'job stuff', 'under 12s lifts'] }, letter: ["NOT MINE THIS ONE", "ITS KEVS. HES BEEN LAID OFF AND NOW HIS PCS PACKED IN AS WELL, MORE THAN ONE THING WRONG WITH IT KNOWING HIM. HE NEEDS IT FOR JOB FORMS AND HE WONT ASK. FIX IT AND SEND ME THE BILL. IF HE EVER COMES IN IT WAS UNDER WARRANTY RIGHT"] },
    ],
    good: ["KEV", "HE GOT ONE. STARTS MONDAY, DRIVING FOR THE COUNCIL. FIRST THING HE DID WAS RUN FRAMEMARK AND SEND ME THE SCORE THE CHEEKY SOD. HE SAYS THAT WARRANTY OF YOURS IS UNBELIEVABLE. I SAID YEAH IT IS. CHEERS PAL. MEAN IT"],
    cool: ["KEV", "KEVS GOT A JOB, STARTS MONDAY. PC WAS A BIT UP AND DOWN BUT HE GOT THE FORMS IN. DONT TELL HIM WHO PAID"],
  },
  'Professor Lindqvist': {
    visits: [
      { type: 'ram', file: 'Workshop, letter of thanks (draft 6)', letter: ["Lecture 114", "During Lecture 114 the machine took so long to move from one slide to the next that a student offered to describe the slide from memory. It has {now} GB, and I am told that {goal} would be usual. The university workshop has seen to such things for nineteen years. It closed on Friday, and I was given your address by the man who locked the door."] },
      { type: 'cpu', file: 'Lecture 120', letter: ["Lecture 120", "Lecture 120 will be the last one. I am told that it is customary to retire, and that a film of the lecture is wanted for the archive, which I am to put together myself. The program for this requires a processor rated {goal}. My {name} is not. I should like the film to be free of errors, as there will be no opportunity to correct it."] },
      { type: 'archive', file: 'Unnamed', letter: ["A wall behind the workshop", "Since I no longer lecture I walk, and on the north wall of the old workshop there is a moss that I cannot find in any book. I have looked for eleven weeks. I now photograph it every morning and require a second drive for the pictures, {goal} or more. Please do not mention the moss to anybody from the department."] },
    ],
    good: ["Bryum reparatum", "The moss is new to science, and the person who describes a species may name it. I have called it Bryum reparatum. The second word is Latin for repaired. It grows where things used to be mended, and I had also been thinking of somewhere they still are. No reply necessary."],
    cool: ["A new species", "The moss is new to science, and I have named it after the man who locked the door of the workshop. He never lost a screw in nineteen years. I mention it only for completeness."],
  },
  Pixelpanda: {
    visits: [
      { type: 'score', file: 'charity stream!!', letter: ["12 hours", "im doing a charity stream saturday, 12 hours, for the animal shelter where i got my cat. its the usual 300 people but still. framemark says {now} and the game kind of falls apart in big fights, i think i need {goal}. pls it cant die at hour 9"] },
      { type: 'cores', file: 'emails i havent opened', letter: ["so that happened", "ok so at hour 9 my cat unplugged me LIVE and the clip has 4 million views. theres 9000 people in chat now every night and i cant read any of it. the game and the stream together are too much for my {name}, someone who knows said {goal} cores or more. also a company sent me a contract, its 31 pages"] },
      { type: 'loud', file: 'tuesdays', letter: ["didnt sign it", "it said six days a week and i couldnt have the cat on camera. so i said no, and im going back to just tuesdays and fridays. its really nice actually?? its so quiet in here now that i can hear the pc. can you get it to {goal} db or less, i want to keep it like this"] },
    ],
    good: ["tuesday", "there were 280 people and i knew most of the names. someone asked how the pc is so quiet and i said theres a person. then we just talked for like two hours and the cat slept on the warm bit. best stream ive ever done i think. thx for all of it"],
    cool: ["tuesday", "did my first small stream again and it was really nice. the pc was a bit of a pain but chat didnt mind. just thought id tell you how it went"],
  },
  'Mr Tan': {
    visits: [
      { type: 'storage', file: 'Accounts', letter: ["Shop accounts", "Twelve years of shop accounts, no more space. I need {goal} for the main drive, can be more. Backup is done already so nothing to copy. Before, my brother did the accounts. Now I do."] },
      { type: 'replace', file: 'Photo of the shop', letter: ["Two PCs, now one", "My brother went home to look after our father. He took the good PC. The one that stays has a broken {part}, the {name}. Same or better please. The shop is only me now, so I need it."] },
      { type: 'tuneup', file: 'Brother', letter: ["Shop is closed", "Sunday was the last day. The PC comes home with me. It has twelve years of shop inside, dust and also programs. Please clean both. Keep the photo."] },
    ],
    good: ["PC", "Still OK. I use it on Sundays to call my brother. He sits outside, I see the mango tree and our father sleeping in the chair. We never talked so much when we had the shop. He asked who keeps the PC running so long. I told him about you, it took some time. That is all. Thank you."],
    cool: ["PC", "It works, mostly. On Sundays I call my brother with it. The picture stops sometimes. We wait, then it goes on."],
  },
  'Aunt Marisol': {
    visits: [
      { type: 'rescue', file: 'Mamá bailando', letter: ["The baptism", "The computer says there's no drive. There is, it has the baptism on it, and the only video of my mother dancing. Somebody told me you've got a machine that can still read them. Put everything on a {name}, one that works."] },
      { type: 'archive', file: 'Fotos de todos', letter: ["Now everybody wants one", "I showed the family what you saved, and now they're all sending me theirs. My cousins, Ramón, a man in Valencia who says he's a relative. Boxes of it, corazón! Give me a second drive, a big one, {goal} at least, and this time I make copies. My son made me promise."] },
      { type: 'complaint', ok: (g) => g.cards.sound, file: 'Para la boda', letter: ["For the wedding", "My niece is getting married and I'm showing the video of my mother at the dinner, it's a surprise. And today the sound isn't right! The picture is there, she's dancing, and I can't hear the music. Mrs Okafor's choir is singing in the church, so it isn't that nobody will sing. But it has to be that song. Please, my love."] },
    ],
    good: ["She danced", "I showed it after the cake. Nobody spoke, and then the music started, and Lucía got up and stood in front of the picture and did the same steps. She never met her. Nobody taught her that! I cried, Ramón cried, the waiter cried. You did that. There's cake in my freezer, and I won't send it, you have to come."],
    cool: ["The wedding", "It was a beautiful wedding, and everybody saw the video. The computer made me nervous all evening, I won't lie to you. But my mother danced, and that's what I'll remember."],
  },
  Vesper: {
    visits: [
      { type: 'loud', file: '3:33 (1)', letter: ["At 3:33", "Every night at 3:33 there's a sound in my flat. The computer's on then and it's loud, so I can't tell which of the two I'm hearing. Please make it {goal} dB or less. Then I'll know that it isn't the computer."] },
      { type: 'archive', file: '3:33 (all)', letter: ["It isn't the computer", "I listened again with the computer quiet, and it was still there. So I'm keeping every night from now on, the whole night, not only the minutes round it. That takes more room than I have. {goal} on a second drive, please. It can be slow. I'm not in a hurry, and I don't think it is either."] },
      { type: 'complaint', ok: (g) => g.cards.sound, file: '3:33 (that one)', letter: ["One of the nights", "There's a night with something on it. I heard it once, on Tuesday, and since then the sound on my computer hasn't been right, so I can't play it again. I'd like to be certain. Would you see to the sound, and leave the file where it is?"] },
    ],
    good: ["I played it", "I played it with the lamp on. There's the click, then nothing for a bit, and then something quite small. I know what I think it is. I played it for the neighbour downstairs, and she heard something else, and she stayed for tea. She's been awake at 3:33 as well, all these years. I slept until nine."],
    cool: ["That night", "I got it to play in the end. It could be what I thought, and it could be the computer. I'll never be sure now. The neighbour downstairs says she's heard it too, so there's that."],
  },
  'Coach Bruno': {
    visits: [
      { type: 'tuneup', old: true, file: 'HOMEWORK', letter: ["Old office PC", "I bought an old office PC for the house, for everybody, mostly for my daughter's homework. Cheap! Now I know why. It's full of dust and it's still got somebody else's programs on it. Give it a proper wash, inside and out. She wanted to do it herself but I said that's a job for the professionals."] },
      { type: 'ram', old: true, file: 'how it works', letter: ["She opened it", "I come home from training and the PC is in pieces on the kitchen table, and she's sitting there with a video paused on her phone. I nearly blew the whistle. Then she put it all back together and it STARTED, champ! First time! Now she says it's short of memory, {now} GB, and it wants {goal}. She looked it up. Put that in, and tell me if she's right."] },
      { type: 'build', ok: (g) => !g.style, letter: ["For my daughter", "She's off to college and she did it all herself, the grades, the forms, the lot, I only drove the car. So I'm buying her a proper PC and I want you to build it. She wrote the list, so stick to the list. She'll have the side off before I'm back on the motorway, so make it tidy in there."] },
    ],
    good: ["You've got competition", "It's been quiet here, champ. Too quiet, I've been coaching the dog. Then she came home for the weekend and the clubhouse PC was dead, and she had the side off before she had her coat off. Two minutes! Loose cable! I asked who taught her that. She said an old office PC and a lot of videos. And that yours was the tidiest one she's ever opened."],
    cool: ["She fixed it", "She came home for the weekend and the first thing she did was open up the PC you built, because it wasn't right. Then she did the one in the clubhouse too. Learned it all from an old office PC and a lot of videos! I'm so proud I can't even be cross with you."],
  },
};
