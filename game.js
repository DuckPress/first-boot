(()=>{var oe={ember2:{type:"cpu",name:"Ember 2",price:80,level:1,socket:"E1",speed:75,watts:55},ember3:{type:"cpu",name:"Ember 3",price:110,level:1,socket:"E1",speed:95,watts:65},ember5:{type:"cpu",name:"Ember 5",price:190,level:2,socket:"E1",speed:150,watts:105},ember5x:{type:"cpu",name:"Ember 5X",price:235,level:3,socket:"E1",speed:165,watts:110},ember7:{type:"cpu",name:"Ember 7",price:290,level:4,socket:"E1",speed:185,watts:125},volt3:{type:"cpu",name:"Volt 3",price:175,level:3,socket:"V2",speed:140,watts:65},volt5:{type:"cpu",name:"Volt 5",price:240,level:3,socket:"V2",speed:170,watts:95},volt7:{type:"cpu",name:"Volt 7",price:380,level:5,socket:"V2",speed:210,watts:120},volt7c:{type:"cpu",name:"Volt 7 Cool",price:410,level:6,socket:"V2",speed:200,watts:75},volt9:{type:"cpu",name:"Volt 9",price:560,level:7,socket:"V2",speed:250,watts:170},volt9x:{type:"cpu",name:"Volt 9X",price:760,level:9,socket:"V2",speed:290,watts:190},moss:{type:"board",name:"Moss E1",price:70,level:1,socket:"E1",ram:"DDR4",fans:1,rgb:0,argb:0,short:!0,tones:["green","blue"],about:"office board"},slate:{type:"board",name:"Slate E1",price:90,level:1,socket:"E1",ram:"DDR4",fans:2,rgb:1,argb:0,short:!0,tones:["black","grey"],about:"budget board"},slatepro:{type:"board",name:"Slate Pro E1",price:140,level:3,socket:"E1",ram:"DDR4",fans:3,rgb:1,argb:1,tones:["grey","brown","black"],about:"tough board"},flint:{type:"board",name:"Flint V2",price:125,level:3,socket:"V2",ram:"DDR5",fans:1,rgb:1,argb:1,tones:["black","grey","cyan"],about:"everyday board"},basalt:{type:"board",name:"Basalt V2",price:160,level:3,socket:"V2",ram:"DDR5",fans:2,rgb:0,argb:2,leds:12,tones:["white","silver","wood"],about:"studio board"},basaltpro:{type:"board",name:"Basalt Pro V2",price:245,level:6,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:3,leds:20,tones:["black","silver"],about:"flagship board"},veil:{type:"board",name:"Veil V2",price:220,level:7,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:2,tones:["white","silver"],about:"clean-front board"},anvil:{type:"board",name:"Anvil V2",price:330,level:9,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:2,leds:8,tones:["black","brass"],about:"overclocking board"},swift8:{type:"ram",name:"Swift 8 GB",price:30,level:1,ram:"DDR4",gb:8,tall:31,bare:!0,color:2779973,tones:["green"]},swift16:{type:"ram",name:"Swift 16 GB",price:55,level:1,ram:"DDR4",gb:16,tall:35,color:2303787,tones:["black"]},swift16w:{type:"ram",name:"Swift Glow 16 GB",price:72,level:3,ram:"DDR4",gb:16,tall:44,leds:10,color:15659248,tones:["white"]},swift32:{type:"ram",name:"Swift 32 GB",price:105,level:3,ram:"DDR4",gb:32,tall:35,color:11740702,tones:["red","black"]},flux16:{type:"ram",name:"Flux 16 GB",price:85,level:3,ram:"DDR5",gb:16,tall:35,color:2303787,tones:["black"]},flux32:{type:"ram",name:"Flux 32 GB",price:150,level:5,ram:"DDR5",gb:32,tall:44,leds:12,color:2896182,tones:["black","grey"]},flux32w:{type:"ram",name:"Flux Glow 32 GB",price:168,level:5,ram:"DDR5",gb:32,tall:44,leds:12,color:15922420,tones:["white"]},flux64:{type:"ram",name:"Flux 64 GB",price:290,level:8,ram:"DDR5",gb:64,tall:56,leds:12,color:10134699,tones:["silver","black"]},pika40:{type:"gpu",name:"Pika 40",price:110,level:1,speed:45,watts:60,length:168,high:115,thick:40,noise:27,shape:"single",color:10135472,tones:["black","silver"]},pika50:{type:"gpu",name:"Pika 50",price:160,level:1,speed:60,watts:75,length:200,high:115,thick:40,noise:29,shape:"single",color:15328472,tones:["black"]},pika60:{type:"gpu",name:"Pika 60",price:250,level:1,speed:90,watts:150,length:230,high:123,thick:50,noise:31,shape:"dual",color:15774761,tones:["black","yellow"]},lynx65:{type:"gpu",name:"Lynx 65",price:340,level:2,speed:115,watts:180,length:260,high:111,thick:40,noise:33,shape:"blower",color:7323616,tones:["black","blue"]},lynx70:{type:"gpu",name:"Lynx 70",price:450,level:3,speed:140,watts:220,length:290,high:134,thick:51,noise:33,shape:"dual",color:4168664,tones:["black","blue"]},lynx70q:{type:"gpu",name:"Lynx 70 Quiet",price:510,level:4,speed:140,watts:200,length:305,high:138,thick:65,noise:25,shape:"triple",shell:15264746,color:9413526,tones:["white","silver"]},lynx80:{type:"gpu",name:"Lynx 80",price:620,level:4,speed:170,watts:270,length:315,high:138,thick:65,noise:34,shape:"triple",leds:14,color:3108784,tones:["black","grey"]},lynx80w:{type:"gpu",name:"Lynx 80 Hydro",price:780,level:8,speed:178,watts:270,length:260,high:153,thick:29,noise:0,shape:"water",water:!0,color:14015970,tones:["silver","black"]},tiger85:{type:"gpu",name:"Tiger 85",price:750,level:5,speed:190,watts:300,length:304,high:137,thick:40,noise:35,shape:"slim",leds:10,color:15764043,tones:["black","silver"]},tiger90:{type:"gpu",name:"Tiger 90",price:900,level:6,speed:215,watts:340,length:340,high:142,thick:68,noise:36,shape:"flagship",leds:20,color:14837820,tones:["black","red"]},tiger95:{type:"gpu",name:"Tiger 95",price:1400,level:9,speed:260,watts:420,length:355,high:149,thick:75,noise:37,shape:"flagship",leds:24,color:12724269,tones:["black","red"]},brick450:{type:"psu",name:"Brick 450",price:45,level:1,watts:450,noise:28,grade:"bare"},brick550:{type:"psu",name:"Brick 550",price:60,level:1,watts:550,noise:28,grade:"bare"},brick650:{type:"psu",name:"Brick 650",price:80,level:2,watts:650,noise:27,grade:"black"},hush650:{type:"psu",name:"Hush 650",price:125,level:3,watts:650,noise:15,grade:"white"},brick750:{type:"psu",name:"Brick 750",price:100,level:3,watts:750,noise:27,grade:"black"},hush850:{type:"psu",name:"Hush 850",price:175,level:5,watts:850,noise:15,grade:"white"},brick1000:{type:"psu",name:"Brick 1000",price:170,level:5,watts:1e3,noise:28,grade:"best"},brick1200:{type:"psu",name:"Brick 1200",price:240,level:8,watts:1200,noise:29,grade:"best"},puck:{type:"cooler",name:"Puck",price:20,level:1,resist:.42,height:47,noise:38,shape:"round",tones:["silver","black"]},disc:{type:"cooler",name:"Saucer",price:35,level:1,resist:.36,height:75,noise:35,shape:"flat",tones:["silver","black"]},petal:{type:"cooler",name:"Petal",price:45,level:2,resist:.34,height:62,noise:33,shape:"flower",tones:["pink","silver"]},tower:{type:"cooler",name:"Tower",price:60,level:2,resist:.28,height:150,noise:28,shape:"tower",tones:["silver","black"]},arch:{type:"cooler",name:"Archway",price:75,level:3,resist:.29,height:134,noise:26,shape:"arch",tones:["black","silver"]},whisper:{type:"cooler",name:"Whisper Tower",price:95,level:4,resist:.3,height:152,noise:20,shape:"tower",pair:!0,tones:["white","silver"]},twin:{type:"cooler",name:"Twin Peak",price:85,level:4,resist:.25,height:155,noise:30,shape:"dual",tones:["black","silver"]},drift240:{type:"cooler",name:"Drift 240",price:110,level:4,resist:.2,height:55,noise:27,shape:"aio",rad:240,leds:12,tones:["black"]},glacier:{type:"cooler",name:"Glacier",price:110,level:5,resist:.22,height:165,noise:27,shape:"dual",tones:["silver","blue"]},monolith:{type:"cooler",name:"Monolith",price:110,level:5,resist:.44,height:158,noise:0,shape:"fanless",tones:["black"]},drift280:{type:"cooler",name:"Drift 280",price:130,level:5,resist:.19,height:55,noise:26,shape:"aio",rad:280,leds:12,white:!0,tones:["white"]},drift360:{type:"cooler",name:"Drift 360",price:160,level:6,resist:.18,height:55,noise:25,shape:"aio",rad:360,leds:16,tones:["black"]},frost:{type:"cooler",name:"Frostbite",price:135,level:8,resist:.21,height:168,noise:25,shape:"dual",leds:10,tones:["black","grey"]},tidepool:{type:"cooler",name:"Tidepool loop kit",price:750,level:8,resist:.18,height:40,noise:22,shape:"loop",rad:360,loop:!0,leds:14,tones:["silver","black"]},dash250:{type:"ssd",name:"Dash 250 GB",price:30,level:1,gb:250},dash500:{type:"ssd",name:"Dash 500 GB",price:45,level:1,gb:500},dash1000:{type:"ssd",name:"Dash 1 TB",price:75,level:1,gb:1e3},dash2000:{type:"ssd",name:"Dash 2 TB",price:130,level:2,gb:2e3,sink:!0},dash4000:{type:"ssd",name:"Dash 4 TB",price:280,level:5,gb:4e3,sink:!0},dash8000:{type:"ssd",name:"Dash 8 TB",price:620,level:8,gb:8e3,sink:!0},crate:{type:"case",name:"Crate",price:65,level:1,maxGpu:300,maxCooler:160,maxRad:0,look:1,air:.06,hush:0,front:"office",color:14274746,tones:["beige"]},harbor:{type:"case",name:"Harbor",price:95,level:2,maxGpu:360,maxCooler:170,maxRad:280,look:2,air:.055,hush:0,front:"panel",color:3498106,tones:["blue"]},ember:{type:"case",name:"Coral",price:95,level:3,maxGpu:360,maxCooler:170,maxRad:280,look:2,air:.055,hush:0,front:"mesh",color:12731706,tones:["red"]},gust:{type:"case",name:"Gust",price:120,level:3,maxGpu:365,maxCooler:170,maxRad:360,look:2,air:.04,hush:0,front:"mesh",color:2303787,tones:["black"]},cocoon:{type:"case",name:"Cocoon",price:145,level:4,maxGpu:350,maxCooler:168,maxRad:280,look:2,air:.07,hush:5,front:"padded",color:4541520,tones:["grey","black"]},walnut:{type:"case",name:"Walnut",price:190,level:5,maxGpu:355,maxCooler:168,maxRad:280,look:3,air:.055,hush:2,front:"wood",color:2367775,tones:["wood","black","brass"]},peony:{type:"case",name:"Peony",price:160,level:5,maxGpu:360,maxCooler:170,maxRad:360,look:3,air:.05,hush:0,front:"mesh",color:15770559,tones:["pink"]},arctic:{type:"case",name:"Arctic",price:175,level:5,maxGpu:365,maxCooler:170,maxRad:360,look:3,air:.045,hush:0,front:"smoked",color:15856886,tones:["white"]},whiff:{type:"fan",name:"Whiff fan",price:10,level:1,air:1,noise:27,blades:7,color:3818057,tones:["black"]},breeze:{type:"fan",name:"Breeze fan",price:18,level:2,air:1.2,noise:22,blades:9,color:14673126,frame:15659248,tones:["white"]},gale:{type:"fan",name:"Gale fan",price:26,level:3,air:1.9,noise:32,blades:9,color:11740702,tones:["red","black"]},moth:{type:"fan",name:"Moth fan",price:32,level:4,air:1.1,noise:14,blades:7,ring:!0,color:9413526,frame:5660506,tones:["grey","green"]},aurora:{type:"fan",name:"Halo fan",price:40,level:4,air:1.4,noise:20,blades:7,leds:16,plug:5,color:3818057,tones:["black"]},auroraw:{type:"fan",name:"Halo fan, white",price:42,level:5,air:1.4,noise:20,blades:7,leds:16,plug:5,color:15133420,frame:15922420,tones:["white"]},prism:{type:"fan",name:"Prism fan",price:58,level:7,air:1.5,noise:21,blades:9,ring:!0,leds:40,plug:5,color:3818057,tones:["black","silver"]},dots:{type:"strip",name:"Dot strip",price:8,level:2,leds:10,plug:12,length:300},glowline:{type:"strip",name:"Glowline strip",price:18,level:3,leds:28,plug:5,length:400},silk:{type:"strip",name:"Silk strip",price:30,level:5,leds:44,plug:5,length:430},hub:{type:"hub",name:"Light hub",price:28,level:3},sleeveb:{type:"sleeve",name:"Black cable set",price:25,level:2,color:1777443,tones:["black"]},sleevew:{type:"sleeve",name:"White cable set",price:28,level:3,color:15790574,tones:["white"]},sleever:{type:"sleeve",name:"Red cable set",price:28,level:3,color:11740702,tones:["red"]},sleevep:{type:"sleeve",name:"Pink cable set",price:30,level:4,color:15765428,tones:["pink"]},sleevec:{type:"sleeve",name:"Copper cable set",price:32,level:4,color:11038780,tones:["brown","brass"]},sleeveg:{type:"sleeve",name:"Lit cable set",price:65,level:6,leds:108,lit:!0,color:15133420,tones:["white"]}},Us={case:"Cases",psu:"Power supplies",board:"Motherboards",cpu:"Processors",cooler:"Coolers",fan:"Case fans",ram:"Memory",ssd:"Storage",gpu:"Graphics cards",strip:"Light strips",hub:"Light hubs",sleeve:"Cable sets"},ty=n=>n>=1e3?`${n/1e3} TB`:`${n} GB`,pr=n=>n.tones?`, ${n.tones.join(" and ")}`:"",Yo=n=>n.leds?", lit":"";function ps(n){switch(n.type){case"cpu":return`Socket ${n.socket}, speed ${n.speed}, ${n.watts} W`;case"board":return`Socket ${n.socket}, ${n.ram}, ${n.fans} fan plug${n.fans>1?"s":""}, light plugs: ${[n.rgb&&`${n.rgb} \xD7 12 V`,n.argb&&`${n.argb} \xD7 5 V`].filter(Boolean).join(", ")||"none"}. ${n.about[0].toUpperCase()}${n.about.slice(1)}${pr(n)}${Yo(n)}`;case"ram":return`${n.ram}, one stick, ${n.tall} mm tall${pr(n)}${Yo(n)}`;case"gpu":return`Speed ${n.speed}, ${n.watts} W, ${n.length} mm, ${n.noise} dB${pr(n)}${Yo(n)}${n.water?". Needs a water loop":""}`;case"psu":return`${n.watts} W, ${n.noise} dB, ${{bare:"loose coloured wires",black:"black cables",white:"white",best:"socket panel"}[n.grade]}`;case"cooler":return`${n.rad?`${n.rad} mm radiator`:`${n.height} mm tall`}, ${n.resist<.24?"best":n.resist<.32?"strong":"basic"} cooling, ${n.noise?`${n.noise} dB`:"silent"}${pr(n)}${Yo(n)}`;case"ssd":return`${ty(n.gb)}${n.sink?", with heatsink":""}`;case"case":return`Looks ${"\u2605".repeat(n.look)}, cards to ${n.maxGpu} mm, coolers to ${n.maxCooler} mm, ${n.maxRad?`radiators to ${n.maxRad} mm`:"no radiators"}${pr(n)}${n.air<.05?", airy":""}${n.hush?", padded walls":""}`;case"fan":return`${n.air>=1.6?"Strong":n.air>=1.2?"Good":"Gentle"} airflow, ${n.noise} dB${pr(n)}${n.leds?`, ${n.leds} lights (5 V)`:""}`;case"strip":return`${n.length} mm, ${n.leds} lights, ${n.plug} V plug${n.plug===12?". One colour at a time, dots show":n.leds>40?". Perfectly smooth":". Smooth"}`;case"hub":return"Runs 200 lights from the power supply, 5 V plugs";case"sleeve":return`Dresses the power cables${pr(n)}${Yo(n)}`}}var ku={bench:"At the bench",nose:"A nose for faults",shop:"Front of house"},on={quick:{branch:"bench",name:"Power screwdriver",price:200,level:2,text:"Screws turn three times faster."},auto:{branch:"bench",needs:"quick",name:"Auto screwdriver",price:700,level:5,text:"One click does every screw on a part."},cables:{branch:"bench",needs:"quick",name:"Cable kit",price:350,level:3,text:"One click plugs in every cable."},neat:{branch:"bench",needs:"cables",name:"Neat by nature",text:"Cables are tied back as soon as the last one is in."},stylist:{branch:"bench",needs:"neat",name:"Eye for colour",text:"Customers pay half as much again for a PC that looks great."},prep:{branch:"bench",name:"Second screen",text:"Virus scans and FrameMark take half as long."},blower:{branch:"bench",needs:"prep",name:"Air blower",price:250,level:4,text:"One click clears all the dust."},ear:{branch:"nose",name:"Good ear",text:"When a PC will not run, you can tell how many things are wrong."},tester:{branch:"nose",needs:"ear",name:"Part tester",price:300,level:3,text:"Shows which parts are faulty when you point at them, and in your stock."},salvage:{branch:"nose",needs:"tester",name:"Salvage",text:"Used parts sell for 40% of their price, not 25%."},eye:{branch:"nose",needs:"ear",name:"Trained eye",text:"You can tell how many things are wrong with a used PC before you buy it."},restorer:{branch:"nose",needs:"eye",name:"Restorer",text:"Used PCs you repair sell for 10% more."},charm:{branch:"shop",name:"Warm welcome",text:"Tips are half as big again."},shelf:{branch:"shop",needs:"charm",name:"Bigger shelf",price:400,level:4,text:"Take five jobs at once, not three."},word:{branch:"shop",needs:"charm",name:"Word gets round",text:"One more email every morning."},patience:{branch:"shop",needs:"word",name:"Patient customers",text:"Every new job gets one more day, except rush jobs."},trade:{branch:"shop",name:"Trade account",text:"Next-day delivery is free, and right now costs half."},bulk:{branch:"shop",needs:"trade",name:"Bulk prices",text:"New parts cost 5% less."}};var Nu=`Aisha Abel Adaeze Agnes Ahmad Aiko Alejandro Amara Amir Ana Anders Anika Arjun Astrid Ayo Beatriz Ben Bilal Bjorn Bronwyn
Carlos Chidi Chloe Ciara Dalia Daniel Dewi Diego Dmitri Ebele Elif Emeka Enzo Esi Eun-ji Farah Fatima Felix Freya Gabriela
Goran Greta Hana Haruto Hassan Helga Hugo Ibrahim Ines Ingrid Isabel Ivan Jamal Jasper Javier Jia Jin Joao Kai Kamala
Kateryna Keira Khadija Kofi Lars Layla Leila Lena Liam Linh Lucia Maja Malik Marek Mateo Mei Mila Minh Mohini Nadia
Naveen Ngozi Nikolai Noor Nora Obinna Olga Omar Oscar Paolo Pedro Petra Pia Priya Quinn Rafael Rania Ravi Rosa Ruth
Sam Sanjay Sanna Selam Siti Sofia Stefan Tala Tara Tariq Tomas Tuan Uma Valentina Victor Wei Yara Yusuf Zanele Zoe`.split(/\s+/),ms={"Mrs Okafor":{likes:["virus","dust","tuneup"],hello:"Dear young person,",warm:"You did such a lovely job last time. I have told my whole choir.",cold:"I am giving you one more chance. My nephew says I should not.",bye:"Kind regards, Mrs Okafor",joy:"Oh, you clever thing. I shall sing about this on Sunday.",cross:"I see. I shall have to ring my nephew."},"Big Dave":{likes:["score","loud","hot"],hello:"ALRIGHT MATE",warm:"LAST ONE WAS SPOT ON. TOP WORK",cold:"NOT BEING FUNNY BUT LAST TIME WAS ROUGH",bye:"CHEERS, DAVE",joy:"GET IN! LOOK AT THAT! COME HERE, YOU!",cross:"NAH MATE. NAH."},"Professor Lindqvist":{likes:["cpu","ram","storage"],hello:"To the technician.",warm:"Your previous work was, statistically, excellent.",cold:"I have documented the shortcomings of your previous work. Please improve upon them.",bye:"Prof. E. Lindqvist",joy:"Remarkable. I have no corrections.",cross:"I shall be writing this down."},Pixelpanda:{likes:["score","case","style","lights"],hello:"hiii",warm:"chat still talks about how good my pc runs now",cold:"so last time was kind of not it?",bye:"ok thx, pixelpanda",joy:"omg. OMG. clip that",cross:"oh. ok. that is a choice"},"Mr Tan":{likes:["replace","diagnose","storage"],hello:"Hello.",warm:"Last time was good. No complaints.",cold:"Last time was not good.",bye:"Tan.",joy:"Good.",cross:"Not good."},"Aunt Marisol":{likes:["dust","case","virus"],hello:"Hola, my dear!",warm:"Everyone at dinner asked who fixed it. I said, a genius.",cold:"I am not angry. I am only disappointed.",bye:"Kisses, Marisol",joy:"Ay, precious! You are too thin. I will bring food.",cross:"It is fine. No, no. It is fine."},Vesper:{likes:["double","diagnose","hot"],hello:"It is happening again.",warm:"You silenced it last time. I was grateful.",cold:"Last time, you did not listen to it.",bye:"V.",joy:"It is quiet now. Do you hear that? No. Exactly.",cross:"It is still in there. I can tell."},"Coach Bruno":{likes:["ram","cpu","build"],hello:"Let's go, champ!",warm:"You brought the A game last time!",cold:"We lost that last one. Shake it off. Do better.",bye:"Hustle, Coach Bruno",joy:"THAT is what I am talking about! Bring it in!",cross:"Walk it off. Both of us. Walk it off."}},xp={virus:[["Pop-ups everywhere","Every time I open anything, I win another free cruise. Please get rid of whatever this is."],["My mouse has opinions","The pointer moves by itself and opens adverts for hats. I do not even like hats."],["I clicked the thing","It said my PC was slow and offered to fix it for free. It is much slower now."],["Homepage changed itself","My browser speaks a language I do not, and it wants my card number."]],dust:[["Sounds like a hairdryer","It has lived under my bed for three years. Could you give the inside a proper clean?"],["Three cats, one PC","I looked through the vent and something looked back. Please clean it out."],["Workshop PC","It sits next to my table saw. I think it is mostly sawdust by now."]],tuneup:[["Make it like new","It is slow, filthy and full of things I never installed. Give it the full treatment, please."],["Selling it to my brother","He will complain about everything, so I want it clean inside and out. Software too."]],ram:[["Too many tabs","It crawls with a few programs open. I have {now} GB of memory. Please take it to at least {goal} GB."],["Photo editor keeps freezing","The help page says I need {goal} GB of memory. I have {now}. Can you sort it out?"],["Slideshow mode","Switching windows takes so long I make tea. I was told {goal} GB of memory would cure it."]],storage:[["Out of space again","I deleted every photo I could live without. Please fit at least {goal} of storage. I have a backup, so nothing needs copying."],["One game ate my drive","It wants another update and there is nothing left to delete. I would like {goal} or more."],["Wedding videos","I film weddings and I have run out of room for the crying. At least {goal}, please. Everything is backed up."]],replace:[["Dead {part}","A friend tested it and says the {part} has died. It was a {name}. The same or something better, please."],["There was a smell","It was the {part}, a {name}. It is not coming back. Please fit another, no weaker than the old one."]],hot:[["I can fry an egg on it","My legs are sweating from the thing under my desk. Can you get the processor to {goal} \xB0C or lower when it is working hard?"],["Slows down after ten minutes","It starts fast and then wades through glue. A forum told me to ask for {goal} \xB0C or less."],["Attic office","It is warm up here before I even switch it on. I need the processor at {goal} \xB0C or below."]],loud:[["Neighbours have noticed","It sounds like a drone landing. I would like it at {goal} dB or quieter."],["Recording a podcast","Listeners asked who is vacuuming. It must be {goal} dB or less."],["Sleeping baby","The baby sleeps in the same room as my PC. For now. {goal} dB at most, please."]],cpu:[["The program says no","My work software wants a processor with a speed of {goal} or more. Mine is a {name}. Do whatever you have to do."],["Spreadsheet of doom","It has forty thousand rows and it takes an hour. I need a processor rated {goal} or better."]],case:[["It is ugly","The insides are fine. The outside looks like a filing cabinet. Please move everything into a case with at least {goal} for looks."],["It is on camera now","People can see my PC behind me in calls. It needs a new home. {goal} for looks or better, same insides."]],score:[["I need more frames","It scores about {now} in FrameMark. My rival has {goal}. Get me there and I will never mention it again. (I will.)"],["Tournament next week","The organisers want {goal} in FrameMark. I get {now} on a good day."]],build:[["Build me a PC","I want a brand new PC, built by you. Pick whatever you like, as long as it does what I need."],["First ever PC","I have saved since spring. I do not know what any of the parts are called. I trust you."],["Starting a studio","I need a machine that will not embarrass me in front of clients."]],double:[["It got worse","I tried to fix it myself with a video. Now it is broken in a new way as well. Please do not laugh."],["Fell down the stairs","Only the last few steps. It has not been right since."],["Lightning","There was a storm. There was a bang. I would like my PC back."]],style:[["Make it {theme}","The PC is fine. It is just so ugly. I want {words}. And {wish}, please. Change what you need to, but keep it as fast as it is."],["It is for my new room","I painted the whole room to match. The PC has to be {words}. I would love {wish} too."],["My stream needs a backdrop","Picture {words}. That is what I want behind me. Oh, and {wish}."]],showpiece:[["A PC that stops people talking","Build me something from nothing: {words}. With {wish}. I want visitors to walk past the television to look at it."],["The {theme} build","I drew it on a napkin and lost the napkin. It was {words}. It had {wish}. It also needs to be a good PC."]],"lights-odd":[["One of them will not listen","All my lights do one thing and one strip does another. It is like a choir with one drunk."]],"lights-half":[["Half a rainbow","The rainbow runs along and stops in the middle, as if it hit a wall."]],"lights-plug":[["A strip went dark","I moved my desk, and one light strip has not come back on."]],liquid:[["No more fans on fans","I want one of those coolers with the tubes. My {name} looks like a filing cabinet."],["Water. In a computer. On purpose.","My flatmate has liquid cooling and will not shut up about it. Give me the same, but better."]],loop:[["The real thing","Not a box with two hoses. A proper water loop, with a tank, and tubes, and coolant I can see. I know what it costs."],["An aquarium without fish","I want to watch it move. Build me a water loop, and please make sure it does not leak on my carpet."]],"loop-murky":[["Pond water","My loop used to be clear pink. Now something is living in it, and the PC runs hot."]],"loop-leak":[["There is a stain on my desk","It is pink and it was not there on Monday. The PC keeps switching itself off."]],none:[["Completely dead","I press the button and nothing happens at all."],["It has gone quiet","Yesterday it worked. Today it is furniture."]],all:[["Blinks and dies","The lights blink once and then it gives up. My cousin says it is haunted."]],cpuLight:[["Fans but no picture","The fans spin and nothing else happens. I need it for work."],["Pretending to work","It makes all the right noises. The screen disagrees."]],dram:[["Black screen","The fans spin but the screen stays black. It was fine yesterday."],["Moved house","It survived the van. It has not shown a picture since."]],vga:[["No signal","I can hear it start up, but the screen says no signal."],["Monitor is asleep","The PC hums away and the monitor floats a little box around."]],boot:[["White text","It turns on, then shows white text about a missing device."],["It forgot everything","It starts and then asks me where its brain went."]],heat:[["Switches itself off","It runs for a minute and then stops. The side is too hot to touch."],["One minute wonder","I get exactly long enough to type my password."]]},Rl={5:["It works! It actually works!","You are a magician. I am telling everybody.","Is this really the same PC?","I nearly bought a new one. I nearly bought a new one!","My weekend is saved."],4:["That will do nicely. Thank you.","Good as it was. Cheers.","Lovely. I will be back when I break it again."],3:["Well, it is done, I suppose.","I did expect it a bit sooner.","Right. Thanks. I think."],1:["I have been typing on my phone for days.","You know there is another shop, don't you?","I will be honest with you. I am not happy."],style:["I am going to put this in the middle of the room.","Can I take a photo of it? I am going to take a photo of it.","That is the prettiest thing I own now."]},yp=["Worked last time I tried it. That was a while ago.","My ex left it. Take it away.","House clearance. No idea.","Probably just needs a clean.","Selling because I bought a console.","Bit temperamental. Lovely when it feels like it.","Sold as seen. Please do not call me.","It only did the smoke thing once.","Son says it is broken. Son says a lot of things.","Found in the office when we moved in."],zi={monitor:{title:"On the monitor",text:"They'll tell you what it does. They'll never tell you what's wrong. That's the job."},toolwall:{title:"By the tools",text:"Everything in there is held by something. Nothing worth taking comes out in one go."},bench:{title:"Under the lamp",text:"If it won't come out, something is sitting on it. If it won't go in, read the label again."},shelf:{title:"On the shelf",text:"Dust is a blanket. Computers do not want a blanket."},door:{title:"By the door",text:"Parts come in the night. Patience is cheaper than a courier."},window:{title:"On the window frame",text:"Metal on metal never quite touches. There is a grey paste for that. I once forgot it. Once."},poster:{title:"Behind the poster",text:"Two sticks beat one. But when one goes bad, they look like twins. Send them in alone and see who lies."},desk:{title:"Under the desk",text:"Quiet, cool, cheap. I could always find them two of the three."}},Yr={none:{title:"No life at all",text:"Power is a river. Follow it from the wall. It has to arrive somewhere before anything wakes."},all:{title:"One flash, then nothing",text:"The river ran and the town did not wake. Do not blame the river."},cpu:{title:"First light stays on",text:"The thinker is silent. Perhaps it is dead. Perhaps nobody fed it: it has a cable of its own, up in the corner."},dram:{title:"Second light stays on",text:"It woke up and could not remember. There may be two of them. Only one may be guilty."},vga:{title:"Third light stays on",text:"It thinks, it remembers, it cannot draw. Big artists need their own supply."},boot:{title:"Fourth light stays on",text:"All of it works, and it has nowhere to go. Look for the smallest thing on the board."},heat:{title:"Runs, then stops",text:"It is protecting itself. Heat has to climb: chip, paste, metal, fan, out. Find the missing rung."},leak:{title:"Drops where there should be none",text:"Water always tells you where it has been. It never tells you before. Look for the ring that turns under your finger."},trip:{title:"Dies when it works hard",text:"It idles happily and faints when asked to run. Add up what it eats. Then look at who is cooking."}},_p=[["free_cruise_winner.exe","Downloads","today, 03:12"],["holiday_photos.jpg.exe","Downloads","today, 03:14"],["hats4less_toolbar.exe","Browser add-ons","runs all the time"],["pc_speed_booster_FREE.exe","Starts with the PC","runs all the time"],["invoice_unpaid.pdf.exe","Email attachments","yesterday, 23:58"],["definitely_not_a_virus.exe","Downloads","today, 04:01"],["screensaver_kittens.scr","Downloads","runs all the time"],["your_parcel_is_waiting.js","Email attachments","yesterday, 22:40"],["winner_winner.bat","Temporary files","today, 03:13"],["mouse_helper.exe","Starts with the PC","runs all the time"],["homepage_fixer.exe","Browser add-ons","runs all the time"],["read_me_urgent.txt.vbs","Desktop","yesterday, 23:59"]],vp=[["virus_essay_final_v3.docx","Documents","last week"],["DO_NOT_OPEN.docx","Desktop","on Sunday, after the birthday"],["weird_noise.mp3","Music","last month"],["wedding_speech.docx","Documents","on Friday"],["crack_in_the_wall.jpg","Pictures","on Tuesday"],["bomb_recipe_chilli.txt","Documents","last week"],["secret_santa.xlsx","Documents","in December"],["grandad_1974.jpg","Pictures","yesterday"],["tax_nightmare.pdf","Documents","in April"],["killer_bassline.wav","Music","on Saturday"],["trojan_horse_school_play.jpg","Pictures","in spring"],["passwords_i_forgot.txt","Desktop","on Monday"]],bp=["New folder","New folder (2)","cat.jpg","cat again.jpg","Taxes","sort this out","CV 2019","Recipes","Game saves","Untitled 7","holiday","Old PC stuff","budget","shopping list","Novel (chapter 1)","Band demos","garden plan","Mum","do later","Do later (old)","Fonts","screenshot 418"],Ou={"Mrs Okafor":{wall:["#7a3f7a","#e0a84f"],files:["Choir rota","Hymns","HOW TO PRINT","My nephew","Funeral cakes"]},"Big Dave":{wall:["#a82f2f","#1f1f1f"],files:["LADS","FANTASY LEAGUE","BBQ","VAN","PASSWORD IS DAVE"]},"Professor Lindqvist":{wall:["#33473a","#c9c4b6"],files:["Corrections","Corrections to corrections","Lecture 114","Complaints (sent)","Moss"]},Pixelpanda:{wall:["#ff7ac2","#5b4bd6"],files:["clips","CLIPS real","overlay v9","emotes","taxes lol"]},"Mr Tan":{wall:["#dcdcd6","#b9bdbb"],files:["Files"]},"Aunt Marisol":{wall:["#e2683c","#ffc83d"],files:["Nietos","Recetas","Sobrina wedding","Sobrina wedding 2","Fotos fotos fotos"]},Vesper:{wall:["#0c0b10","#2a2140"],files:["it","recordings","recordings (listening)","3:33"]},"Coach Bruno":{wall:["#2f7a4a","#f4f1ea"],files:["PLAYBOOK","Whistle sounds","Halftime speech","Knees","Champions 2011"]},"R.":{wall:["#8a7a5c","#d8cbb0"],files:["First one","Notes","Notes (lost)","For whoever is next"]}},Si=[["YOU WON!","A free cruise. Again. Click before midnight.","CLAIM CRUISE"],["HATS. HATS. HATS.","90% off every hat. You looked at a hat once.","MORE HATS"],["Your PC is SLOW","We made it slow. We can make it fast.","FIX MY PC"],["Hot spanners in your area","They want to meet your bolts.","SHOW ME"],["WARNING","Your mouse has expired. Renew it today.","RENEW MOUSE"]],Mp=[["Royal Office of Funds","YOUR INHERITANCE OF 40 MILLION","Dear Beloved, I am a prince and also a lawyer. Kindly send one graphics card so I can release your money."],["Hats 4 Less","We miss you","You have never bought a hat from us. It is not too late. It is nearly too late."],["Synergy Dave","Quick question","Have you ever thought about scaling your repair journey? I have a course. The course is about selling courses."],["Cable Appreciation Society","Newsletter no. 214","This month: braided or plain? The debate that split the committee. Also, we need a new committee."],["Definitely Your Bank","Verify you're account","We noticed you have a account. Please reply with all your numbers, any order is fine."],["Thermal Paste Monthly","Pea, line, or cross?","Our readers have written in. Please stop writing in."],["Lost Property","Is this your screw?","Found one small screw. If you built a PC and had one left over, it is probably yours. You may want to check."],["The Kettle Museum","Half-price Tuesdays","See over eleven kettles. Some are hot."]],Sp=[["Thank you!","Still working. I check every morning, just to enjoy it."],["Quick note","My brother asked who fixed my PC. I said I would only tell him for ten dollars."],["You did it","I have not called it a rude name once this week."],["It is so quiet","I can hear my fridge now. Do you fix fridges?"]];var Hi=[{name:"New in town",at:0},{name:"Known on the street",at:12},{name:"Trusted",at:30},{name:"Talk of the town",at:55},{name:"Best in the city",at:85}],Uu=[0,-4,-2,0,1,2],wp=3,wi={first:{name:"First of many",text:"Send back your first PC.",cash:50,of:1,now:n=>n.tally.served},streak:{name:"Five in a row",text:"Five customers running give you five stars.",cash:150,of:5,now:n=>n.tally.best},counter:{name:"Face to face",text:"Serve ten people at the counter.",cash:200,of:10,now:n=>n.tally.counter},notes:{name:"His handwriting",text:"Find every note the old owner left.",cash:150,of:Object.keys(zi).length,now:n=>Object.keys(zi).filter(e=>n.notes.includes(e)).length},rush:{name:"Against the clock",text:"Finish five rush jobs in time.",cash:200,of:5,now:n=>n.tally.rush},flip:{name:"Second life",text:"Repair and sell three used PCs.",cash:200,of:3,now:n=>n.tally.flips},friends:{name:"The usual crowd",text:"Leave four regulars delighted on their latest visit.",cash:300,of:4,now:n=>Object.keys(ms).filter(e=>n.regulars[e]?.last===5).length},show:{name:"Show-off",text:"Send back a PC with a style score of 90.",cash:250,of:90,now:n=>n.tally.style},faults:{name:"Seen it all",text:"Fill the fault pages of your notebook.",cash:300,of:Object.keys(Yr).length,now:n=>Object.keys(Yr).filter(e=>n.notes.includes(`fault:${e}`)).length},loop:{name:"Plumber",text:"Finish a water loop job.",cash:300,of:1,now:n=>n.tally.loops},proper:{name:"A proper shop",text:"Own the second bench and the display window.",cash:300,of:2,now:n=>["bench2","window"].filter(e=>n.fit.owned.includes(e)).length},fifty:{name:"Fifty PCs",text:"Send back fifty PCs.",cash:500,of:50,now:n=>n.tally.served}},Cl=8,hi=[{type:"build",wants:"noise",bonus:400,xp:250,days:6,subject:"R.: a quiet one",text:"So it is true. They say the best shop in the city is mine. Was mine. I need three PCs, for a room where children will learn to do what you do. The first must be quiet, so they can hear the teacher.",thanks:"Listen to that. Exactly. Nothing at all. I will be back tomorrow for the second one."},{type:"build",wants:"style",bonus:700,xp:300,days:6,subject:"R.: one to stare at",text:"The second goes by the door. It has to make a ten-year-old let go of a parent's hand and walk in. I never could do pretty. You can.",thanks:"Well, look at that. I would have walked in. Tomorrow I will bring you the last one. It is not a new one."},{type:"double",wants:"",bonus:0,xp:500,days:8,subject:"R.: my first one",text:"This is the first PC I ever built. It has not started for years, and I could never bring myself to find out why. Everything that can be wrong with it probably is. Make it start. Just once is fine.",thanks:""}],Fu=["He presses the button himself. The lights run down the board, one, two, three, four, and the screen comes on. He does not say anything for a while.","You heard it, didn't you? What was wrong. Nobody ever tells you. That's the job.","Keep it. Put it where people can see it. The shop was always going to be yours, I was only looking after it."];var jo={paint:"Paint",floor:"Floor",lamps:"Lamps",sleeves:"Work clothes"},$t={teal:{kind:"paint",name:"Old teal",tone:6261900,appeal:0},cream:{kind:"paint",name:"Fresh cream",tone:14207920,price:150,level:1,appeal:1},brick:{kind:"paint",name:"Warm terracotta",tone:11100234,price:150,level:1,appeal:1},forest:{kind:"paint",name:"Forest green",tone:4219211,price:200,level:2,appeal:1},navy:{kind:"paint",name:"Midnight blue",tone:3426923,price:200,level:2,appeal:1},slate:{kind:"paint",name:"Charcoal",tone:4672336,price:300,level:4,appeal:2},boards:{kind:"floor",name:"Old floorboards",tex:"floor",tile:9,rough:.55,appeal:0},lino:{kind:"floor",name:"Checked lino",tex:"lino",tile:6,rough:.35,price:350,level:2,appeal:1},concrete:{kind:"floor",name:"Polished concrete",tex:"concrete",tile:11,rough:.3,price:600,level:3,appeal:2},oak:{kind:"floor",name:"Oak herringbone",tex:"herringbone",tile:7,rough:.45,price:1100,level:5,appeal:3},shades:{kind:"lamps",name:"Old tin shades",tone:16769200,bright:1,appeal:0},globes:{kind:"lamps",name:"Glass globes",tone:16767392,bright:1.25,price:300,level:2,appeal:1},panels:{kind:"lamps",name:"Studio panels",tone:15922431,bright:1.6,price:750,level:4,appeal:2},rolled:{kind:"sleeves",name:"Rolled-up shirt",tone:12079919,short:!0,appeal:0},denim:{kind:"sleeves",name:"Denim shirt",tone:4679564,price:40,level:1,appeal:0},hoodie:{kind:"sleeves",name:"Grey hoodie",tone:7173240,price:40,level:1,appeal:0},coat:{kind:"sleeves",name:"White lab coat",tone:15330282,price:80,level:2,appeal:0},black:{kind:"sleeves",name:"Smart black shirt",tone:2435116,price:80,level:3,appeal:0},bench2:{kind:"extra",name:"Second bench",text:"Room for one more PC, by the back wall.",price:900,level:3,appeal:0},window:{kind:"extra",name:"Display window",text:"Show off two PCs of your own. The better they look, the more people notice.",price:1200,level:3,appeal:1}},Pl=2;var Fs={"Ice white":"#eaf4ff","Warm white":"#ffb46b",Red:"#ff1a1a",Orange:"#ff6a00",Green:"#19ff5a",Cyan:"#00e5ff",Blue:"#1f55ff",Violet:"#6a2bff",Magenta:"#ff2bd6",Pink:"#ff6fb5",Off:"#000000"},Ap={static:"Steady",breathing:"Breathing",cycle:"Colour cycle",rainbow:"Rainbow wave",comet:"Comet",starry:"Starry",heat:"Temperature"},ny=["static","breathing","comet","starry"],ui={snow:{name:"Snow",words:"all white, like the first morning of the holidays",body:["white","silver"],accent:[],light:["Ice white"],effects:["static"]},coalfire:{name:"Coalfire",words:"black and red, like something is burning inside",body:["black","grey"],accent:["red"],light:["Red"],effects:["static","breathing"]},blossom:{name:"Blossom",words:"white and pink, soft as a spring tree",body:["white","silver"],accent:["pink"],light:["Pink"],effects:["static","breathing"]},neon:{name:"Neon night",words:"dark, with pink or cyan light, like a city in the rain",body:["black","grey"],accent:[],light:["Magenta","Cyan"],effects:ny},midnight:{name:"Midnight",words:"black, with just a low violet glow",body:["black","grey"],accent:[],light:["Violet"],effects:["static"]},cabin:{name:"Cabin",words:"wood and warm light, like a cabin with the fire lit",body:["wood","brown","black"],accent:["wood","brass"],light:["Warm white","Off"],effects:["static"]},ghost:{name:"Ghost",words:"black, and not one single light",body:["black"],accent:[],light:["Off"],effects:["static"]},carnival:{name:"Carnival",words:"every colour there is, all moving together",body:null,accent:[],light:null,effects:["rainbow"]}},Zo={strips:{text:"two light strips",ok:n=>["strip1","strip2","strip3"].filter(e=>n.parts[e]).length>=2},memory:{text:"memory that lights up",ok:n=>!!oe[n.parts.ram1?.id]?.leds},sleeves:{text:"a cable set",ok:n=>!!n.parts.sleeves},liquid:{text:"liquid cooling",ok:n=>!!oe[n.parts.cooler?.id]?.rad}},Rp=["fan1","fan2","fan3"],gr=["strip1","strip2","strip3"],iy=100,sy=200,di=n=>`led-${n}`,xn=(n,e)=>oe[n.parts[e]?.id],mr=n=>[...gr,...Rp].filter(e=>xn(n,e)?.plug);function Tp(n){return n.parts.hub?sy:(xn(n,"board")?.argb||0)*iy}function Ko(n,e){let t=xn(n,e),i=xn(n,"board");return i?t.plug===12?gr.filter(r=>r!==e&&xn(n,r)?.plug===12&&n.cables[di(r)]).length<i.rgb?"":`${i.name} has no free 12 V light plug.`:n.parts.hub||i.argb?"":`${i.name} has no 5 V light plug. The pins do not match.`:"There is no motherboard to plug it into."}function Gi(n){let e=mr(n).filter(s=>n.cables[di(s)]),t=["board","gpu","cooler","ram1","ram2","sleeves"].filter(s=>xn(n,s)?.leds),i=e.filter(s=>xn(n,s).plug===5).reduce((s,r)=>s+xn(n,r).leds,0);return{lit:[...e,...t],leds:i,budget:Tp(n),over:i>Tp(n),dark:mr(n).length-e.length}}function Ep(n){let[e,t,i]=[1,3,5].map(a=>parseInt(n.slice(a,a+2),16)/255),s=Math.max(e,t,i),r=s-Math.min(e,t,i);return{h:((r?s===e?(t-i)/r%6:s===t?(i-e)/r+2:(e-t)/r+4:0)*60+360)%360,s:s?r/s:0,v:s}}function ry(n,e){let t=Ep(Fs[n]);return Math.max(...e.map(i=>{if(i==="Off"||n==="Off")return i===n?1:0;let s=Ep(Fs[i]);if(s.s<.2||t.s<.2)return t.s<.2&&s.s<.2?1:0;let r=Math.abs((t.h-s.h+540)%360-180);return Math.max(0,Math.min(1,(60-r)/40))}))}var oy={case:5,gpu:4,board:3,cooler:3,fans:3,ram:2,sleeves:2};function Cp(n,{theme:e,wish:t},i){let s=ui[e],r=Rp.filter(M=>n.parts[M]),o=["ram1","ram2"].filter(M=>n.parts[M]),a={tones:xn(n,"psu")?.grade==="bare"?["yellow","red","black"]:["black"]},l={case:[xn(n,"case")],gpu:[xn(n,"gpu")],board:[xn(n,"board")],cooler:[xn(n,"cooler")],fans:r.map(M=>xn(n,M)),ram:o.map(M=>xn(n,M)),sleeves:[xn(n,"sleeves")||a]};!r.length&&xn(n,"cooler")?.rad&&(l.fans=l.cooler);let c=[...s.body||[],...s.accent],h=0;for(let[M,y]of Object.entries(oy)){let S=l[M].filter(Boolean);S.length&&(h+=y*S.filter(R=>!s.body||c.includes(R.tones[0])).length/S.length)}let u=Object.values(l).flat().filter(Boolean).flatMap(M=>M.tones),d=s.body?Math.max(0,40*h/22-(s.accent.length&&!s.accent.some(M=>u.includes(M))?10:0)):40*Math.min(1,new Set(u).size/9),p=Gi(n),{color:f,effect:x,fault:m}=n.glow,g=p.lit.length>0&&f!=="Off",_;s.light?g?["cycle","rainbow","heat"].includes(x)?_=6:_=25*ry(f,s.light)*(s.effects.includes(x)?1:.6):_=s.light.includes("Off")?25:0:_=g?(x==="rainbow"?25:10)*Math.min(1,p.lit.length/6):0;let w=(n.tidy?5:0)+(i?5:0)+(gr.some(M=>xn(n,M)?.id==="dots"||xn(n,M)?.plug===12)?0:5)+(p.dark||p.over||m?0:5),b=(new Set(r.map(M=>n.parts[M].id)).size<=1?5:0)+(new Set(o.map(M=>n.parts[M].id)).size===1?5:0)+(!t||Zo[t].ok(n)?5:0),v=Math.round;return{colours:v(d),lights:v(_),tidy:w,finish:b,total:v(d)+v(_)+w+b}}var an={case:{type:"case",screws:0,needs:null,name:"case"},psu:{type:"psu",screws:2,needs:"case",name:"power supply"},board:{type:"board",screws:4,needs:"case",name:"motherboard"},cpu:{type:"cpu",screws:0,needs:"board",name:"processor"},cooler:{type:"cooler",screws:2,needs:"cpu",name:"cooler"},ram1:{type:"ram",screws:0,needs:"board",name:"memory, left slot"},ram2:{type:"ram",screws:0,needs:"board",name:"memory, right slot"},ssd:{type:"ssd",screws:1,needs:"board",name:"storage"},gpu:{type:"gpu",screws:1,needs:"board",name:"graphics card"},fan1:{type:"fan",screws:1,needs:"case",name:"upper front fan"},fan2:{type:"fan",screws:1,needs:"case",name:"lower front fan"},fan3:{type:"fan",screws:1,needs:"case",name:"top fan"},sleeves:{type:"sleeve",screws:0,needs:"psu",name:"cable set"},hub:{type:"hub",screws:0,needs:"case",name:"light hub"},strip1:{type:"strip",screws:0,needs:"case",name:"top light strip"},strip2:{type:"strip",screws:0,needs:"case",name:"front light strip"},strip3:{type:"strip",screws:0,needs:"case",name:"floor light strip"}},kn=Object.keys(an),yr=["fan1","fan2","fan3"],Qn={main:{from:"psu",to:"board",name:"main power cable"},cpu:{from:"psu",to:"board",name:"processor power cable"},gpu:{from:"psu",to:"gpu",name:"graphics power cable"},fan:{from:"cooler",to:"board",name:"cooler cable"},tube1:{from:"cooler",to:"cooler",name:"tube from the pump to the processor",tube:!0},tube2:{from:"cooler",to:"cooler",name:"tube to the radiator",tube:!0},tube3:{from:"cooler",to:"cooler",name:"tube back to the tank",tube:!0},tube4:{from:"gpu",to:"cooler",name:"tube from the graphics card",tube:!0}},kp={clear:"Clear",cyan:"Cyan",red:"Red",violet:"Violet",white:"Pastel white",pink:"Pastel pink"},ys=3,Np=6,Hu=[0,80,220,420,700,1050,1500,2100,2900,3900],Gu=5,Jo=100,ea=7,Ll=-500,jr=540,vr=1080,Op=(vr-jr)/480,Dl={slow:{name:"Next day",price:10},fast:{name:"Right now",price:40}},zt=(n,e)=>n.tools.includes(e),Gt=(n,e)=>n[Math.floor(e()*n.length)],Ke=(n,e)=>n.parts[e]?oe[n.parts[e].id]:null,ay=n=>kn.filter(e=>an[e].needs===n);function Vu(){return{parts:{},panel:{on:!1,screws:[!1,!1]},cables:{},paste:!1,dust:Array(Np).fill(!1),virus:!1,on:!1,verified:!1,score:0,tidy:!1,glow:{color:"Ice white",effect:"rainbow",fault:""},coolant:{color:"clear",level:0,murky:!1,tested:!1}}}function $i(n){let e=Ke(n,"cooler")?.loop,t=Ke(n,"gpu")?.water;return Object.keys(Qn).filter(i=>n.parts[Qn[i].from]&&n.parts[Qn[i].to]&&(i!=="gpu"||Ke(n,"gpu").watts>75)&&(!Qn[i].tube||e&&(i!=="tube4"||t)))}var Ul=n=>mr(n).filter(e=>!n.cables[di(e)]&&!Ko(n,e)),Up=n=>$i(n).every(e=>n.cables[e])&&!Ul(n).length,ly=["tower","dual","arch"],Pp=(n,e)=>n.height+(ly.includes(n.shape)?Math.max(0,e-45):0),Fp=n=>Math.max(0,...["ram1","ram2"].map(e=>Ke(n,e)?.tall||0)),cy={top:"at the top",front:"at the front",low:"down low"},$u=55;function Fl(n,e){let t=Ke(n,"case"),i=t.maxRad?e.rad>t.maxRad?`${t.name} only holds radiators to ${t.maxRad} mm.`:"":`${t.name} has no room for a radiator.`;return{top:i||(n.parts.fan3?"A fan is in the way at the top.":Fp(n)>50?"The memory is too tall for a radiator above it.":""),front:i||(n.parts.fan1||n.parts.fan2?"Fans are in the way at the front.":Ke(n,"gpu")?.length>t.maxGpu-$u?"The graphics card leaves no room at the front.":"")}}function zs(n,e,t){let i=oe[e];if(i.type!==an[t].type)return`That is not a ${an[t].name}.`;if(n.parts[t])return`There is already a ${an[t].name} fitted.`;if(an[t].needs&&!n.parts[an[t].needs])return`There is no ${an[an[t].needs].name} to hold it.`;let s=Ke(n,"board"),r=Ke(n,"case");if(t==="cpu"&&i.socket!==s.socket)return`${i.name} needs socket ${i.socket}. ${s.name} has ${s.socket}.`;if(i.type==="ram"&&i.ram!==s.ram)return`${s.name} takes ${s.ram}, not ${i.ram}.`;let o=n.parts.cooler?.at,a=r?.maxGpu-(o==="front"||o==="low"?$u:0);if(t==="gpu"&&i.length>a)return`${i.name} is ${i.length-a} mm too long for ${r.name}${a<r.maxGpu?" with that radiator":""}.`;if(t==="gpu"&&i.water&&!Ke(n,"cooler")?.loop)return`${i.name} has no fans. It needs a water loop.`;if(t==="cooler"&&i.rad){let h=Fl(n,i);if(h.top&&h.front)return h.top}let l=t==="cooler"?i:Ke(n,"cooler"),c=Math.max(Fp(n),i.tall||0);if((t==="cooler"||i.type==="ram")&&l&&!l.rad){let h=Pp(l,c)-r.maxCooler;if(h>0)return`${l.name} would be ${h} mm too tall for ${r.name}${Pp(l,c)>l.height?" over that memory":""}.`}return i.type==="ram"&&o==="top"&&i.tall>50?`${i.name} would hit the radiator.`:t==="fan3"&&o==="top"||(t==="fan1"||t==="fan2")&&(o==="front"||o==="low")?"The radiator is in the way.":i.type==="fan"&&s&&yr.filter(h=>n.parts[h]).length>=s.fans?`${s.name} can only run ${s.fans} case fan${s.fans>1?"s":""}.`:""}function Wu(n,e){let t={ram:"ram1",fan:"fan1",strip:"strip1",sleeve:"sleeves"}[oe[e].type]||oe[e].type;if(t==="strip1")return!n.parts.board||!Ko({...n,parts:{...n.parts,strip1:{id:e}}},"strip1");if(t==="fan1"||an[t].needs&&!n.parts[an[t].needs])return!0;let{[t]:i,...s}=n.parts;return!zs({...n,parts:s},e,t)}var Ti=n=>["ram1","ram2"].reduce((e,t)=>e+(Ke(n,t)?.gb||0),0),hy=n=>(Ke(n,"cpu")?.watts||0)+(Ke(n,"gpu")?.watts||0)+100,Bp=n=>yr.filter(e=>n.parts[e]&&!n.parts[e].broken).slice(0,Ke(n,"board").fans).map(e=>Ke(n,e)),zp=n=>n.dust.filter(Boolean).length;function Vi(n){let e=Ke(n,"cpu").watts,t=Bp(n).reduce((s,r)=>s+r.air,0)+(Ke(n,"cooler").rad||0)/200,i=(e+Ke(n,"gpu").watts)*(Ke(n,"case").air/(1+.7*t));return Math.round(24+i+e*Ke(n,"cooler").resist+zp(n)*2)}function gs(n){let e=[Ke(n,"gpu"),Ke(n,"cooler"),Ke(n,"psu"),...Bp(n)];return Math.round(10*Math.log10(e.reduce((t,i)=>t+10**(i.noise/10),0))-Ke(n,"case").hush+zp(n)*.4)}function Bs(n){let e=(Ke(n,"cpu").speed**-4+Ke(n,"gpu").speed**-4)**-.25,t=(n.parts.ram1&&n.parts.ram2?1:.92)*(Ti(n)<16?.9:1);return Math.round(e*t*40)}function _r(n){let e=r=>!n.parts[r]||n.parts[r].broken,t=(r,o)=>({ok:!1,light:r,text:o});if(e("psu")||!n.parts.board||!n.cables.main)return t("none","Nothing. No fans, no lights.");if(n.parts.board.broken)return t("all","Every light flashes once. Then silence.");if(e("cpu")||!n.cables.cpu)return t("cpu","The fans spin. The CPU light stays on.");let i=["ram1","ram2"].filter(r=>n.parts[r]);if(!i.length||i.some(r=>n.parts[r].broken))return t("dram","The fans spin. The CPU light goes out, and the DRAM light stays on.");if(e("gpu")||Ke(n,"gpu").watts>75&&!n.cables.gpu)return t("vga","It sounds alive, but the screen is black. The VGA light stays on.");if(e("ssd"))return t("boot","White text on a black screen: \u201CNo boot device found.\u201D The BOOT light stays on.");let s=Ke(n,"cooler");return s?.loop&&n.coolant.level&&n.parts.cooler.screws.includes(!1)?t("leak","A coloured drop falls on the graphics card. Everything switches off."):s?.rad&&!s.loop&&n.parts.cooler.broken?t("heat","The pump reads 0 RPM. Seconds later the processor passes 105 \xB0C and everything switches off."):s?.rad&&n.parts.cooler.at==="low"?t("heat","You hear gurgling, like a drain. The processor climbs past 105 \xB0C and everything switches off."):s?.loop&&n.coolant.murky?t("heat","It warms up slowly, minute by minute, until the processor passes 105 \xB0C. The coolant looks like pond water."):s?.loop&&(n.coolant.level<ys||$i(n).some(r=>Qn[r].tube&&!n.cables[r]))?t("heat","The pump whines, dry. The processor passes 105 \xB0C and everything switches off."):e("cooler")||!n.paste||!n.cables.fan||Vi(n)>100?t("heat","A picture appears. A minute later the processor passes 105 \xB0C and everything switches off."):hy(n)>Ke(n,"psu").watts?t("trip","It starts, a game begins to load, and the whole PC cuts out."):{ok:!0,light:"ok",text:""}}function Bl(n){let{parts:e,coolant:t}=n,i=Ke(n,"cooler")?.loop;return[...["psu","board","cpu","cooler","ssd","gpu"].map(r=>!e[r]||e[r].broken),!e.ram1&&!e.ram2,...["ram1","ram2"].map(r=>e[r]?.broken),...$i(n).map(r=>!n.cables[r]),e.cpu&&e.cooler&&!n.paste,e.cooler?.at==="low",i&&t.murky,i&&!t.murky&&(t.level<ys||e.cooler.screws.includes(!1))].filter(Boolean).length}var uy=n=>kn.filter(e=>n.parts[e]?.screws.includes(!1)).length>0||n.panel.on&&n.panel.screws.includes(!1);function Hp(n,e){return ay(e).filter(i=>n.parts[i]).length?"Something is still attached to it.":""}function Gp(n,e,t){let i=[],s=(a,l,c,h)=>i.push({kind:a,slot:l,i:c,label:h}),r=Ke(n,"cooler"),o=(a,l,c)=>l.forEach((h,u)=>h!==c&&s("screw",a,u,`${c?"Tighten":"Loosen"} ${a==="panel"?"side panel":an[a].name} screw`));if(n.panel.on)return e==="remove"&&(o("panel",n.panel.screws,!1),n.panel.screws.includes(!0)||s("part","panel",0,"Take off the side panel")),e==="install"&&o("panel",n.panel.screws,!0),i;if(e==="remove")for(let a of kn){let l=n.parts[a];!l||Hp(n,a)||(l.screws.includes(!0)?o(a,l.screws,!1):s("part",a,0,`Take out ${oe[l.id].name}`))}if(e==="install"){for(let a of kn)n.parts[a]&&o(a,n.parts[a].screws,!0);if(t==="paste")n.parts.cpu&&!n.parts.cooler&&!n.paste&&s("paste","cpu",0,"Spread thermal paste");else if(t==="panel")n.parts.case&&s("slot","panel",0,"Fit the side panel");else if(t?.coolant)zl(n)&&s("fill","cooler",0,"Squeeze in coolant");else if(t)for(let a of kn){if(zs(n,t.id,a))continue;let l=oe[t.id];if(a==="cooler"&&l.rad){let c=Fl(n,l);["top","front"].forEach((h,u)=>c[h]||i.push({kind:"slot",slot:a,i:u,rad:l.rad,label:`Fit ${l.name} with the radiator ${cy[h]}`}))}else s("slot",a,0,l.type==="strip"||l.type==="fan"?`Fit ${l.name}, ${an[a].name}`:`Fit ${l.name}`)}}if(e==="cable"){for(let a of $i(n))n.cables[a]||s("cable",a,0,`${Qn[a].tube?"Push in":"Plug in"} the ${Qn[a].name}`);for(let a of Ul(n))s("cable",di(a),0,`Plug in the ${an[a].name}`);!i.length&&!n.tidy&&$i(n).length&&s("tie",null,0,"Tie the cables back")}return e==="clean"&&r?.loop&&n.coolant.murky&&s("drain","cooler",0,"Drain the loop"),e==="clean"&&n.dust.forEach((a,l)=>a&&s("dust",null,l,"Blow away dust")),i}var zl=n=>!!Ke(n,"cooler")?.loop&&n.coolant.level<ys&&!n.coolant.murky&&$i(n).every(e=>!Qn[e].tube||n.cables[e]);function Vp(n,e,t){return e!=="remove"?"":n.panel.on?"The side panel is in the way.":Hp(n,t)||(n.parts[t]?.screws.includes(!0)?"It wobbles, but something is holding it.":"")}var dy=n=>n==="sleeves"||n==="hub"||!!n?.startsWith("strip")||!!n?.startsWith("led-"),Il=n=>Object.assign(n.coolant,{level:0,murky:!1,tested:!1});function $p(n,e,t,i){let{kind:s,slot:r,i:o}=t;if(e.on=!1,r!=="panel"&&["part","slot","paste","cable","fill","drain"].includes(s)&&!dy(r)&&Object.assign(e,{verified:!1,score:0}),s==="screw"){let a=r==="panel"?e.panel.screws:e.parts[r].screws,l=!a[o];zt(n,"auto")?a.fill(l):a[o]=l}if(s==="part"&&r==="panel")e.panel.on=!1;else if(s==="part"){let{id:a,broken:l,used:c}=e.parts[r];delete e.parts[r];for(let u of Object.keys(Qn))(Qn[u].from===r||Qn[u].to===r)&&delete e.cables[u];for(let u of Object.keys(e.cables))(u===di(r)||u.startsWith("led-")&&(r==="board"||r==="hub"))&&delete e.cables[u];(oe[a].loop||oe[a].water)&&Il(e),e.tidy=!1,(r==="cooler"||r==="cpu")&&(e.paste=!1);let h={id:a,broken:l,used:c};return n.items.push(h),h}if(s==="slot"&&r==="panel"?e.panel={on:!0,screws:[!1,!1]}:s==="slot"&&(n.items.splice(n.items.indexOf(i),1),e.parts[r]={...i,screws:Array(Xp(i.id,r)).fill(!1)},oe[i.id].rad&&(e.parts[r].at=["top","front"][o]),oe[i.id].water&&Il(e),e.tidy=!1),s==="paste"&&(e.paste=!0),s==="cable"){for(let a of zt(n,"cables")?[...$i(e),...Ul(e).map(di)]:[r])e.cables[a]=!0;e.tidy=zt(n,"neat")&&Up(e)}return s==="tie"&&(e.tidy=!0),s==="fill"&&Object.assign(e.coolant,{color:i.coolant,level:e.coolant.level+1,tested:!1}),s==="drain"&&Il(e),s==="dust"&&(zt(n,"blower")?e.dust.fill(!1):e.dust[o]=!1),null}function Wp(n){let e=_r(n);return n.on=e.ok,n.verified=e.ok,e}var fi=(n,e)=>Object.keys(oe).filter(t=>oe[t].type===n&&oe[t].level<=e),Xp=(n,e)=>an[e].screws+(oe[n].loop?5:oe[n].rad?2:0),Xu=(n,e,t,i)=>({id:n,broken:!1,used:t,screws:Array(Xp(n,e)).fill(!0),...i?{at:i}:{}}),Zr=n=>!oe[n].loop&&!oe[n].water,qu=n=>{for(let e of[...$i(n),...Ul(n).map(di)])n.cables[e]=!0};function ta(n,e,t=!0){for(;;){let i=Vu(),s=(c,h)=>{if(zs(i,h,c))return!1;let u=oe[h].rad?Fl(i,oe[h]):null;return i.parts[c]=Xu(h,c,t,u&&Gt(["top","front"].filter(d=>!u[d]),e)),!0},r=c=>Gt(fi(c,n).filter(Zr),e),o=r("ram");if(!["case","psu","board","cpu","cooler","ram1","ssd","gpu"].every(c=>s(c,c==="ram1"?o:r(an[c].type))))continue;e()<.6&&s("ram2",o);let l=r("fan");if(s("fan1",l),e()<.6&&s("fan2",l),e()<.3&&s("fan3",l),n>=3&&e()<.25&&(s("strip1",r("strip")),Ko(i,"strip1")&&delete i.parts.strip1),i.tidy=e()<.5,i.glow={color:Gt(Object.keys(Fs).filter(c=>c!=="Off"),e),effect:Gt(["static","static","rainbow","cycle"],e),fault:""},i.panel={on:!0,screws:[!0,!0]},i.paste=!0,qu(i),t&&(i.dust=i.dust.map(()=>e()<.3)),_r({...i,dust:Array(Np).fill(!0)}).ok)return i}}function Xn(n,e){let t={...n,parts:{},cables:{},paste:!0},i=s=>s in e?e[s]:n.parts[s]?.id;for(let s of kn){let r=i(s);if(!r)continue;if(zs(t,r,s))return null;let o=n.parts[s];if(o?.id===r)t.parts[s]={...o};else{let a;if(oe[r].rad){let l=Fl(t,oe[r]),c=oe[i("gpu")]?.length>oe[t.parts.case.id].maxGpu-$u,h=["ram1","ram2"].some(u=>oe[i(u)]?.tall>50);if(a=!l.top&&!i("fan3")&&!h?"top":!l.front&&!i("fan1")&&!i("fan2")&&!c?"front":null,!a)return null}t.parts[s]=Xu(r,s,!1,a)}}return Ke(t,"cooler")?.loop&&(t.coolant={color:"clear",level:ys,murky:!1,tested:!0}),qu(t),_r(t).ok?t:null}var br=(n,e)=>Cp(n,e,Up(n)),fy=["case","cooler","fans","ram","sleeves"];function qp(n,e,t,i,s=fy){let r=ui[e],o=r.body&&[...r.body,...r.accent],a={},l=d=>Xn(n,{...a,...d}),c=d=>oe[a[d]||n.parts[d]?.id];for(let d of s){let p={fans:"fan",sleeves:"sleeve"}[d]||d,f=d==="fans"?yr.filter(_=>n.parts[_]):d==="ram"?["ram1","ram2"].filter(_=>n.parts[_]):[d];if(!o||!f.length||f.every(_=>c(_)&&o.includes(c(_).tones[0])))continue;let x=_=>["sleeves","fans"].includes(d)&&r.accent.includes(oe[_].tones[0])?0:1,g=fi(p,t).filter(Zr).filter(_=>o.includes(oe[_].tones[0])&&(p!=="ram"||oe[_].gb>=c(f[0]).gb)&&(e!=="ghost"||!oe[_].leds)&&(p!=="cooler"||oe[_].resist<=c("cooler").resist+.02)).sort((_,w)=>x(_)-x(w)||oe[_].price-oe[w].price).find(_=>l(Object.fromEntries(f.map(w=>[w,_]))));if(g)for(let _ of f)a[_]=g}if(e!=="ghost"){let d=fi("strip",t).filter(p=>oe[p].plug===5&&oe[p].leds<40)[0];if(d){for(let p of gr)n.parts[p]&&oe[n.parts[p].id].plug===12&&(a[p]=d);for(let p of r.body?["strip2"]:gr)n.parts[p]||(a[p]=d);!c("board").argb&&!n.parts.hub&&(a.hub="hub")}}else for(let d of gr)n.parts[d]&&(a[d]=null);let h=l({});if(!h)return null;Object.assign(h,{tidy:!0,glow:{color:r.light?Gt(r.light,i):"Ice white",effect:r.effects[0],fault:""}});let u=Gt(Object.keys(Zo).filter(d=>Zo[d].ok(h)),i);return{plan:a,glow:h.glow,wish:u,score:br(h,{theme:e,wish:u}).total,next:h}}var py=[...["psu","cpu","ram1","gpu","ssd","cooler","board"].map(n=>({slot:n})),...["main","cpu","gpu","fan"].map(n=>({cable:n})),{paste:!0}],Ip=[{low:!0},{slot:"cooler"}];function kl(n,e,t,i){let r=[...Ke(n,"cooler").rad&&!Ke(n,"cooler").loop?[...Ip,...Ip]:[],...py].filter(a=>(a.cable?n.cables[a.cable]:a.slot!=="board"||t>=5)&&(!a.low||Ke(n,"cooler").rad!==360&&!n.parts.fan1&&!n.parts.fan2)),o=0;for(let a=0;a<e;a++){let[l]=r.splice(Math.floor(i()*r.length),1);if(!l)break;l.low&&(n.parts.cooler.at="low"),l.slot&&!n.parts[l.slot].broken&&(n.parts[l.slot].broken=!0,o+=Ke(n,l.slot).price),l.cable&&delete n.cables[l.cable],l.paste&&(n.paste=!1)}return o}var Yu=n=>kn.reduce((e,t)=>e+(Ke(n,t)?.price||0),0),xr=n=>Object.values(n).reduce((e,t)=>e+(oe[t]?.price||0),0),Nl=n=>Math.ceil(n/5)*5,Yp=n=>n>=1e3?`${n/1e3} TB`:`${n} GB`,xs={virus:{level:1,xp:40,days:2,make(n){return n.virus=!0,{pay:70,goals:{virus:!0}}}},dust:{level:1,xp:45,days:2,make(n){return n.dust.fill(!0),{pay:80,goals:{clean:!0}}}},ram:{level:1,xp:55,days:3,make(n){delete n.parts.ram2;let e=Ke(n,"ram1");return{words:{now:e.gb,goal:e.gb*2},pay:60+e.price*1.2,plan:{ram2:n.parts.ram1.id},goals:{ram:e.gb*2}}}},storage:{level:2,xp:60,days:3,make(n,e,t){let i=fi("ssd",e).filter(r=>oe[r].gb>Ke(n,"ssd").gb);if(!i.length)return null;let s=Gt(i,t);return{words:{goal:Yp(oe[s].gb)},pay:65+oe[s].price*1.1,plan:{ssd:s},goals:{storage:oe[s].gb}}}},tuneup:{level:2,xp:75,days:2,make(n){return n.virus=!0,n.dust.fill(!0),{pay:135,goals:{virus:!0,clean:!0}}}},replace:{level:2,xp:70,days:3,make(n,e,t){let i=Gt(["gpu","psu","ssd","cooler"],t);n.parts[i].broken=!0;let s=Ke(n,i);return{words:{part:an[i].name,name:s.name},pay:75+s.price*1.1,plan:{[i]:n.parts[i].id}}}},diagnose:{level:2,xp:100,days:3,make(n,e,t){let i=kl(n,1,e,t),{light:s}=_r(n);return{mail:s==="cpu"?"cpuLight":s,pay:120,refund:i,vague:!0}}},hot:{level:3,xp:90,days:3,make(n,e){let t=Xn(n,{cooler:"puck"});if(!t)return null;Object.assign(n,{parts:t.parts,cables:t.cables});for(let r of["fan2","fan3"])delete n.parts[r],delete n.cables[di(r)];if(!_r(n).ok)return null;let i=null;for(let r of fi("cooler",e).filter(Zr)){let o=Ke(n,"board").fans>1?{cooler:r,fan2:"breeze"}:{cooler:r},a=Xn(n,o);a&&(!i||Vi(a)<i.temp)&&(i={plan:o,temp:Vi(a)})}let s=i&&i.temp+3;return!i||Vi(n)-s<6?null:{words:{goal:s},pay:95+xr(i.plan)*1.15,plan:i.plan,goals:{temp:s}}}},loud:{level:3,xp:95,days:3,make(n,e){let t=Xn(n,{cooler:"puck"});if(!t)return null;Object.assign(n,{parts:t.parts,cables:t.cables});let i=(a,l=fi(a,e))=>l.sort((c,h)=>oe[c].noise-oe[h].noise),s={};for(let a of yr)n.parts[a]&&([s[a]]=i("fan"));s.cooler=i("cooler").filter(a=>Zr(a)&&oe[a].noise).find(a=>Xn(n,{...s,cooler:a}));let r=s.cooler&&Xn(n,s),o=r&&gs(r)+1;return!r||gs(n)-o<3?null:{words:{goal:o},pay:100+xr(s)*1.15,plan:s,goals:{noise:o}}}},cpu:{level:3,xp:130,days:4,make(n,e,t){let i=Ke(n,"cpu"),s=[];for(let o of fi("cpu",e)){let a=oe[o];if(a.speed<i.speed*1.2)continue;let l={cpu:o};if(a.socket!==i.socket){let c=fi("board",e).filter(u=>oe[u].socket===a.socket&&oe[u].fans>=yr.filter(d=>n.parts[d]).length)[0],h=c&&fi("ram",e).find(u=>oe[u].ram===oe[c].ram&&oe[u].gb>=Ke(n,"ram1").gb);if(!h)continue;l={cpu:o,board:c,ram1:h,...n.parts.ram2?{ram2:h}:{}}}Xn(n,l)&&s.push(l)}if(!s.length)return null;let r=Gt(s,t);return{words:{goal:oe[r.cpu].speed,name:i.name},pay:120+(r.board?70:0)+xr(r)*1.06,plan:r,goals:{cpu:oe[r.cpu].speed}}}},case:{level:3,xp:150,days:4,make(n,e,t){let i=fi("case",e).filter(r=>oe[r].look>Ke(n,"case").look&&Xn(n,{case:r}));if(!i.length)return null;let s=Gt(i,t);return{words:{goal:"\u2605".repeat(oe[s].look)},pay:190+oe[s].price*1.1,plan:{case:s},goals:{look:oe[s].look}}}},build:{level:3,xp:160,days:5,make(n,e,t){let i=ta(e,t,!1),s={score:Math.floor(Bs(i)*.95/50)*50,ram:Ti(i),storage:Ke(i,"ssd").gb},r=Object.fromEntries(kn.filter(o=>i.parts[o]).map(o=>[o,i.parts[o].id]));if(e>=5&&t()<.4)s.noise=gs(i)+1;else if(e>=5&&t()<.6){let o=Gt(Object.keys(ui),t),a=qp(i,o,e,t);if(a?.score>=65){Object.assign(r,a.plan);for(let l of Object.keys(r))r[l]||delete r[l];return Object.assign(s,{style:{theme:o,wish:a.wish},score:Math.floor(Bs(a.next)*.95/50)*50,ram:Ti(a.next)}),{mail:"showpiece",words:jp(o,a.wish),pay:xr(r)*1.03+260,plan:r,glow:a.glow,goals:s,fresh:!0}}}return{pay:Yu(i)*1.03+180,plan:r,goals:s,fresh:!0}}},double:{level:4,xp:150,days:4,make(n,e,t){return{refund:kl(n,2,e,t),pay:190,vague:!0}}},score:{level:4,xp:130,days:4,make(n,e,t){let i=fi("gpu",e).filter(Zr).map(a=>[a,Xn(n,{gpu:a})]).filter(([,a])=>a&&Bs(a)>Bs(n)*1.1);if(!i.length)return null;let[s,r]=Gt(i,t),o=Math.floor(Bs(r)*.98/50)*50;return{words:{now:Bs(n).toLocaleString("en-US"),goal:o.toLocaleString("en-US")},pay:110+oe[s].price*1.08,plan:{gpu:s},goals:{score:o}}}}},jp=(n,e)=>({theme:ui[n].name,words:ui[n].words,wish:Zo[e]?.text||"something nice inside"});function my(n){let e=Xn(n,{cooler:"tidepool",fan3:null});return e?(Object.assign(n,{parts:e.parts,cables:e.cables,coolant:{...e.coolant,color:"pink"}}),n.parts.cooler.used=!0,!0):!1}Object.assign(xs,{style:{level:4,xp:140,days:4,make(n,e,t){let i=Gt(Object.keys(ui),t),s=qp(n,i,e,t);return!s||s.score<65||!Object.keys(s.plan).length||br(n,{theme:i,wish:s.wish}).total>=60?null:{words:jp(i,s.wish),pay:170+xr(s.plan)*1.1,plan:s.plan,glow:s.glow,goals:{style:{theme:i,wish:s.wish}}}}},lights:{level:4,xp:80,days:3,make(n,e,t){let i=Gt(["glowline","glowline","silk"].filter(r=>oe[r].level<=e),t);if(!i)return null;for(let r of["strip1","strip2"])n.parts[r]=Xu(i,r,!0);if(mr(n).some(r=>oe[n.parts[r].id].plug===5&&Ko(n,r))||(qu(n),Gi(n).over))return null;let s=Gt(["odd","half","plug"],t);return s==="plug"?delete n.cables[di("strip2")]:n.glow.fault=s,{mail:`lights-${s}`,pay:95,goals:{lights:!0}}}},liquid:{level:5,xp:120,days:4,make(n,e,t){if(Ke(n,"cooler").rad)return null;let i=fi("cooler",e).filter(r=>oe[r].rad&&Zr(r)).flatMap(r=>[{cooler:r},{cooler:r,fan3:null}]).filter(r=>Xn(n,r));if(!i.length)return null;let s=Gt(i,t);return{words:{name:Ke(n,"cooler").name},pay:130+xr(s)*1.12,plan:s,goals:{liquid:!0}}}},loop:{level:8,xp:260,days:6,make(n){let e=[{cooler:"tidepool"},{cooler:"tidepool",fan3:null}].find(t=>Xn(n,t));return e?{pay:1300,plan:e,goals:{loop:!0}}:null}},loopfix:{level:8,xp:150,days:5,make(n,e,t){if(!my(n))return null;let i=t()<.5;return i?n.coolant.murky=!0:(n.parts.cooler.screws[4+Math.floor(t()*3)]=!1,n.coolant.level=2),n.coolant.tested=!1,{mail:i?"loop-murky":"loop-leak",pay:240,goals:{loop:!0}}}}});var Zp=Object.keys(xs),gy=["virus","dust","tuneup","diagnose","replace"];function xy(n,e,t){let i=[...n.inbox,...n.jobs,...n.pickups,...n.callers.map(r=>r.job)].map(r=>r.name),s=Object.keys(ms).filter(r=>ms[r].likes.includes(e)&&!i.includes(r)&&(n.regulars[r]?.bad||0)<2);return s.length&&t()<.4?Gt(s,t):Gt(Nu.filter(r=>!i.includes(r)),t)}var ju=n=>kn.filter(e=>n.parts[e]?.broken);function na(n,e,t=Math.random,i=!1,s=!1){let r=Jt(n);for(;;){let o=ta(r,t),a=xs[e].make(o,r,t);if(!a){t()<.03&&(e="virus");continue}let{fresh:l,words:c={},mail:h=e,...u}=a,d=l?Vu():o,p=Object.fromEntries(kn.filter(b=>d.parts[b]).map(b=>[b,d.parts[b].id])),f=xy(n,e,t),x=b=>b.replace(/\{(\w+)\}/g,(v,M)=>c[M]),[m,g]=Gt(xp[h],t).map(x),_={id:n.nextId++,type:e,name:f,subject:m,goals:{},refund:0,plan:{},...u,days:xs[e].days,xp:xs[e].xp,arrived:n.day,pc:d,before:p,brokenBefore:ju(d)};_.deposit=xr(_.plan),_.pay=Nl(_.pay+Math.max(0,_.pay-_.deposit)*Xl(n)*l0),i&&r>=2&&gy.includes(e)&&t()<.35&&(_.rush={by:Gt([12,13,14,15,16],t)*60,extra:Nl((_.pay-_.deposit)*.4)},_.days=0,g+=` I need it back today by ${Xi(_.rush.by)}. I will pay extra.`);let w=ms[f];if(w){let b=n.regulars[f]?.last;g=[w.hello,b&&(b>=4?w.warm:w.cold),g,!s&&w.bye].filter(Boolean).join(" ")}return _.text=g,s&&(_.inPerson=!0),_}}var Xi=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function yy({pc:n,before:e,goals:t}){let i=l=>oe[e[l]],s=t.style||t.liquid||t.loop,r=(l,c,h)=>h.reduce((u,d)=>u+(l(d)?.[c]||0),0),o=l=>Ke(n,l),a=(l,...c)=>r(o,l,c)>=r(i,l,c);return a("speed","cpu")&&a("speed","gpu")&&a("gb","ssd")&&a("gb","ram1","ram2")&&(t.noise||t.style||a("price","psu"))&&(t.noise||t.temp||t.cpu||s||a("price","cooler"))&&(t.cpu||a("price","board"))&&(t.look||t.style||a("price","case"))&&(t.noise||s||yr.filter(l=>n.parts[l]).length>=yr.filter(l=>e[l]).length)}function Hl(n){let{pc:e,goals:t,before:i,type:s}=n,r=[],o=(a,l)=>r.push({text:a,ok:!!l,must:!0});if(t.virus&&o("No viruses",!e.virus),t.clean&&o("No dust",!e.dust.includes(!0)),t.ram&&o(`At least ${t.ram} GB of memory`,Ti(e)>=t.ram),t.storage&&o(`At least ${Yp(t.storage)} of storage`,(Ke(e,"ssd")?.gb||0)>=t.storage),t.cpu&&o(`Processor speed of ${t.cpu} or more`,(Ke(e,"cpu")?.speed||0)>=t.cpu),t.look&&o(`Case with ${"\u2605".repeat(t.look)} looks or better`,(Ke(e,"case")?.look||0)>=t.look),t.score&&o(`FrameMark score of ${t.score.toLocaleString("en-US")} or more`,e.score>=t.score),t.style){let a=br(e,t.style).total;o(`${ui[t.style.theme].name} style of 60 or more (now ${a})`,a>=60)}return t.lights&&o("Every light working, and in step",!e.glow.fault&&!Gi(e).dark&&Gi(e).lit.length),t.liquid&&o("Liquid cooling fitted",Ke(e,"cooler")?.rad),t.loop&&(o("Cooled by a water loop",Ke(e,"cooler")?.loop),o("Loop left full overnight without a drip",e.coolant.tested)),t.temp&&o(`${t.temp} \xB0C or cooler`,e.verified&&Vi(e)<=t.temp),t.noise&&o(`${t.noise} dB or quieter`,e.verified&&gs(e)<=t.noise),o("Seen starting up properly",e.verified),Object.keys(i).length&&o("No part swapped for a weaker one",yy(n)),o("Every screw tight",!uy(e)),o("Side panel on",e.panel.on),!t.clean&&Object.keys(i).length&&r.push({text:"Extra star: leave it free of dust",ok:!e.dust.includes(!0),must:!1}),r}function Jt(n){return Hu.filter(e=>n.xp>=e).length}var Gl=n=>Hu[Jt(n)]??null,Hs=n=>(zt(n,"shelf")?5:3)+(Ai(n,"bench2")?1:0),ia=(n,e)=>e.days+(zt(n,"patience")&&!e.rush?1:0),Kr=(n,e)=>e.due-n.day,Jr=(n,e)=>!!e.rush&&(n.day>e.arrived||n.time>e.rush.by),Zu=(n,e)=>Math.round(oe[e.id].price*(e.used?zt(n,"salvage")?.4:.25:.8)),Vl=(n,e)=>Math.round(oe[e].price*(zt(n,"bulk")?.95:1)),sa=(n,e)=>zt(n,"trade")?e==="slow"?0:Dl[e].price/2:Dl[e].price;function Ku(n=Math.random,e=!1){let t={v:2,relaxed:e,day:1,time:jr,cash:300,xp:0,ratings:[],regulars:{},notes:[],inbox:[],jobs:[],market:[],items:[],orders:[],tools:[],fit:zu(),display:[],bench:null,nextId:1,today:{cash:300,done:0},...Bu()};for(let i of["virus","dust","ram"])t.inbox.push(na(t,i,n));return Ju(t,n),t}function Lp(n){let e=({pc:t})=>Object.values(t.parts).every(i=>oe[i.id]);for(let t of["inbox","jobs","market"])n[t]=n[t].filter(e);n.callers=n.callers.filter(t=>e(t.job)),n.items=n.items.filter(t=>oe[t.id]),n.orders=n.orders.filter(t=>oe[t]),n.fit??=zu(),n.display=(n.display||[]).filter(e),n.fit.owned=n.fit.owned.filter(t=>$t[t]);for(let t of Object.keys(jo))$t[n.fit[t]]?.kind!==t&&(n.fit[t]=zu()[t]);return n.jobs.some(t=>t.id===n.bench)||(n.bench=n.jobs[0]?.id??null),n}function Kp(n,e=Math.random){if(n?.v===2){for(let[h,u]of Object.entries(Bu(n.ratings)))n[h]??=u;for(let h of[...n.inbox,...n.jobs,...n.market]){let u=Vu();for(let d of["tidy","glow","coolant"])h.pc[d]??=u[d];h.brokenBefore??=ju(h.pc)}return Lp(n)}if(n?.v!==1)return null;let{day:t,cash:i,xp:s,ratings:r,tools:o,items:a,orders:l}=n,c={...Ku(e),day:t,cash:i,xp:s,ratings:r,tools:o,items:a,orders:l,today:{cash:i,done:0},...Bu(r)};Lp(c),c.inbox=[];for(let h of["virus","dust","ram"])c.inbox.push(na(c,h,e));return Ju(c,e),c}function Ei(n,e,t,i){e&&(n.cash+=e,n.ledger=[...n.ledger,{day:n.day,amount:e,text:t,kind:i}].slice(-200))}function Qo(n,e,t,i,s){n.mails=[...n.mails,{id:n.nextId++,day:n.day,kind:e,from:t,subject:i,text:s,read:!1}].slice(-30)}function Jp(n,{name:e,stars:t,style:i=0,finale:s}){if(s)return hi[s-1].thanks||"It started. I heard it start.";let r=ms[e];if(r&&t!==4)return t===5?r.joy:r.cross;let o=i>=75&&t===5?Rl.style:Rl[t]||Rl[1];return o[n.ratings.length%o.length]}function _y(n,e){let t=n.reviews.filter(r=>r.day===n.day-1),i=t.find(r=>r.stars<=2),s=t.find(r=>r.stars===5);if(i)Qo(n,"person",i.name,"About my PC",`${i.text} I have left a review. It is not a nice one.`);else if(s&&e()<.5){let[r,o]=Gt(Sp,e);Qo(n,"person",s.name,r,o)}if(e()<.35){let[r,o,a]=Gt(Mp,e);Qo(n,"junk",r,o,a)}}function Qp(n,e=Math.random){if(!n.virus)return[];let t=(i,s,r)=>[...i].map(o=>[e(),o]).sort((o,a)=>o[0]-a[0]).slice(0,s).map(([,[o,a,l]])=>({name:o,where:a,opened:l,own:r}));return n.found||=[...t(_p,5,!1),...t(vp,3,!0)].sort((i,s)=>i.name.localeCompare(s.name)),n.found}function e0(n,e){let{pc:t}=n,i=t.found.filter((o,a)=>e.includes(a));t.found=t.found.filter(o=>!i.includes(o));let s=i.filter(o=>o.own).map(o=>o.name);s.length&&n.type!=="flip"&&(n.lost=[...n.lost||[],...s]);let r=t.found.filter(o=>!o.own).length;return r||(t.virus=!1,t.found=null),{gone:i.length,lost:s,left:r}}var Bu=(n=[])=>({ledger:[],mails:[],reviews:[],callers:[],pickups:[],goals:[],finale:0,rep:Math.max(0,n.reduce((e,t)=>e+Uu[t],0)),tally:{served:n.length,streak:0,best:0,counter:0,rush:0,flips:0,style:0,loops:0}}),Wi=n=>Hi.filter(e=>n.rep>=e.at).length-1;function t0(n){let e=Object.keys(wi).filter(t=>!n.goals.includes(t)&&wi[t].now(n)>=wi[t].of);for(let t of e)n.goals.push(t),Ei(n,wi[t].cash,`Goal: ${wi[t].name}`,"goals"),n.rep+=wp;return e}var vy=90,by=4;function Ju(n,e){let t=Wi(n),i=Jt(n),s=1+(e()<.3+t*.15?1:0)+(t>=3&&e()<.5?1:0),r=Zp.filter(a=>xs[a].level<=i&&a!=="build");n.callers=[];for(let a=0;a<s;a++){let l=Math.round(jr+30+(a+e())*390/s);n.callers.push({at:l,came:!1,job:na(n,Gt(r,e),e,!n.relaxed&&l<jr+90,!0)})}(n.finale>0||Wi(n)===Hi.length-1&&i>=Cl)&&n.finale<hi.length&&!n.jobs.some(a=>a.finale)&&n.callers.unshift({at:jr+15,came:!1,job:My(n,n.finale,e)})}function My(n,e,t){let{type:i,wants:s,bonus:r,xp:o,days:a,subject:l,text:c}=hi[e],h=e===hi.length-1,u;do u=na(h?{...n,xp:0}:n,i,t);while(s&&!u.goals[s]);return Object.assign(u,{id:n.nextId++,name:"R.",subject:l,text:c,xp:o,days:a,inPerson:!0,finale:e+1,pay:u.pay+r}),h&&(u.refund+=kl(u.pc,1,Jt(n),t),u.pc.virus=!0,u.pc.dust.fill(!0),Object.assign(u,{pay:50,goals:{virus:!0,clean:!0},brokenBefore:ju(u.pc)})),u}function n0(n){let{callers:e,pickups:t,time:i}=n,s={};e[0]?.came&&i>=e[0].until&&!n.relaxed&&!e[0].job.finale&&(s.left=e.shift().job.name,n.rep=Math.max(0,n.rep-1));let r=e[0];if(r?.came)return{...s,caller:r};let o=t.find(a=>a.came)||t.find(a=>a.at<=i);return o?(s.came=!o.came,o.came=!0,{...s,pickup:o}):r&&r.at<=i?(r.came=!0,r.until=i+vy,{...s,came:!0,caller:r}):s}function i0(n){let[{job:e}]=n.callers;n.inbox.push(e);let t=ed(n,e.id);return t?n.inbox.pop():n.callers.shift(),t}var s0=n=>n.callers.shift();function Qu(n,e){return n.pickups.splice(n.pickups.indexOf(e),1),x0(n,e)}function ed(n,e){if(n.jobs.length>=Hs(n))return"Your shelf is full.";let t=n.inbox.findIndex(s=>s.id===e);if(Jr(n,n.inbox[t]))return"Too late for that one. They found someone else.";let[i]=n.inbox.splice(t,1);return i.due=n.day+ia(n,i),Ei(n,i.deposit,`Deposit from ${i.name}`,"jobs"),n.jobs.push(i),n.bench??=i.id,""}function r0(n,e,t){let i=e.reduce((r,o)=>r+Vl(n,o),0)+sa(n,t);if(n.cash-i<Ll)return`That would take you past your ${-Ll} dollar overdraft.`;Ei(n,-i,`Parts & Parcel, ${e.length} part${e.length===1?"":"s"}`,"parts");let s=[...new Set(e)].map(r=>`${e.filter(o=>o===r).length} \xD7 ${oe[r].name}`);return Qo(n,"receipt","Parts & Parcel",`Your order: $${i.toLocaleString("en-US")}`,`${s.join(", ")}. ${t==="fast"?"Already with you, we hope.":"It will be on your doorstep in the morning."} Thank you for keeping us in cardboard.`),t==="fast"?n.items.push(...e.map(r=>({id:r,broken:!1,used:!1}))):n.orders.push(...e),""}function o0(n,e){Ei(n,Zu(n,e),`Sold ${oe[e.id].name}`,"parts"),n.items.splice(n.items.indexOf(e),1)}var Sy=Hu.at(-1);function ra(n){return Jt(n)-1+Math.max(0,Math.floor((n.xp-Sy)/1e3))-n.tools.filter(t=>on[t]&&!on[t].price).length}function $l(n,e){let{price:t,level:i,needs:s}=on[e];return zt(n,e)?"You have this already.":s&&!zt(n,s)?`Needs ${on[s].name}`:t?Jt(n)<i?`Needs level ${i}`:n.cash<t?"You cannot afford that yet":"":ra(n)>0?"":"Needs a skill point"}function a0(n,e){let t=$l(n,e);return t||(Ei(n,-(on[e].price||0),on[e].name,"shop"),n.tools.push(e),"")}var l0=.02,zu=()=>({owned:[],paint:"teal",floor:"boards",lamps:"shades",sleeves:"rolled"}),Ai=(n,e)=>!$t[e].price||n.fit.owned.includes(e),Wl=n=>{let e=Math.max(...Object.keys(ui).map(t=>br(n,{theme:t}).total));return[60,75,90].filter(t=>e>=t).length};function Xl(n){let e={};for(let t of n.fit.owned){let{kind:i,appeal:s}=$t[t],r=i==="extra"?t:i;e[r]=Math.max(e[r]||0,s)}return Wi(n)+Object.values(e).reduce((t,i)=>t+i,0)+n.display.reduce((t,i)=>t+Wl(i.pc),0)}var c0=n=>Math.round(Xl(n)*l0*100);function td(n,e){let{price:t,level:i}=$t[e];return Ai(n,e)?"":Jt(n)<i?`Needs level ${i}`:n.cash<t?"You cannot afford that yet":""}function h0(n,e){let t=td(n,e);if(t)return t;let{kind:i,price:s}=$t[e];return Ai(n,e)||(Ei(n,-s,$t[e].name,"shop"),n.fit.owned.push(e)),jo[i]&&(n.fit[i]=e),""}var nd=n=>Ai(n,"window")&&n.display.length<Pl;function u0(n,e){return e.type!=="flip"||!nd(n)||Hl(e).some(t=>t.must&&!t.ok)?!1:(n.display.push({pc:e.pc,subject:e.subject,paid:e.paid,xp:e.xp}),Ol(n,e),!0)}function d0(n,e){let[{pc:t,paid:i,xp:s}]=n.display.splice(e,1);return f0(n,t,i,s)}function f0(n,e,t,i){let s=Jt(n),r=Mr(n,e);return Ei(n,r,"Sold a repaired PC","used"),n.xp+=i,n.today.done+=1,n.tally.flips+=1,{type:"flip",pay:r,profit:r-t,xp:i,level:Jt(n)>s?Jt(n):0}}var oa=n=>n>1&&Math.abs(Math.sin(n*78.233)*43758.5453)%1<.26,Mr=(n,e)=>Nl(Yu(e)*(zt(n,"restorer")?.68:.62));function Dp(n,e=Math.random){let t=Jt(n),i=ta(t,e),s=Yu(i)*.62,r=e();return kl(i,r<.15?0:r<.55?1:r<.85?2:3,t,e),i.virus=e()<.3,i.dust=i.dust.map(()=>e()<.6),{id:n.nextId++,seller:Gt(Nu,e),note:Gt(yp,e),price:Nl(s*(.5+e()*.35)),arrived:n.day,pc:i}}function p0(n,e){let t=n.market.find(i=>i.id===e);return n.jobs.length>=Hs(n)?"Your shelf is full.":n.cash<t.price?"You cannot afford that.":(Ei(n,-t.price,`Loft Finds, from ${t.seller}`,"used"),n.market.splice(n.market.indexOf(t),1),n.jobs.push({id:e,type:"flip",name:"Your own",subject:`PC from ${t.seller}`,text:`\u201C${t.note}\u201D`,goals:{virus:!0},before:{},plan:{},pay:0,refund:0,deposit:0,paid:t.price,xp:60,due:null,pc:t.pc}),n.bench??=e,"")}function Ol(n,e){n.jobs.splice(n.jobs.indexOf(e),1),n.bench===e.id&&(n.bench=n.jobs[0]?.id??null)}function m0(n,e,t,i){n.ratings.push(t),n.reviews=[...n.reviews,{name:e.name,stars:t,text:i,day:n.day}].slice(-60),n.rep=Math.max(0,n.rep+Uu[t]),n.tally.streak=t===5?n.tally.streak+1:0,n.tally.best=Math.max(n.tally.best,n.tally.streak),ms[e.name]&&(n.regulars[e.name]={last:t,bad:(n.regulars[e.name]?.bad||0)+(t<=3?1:0)})}function g0(n,e){let t=Hl(e);if(t.some(p=>p.must&&!p.ok))return null;if(e.type==="flip")return Ol(n,e),f0(n,e.pc,e.paid,e.xp);let i=Math.max(0,-Kr(n,e)),s=Jr(n,e),r=Math.max(1,(t.every(p=>p.ok)?5:4)-i-(s?1:0)-(e.lost?1:0)),o=ms[e.name]&&(n.regulars[e.name]?.last||0)>=4,a=r===5?Math.round((e.pay-e.deposit)*(o?.3:.15)*(zt(n,"charm")?1.5:1)):0,l=e.rush&&!s?e.rush.extra:0,c=e.goals.style?br(e.pc,e.goals.style).total:0,h=Math.round(e.xp*r*(c>=90?1.5:1)/5),u=c>=75?Math.round((e.pay-e.deposit)*(c>=90?.5:.25)*(zt(n,"stylist")?1.5:1)):0;Ol(n,e);let d={type:e.type,name:e.name,stars:r,pay:e.pay,due:e.pay-e.deposit+e.refund+a+l+u,refund:e.refund,tip:a,extra:l,style:c,praise:u,missed:s,late:i,lost:e.lost?.length||0,xp:h,loop:!!e.goals.loop,finale:e.finale||0};return e.inPerson?(n.pickups.push({...d,at:n.time+by,came:!1,inPerson:!0,box:e.pc.parts.case.id}),{waiting:!0,name:e.name}):x0(n,d)}function x0(n,e){let t=Jt(n),{tally:i}=n;return e.words=Jp(n,e),Ei(n,e.due,`${e.name}, job done`,"jobs"),n.xp+=e.xp,m0(n,e,e.stars,e.words),n.today.done+=1,i.served+=1,e.inPerson&&(i.counter+=1),e.extra&&(i.rush+=1),e.loop&&(i.loops+=1),i.style=Math.max(i.style,e.style),e.finale&&(n.finale=Math.max(n.finale,e.finale)),e.finale===hi.length&&(n.keepsake=e.box),{...e,level:Jt(n)>t?Jt(n):0}}function id({pc:n,before:e,brokenBefore:t=[]}){let i=(s,r)=>kn.filter(o=>an[o].type===s).reduce((o,a)=>o+(oe[r(a)]?.price||0),0);return[...new Set(kn.map(s=>an[s].type))].reduce((s,r)=>s+Math.max(0,i(r,o=>e[o])-i(r,o=>(!n.parts[o]?.broken||t.includes(o))&&n.parts[o]?.id)),0)}function sd(n,e){if(e.type==="flip")for(let{id:t,broken:i,used:s}of Object.values(e.pc.parts))n.items.push({id:t,broken:i,used:s});else Ei(n,-(e.deposit+id(e)),`Refund to ${e.name}`,"jobs"),m0(n,e,1,Jp(n,{name:e.name,stars:1}));Ol(n,e)}function y0(n,e=Math.random){let t=Jt(n),i=[];for(;n.pickups.length;)i.push(Qu(n,n.pickups[0]));let s={handed:i,level:Jt(n)>t?Jt(n):0,done:n.today.done,delivered:n.orders.length,mail:0,bill:0,collected:[]};n.day+=1,n.time=jr;for(let u of n.jobs.filter(d=>d.type!=="flip"&&-Kr(n,d)>=Gu)){let{cash:d}=n;sd(n,u),s.collected.push({name:u.name,cost:d-n.cash})}s.earned=n.cash-n.today.cash;for(let{pc:u}of n.jobs)!Ke(u,"cooler")?.loop||u.coolant.level<ys||(u.parts.cooler.screws.includes(!1)?(Il(u),s.puddles=(s.puddles||0)+1):u.coolant.murky||(u.coolant.tested=!0));n.items.push(...n.orders.map(u=>({id:u,broken:!1,used:!1}))),n.orders=[],n.day%ea===0&&(s.bill=Jo,Ei(n,-Jo,"Rent and power","rent"),Qo(n,"bank","Piggybank","Rent and power paid",`$${Jo} has left your account for rent and power. The next one is due on day ${n.day+ea}.`)),n.inbox=n.inbox.filter(u=>!u.rush&&n.day-u.arrived<3);let r=Jt(n),o=Zp.filter(u=>xs[u].level<=r),a=[...o,...o.filter(u=>xs[u].level>=2),...o.filter(u=>xs[u].level>=3)],l=(u,d)=>{n.inbox.push(na(n,u,e,d)),s.mail+=1};n.inbox.some(u=>u.type==="virus"||u.type==="dust")||l(Gt(["virus","dust"],e),!1);let c=zt(n,"word")?1:0,h=1+Math.floor(e()*2)+(r>=4?1:0)+c;for(let u=0;u<h&&n.inbox.length<7+c;u++)l(Gt(a,e),!n.relaxed);return n.market=n.market.filter(u=>n.day-u.arrived<2),r>=2&&n.market.length<2&&n.market.push(Dp(n,e)),r>=4&&n.market.length<2&&e()<.5&&n.market.push(Dp(n,e)),Ju(n,e),_y(n,e),n.today={cash:n.cash,done:0},s}var Js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lm=0,Xd=1,cm=2;var Xa=1,hm=2,Io=3,er=0,Pn=1,pn=2,Rs=0,Lo=1,Nr=2,qd=3,Yd=4,um=5;var Or=100,dm=101,fm=102,pm=103,mm=104,gm=200,xm=201,ym=202,_m=203,jd=204,Zd=205,vm=206,bm=207,Mm=208,Sm=209,wm=210,Tm=211,Em=212,Am=213,Rm=214,wc=0,Tc=1,Ec=2,mo=3,Ac=4,Rc=5,Cc=6,Pc=7,ah=0,Cm=1,Pm=2,ns=0,qa=1,Ya=2,ja=3,Ur=4,Za=5,Ka=6,Ja=7,kd="attached",Im="detached",Kd=300,Cs=301,tr=302,Qa=303,el=304,go=1e3,ji=1001,Ic=1002,en=1003,lh=1004;var Jd=1005;var Vn=1006,Lm=1007;var Fr=1008;var Yn=1009,Qd=1010,ef=1011,Do=1012,ch=1013,Ni=1014,Fn=1015,yn=1016,hh=1017,uh=1018,Br=1020,tf=35902,nf=35899,sf=1021,rf=1022,xi=1023,Ki=1026,is=1027,dh=1028,fh=1029,nr=1030,ph=1031;var mh=1033,tl=33776,nl=33777,il=33778,sl=33779,gh=35840,xh=35841,yh=35842,_h=35843,vh=36196,bh=37492,Mh=37496,Sh=37488,wh=37489,rl=37490,Th=37491,Eh=37808,Ah=37809,Rh=37810,Ch=37811,Ph=37812,Ih=37813,Lh=37814,Dh=37815,kh=37816,Nh=37817,Oh=37818,Uh=37819,Fh=37820,Bh=37821,zh=36492,Hh=36494,Gh=36495,Vh=36283,$h=36284,ol=36285,Wh=36286;var va=2300,Lc=2301,Mc=2302,Nd=2303,Od=2400,Ud=2401,Fd=2402;var Dm=3200;var al=0,km=1,Ps="",Gn="srgb",ba="srgb-linear",Ma="linear",Pt="srgb";var Sc=7680;var Nm=519,Om=512,Um=513,Fm=514,of=515,Bm=516,zm=517,af=518,lf=519,Hm=35044;var cf="300 es",mi=2e3,xo=2001;function wy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Ty={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ty.Float16Array=Float16Array);function Ey(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gm(){let n=Sa("canvas");return n.style.display="block",n}var _0={},yo=null;function hf(...n){let e="THREE."+n.shift();yo?yo("log",e,...n):console.log(e,...n)}function Vm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=Vm(n);let e="THREE."+n.shift();if(yo)yo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=Vm(n);let e="THREE."+n.shift();if(yo)yo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Zi(...n){let e=n.join(" ");e in _0||(_0[e]=!0,Je(...n))}function $m(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Wm={[wc]:wc,[Ec]:Cc,[Ac]:Ac,[mo]:Rc,[Tc]:Tc,[Cc]:Ec,[Pc]:Pc,[Rc]:mo},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],v0=1234567,ga=Math.PI/180,Rr=180/Math.PI;function zr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function uf(n,e){return(n%e+e)%e}function Ay(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ry(n,e,t){return n!==e?(t-n)/(e-n):0}function xa(n,e,t){return(1-t)*n+t*e}function Cy(n,e,t,i){return xa(n,e,1-Math.exp(-t*i))}function Py(n,e=1){return e-Math.abs(uf(n,e*2)-e)}function Iy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ly(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Dy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ky(n,e){return n+Math.random()*(e-n)}function Ny(n){return n*(.5-Math.random())}function Oy(n){n!==void 0&&(v0=n);let e=v0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uy(n){return n*ga}function Fy(n){return n*Rr}function By(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function zy(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ll(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Hy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),f=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*f,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*f,a*c);break;case"ZYZ":n.set(l*f,l*p,a*h,a*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function df(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=df(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function qm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=df(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xh={DEG2RAD:ga,RAD2DEG:Rr,generateUUID:zr,clamp:dt,euclideanModulo:uf,mapLinear:Ay,inverseLerp:Ry,lerp:xa,damp:Cy,pingpong:Py,smoothstep:Iy,smootherstep:Ly,randInt:Dy,randFloat:ky,randFloatSpread:Ny,seededRandom:Oy,degToRad:Uy,radToDeg:Fy,isPowerOfTwo:By,ceilPowerOfTwo:zy,floorPowerOfTwo:ll,setQuaternionFromProperEuler:Hy,normalize:qm,denormalize:Xm},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],f=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*x;m<0&&(d=-d,p=-p,f=-f,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w,l=l*g+d*a,c=c*g+p*a,h=h*g+f*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+p*a,h=h*g+f*a,u=u*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return e[t]=a*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-a*p,e[t+2]=c*f+h*p+a*d-l*u,e[t+3]=h*f-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(b0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(b0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return od.copy(this).projectOnVector(e),this.sub(od)}reflect(e){return this.sub(od.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},od=new k,b0=new ii,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],x=s[0],m=s[3],g=s[6],_=s[1],w=s[4],b=s[7],v=s[2],M=s[5],y=s[8];return r[0]=o*x+a*_+l*v,r[3]=o*m+a*w+l*M,r[6]=o*g+a*b+l*y,r[1]=c*x+h*_+u*v,r[4]=c*m+h*w+u*M,r[7]=c*g+h*b+u*y,r[2]=d*x+p*_+f*v,r[5]=d*m+p*w+f*M,r[8]=d*g+p*b+f*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,f=t*u+i*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ad.makeScale(e,t)),this}rotate(e){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ad.makeRotation(-e)),this}translate(e,t){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ad.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ad=new at,M0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),S0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gy(){let n={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=po(s.r),s.g=po(s.g),s.b=po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ba]:{primaries:e,whitePoint:i,transfer:Ma,toXYZ:M0,fromXYZ:S0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:M0,fromXYZ:S0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}var xt=Gy();function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qr,Dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qr===void 0&&(Qr=Sa("canvas")),Qr.width=e.width,Qr.height=e.height;let s=Qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ws(t[i]/255)*255):t[i]=ws(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vy=0,_o=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ld(s[o].image)):r.push(ld(s[o]))}else r=ld(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ld(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var $y=0,cd=new k,$n=class n extends Li{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ji,s=ji,r=Vn,o=Fr,a=xi,l=Yn,c=n.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=zr(),this.name="",this.source=new _o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cd).x}get height(){return this.source.getSize(cd).y}get depth(){return this.source.getSize(cd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case go:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case go:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Kd;$n.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(p+1)/2,v=(g+1)/2,M=(h+d)/4,y=(u+x)/4,S=(f+m)/4;return w>b&&w>v?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=y/i):b>v?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=S/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=y/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Li{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _o(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wa=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,d,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,p,f,x,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,p,f,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/eo.setFromMatrixColumn(e,0).length(),r=1/eo.setFromMatrixColumn(e,1).length(),o=1/eo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,f=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=f+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;t[0]=d+x*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-f,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,f=a*h,x=a*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,f=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=f*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,f=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wy,e,Xy)}lookAt(e,t,i){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Gs.crossVectors(i,ei),Gs.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Gs.crossVectors(i,ei)),Gs.normalize(),ql.crossVectors(ei,Gs),s[0]=Gs.x,s[4]=ql.x,s[8]=ei.x,s[1]=Gs.y,s[5]=ql.y,s[9]=ei.y,s[2]=Gs.z,s[6]=ql.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],x=i[6],m=i[10],g=i[14],_=i[3],w=i[7],b=i[11],v=i[15],M=s[0],y=s[4],S=s[8],R=s[12],A=s[1],D=s[5],U=s[9],P=s[13],H=s[2],q=s[6],L=s[10],I=s[14],F=s[3],V=s[7],$=s[11],ae=s[15];return r[0]=o*M+a*A+l*H+c*F,r[4]=o*y+a*D+l*q+c*V,r[8]=o*S+a*U+l*L+c*$,r[12]=o*R+a*P+l*I+c*ae,r[1]=h*M+u*A+d*H+p*F,r[5]=h*y+u*D+d*q+p*V,r[9]=h*S+u*U+d*L+p*$,r[13]=h*R+u*P+d*I+p*ae,r[2]=f*M+x*A+m*H+g*F,r[6]=f*y+x*D+m*q+g*V,r[10]=f*S+x*U+m*L+g*$,r[14]=f*R+x*P+m*I+g*ae,r[3]=_*M+w*A+b*H+v*F,r[7]=_*y+w*D+b*q+v*V,r[11]=_*S+w*U+b*L+v*$,r[15]=_*R+w*P+b*I+v*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],x=e[7],m=e[11],g=e[15],_=l*p-c*d,w=a*p-c*u,b=a*d-l*u,v=o*p-c*h,M=o*d-l*h,y=o*u-a*h;return t*(x*_-m*w+g*b)-i*(f*_-m*v+g*M)+s*(f*w-x*v+g*y)-r*(f*b-x*M+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],x=e[13],m=e[14],g=e[15],_=t*a-i*o,w=t*l-s*o,b=t*c-r*o,v=i*l-s*a,M=i*c-r*a,y=s*c-r*l,S=h*x-u*f,R=h*m-d*f,A=h*g-p*f,D=u*m-d*x,U=u*g-p*x,P=d*g-p*m,H=_*P-w*U+b*D+v*A-M*R+y*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return e[0]=(a*P-l*U+c*D)*q,e[1]=(s*U-i*P-r*D)*q,e[2]=(x*y-m*M+g*v)*q,e[3]=(d*M-u*y-p*v)*q,e[4]=(l*A-o*P-c*R)*q,e[5]=(t*P-s*A+r*R)*q,e[6]=(m*b-f*y-g*w)*q,e[7]=(h*y-d*b+p*w)*q,e[8]=(o*U-a*A+c*S)*q,e[9]=(i*A-t*U-r*S)*q,e[10]=(f*M-x*b+g*_)*q,e[11]=(u*b-h*M-p*_)*q,e[12]=(a*R-o*D-l*S)*q,e[13]=(t*D-i*R+s*S)*q,e[14]=(x*w-f*v-m*_)*q,e[15]=(h*v-u*w+d*_)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,f=r*u,x=o*h,m=o*u,g=a*u,_=l*c,w=l*h,b=l*u,v=i.x,M=i.y,y=i.z;return s[0]=(1-(x+g))*v,s[1]=(p+b)*v,s[2]=(f-w)*v,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(d+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(f+w)*y,s[9]=(m-_)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=eo.set(s[0],s[1],s[2]).length(),a=eo.set(s[4],s[5],s[6]).length(),l=eo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ri.copy(this);let c=1/o,h=1/a,u=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,t.setFromRotationMatrix(Ri),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),f,x;if(l)f=r/(o-r),x=o*r/(o-r);else if(a===mi)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xo)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),f,x;if(l)f=1/(o-r),x=o/(o-r);else if(a===mi)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===xo)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},eo=new k,Ri=new ut,Wy=new k(0,0,0),Xy=new k(1,1,1),Gs=new k,ql=new k,ei=new k,w0=new ut,T0=new ii,Ji=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return w0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(w0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return T0.setFromEuler(this),this.setFromQuaternion(T0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qy=0,E0=new k,to=new ii,_s=new ut,Yl=new k,aa=new k,Yy=new k,jy=new ii,A0=new k(1,0,0),R0=new k(0,1,0),C0=new k(0,0,1),P0={type:"added"},Zy={type:"removed"},no={type:"childadded",child:null},hd={type:"childremoved",child:null},ud=!0,dd=!0,fn=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Ji,i=new ii,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new at}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=ud,this.matrixWorldAutoUpdate=dd,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(A0,e)}rotateY(e){return this.rotateOnAxis(R0,e)}rotateZ(e){return this.rotateOnAxis(C0,e)}translateOnAxis(e,t){return E0.copy(e).applyQuaternion(this.quaternion),this.position.add(E0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(A0,e)}translateY(e){return this.translateOnAxis(R0,e)}translateZ(e){return this.translateOnAxis(C0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yl.copy(e):Yl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(aa,Yl,this.up):_s.lookAt(Yl,aa,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),to.setFromRotationMatrix(_s),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P0),no.child=e,this.dispatchEvent(no),no.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zy),hd.child=e,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P0),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,Yy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,jy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ud}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ud=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dd=e}};fn.DEFAULT_UP=new k(0,1,0);var nt=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ky={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ky)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function fd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=uf(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=fd(o,r,e+1/3),this.g=fd(o,r,e),this.b=fd(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){let i=Ym[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return xt.workingToColorSpace(On.copy(this),e),Math.round(dt(On.r*255,0,255))*65536+Math.round(dt(On.g*255,0,255))*256+Math.round(dt(On.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(On.copy(this),t);let i=On.r,s=On.g,r=On.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Gn){xt.workingToColorSpace(On.copy(this),e);let t=On.r,i=On.g,s=On.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Sr),Ci.s===0&&(Ci.h=Sr.h),Sr.s===0&&(Sr.h=Ci.h);let i=xa(Ci.h,Sr.h,t),s=xa(Ci.s,Sr.s,t),r=xa(Ci.l,Sr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ue;Ue.NAMES=Ym;var Ta=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new k,vs=new k,pd=new k,bs=new k,io=new k,so=new k,I0=new k,md=new k,gd=new k,xd=new k,yd=new St,_d=new St,vd=new St,Ea=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Pi.subVectors(e,t),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Pi.subVectors(s,t),vs.subVectors(i,t),pd.subVectors(e,t);let o=Pi.dot(Pi),a=Pi.dot(vs),l=Pi.dot(pd),c=vs.dot(vs),h=vs.dot(pd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(o,bs.y),l.addScaledVector(a,bs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return yd.setScalar(0),_d.setScalar(0),vd.setScalar(0),yd.fromBufferAttribute(e,t),_d.fromBufferAttribute(e,i),vd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yd,r.x),o.addScaledVector(_d,r.y),o.addScaledVector(vd,r.z),o}static isFrontFacing(e,t,i,s){return Pi.subVectors(i,t),vs.subVectors(e,t),Pi.cross(vs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Pi.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;io.subVectors(s,i),so.subVectors(r,i),md.subVectors(e,i);let l=io.dot(md),c=so.dot(md);if(l<=0&&c<=0)return t.copy(i);gd.subVectors(e,s);let h=io.dot(gd),u=so.dot(gd);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(io,o);xd.subVectors(e,r);let p=io.dot(xd),f=so.dot(xd);if(f>=0&&p<=f)return t.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(so,a);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return I0.subVectors(r,s),a=(u-h)/(u-h+(p-f)),t.copy(s).addScaledVector(I0,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(i).addScaledVector(io,o).addScaledVector(so,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jl.copy(i.boundingBox)),jl.applyMatrix4(e.matrixWorld),this.union(jl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(la),Zl.subVectors(this.max,la),ro.subVectors(e.a,la),oo.subVectors(e.b,la),ao.subVectors(e.c,la),!bd(Jy,ro,oo,ao,Zl)))return!1;Vs.subVectors(oo,ro),$s.subVectors(ao,oo),wr.subVectors(ro,ao);let t=[0,-Vs.z,Vs.y,0,-$s.z,$s.y,0,-wr.z,wr.y,Vs.z,0,-Vs.x,$s.z,0,-$s.x,wr.z,0,-wr.x,-Vs.y,Vs.x,0,-$s.y,$s.x,0,-wr.y,wr.x,0];return bd(t,ro,oo,ao,Zl)?(Kl.crossVectors(Vs,$s),t=[Kl.x,Kl.y,Kl.z],bd(t,ro,oo,ao,Zl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new k,new k,new k,new k,new k,new k,new k,new k],Ii=new k,jl=new Rn,ro=new k,oo=new k,ao=new k,Vs=new k,$s=new k,wr=new k,la=new k,Zl=new k,Kl=new k,Tr=new k,Jy=[1,0,0,0,1,0,0,0,1];function bd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Tr.fromArray(n,r);let a=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),l=e.dot(Tr),c=t.dot(Tr),h=i.dot(Tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dn=new k,Jl=new be,Qy=0,cn=class extends Li{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hm,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?df(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qm(e,this.array)}};var Mo=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var So=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},e_=new Rn,ca=new k,Md=new k,Di=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):e_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ca,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(Md)),this.expandByPoint(ca.copy(e.center).sub(Md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},t_=0,pi=new ut,Sd=new fn,lo=new k,ti=new Rn,ha=new Rn,qi=new k,Ql=new k,ec=new k,jt=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wy(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Sd.lookAt(e),Sd.updateMatrix(),this.applyMatrix4(Sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Ql.addVectors(this.boundingBox.min,ti.min),ec.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Ql),this.boundingBox.expandByPoint(ec)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(Ql.addVectors(ti.min,ha.min),ec.addVectors(ti.max,ha.max),ti.expandByPoint(Ql),ti.expandByPoint(ec)):(ti.expandByPoint(ha.min),ti.expandByPoint(ha.max))}ti.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)qi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qi.fromBufferAttribute(a,c),l&&(lo.fromBufferAttribute(e,c),qi.add(lo)),s=Math.max(s,i.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new k,l[R]=new k;let h=new k,u=new k,d=new k,p=new be,f=new be,x=new be,m=new k,g=new k;function _(R,A,D){c[R]=c[A]=c[D]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let U=1/(f.x*x.y-x.x*f.y);isFinite(U)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(U),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(U),a[R].add(m),a[A].add(m),a[D].add(m),l[R].add(g),l[A].add(g),l[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,A=w.length;R<A;++R){let D=w[R],U=D.start,P=D.count;for(let H=U,q=Math.min(e.count,U+P);H<q;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new k,v=new k,M=new k,y=new k;function S(R){M.fromBufferAttribute(s,R),y.copy(M);let A=a[R];b.copy(A),b.sub(M.multiplyScalar(M.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(y.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(y,b).normalize()),v.crossVectors(y,A);let U=v.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,U)}for(let R=0,A=i.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qi.fromBufferAttribute(e,t),qi.normalize(),e.setXYZ(t,qi.x,qi.y,qi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new cn(d,h,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wd=new k,n_=new k,i_=new at,ni=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wd.subVectors(i,t).cross(n_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(wd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||i_.getNormalMatrix(e),s=this.coplanarPoint(wd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},s_=0,Qi=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Lo,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jd,this.blendDst=Zd,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sc,this.stencilZFail=Sc,this.stencilZPass=Sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ss=new k,Td=new k,tc=new k,nc=new k,Ts=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ss.copy(this.origin).addScaledVector(this.direction,t),Ss.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Td.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),nc.copy(this.origin).sub(Td);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tc),a=nc.dot(this.direction),l=-nc.dot(tc),c=nc.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*l-a,d=o*a-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Td).addScaledVector(tc,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ss.subVectors(e.center,this.origin);let i=Ss.dot(this.direction),s=Ss.dot(Ss)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ss)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,p=e.z-o.z,f=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=i.x-o.x,_=i.y-o.y,w=i.z-o.z,b=Math.abs(l),v=Math.abs(c),M=Math.abs(h),y,S,R,A,D,U,P,H,q,L,I,F;if(b>=v&&b>=M?(R=l,U=u,q=f,F=g,l>=0?(y=c,S=h,A=d,D=p,P=x,H=m,L=_,I=w):(y=h,S=c,A=p,D=d,P=m,H=x,L=w,I=_)):v>=M?(R=c,U=d,q=x,F=_,c>=0?(y=h,S=l,A=p,D=u,P=m,H=f,L=w,I=g):(y=l,S=h,A=u,D=p,P=f,H=m,L=g,I=w)):(R=h,U=p,q=m,F=w,h>=0?(y=l,S=c,A=u,D=d,P=f,H=x,L=g,I=_):(y=c,S=l,A=d,D=u,P=x,H=f,L=_,I=g)),R===0)return null;let V=y/R,$=S/R,ae=1/R,Y=A-V*U,de=D-$*U,G=P-V*q,se=H-$*q,ne=L-V*F,ue=I-$*F,he=ne*se-ue*G,xe=Y*ue-de*ne,Ye=G*de-se*Y;if(s){if(he<0||xe<0||Ye<0)return null}else if((he<0||xe<0||Ye<0)&&(he>0||xe>0||Ye>0))return null;let ye=he+xe+Ye;if(ye===0)return null;let We=ae*(he*U+xe*q+Ye*F);return(ye>0?We<0:We>0)?null:this.at(We/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},L0=new ut,Er=new Ts,ic=new Di,D0=new k,sc=new k,rc=new k,oc=new k,k0=new k,N0=new k,O0=new k,ac=new be,lc=new be,cc=new be,Ed=new St,hc=new St,U0=new k,uc=new k,Fe=class extends fn{constructor(e=new jt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){hc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Ed.fromBufferAttribute(o[c],t),a?hc.addScaledVector(Ed,u):hc.addScaledVector(Ed.sub(i),u))}i.add(hc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),Er.copy(e.ray).recast(e.near),!(ic.containsPoint(Er.origin)===!1&&(Er.intersectSphere(ic,D0)===null||Er.origin.distanceToSquared(D0)>(e.far-e.near)**2))&&(L0.copy(r).invert(),Er.copy(e.ray).applyMatrix4(L0),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=o[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,v=w;b<v;b+=3){let M=a.getX(b),y=a.getX(b+1),S=a.getX(b+2);s=dc(this,g,e,i,c,h,u,M,y,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let _=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=dc(this,o,e,i,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=o[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,v=w;b<v;b+=3){let M=b,y=b+1,S=b+2;s=dc(this,g,e,i,c,h,u,M,y,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let _=m,w=m+1,b=m+2;s=dc(this,o,e,i,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function r_(n,e,t,i,s,r,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===er,a),l===null)return null;uc.copy(a),uc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(uc);return c<t.near||c>t.far?null:{distance:c,point:uc.clone(),object:n}}function dc(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,sc),n.getVertexAttribute("position",l,rc),n.getVertexAttribute("position",c,oc);let h=r_(n,e,t,i,sc,rc,oc,U0);if(h){let u=new k;Ea.getBarycoord(U0,sc,rc,oc,u),s&&(n.getVertexAttribute("uv",a,ac),n.getVertexAttribute("uv",l,lc),n.getVertexAttribute("uv",c,cc),h.uv=new be().addScaledVector(ac,u.x).addScaledVector(lc,u.y).addScaledVector(cc,u.z)),r&&(n.getVertexAttribute("uv1",a,ac),n.getVertexAttribute("uv1",l,lc),n.getVertexAttribute("uv1",c,cc),h.uv1=new be().addScaledVector(ac,u.x).addScaledVector(lc,u.y).addScaledVector(cc,u.z)),o&&(n.getVertexAttribute("normal",a,k0),n.getVertexAttribute("normal",l,N0),n.getVertexAttribute("normal",c,O0),h.normal=new k().addScaledVector(k0,u.x).addScaledVector(N0,u.y).addScaledVector(O0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};Ea.getNormal(sc,rc,oc,d.normal),h.face=d,h.barycoord=u}return h}var ua=new St,F0=new St,B0=new St,z0=new St,da=new St,fc=new k,Ad=new Di,H0=new ut,Rd=new Ts,Aa=class extends Fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kd,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fc),this.boundingBox.expandByPoint(fc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fc),this.boundingSphere.expandByPoint(fc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ad.copy(this.boundingSphere),Ad.applyMatrix4(s),e.ray.intersectsSphere(Ad)!==!1&&(H0.copy(s).invert(),Rd.copy(e.ray).applyMatrix4(H0),!(this.boundingBox!==null&&Rd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rd)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(da.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,da),i.x=da.x,i.y=da.y,i.z=da.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Im?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;F0.fromBufferAttribute(s.attributes.skinIndex,e),B0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ua.copy(t),t.set(0,0,0,0)):(ua.set(t.x,t.y,t.z,1),t.set(0,0,0)),ua.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=B0.getComponent(r);if(o!==0){let a=F0.getComponent(r);z0.copy(ua).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(z0,o)}}return t.isVector4&&(t.w=ua.w),t.applyMatrix4(this.bindMatrixInverse)}},wo=class extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},To=class extends $n{constructor(e=null,t=1,i=1,s,r,o,a,l,c=en,h=en,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},G0=new ut,o_=new ut,Ra=class n{constructor(e=[],t=[]){this.uuid=zr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ut;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:o_;G0.multiplyMatrices(a,t[r]),G0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new To(t,e,e,xi,Fn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Je("Skeleton: No bone found with UUID:",r),o=new wo),this.bones.push(o),this.boneInverses.push(new ut().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Eo=class extends cn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},co=new ut,V0=new ut,pc=[],$0=new Rn,a_=new ut,fa=new Fe,pa=new Di,Xs=class extends Fe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Eo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,a_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,co),$0.copy(e.boundingBox).applyMatrix4(co),this.boundingBox.union($0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,co),pa.copy(e.boundingSphere).applyMatrix4(co),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(i),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,co),V0.multiplyMatrices(i,co),fa.matrixWorld=V0,fa.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let l=pc[o];l.instanceId=r,l.object=this,t.push(l)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,dh,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ar=new Di,l_=new be(.5,.5),mc=new k,qs=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],x=r[9],m=r[10],g=r[11],_=r[12],w=r[13],b=r[14],v=r[15];if(s[0].setComponents(c-o,p-h,g-f,v-_).normalize(),s[1].setComponents(c+o,p+h,g+f,v+_).normalize(),s[2].setComponents(c+a,p+u,g+x,v+w).normalize(),s[3].setComponents(c-a,p-u,g-x,v-w).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,p-d,g-m,v-b).normalize();else if(s[4].setComponents(c-l,p-d,g-m,v-b).normalize(),t===mi)s[5].setComponents(c+l,p+d,g+m,v+b).normalize();else if(t===xo)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=l_.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(mc.x=s.normal.x>0?e.max.x:e.min.x,mc.y=s.normal.y>0?e.max.y:e.min.y,mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},W0=new ut,Oc=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];W0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qs),i[s].setFromProjectionMatrix(W0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ca=class extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uc=new k,Fc=new k,X0=new ut,ma=new Ts,gc=new Di,Cd=new k,q0=new k,Bc=class extends fn{constructor(e=new jt,t=new Ca){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Uc.fromBufferAttribute(t,s-1),Fc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Uc.distanceTo(Fc);e.setAttribute("lineDistance",new ht(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;X0.copy(s).invert(),ma.copy(e.ray).applyMatrix4(X0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=p,m=f-1;x<m;x+=c){let g=h.getX(x),_=h.getX(x+1),w=xc(this,e,ma,l,g,_,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(f-1),m=h.getX(p),g=xc(this,e,ma,l,x,m,f-1);g&&t.push(g)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let x=p,m=f-1;x<m;x+=c){let g=xc(this,e,ma,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=xc(this,e,ma,l,f-1,p,f-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Uc.fromBufferAttribute(a,s),Fc.fromBufferAttribute(a,r),t.distanceSqToSegment(Uc,Fc,Cd,q0)>i)return;Cd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cd);if(!(c<e.near||c>e.far))return{distance:c,point:q0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Y0=new k,j0=new k,zc=class extends Bc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Y0.fromBufferAttribute(t,s),j0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Y0.distanceTo(j0);e.setAttribute("lineDistance",new ht(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pa=class extends $n{constructor(e=[],t=Cs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ia=class extends $n{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends $n{constructor(e,t,i=Ni,s,r,o,a=en,l=en,c,h=Ki,u=1){if(h!==Ki&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},La=class extends Es{constructor(e,t=Ni,i=Cs,s,r,o=en,a=en,l,c=Ki){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class n extends jt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,t,e,o,r,0),f("z","y","x",1,-1,i,t,-e,o,r,1),f("x","z","y",1,1,e,i,t,s,o,2),f("x","z","y",1,-1,e,i,-t,s,o,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function f(x,m,g,_,w,b,v,M,y,S,R){let A=b/y,D=v/S,U=b/2,P=v/2,H=M/2,q=y+1,L=S+1,I=0,F=0,V=new k;for(let $=0;$<L;$++){let ae=$*D-P;for(let Y=0;Y<q;Y++){let de=Y*A-U;V[x]=de*_,V[m]=ae*w,V[g]=H,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[g]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(Y/y),u.push(1-$/S),I+=1}}for(let $=0;$<S;$++)for(let ae=0;ae<y;ae++){let Y=d+ae+q*$,de=d+ae+q*($+1),G=d+(ae+1)+q*($+1),se=d+(ae+1)+q*$;l.push(Y,de,se),l.push(de,G,se),F+=6}a.addGroup(p,F,R),p+=F,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ka=class n extends jt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=i*2+r,x=s+1,m=new k,g=new k;for(let _=0;_<=f;_++){let w=0,b=0,v=0,M=0;if(_<=i){let R=_/i,A=R*Math.PI/2;b=-h-e*Math.cos(A),v=e*Math.sin(A),M=-e*Math.cos(A),w=R*u}else if(_<=i+r){let R=(_-i)/r;b=-h+R*t,v=e,M=0,w=u+R*d}else{let R=(_-i-r)/i,A=R*Math.PI/2;b=h+e*Math.sin(A),v=e*Math.cos(A),M=e*Math.sin(A),w=u+d+R*u}let y=Math.max(0,Math.min(1,w/p)),S=0;_===0?S=-.5/s:_===f&&(S=.5/s);for(let R=0;R<=s;R++){let A=R/s,D=A*Math.PI*2,U=Math.sin(D),P=Math.cos(D);g.x=-v*P,g.y=b,g.z=v*U,a.push(g.x,g.y,g.z),m.set(-v*P,M,v*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,y)}if(_>0){let R=(_-1)*x;for(let A=0;A<s;A++){let D=R+A,U=R+A+1,P=_*x+A,H=_*x+A+1;o.push(D,U,P),o.push(U,H,P)}}}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Cr=class n extends jt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new k,h=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},es=class n extends jt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],m=i/2,g=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(p,2));function _(){let b=new k,v=new k,M=0,y=(t-e)/i;for(let S=0;S<=r;S++){let R=[],A=S/r,D=A*(t-e)+e;for(let U=0;U<=s;U++){let P=U/s,H=P*l+a,q=Math.sin(H),L=Math.cos(H);v.x=D*q,v.y=-A*i+m,v.z=D*L,u.push(v.x,v.y,v.z),b.set(q,y,L).normalize(),d.push(b.x,b.y,b.z),p.push(P,1-A),R.push(f++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=x[R][S],D=x[R+1][S],U=x[R+1][S+1],P=x[R][S+1];(e>0||R!==0)&&(h.push(A,D,P),M+=3),(t>0||R!==r-1)&&(h.push(D,U,P),M+=3)}c.addGroup(g,M,0),g+=M}function w(b){let v=f,M=new be,y=new k,S=0,R=b===!0?e:t,A=b===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),d.push(0,A,0),p.push(.5,.5),f++;let D=f;for(let U=0;U<=s;U++){let H=U/s*l+a,q=Math.cos(H),L=Math.sin(H);y.x=R*L,y.y=m*A,y.z=R*q,u.push(y.x,y.y,y.z),d.push(0,A,0),M.x=q*.5+.5,M.y=L*.5*A+.5,p.push(M.x,M.y),f++}for(let U=0;U<s;U++){let P=v+U,H=D+U;b===!0?h.push(H,H+1,P):h.push(H+1,H,P),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class n extends es{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hc=class n extends jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new k,b=new k,v=new k;for(let M=0;M<t.length;M+=3)p(t[M+0],w),p(t[M+1],b),p(t[M+2],v),l(w,b,v,_)}function l(_,w,b,v){let M=v+1,y=[];for(let S=0;S<=M;S++){y[S]=[];let R=_.clone().lerp(b,S/M),A=w.clone().lerp(b,S/M),D=M-S;for(let U=0;U<=D;U++)U===0&&S===M?y[S][U]=R:y[S][U]=R.clone().lerp(A,U/D)}for(let S=0;S<M;S++)for(let R=0;R<2*(M-S)-1;R++){let A=Math.floor(R/2);R%2===0?(d(y[S][A+1]),d(y[S+1][A]),d(y[S][A])):(d(y[S][A+1]),d(y[S+1][A+1]),d(y[S+1][A]))}}function c(_){let w=new k;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(_),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let _=new k;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let b=m(_)/2/Math.PI+.5,v=g(_)/Math.PI+.5;o.push(b,1-v)}f(),u()}function u(){for(let _=0;_<o.length;_+=6){let w=o[_+0],b=o[_+2],v=o[_+4],M=Math.max(w,b,v),y=Math.min(w,b,v);M>.9&&y<.1&&(w<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),v<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,w){let b=_*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function f(){let _=new k,w=new k,b=new k,v=new k,M=new be,y=new be,S=new be;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),M.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),v.copy(_).add(w).add(b).divideScalar(3);let D=m(v);x(M,A+0,_,D),x(y,A+2,w,D),x(S,A+4,b,D)}}function x(_,w,b,v){v<0&&_.x===1&&(o[w]=_.x-1),b.x===0&&b.z===0&&(o[w]=v/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,s=[],r=[],o=[],a=new k,l=new ut;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Na=class extends ri{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gc=class extends Na{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ff(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Z0=new k,K0=new k,Pd=new ff,Id=new ff,Ld=new ff,As=class extends ri{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(K0.subVectors(s[0],s[1]).add(s[0]),c=K0);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Z0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Z0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),Pd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,x,m),Id.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,x,m),Ld.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(Pd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Id.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ld.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Pd.calc(l),Id.calc(l),Ld.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function J0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function c_(n,e){let t=1-n;return t*t*e}function h_(n,e){return 2*(1-n)*n*e}function u_(n,e){return n*n*e}function ya(n,e,t,i){return c_(n,e)+h_(n,t)+u_(n,i)}function d_(n,e){let t=1-n;return t*t*t*e}function f_(n,e){let t=1-n;return 3*t*t*n*e}function p_(n,e){return 3*(1-n)*n*n*e}function m_(n,e){return n*n*n*e}function _a(n,e,t,i,s){return d_(n,e)+f_(n,t)+p_(n,i)+m_(n,s)}var Vc=class extends ri{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_a(e,s.x,r.x,o.x,a.x),_a(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends ri{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_a(e,s.x,r.x,o.x,a.x),_a(e,s.y,r.y,o.y,a.y),_a(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends ri{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends ri{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends ri{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ya(e,s.x,r.x,o.x),ya(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends ri{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ya(e,s.x,r.x,o.x),ya(e,s.y,r.y,o.y),ya(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(J0(a,l.x,c.x,h.x,u.x),J0(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Bd=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:As,CubicBezierCurve:Vc,CubicBezierCurve3:$c,EllipseCurve:Na,LineCurve:Wc,LineCurve3:Ir,QuadraticBezierCurve:Xc,QuadraticBezierCurve3:Lr,SplineCurve:qc}),Oa=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Bd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};var Ua=class n extends Hc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var qn=class n extends jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let w=0;w<c;w++){let b=w*u-r;f.push(b,-_,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let w=_+c*g,b=_+c*(g+1),v=_+1+c*(g+1),M=_+1+c*g;p.push(w,b,M),p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Un=class n extends jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,d=new k,p=[],f=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],w=g/i,b=o+w*a,v=e*Math.cos(b),M=Math.sqrt(e*e-v*v),y=0;g===0&&o===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let R=S/t,A=s+R*r;u.x=-M*Math.cos(A),u.y=v,u.z=M*Math.sin(A),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+y,1-w),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let w=h[g][_+1],b=h[g][_],v=h[g+1][_],M=h[g+1][_+1];(g!==0||o>0)&&p.push(w,b,M),(g!==i-1||l<Math.PI)&&p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class n extends jt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new k,p=new k,f=new k;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(g,_,b),l.push(_,w,b)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ys=class n extends jt{constructor(e=new Lr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new be,h=new k,u=[],d=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(p,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),_(),g()}function m(w){h=e.getPointAt(w/t,h);let b=o.normals[w],v=o.binormals[w];for(let M=0;M<=s;M++){let y=M/s*Math.PI*2,S=Math.sin(y),R=-Math.cos(y);l.x=R*b.x+S*v.x,l.y=R*b.y+S*v.y,l.z=R*b.z+S*v.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let v=(s+1)*(w-1)+(b-1),M=(s+1)*w+(b-1),y=(s+1)*w+b,S=(s+1)*(w-1)+b;f.push(v,M,S),f.push(M,y,S)}}function _(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)c.x=w/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Bd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Q0(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Q0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Bn(n){let e={};for(let t=0;t<n.length;t++){let i=Hr(n[t]);for(let s in i)e[s]=i[s]}return e}function Q0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Is={clone:Hr,merge:Bn},x_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x_,this.fragmentShader=y_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=g_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new St().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ao=class extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fa=class extends Qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=ah,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yc=class extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ho(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var js=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zc=class extends js{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Od,endingEnd:Od}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ud:r=e,a=2*t-i;break;case Fd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ud:o=e,l=2*i-t;break;case Fd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(s-t),x=f*f,m=x*f,g=-d*m+2*d*x-d*f,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,w=(-1-p)*m+(1.5+p)*x+.5*f,b=p*m-p*x;for(let v=0;v!==a;++v)r[v]=g*o[h+v]+_*o[c+v]+w*o[l+v]+b*o[u+v];return r}},Kc=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Jc=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qc=class extends js{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-t)/(s-t),x=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*f;return r}let d=a*2,p=e-1;for(let f=0;f!==a;++f){let x=o[c+f],m=o[l+f],g=p*d+f*2,_=u[g],w=u[g+1],b=e*d+f*2,v=h[b],M=h[b+1],y=v_(i,t,_,v,s);r[f]=jm(y,x,w,M,m)}return r}};function jm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function __(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function v_(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=jm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=__(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),yc(e.settings)&&(i.settings={inTangents:ho(e.settings.inTangents,Array),outTangents:ho(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case Lc:t=this.InterpolantFactoryMethodLinear;break;case Mc:t=this.InterpolantFactoryMethodSmooth;break;case Nd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return Lc;case this.InterpolantFactoryMethodSmooth:return Mc;case this.InterpolantFactoryMethodBezier:return Nd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;yc(this.settings)&&(em(this.settings.inTangents,e),em(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;yc(this.settings)&&(tm(this.settings.inTangents,e),tm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ey(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Mc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let x=t[u+f];if(x!==t[d+f]||x!==t[p+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,yc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function em(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function tm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Lc;var Zs=class extends oi{constructor(e,t,i){super(e,t,i)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=va;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};eh.prototype.ValueTypeName="color";var th=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};th.prototype.ValueTypeName="number";var nh=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ba=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends oi{constructor(e,t,i){super(e,t,i)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=va;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends oi{constructor(e,t,i,s){super(e,t,i,s)}};ih.prototype.ValueTypeName="vector";var sh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zm=new sh,rh=class{constructor(e){this.manager=e!==void 0?e:Zm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ki=class extends Dr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dd=new ut,nm=new k,im=new k,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(nm),im.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(im),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Dd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Dd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Dd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_c=new k,vc=new ii,Yi=new k,za=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_c,vc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,vc,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(_c,vc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,vc,Yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ws=new k,sm=new be,rm=new be,Qt=class extends za{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,sm,rm),t.subVectors(rm,sm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zd=class extends Ro{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ha=class extends Dr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Hd=class extends Ro{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},ts=class extends Dr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Hd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kr=class extends za{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gd=class extends Ro{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gi=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Gd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var uo=-90,fo=1,Co=class extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(uo,fo,e,t);s.layers=this.layers,this.add(s);let r=new Qt(uo,fo,e,t);r.layers=this.layers,this.add(r);let o=new Qt(uo,fo,e,t);o.layers=this.layers,this.add(o);let a=new Qt(uo,fo,e,t);a.layers=this.layers,this.add(a);let l=new Qt(uo,fo,e,t);l.layers=this.layers,this.add(l);let c=new Qt(uo,fo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},oh=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=b_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function b_(){this._document.hidden===!1&&this.reset()}var mf="\\[\\]\\.:\\/",M_=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",S_="[^"+mf.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",gf),T_=/(WCOD+)?/.source.replace("WCOD",S_),E_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),A_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),R_=new RegExp("^"+w_+T_+E_+A_+"$"),C_=["material","materials","bones","map"],bc=["__proto__","constructor","prototype"],Vd=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M_,"")}static parseTrackName(e){let t=R_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);C_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(bc.includes(i)||bc.includes(t.objectIndex)||bc.includes(s)||bc.includes(r)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Vd;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S2=new Float32Array(1);var om=new ut,Va=class{constructor(e,t,i=0,s=1/0){this.ray=new Ts(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(om),this}intersectObject(e,t=!0,i=[]){return $d(e,this,i,t),i.sort(am),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)$d(e[s],this,i,t);return i.sort(am),i}};function am(n,e){return n.distance-e.distance}function $d(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)$d(r[o],e,t,!0)}}var Po=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var $a=class extends zc{constructor(e=10,t=10,i=4473924,s=8947848){i=new Ue(i),s=new Ue(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,p=0,f=-a;d<=t;d++,f+=o){l.push(-a,0,f,a,0,f),l.push(f,0,-a,f,0,a);let x=d===r?i:s;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let h=new jt;h.setAttribute("position",new ht(l,3)),h.setAttribute("color",new ht(c,3));let u=new Ca({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Wa=class extends Li{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function xf(n,e,t,i){let s=P_(i);switch(t){case sf:return n*e;case dh:return n*e/s.components*s.byteLength;case fh:return n*e/s.components*s.byteLength;case nr:return n*e*2/s.components*s.byteLength;case ph:return n*e*2/s.components*s.byteLength;case rf:return n*e*3/s.components*s.byteLength;case xi:return n*e*4/s.components*s.byteLength;case mh:return n*e*4/s.components*s.byteLength;case tl:case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case il:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xh:case _h:return Math.max(n,16)*Math.max(e,8)/4;case gh:case yh:return Math.max(n,8)*Math.max(e,8)/2;case vh:case bh:case Sh:case wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mh:case rl:case Th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zh:case Hh:case Gh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vh:case $h:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ol:case Wh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P_(n){switch(n){case Yn:case Qd:return{byteLength:1,components:1};case Do:case ef:case yn:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case Ni:case ch:case Fn:return{byteLength:4,components:1};case tf:case nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function U_(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let x=d[p],m=d[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,x=d.length;f<x;f++){let m=d[f];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var F_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,z_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,W_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,q_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,K_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,J_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,av=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Cv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Nv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ov=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,eb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ob=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,db=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_b=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Mb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ab=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ib=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ub=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$b=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,n1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,s1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,r1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,l1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,d1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:F_,alphahash_pars_fragment:B_,alphamap_fragment:z_,alphamap_pars_fragment:H_,alphatest_fragment:G_,alphatest_pars_fragment:V_,aomap_fragment:$_,aomap_pars_fragment:W_,batching_pars_vertex:X_,batching_vertex:q_,begin_vertex:Y_,beginnormal_vertex:j_,bsdfs:Z_,iridescence_fragment:K_,bumpmap_pars_fragment:J_,clipping_planes_fragment:Q_,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:tv,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:ov,common:av,defaultnormal_vertex:lv,displacementmap_pars_vertex:cv,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:dv,colorspace_fragment:fv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:xv,envmap_pars_vertex:yv,envmap_physical_pars_fragment:Cv,envmap_vertex:_v,fog_vertex:vv,fog_pars_vertex:bv,fog_fragment:Mv,fog_pars_fragment:Sv,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Tv,lights_lambert_fragment:Ev,lights_lambert_pars_fragment:Av,lights_pars_begin:Rv,lights_toon_fragment:Pv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Lv,lights_phong_pars_fragment:Dv,lights_physical_fragment:kv,lights_physical_pars_fragment:Nv,lights_fragment_begin:Ov,lights_fragment_maps:Uv,lights_fragment_end:Fv,lightprobes_pars_fragment:Bv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Gv,logdepthbuf_vertex:Vv,map_fragment:$v,map_pars_fragment:Wv,map_particle_fragment:Xv,map_particle_pars_fragment:qv,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:jv,morphinstance_vertex:Zv,morphcolor_vertex:Kv,morphnormal_vertex:Jv,morphtarget_pars_vertex:Qv,morphtarget_vertex:eb,normal_fragment_begin:tb,normal_fragment_maps:nb,normal_pars_fragment:ib,normal_pars_vertex:sb,normal_vertex:rb,normalmap_pars_fragment:ob,clearcoat_normal_fragment_begin:ab,clearcoat_normal_fragment_maps:lb,clearcoat_pars_fragment:cb,iridescence_pars_fragment:hb,opaque_fragment:ub,packing:db,premultiplied_alpha_fragment:fb,project_vertex:pb,dithering_fragment:mb,dithering_pars_fragment:gb,roughnessmap_fragment:xb,roughnessmap_pars_fragment:yb,shadowmap_pars_fragment:_b,shadowmap_pars_vertex:vb,shadowmap_vertex:bb,shadowmask_pars_fragment:Mb,skinbase_vertex:Sb,skinning_pars_vertex:wb,skinning_vertex:Tb,skinnormal_vertex:Eb,specularmap_fragment:Ab,specularmap_pars_fragment:Rb,tonemapping_fragment:Cb,tonemapping_pars_fragment:Pb,transmission_fragment:Ib,transmission_pars_fragment:Lb,uv_pars_fragment:Db,uv_pars_vertex:kb,uv_vertex:Nb,worldpos_vertex:Ob,background_vert:Ub,background_frag:Fb,backgroundCube_vert:Bb,backgroundCube_frag:zb,cube_vert:Hb,cube_frag:Gb,depth_vert:Vb,depth_frag:$b,distance_vert:Wb,distance_frag:Xb,equirect_vert:qb,equirect_frag:Yb,linedashed_vert:jb,linedashed_frag:Zb,meshbasic_vert:Kb,meshbasic_frag:Jb,meshlambert_vert:Qb,meshlambert_frag:e1,meshmatcap_vert:t1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:r1,meshphong_frag:o1,meshphysical_vert:a1,meshphysical_frag:l1,meshtoon_vert:c1,meshtoon_frag:h1,points_vert:u1,points_frag:d1,shadow_vert:f1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},ul=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ln(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Rs});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===Fr&&(t.minFilter=Vn),new Co(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},jh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Co(1,10,null),this._boxMesh=new Fe(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Cs||e.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Km(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zh(n,e,t){return new ul(n,{minFilter:Fr,generateMipmaps:e,type:yn,colorSpace:ba,depthBuffer:t})}function Uo(n,e,t){return new Tn({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Pn,blending:Rs,depthTest:!1,depthWrite:!1})}function Km(n){return Uo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jm(n){return Uo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x1=256,Qm=256,y1=512,vf=class{constructor(e){this._cubeMapGenerator=new jh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ll(6/r),16),x1),a=Math.min(2*o,Qm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Zh(o,!1,!1),i.texture.minFilter=Vn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Cs||e.mapping===tr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ll(s),Qm),y1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _1(){return Uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},rs={basic:{uniforms:Bn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Bn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Bn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Bn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Bn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Bn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Bn([Pe.points,Pe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Bn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Bn([Pe.common,Pe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Bn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Bn([Pe.sprite,Pe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Bn([Pe.common,Pe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Bn([Pe.lights,Pe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};rs.physical={uniforms:Bn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var qh={r:0,b:0,g:0},v1=new ut,_g=new at;_g.set(-1,0,0,0,1,0,0,0,1);function b1(n,e,t,i,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function x(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=M.mapping;(y===Cs||y===tr||y===Qa||y===el)&&v.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(v):M=e.get(M)}return M}function m(v){let M=v.background,y=p.get(v);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(v,y));let S=v.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==S){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;f===null&&(f=new vf(n)),y.renderTarget=f.fromTexture(M,S,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(v){let M=!1,y=x(v);y===null?w(o,a):y&&y.isColor&&(w(y,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,M){let y=x(M);y&&y.isCubeTexture?(c===void 0&&(c=new Fe(new ln(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Hr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_g),c.material.toneMapped=xt.getTransfer(y.colorSpace)!==Pt,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Fe(new qn(2,2),new Tn({name:"BackgroundMaterial",uniforms:Hr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xt.getTransfer(y.colorSpace)!==Pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function w(v,M){v.getRGB(qh,pf(n)),t.buffers.color.setClear(qh.r,qh.g,qh.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,w(o,a)},render:g,addToRenderList:_,dispose:b}}function M1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(D,U,P,H,q){let L=!1,I=u(D,H,P,U);r!==I&&(r=I,c(r.object)),L=p(D,H,P,q),L&&f(D,H,P,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,b(D,U,P,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,U,P,H){let q=H.wireframe===!0,L=i[U.id];L===void 0&&(L={},i[U.id]=L);let I=D.isInstancedMesh===!0?D.id:0,F=L[I];F===void 0&&(F={},L[I]=F);let V=F[P.id];V===void 0&&(V={},F[P.id]=V);let $=V[q];return $===void 0&&($=d(l()),V[q]=$),$}function d(D){let U=[],P=[],H=[];for(let q=0;q<t;q++)U[q]=0,P[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:H,object:D,attributes:{},index:null}}function p(D,U,P,H){let q=r.attributes,L=U.attributes,I=0,F=P.getAttributes();for(let V in F)if(F[V].location>=0){let ae=q[V],Y=L[V];if(Y===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),ae===void 0||ae.attribute!==Y||Y&&ae.data!==Y.data)return!0;I++}return r.attributesNum!==I||r.index!==H}function f(D,U,P,H){let q={},L=U.attributes,I=0,F=P.getAttributes();for(let V in F)if(F[V].location>=0){let ae=L[V];ae===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor));let Y={};Y.attribute=ae,ae&&ae.data&&(Y.data=ae.data),q[V]=Y,I++}r.attributes=q,r.attributesNum=I,r.index=H}function x(){let D=r.newAttributes;for(let U=0,P=D.length;U<P;U++)D[U]=0}function m(D){g(D,0)}function g(D,U){let P=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;P[D]=1,H[D]===0&&(n.enableVertexAttribArray(D),H[D]=1),q[D]!==U&&(n.vertexAttribDivisor(D,U),q[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let P=0,H=U.length;P<H;P++)U[P]!==D[P]&&(n.disableVertexAttribArray(P),U[P]=0)}function w(D,U,P,H,q,L,I){I===!0?n.vertexAttribIPointer(D,U,P,q,L):n.vertexAttribPointer(D,U,P,H,q,L)}function b(D,U,P,H){x();let q=H.attributes,L=P.getAttributes(),I=U.defaultAttributeValues;for(let F in L){let V=L[F];if(V.location>=0){let $=q[F];if($===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let ae=$.normalized,Y=$.itemSize,de=e.get($);if(de===void 0)continue;let G=de.buffer,se=de.type,ne=de.bytesPerElement,ue=se===n.INT||se===n.UNSIGNED_INT||$.gpuType===ch;if($.isInterleavedBufferAttribute){let he=$.data,xe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ye=$.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let ye=0;ye<V.locationSize;ye++)g(V.location+ye,he.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ye=0;ye<V.locationSize;ye++)m(V.location+ye);n.bindBuffer(n.ARRAY_BUFFER,G);for(let ye=0;ye<V.locationSize;ye++)w(V.location+ye,Y/V.locationSize,se,ae,xe*ne,(Ye+Y/V.locationSize*ye)*ne,ue)}else{if($.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)g(V.location+he,$.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<V.locationSize;he++)m(V.location+he);n.bindBuffer(n.ARRAY_BUFFER,G);for(let he=0;he<V.locationSize;he++)w(V.location+he,Y/V.locationSize,se,ae,Y*ne,Y/V.locationSize*he*ne,ue)}}else if(I!==void 0){let ae=I[F];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(V.location,ae);break;case 3:n.vertexAttrib3fv(V.location,ae);break;case 4:n.vertexAttrib4fv(V.location,ae);break;default:n.vertexAttrib1fv(V.location,ae)}}}}_()}function v(){R();for(let D in i){let U=i[D];for(let P in U){let H=U[P];for(let q in H){let L=H[q];for(let I in L)h(L[I].object),delete L[I];delete H[q]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let P in U){let H=U[P];for(let q in H){let L=H[q];for(let I in L)h(L[I].object),delete L[I];delete H[q]}}delete i[D.id]}function y(D){for(let U in i){let P=i[U];for(let H in P){let q=P[H];if(q[D.id]===void 0)continue;let L=q[D.id];for(let I in L)h(L[I].object),delete L[I];delete q[D.id]}}}function S(D){for(let U in i){let P=i[U],H=D.isInstancedMesh===!0?D.id:0,q=P[H];if(q!==void 0){for(let L in q){let I=q[L];for(let F in I)h(I[F].object),delete I[F];delete q[L]}delete P[H],Object.keys(P).length===0&&delete i[U]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function S1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function w1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==xi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Yn&&y!==Fn&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:v,samples:M}}function T1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,w=_*4,b=g.clippingState||null;l.value=b,b=h(f,d,w,p);for(let v=0;v!==w;++v)b[v]=t[v];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,b=p;w!==x;++w,b+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var eg=256,E1=3,A1=20,vg=256,bg=16,R1=3,C1=new k,P1=new Ue,No=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=C1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(P1));let m=new Co(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eg,ll(e))}_fromTexture(e,t){e.mapping===Cs||e.mapping===tr?this._setSize(e.image.length===0?eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zh(e,!1,!1),i=Math.log2(e)-E1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=I1(),this._integrationMaterial=L1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-R1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(vg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=D1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function I1(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L1(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function D1(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function k1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Qa||p===el)if(e.has(d)){let f=e.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new ul(f.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Qa||p===el,x=p===Cs||p===tr;if(f||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new No(n)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return f&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new No(n)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,p){return p===Qa?d.mapping=Cs:p===el&&(d.mapping=tr),d}function l(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function N1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Zi("WebGLRenderer: "+i+" extension not supported."),s}}}function O1(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let x=r.get(f);x&&(e.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(f){let x=f.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function u(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,w=m.count>=65535?So:Mo,b=new w(Math.ceil(_/3)*6,1),v=b.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,R=0;S<_;S+=3){let A=y[S+0],D=y[S+1],U=y[S+2];v[R++]=A,v[R++]=D,v[R++]=D,v[R++]=U,v[R++]=U,v[R++]=A}}else{g=m.version;for(let y=0,S=0;y<_;y+=3){let R=y+0,A=y+1,D=y+2;v[S++]=R,v[S++]=A,v[S++]=A,v[S++]=D,v[S++]=D,v[S++]=R}}b.version=g;let M=r.get(f);M&&e.remove(M),r.set(f,b)}function d(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function U1(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function B1(n,e,t){let i=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let R=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;p===!0&&(w=1),f===!0&&(w=2),x===!0&&(w=3);let b=a.attributes.position.count*w,v=1;b>e.maxTextureSize&&(v=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*v*4*u),y=new wa(M,b,v,u);y.type=Fn,y.needsUpdate=!0;let S=w*4;for(let A=0;A<u;A++){let D=m[A],U=g[A],P=_[A],H=b*v*4*A;for(let q=0;q<D.count;q++){let L=q*S;p===!0&&(s.fromBufferAttribute(D,q),M[H+L+0]=s.x,M[H+L+1]=s.y,M[H+L+2]=s.z,M[H+L+3]=0),f===!0&&(s.fromBufferAttribute(U,q),M[H+L+4]=s.x,M[H+L+5]=s.y,M[H+L+6]=s.z,M[H+L+7]=0),x===!0&&(s.fromBufferAttribute(P,q),M[H+L+8]=s.x,M[H+L+9]=s.y,M[H+L+10]=s.z,M[H+L+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new be(b,v)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function z1(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var H1={[qa]:"LINEAR_TONE_MAPPING",[Ya]:"REINHARD_TONE_MAPPING",[ja]:"CINEON_TONE_MAPPING",[Ur]:"ACES_FILMIC_TONE_MAPPING",[Ka]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Za]:"CUSTOM_TONE_MAPPING"};function G1(n,e,t,i,s,r){let o=new hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new jt;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let u=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Fe(h,u),p=new kr(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,_=null,w=[],b=!1,v=performance.now();this.setSize=function(M,y){o.setSize(M,y),a!==null&&a.setSize(M,y),l!==null&&l.setSize(M,y);for(let S=0;S<w.length;S++){let R=w[S];R.setSize&&R.setSize(M,y)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let y=o.width,S=o.height;w.length>0&&a===null&&(a=new hn(y,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(y,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Es(y,S),r===!0&&(c.format=is,c.type=Br)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<w.length;A++){let D=w[A];D.setSize&&D.setSize(y,S),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===ns&&w.length===0)return!1;if(_=y,y!==null){let S=y.width,R=y.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=ns,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,m=!0;let y=performance.now(),S=(y-v)/1e3;v=y;let R=o,A=a;for(let D=0;D<w.length;D++){let U=w[D];U.enabled!==!1&&(U.render(M,A,R,S),U.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(f!==M.outputColorSpace||x!==M.toneMapping){f=M.outputColorSpace,x=M.toneMapping,u.defines={},xt.getTransfer(f)===Pt&&(u.defines.SRGB_TRANSFER="");let D=H1[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(_),M.render(d,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Mg=new $n,Sg=new Es(1,1),wg=new La(1),Tg=new wa,Eg=new Nc,Ag=new Pa,tg=[],ng=[],ig=new Float32Array(16),sg=new Float32Array(9),rg=new Float32Array(4);function Fo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=tg[s];if(r===void 0&&(r=new Float32Array(s),tg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kh(n,e){let t=ng[e];t===void 0&&(t=new Int32Array(e),ng[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function V1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,i))return;rg.set(i),n.uniformMatrix2fv(this.addr,!1,rg),vn(t,i)}}function Y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,i))return;sg.set(i),n.uniformMatrix3fv(this.addr,!1,sg),vn(t,i)}}function j1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,i))return;ig.set(i),n.uniformMatrix4fv(this.addr,!1,ig),vn(t,i)}}function Z1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function eM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function nM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function Jh(n){return n.version===0&&(n.compareFunction=lf,n.needsUpdate=!0),n}function sM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jh(Sg):r=Mg,t.setTexture2D(e||r,s)}function rM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Eg,s)}function oM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jh(wg):r=Ag,t.setTextureCube(e||r,s)}function aM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Tg,s)}function lM(n){switch(n){case 5126:return V1;case 35664:return $1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return j1;case 5124:case 35670:return Z1;case 35667:case 35671:return K1;case 35668:case 35672:return J1;case 35669:case 35673:return Q1;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return aM}}function cM(n,e){n.uniform1fv(this.addr,e)}function hM(n,e){let t=Fo(e,this.size,2);n.uniform2fv(this.addr,t)}function uM(n,e){let t=Fo(e,this.size,3);n.uniform3fv(this.addr,t)}function dM(n,e){let t=Fo(e,this.size,4);n.uniform4fv(this.addr,t)}function fM(n,e){let t=Fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function pM(n,e){let t=Fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mM(n,e){let t=Fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gM(n,e){n.uniform1iv(this.addr,e)}function xM(n,e){n.uniform2iv(this.addr,e)}function yM(n,e){n.uniform3iv(this.addr,e)}function _M(n,e){n.uniform4iv(this.addr,e)}function vM(n,e){n.uniform1uiv(this.addr,e)}function bM(n,e){n.uniform2uiv(this.addr,e)}function MM(n,e){n.uniform3uiv(this.addr,e)}function SM(n,e){n.uniform4uiv(this.addr,e)}function wM(n,e,t){let i=this.cache,s=e.length,r=Kh(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Jh(Sg):o=Mg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function TM(n,e,t){let i=this.cache,s=e.length,r=Kh(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Eg,r[o])}function EM(n,e,t){let i=this.cache,s=e.length,r=Kh(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Jh(wg):o=Ag;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function AM(n,e,t){let i=this.cache,s=e.length,r=Kh(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Tg,r[o])}function RM(n){switch(n){case 5126:return cM;case 35664:return hM;case 35665:return uM;case 35666:return dM;case 35674:return fM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return xM;case 35668:case 35672:return yM;case 35669:case 35673:return _M;case 5125:return vM;case 36294:return bM;case 36295:return MM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return AM}}var bf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lM(t.type)}},Mf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=RM(t.type)}},Sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},yf=/(\w+)(\])?(\[|\.)?/g;function og(n,e){n.seq.push(e),n.map[e.id]=e}function CM(n,e,t){let i=n.name,s=i.length;for(yf.lastIndex=0;;){let r=yf.exec(i),o=yf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){og(t,c===void 0?new bf(a,n,e):new Mf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Sf(a),og(t,u)),t=u}}}var ko=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);CM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ag(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var PM=37297,IM=0;function LM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var lg=new at;function DM(n){xt._getMatrix(lg,xt.workingColorSpace,n);let e=`mat3( ${lg.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Ma:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+LM(n.getShaderSource(e),a)}else return r}function kM(n,e){let t=DM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var NM={[qa]:"Linear",[Ya]:"Reinhard",[ja]:"Cineon",[Ur]:"ACESFilmic",[Ka]:"AgX",[Ja]:"Neutral",[Za]:"Custom"};function OM(n,e){let t=NM[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yh=new k;function UM(){xt.getLuminanceCoefficients(Yh);let n=Yh.x.toFixed(4),e=Yh.y.toFixed(4),t=Yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function BM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function hl(n){return n!==""}function hg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ug(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var HM=/^[ \t]*#include +<([\w\d./]+)>/gm;function wf(n){return n.replace(HM,GM)}function GM(n,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wf(t)}var VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(n){return n.replace(VM,$M)}function $M(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var WM={[Xa]:"SHADOWMAP_TYPE_PCF",[Io]:"SHADOWMAP_TYPE_VSM"};function XM(n){return WM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qM={[tr]:"ENVMAP_MODE_REFRACTION"};function YM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":qM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jM={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Cm]:"ENVMAP_BLENDING_MIX",[Pm]:"ENVMAP_BLENDING_ADD"};function ZM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jM[n.combine]||"ENVMAP_BLENDING_NONE"}function KM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=XM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=YM(t),u=ZM(t),d=FM(t),p=BM(r),f=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(hl).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(hl).join(`
`),m.length>0&&(m+=`
`)):(x=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),m=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?ft.tonemapping_pars_fragment:"",t.toneMapping!==ns?OM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,kM("linearToOutputTexel",t.outputColorSpace),UM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hl).join(`
`)),o=wf(o),o=hg(o,t),o=ug(o,t),a=wf(a),a=hg(a,t),a=ug(a,t),o=dg(o),a=dg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,w=g+m+a,b=ag(s,s.VERTEX_SHADER,_),v=ag(s,s.FRAGMENT_SHADER,w);s.attachShader(f,b),s.attachShader(f,v),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(v)||"",H=D.trim(),q=U.trim(),L=P.trim(),I=!0,F=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,b,v);else{let V=cg(s,b,"vertex"),$=cg(s,v,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+V+`
`+$)}else H!==""?Je("WebGLProgram: Program Info Log:",H):(q===""||L==="")&&(F=!1);F&&(A.diagnostics={runnable:I,programLog:H,vertexShader:{log:q,prefix:x},fragmentShader:{log:L,prefix:m}})}s.deleteShader(b),s.deleteShader(v),y=new ko(s,f),S=zM(s,f)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,PM)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=IM++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=v,this}var JM=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ef(e),t.set(e,i)),i}},Ef=class{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}};function QM(n){return n===nr||n===rl||n===ol}function eS(n,e,t,i,s,r){let o=new vo,a=new Tf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,S,R,A,D,U){let P=A.fog,H=D.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,I=e.get(y.envMap||q,L),F=d[y.type],V=i.precision;y.precision!==null&&(V=i.getMaxPrecision(y.precision),V!==y.precision&&Je("WebGLProgram.getParameters:",y.precision,"not supported, using",V,"instead."));let $=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ae=$!==void 0?$.length:0,Y=0;H.morphAttributes.position!==void 0&&(Y=1),H.morphAttributes.normal!==void 0&&(Y=2),H.morphAttributes.color!==void 0&&(Y=3);let de,G,se,ne;if(F){let O=rs[F];de=O.vertexShader,G=O.fragmentShader}else{de=y.vertexShader,G=y.fragmentShader;let O=a.getVertexShaderStage(y),ce=a.getFragmentShaderStage(y);a.update(y,O,ce),se=O.id,ne=ce.id}let ue=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),xe=D.isInstancedMesh===!0,Ye=D.isBatchedMesh===!0,ye=!!y.map,We=!!y.matcap,Xe=!!I,Ge=Xe&&I.isPMREMTexture===!0,Ft=!!y.aoMap,kt=!!y.lightMap,te=!!y.bumpMap&&y.wireframe===!1,ge=!!y.normalMap,Le=!!y.displacementMap,De=!!y.emissiveMap,vt=!!y.metalnessMap,Ct=!!y.roughnessMap,Nt=y.anisotropy>0,B=y.clearcoat>0,pt=y.diffuseRoughness>0,mt=y.dispersion>0,Tt=y.retroreflectivity>0,_e=y.iridescence>0,Bt=y.sheen>0,Be=y.transmission>0,et=Nt&&!!y.anisotropyMap,C=B&&!!y.clearcoatMap,T=B&&!!y.clearcoatNormalMap,j=B&&!!y.clearcoatRoughnessMap,pe=pt&&!!y.diffuseRoughnessMap,le=_e&&!!y.iridescenceMap,Me=_e&&!!y.iridescenceThicknessMap,we=Bt&&!!y.sheenColorMap,J=Bt&&!!y.sheenRoughnessMap,ie=!!y.specularMap,Se=!!y.specularColorMap,Oe=!!y.specularIntensityMap,N=Be&&!!y.transmissionMap,re=Be&&!!y.thicknessMap,fe=!!y.gradientMap,ve=!!y.alphaMap,Te=y.alphaTest>0,Re=!!y.alphaHash,tt=!!y.extensions,me=ns;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(me=n.toneMapping);let ct=Ge?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ve={shaderID:F,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:G,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:V,batching:Ye,batchingColor:Ye&&D._colorsTexture!==null,instancing:xe,instancingColor:xe&&D.instanceColor!==null,instancingMorph:xe&&D.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ye,matcap:We,envMap:Xe,envMapMode:Xe&&I.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?ct.length-1:null,envMapSize:Ge?ct[0].width:null,aoMap:Ft,lightMap:kt,bumpMap:te,normalMap:ge,displacementMap:Le,emissiveMap:De,normalMapObjectSpace:ge&&y.normalMapType===km,normalMapTangentSpace:ge&&y.normalMapType===al,packedNormalMap:ge&&y.normalMapType===al&&QM(y.normalMap.format),metalnessMap:vt,roughnessMap:Ct,anisotropy:Nt,anisotropyMap:et,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:pt,diffuseRoughnessMap:pe,dispersion:mt,retroreflection:Tt,iridescence:_e,iridescenceMap:le,iridescenceThicknessMap:Me,sheen:Bt,sheenColorMap:we,sheenRoughnessMap:J,specularMap:ie,specularColorMap:Se,specularIntensityMap:Oe,transmission:Be,transmissionMap:N,thicknessMap:re,gradientMap:fe,opaque:y.transparent===!1&&y.blending===Lo&&y.alphaToCoverage===!1,alphaMap:ve,alphaTest:Te,alphaHash:Re,combine:y.combine,mapUv:ye&&p(y.map.channel),aoMapUv:Ft&&p(y.aoMap.channel),lightMapUv:kt&&p(y.lightMap.channel),bumpMapUv:te&&p(y.bumpMap.channel),normalMapUv:ge&&p(y.normalMap.channel),displacementMapUv:Le&&p(y.displacementMap.channel),emissiveMapUv:De&&p(y.emissiveMap.channel),metalnessMapUv:vt&&p(y.metalnessMap.channel),roughnessMapUv:Ct&&p(y.roughnessMap.channel),anisotropyMapUv:et&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(y.sheenRoughnessMap.channel),specularMapUv:ie&&p(y.specularMap.channel),specularColorMapUv:Se&&p(y.specularColorMap.channel),specularIntensityMapUv:Oe&&p(y.specularIntensityMap.channel),transmissionMapUv:N&&p(y.transmissionMap.channel),thicknessMapUv:re&&p(y.thicknessMap.channel),alphaMapUv:ve&&p(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ge||Nt),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(ye||ve),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(O=>O.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:ye&&y.map.isVideoTexture===!0&&xt.getTransfer(y.map.colorSpace)===Pt,decodeVideoTextureEmissive:De&&y.emissiveMap.isVideoTexture===!0&&xt.getTransfer(y.emissiveMap.colorSpace)===Pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pn,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:tt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&y.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let S=d[y.type],R;if(S){let A=rs[S];R=Is.clone(A.uniforms)}else R=y.uniforms;return R}function w(y,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new KM(n,S,y,s),c.push(R),h.set(S,R)),R}function b(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function v(y){a.remove(y)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:v,programs:c,dispose:M}}function tS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function nS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function pg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,x,m,g){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[e]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=f,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,p,f,x,m,g,_){_.reversedDepth===!0&&(m=-m);let w=a(d,p,f,x,m,g);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):t.push(w)}function c(d,p,f,x,m,g){let _=a(d,p,f,x,m,g);f.transmission>0?i.unshift(_):f.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,p){t.length>1&&t.sort(d||nS),i.length>1&&i.sort(p||pg),s.length>1&&s.sort(p||pg)}function u(){for(let d=e,p=n.length;d<p;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function iS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new mg,n.set(i,[o])):s>=r.length?(o=new mg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Ue};break;case"SpotLight":t={position:new k,direction:new k,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function rS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var oS=0;function aS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lS(n){let e=new sS,t=rS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ut,o=new ut;function a(c){let h=0,u=0,d=0,p=0,f=0,x=0,m=0,g=0,_=0,w=0,b=0,v=0,M=0,y=0,S=0,R=0;c.sort(aS);for(let D=0,U=c.length;D<U;D++){let P=c[D],H=P.color,q=P.intensity,L=P.distance,I=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===nr?I=P.shadow.map.texture:I=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*q,u+=H.g*q,d+=H.b*q;else if(P.isSunLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,$=t.get(P);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[f]=$,i.sunShadowMap[f]=I;let ae=V.getViewportCount();for(let Y=0;Y<ae;Y++)i.sunShadowMatrix[x+Y]=V.getMatrix(Y),i.sunShadowCascade[x+Y]=V._cascadeData[Y];x+=ae,f++}i.sun[p]=F,p++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,$=t.get(P);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=I,i.directionalShadowMatrix[m]=P.shadow.matrix,v++}i.directional[m]=F,m++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(H).multiplyScalar(q),F.distance=L,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[_]=F;let V=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,V.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[_]=V.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=I,y++}_++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(H).multiplyScalar(q),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=F,w++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let V=P.shadow,$=t.get(P);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=F,g++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(q),F.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[b]=F,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==w||A.hemiLength!==b||A.numSunShadows!==f||A.numDirectionalShadows!==v||A.numPointShadows!==M||A.numSpotShadows!==y||A.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=m,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=w,A.hemiLength=b,A.numSunShadows=f,A.numDirectionalShadows=v,A.numPointShadows=M,A.numSpotShadows=y,A.numSpotMaps=S,i.version=oS++)}function l(c,h){let u=0,d=0,p=0,f=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let v=i.sun[u];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(b.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let v=i.point[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let v=i.hemi[m];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function gg(n){let e=new lS(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gg(n),e.set(s,[a])):r>=o.length?(a=new gg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var hS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dS=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],fS=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],xg=new ut,cl=new k,_f=new k;function pS(n,e,t){let i=new qs,s=new be,r=new be,o=new St,a=new Yc,l=new jc,c={},h=t.maxTextureSize,u={[er]:Pn,[Pn]:er,[pn]:pn},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:hS,fragmentShader:uS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new jt;f.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let g=this.type;this.render=function(M,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===hm&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xa);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=g!==this.type;P&&y.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=M.length;H<q;H++){let L=M[H],I=L.shadow;if(I===void 0){Je("WebGLShadowMap:",L,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let F=I.getFrameExtents();s.multiply(F),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,I.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=V,I.map===null||P===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Io){if(L.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new hn(s.x,s.y,{format:nr,type:yn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),I.map.texture.name=L.name+".shadowMap",I.map.depthTexture=new Es(s.x,s.y,Fn),I.map.depthTexture.name=L.name+".shadowMapDepth",I.map.depthTexture.format=Ki,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=en,I.map.depthTexture.magFilter=en}else L.isPointLight?(I.map=new ul(s.x),I.map.depthTexture=new La(s.x,Ni)):(I.map=new hn(s.x,s.y),I.map.depthTexture=new Es(s.x,s.y,Ni)),I.map.depthTexture.name=L.name+".shadowMap",I.map.depthTexture.format=Ki,this.type===Xa?(I.map.depthTexture.compareFunction=V?af:of,I.map.depthTexture.minFilter=Vn,I.map.depthTexture.magFilter=Vn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=en,I.map.depthTexture.magFilter=en);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let $=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();L.isPointLight!==!0&&I.updateMatrices(L,S);let ae=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:S.layers;for(let Y=0;Y<$;Y++){let de=I.getCamera(Y);if(L.isPointLight){let G=I.camera,se=I.matrix,ne=L.distance||G.far;ne!==G.far&&(G.far=ne,G.updateProjectionMatrix()),cl.setFromMatrixPosition(L.matrixWorld),G.position.copy(cl),_f.copy(G.position),_f.add(dS[Y]),G.up.copy(fS[Y]),G.lookAt(_f),G.updateMatrixWorld(),se.makeTranslation(-cl.x,-cl.y,-cl.z),xg.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),I._frustum.setFromProjectionMatrix(xg,G.coordinateSystem,G.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(I.map),n.clear());let G=I.getViewport(Y);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),U.viewport(o)}i=I.getFrustum(Y),b(y,S,de,L,ae,this.type)}I.isPointLightShadow!==!0&&this.type===Io&&_(I,S),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,D)};function _(M,y){let S=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new hn(s.x,s.y,{format:nr,type:yn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(y,null,S,d,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(y,null,S,p,x,null)}function w(M,y,S,R){let A=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,P=y.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let q=H[P];q===void 0&&(q=A.clone(),H[P]=q,y.addEventListener("dispose",v)),A=q}if(A.visible=y.visible,A.wireframe=y.wireframe,R===Io?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=S}return A}function b(M,y,S,R,A,D){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Io)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let H=e.update(M),q=M.material;if(Array.isArray(q)){let L=H.groups;for(let I=0,F=L.length;I<F;I++){let V=L[I],$=q[V.materialIndex];if($&&$.visible){let ae=w(M,$,R,D);M.onBeforeShadow(n,M,y,S,H,ae,V),n.renderBufferDirect(S,null,H,ae,M,V),M.onAfterShadow(n,M,y,S,H,ae,V)}}}else if(q.visible){let L=w(M,q,R,D);M.onBeforeShadow(n,M,y,S,H,L,null),n.renderBufferDirect(S,null,H,L,M,null),M.onAfterShadow(n,M,y,S,H,L,null)}}let P=M.children;for(let H=0,q=P.length;H<q;H++)b(P[H],y,S,R,A,D)}function v(M){M.target.removeEventListener("dispose",v);for(let S in c){let R=c[S],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function mS(n,e){function t(){let N=!1,re=new St,fe=null,ve=new St(0,0,0,0);return{setMask:function(Te){fe!==Te&&!N&&(n.colorMask(Te,Te,Te,Te),fe=Te)},setLocked:function(Te){N=Te},setClear:function(Te,Re,tt,me,ct){ct===!0&&(Te*=me,Re*=me,tt*=me),re.set(Te,Re,tt,me),ve.equals(re)===!1&&(n.clearColor(Te,Re,tt,me),ve.copy(re))},reset:function(){N=!1,fe=null,ve.set(-1,0,0,0)}}}function i(){let N=!1,re=!1,fe=null,ve=null,Te=null;return{setReversed:function(Re){if(re!==Re){let tt=e.get("EXT_clip_control");Re?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),re=Re;let me=Te;Te=null,this.setClear(me)}},getReversed:function(){return re},setTest:function(Re){Re?he(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(Re){fe!==Re&&!N&&(n.depthMask(Re),fe=Re)},setFunc:function(Re){if(re&&(Re=Wm[Re]),ve!==Re){switch(Re){case wc:n.depthFunc(n.NEVER);break;case Tc:n.depthFunc(n.ALWAYS);break;case Ec:n.depthFunc(n.LESS);break;case mo:n.depthFunc(n.LEQUAL);break;case Ac:n.depthFunc(n.EQUAL);break;case Rc:n.depthFunc(n.GEQUAL);break;case Cc:n.depthFunc(n.GREATER);break;case Pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Re}},setLocked:function(Re){N=Re},setClear:function(Re){Te!==Re&&(Te=Re,re&&(Re=1-Re),n.clearDepth(Re))},reset:function(){N=!1,fe=null,ve=null,Te=null,re=!1}}}function s(){let N=!1,re=null,fe=null,ve=null,Te=null,Re=null,tt=null,me=null,ct=null;return{setTest:function(Ve){N||(Ve?he(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(Ve){re!==Ve&&!N&&(n.stencilMask(Ve),re=Ve)},setFunc:function(Ve,O,ce){(fe!==Ve||ve!==O||Te!==ce)&&(n.stencilFunc(Ve,O,ce),fe=Ve,ve=O,Te=ce)},setOp:function(Ve,O,ce){(Re!==Ve||tt!==O||me!==ce)&&(n.stencilOp(Ve,O,ce),Re=Ve,tt=O,me=ce)},setLocked:function(Ve){N=Ve},setClear:function(Ve){ct!==Ve&&(n.clearStencil(Ve),ct=Ve)},reset:function(){N=!1,re=null,fe=null,ve=null,Te=null,Re=null,tt=null,me=null,ct=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],x=null,m=!1,g=null,_=null,w=null,b=null,v=null,M=null,y=null,S=new Ue(0,0,0),R=0,A=!1,D=null,U=null,P=null,H=null,q=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,F=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(V)[1]),I=F>=1):V.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),I=F>=2);let $=null,ae={},Y=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),G=new St().fromArray(Y),se=new St().fromArray(de);function ne(N,re,fe,ve){let Te=new Uint8Array(4),Re=n.createTexture();n.bindTexture(N,Re),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<fe;tt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(re+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Re}let ue={};ue[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(mo),ge(!1),Le(Xd),he(n.CULL_FACE),kt(Rs);function he(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function xe(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ye(N,re){return N===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===re&&d[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),d[n.DRAW_FRAMEBUFFER]=re,d[n.READ_FRAMEBUFFER]=re,!0):d[N]===re?!1:(n.bindFramebuffer(N,re),d[N]=re,!0)}function ye(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),d[N]||null}function We(N,re){let fe=f,ve=!1;if(N){fe=p.get(re),fe===void 0&&(fe=[],p.set(re,fe));let Te=N.textures;if(fe.length!==Te.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,tt=Te.length;Re<tt;Re++)fe[Re]=n.COLOR_ATTACHMENT0+Re;fe.length=Te.length,ve=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ve=!0);ve&&n.drawBuffers(fe)}function Xe(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Ge={[Or]:n.FUNC_ADD,[dm]:n.FUNC_SUBTRACT,[fm]:n.FUNC_REVERSE_SUBTRACT};Ge[pm]=n.MIN,Ge[mm]=n.MAX;let Ft={[gm]:n.ZERO,[xm]:n.ONE,[ym]:n.SRC_COLOR,[jd]:n.SRC_ALPHA,[wm]:n.SRC_ALPHA_SATURATE,[Mm]:n.DST_COLOR,[vm]:n.DST_ALPHA,[_m]:n.ONE_MINUS_SRC_COLOR,[Zd]:n.ONE_MINUS_SRC_ALPHA,[Sm]:n.ONE_MINUS_DST_COLOR,[bm]:n.ONE_MINUS_DST_ALPHA,[Tm]:n.CONSTANT_COLOR,[Em]:n.ONE_MINUS_CONSTANT_COLOR,[Am]:n.CONSTANT_ALPHA,[Rm]:n.ONE_MINUS_CONSTANT_ALPHA};function kt(N,re,fe,ve,Te,Re,tt,me,ct,Ve){if(N===Rs){m===!0&&(xe(n.BLEND),m=!1);return}if(m===!1&&(he(n.BLEND),m=!0),N!==um){if(N!==g||Ve!==A){if((_!==Or||v!==Or)&&(n.blendEquation(n.FUNC_ADD),_=Or,v=Or),Ve)switch(N){case Lo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nr:n.blendFunc(n.ONE,n.ONE);break;case qd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",N);break}else switch(N){case Lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qd:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yd:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",N);break}w=null,b=null,M=null,y=null,S.set(0,0,0),R=0,g=N,A=Ve}return}Te=Te||re,Re=Re||fe,tt=tt||ve,(re!==_||Te!==v)&&(n.blendEquationSeparate(Ge[re],Ge[Te]),_=re,v=Te),(fe!==w||ve!==b||Re!==M||tt!==y)&&(n.blendFuncSeparate(Ft[fe],Ft[ve],Ft[Re],Ft[tt]),w=fe,b=ve,M=Re,y=tt),(me.equals(S)===!1||ct!==R)&&(n.blendColor(me.r,me.g,me.b,ct),S.copy(me),R=ct),g=N,A=!1}function te(N,re){N.side===pn?xe(n.CULL_FACE):he(n.CULL_FACE);let fe=N.side===Pn;re&&(fe=!fe),ge(fe),N.blending===Lo&&N.transparent===!1?kt(Rs):kt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ve=N.stencilWrite;a.setTest(ve),ve&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function Le(N){N!==lm?(he(n.CULL_FACE),N!==U&&(N===Xd?n.cullFace(n.BACK):N===cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),U=N}function De(N){N!==P&&(I&&n.lineWidth(N),P=N)}function vt(N,re,fe){N?(he(n.POLYGON_OFFSET_FILL),(H!==re||q!==fe)&&(H=re,q=fe,o.getReversed()&&(re=-re,fe=-fe),n.polygonOffset(re,fe))):xe(n.POLYGON_OFFSET_FILL)}function Ct(N){N?he(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function Nt(N){N===void 0&&(N=n.TEXTURE0+L-1),$!==N&&(n.activeTexture(N),$=N)}function B(N,re,fe){fe===void 0&&($===null?fe=n.TEXTURE0+L-1:fe=$);let ve=ae[fe];ve===void 0&&(ve={type:void 0,texture:void 0},ae[fe]=ve),(ve.type!==N||ve.texture!==re)&&($!==fe&&(n.activeTexture(fe),$=fe),n.bindTexture(N,re||ue[N]),ve.type=N,ve.texture=re)}function pt(){let N=ae[$];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function mt(){try{n.compressedTexImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function _e(){try{n.texSubImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function Bt(){try{n.texSubImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){st("WebGLState:",N)}}function T(){try{n.texStorage3D(...arguments)}catch(N){st("WebGLState:",N)}}function j(){try{n.texImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function pe(){try{n.texImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function le(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function Me(N,re){u[N]!==re&&(n.pixelStorei(N,re),u[N]=re)}function we(N){G.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),G.copy(N))}function J(N){se.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),se.copy(N))}function ie(N,re){let fe=c.get(re);fe===void 0&&(fe=new WeakMap,c.set(re,fe));let ve=fe.get(N);ve===void 0&&(ve=n.getUniformBlockIndex(re,N.name),n.uniformBlockBinding(re,ve,ve),fe.set(N,ve))}function Se(N,re,fe){let Te=c.get(re).get(N);l[Te]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,fe),l[Te]=fe)}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,ae={},d={},l={},p=new WeakMap,f=[],x=null,m=!1,g=null,_=null,w=null,b=null,v=null,M=null,y=null,S=new Ue(0,0,0),R=0,A=!1,D=null,U=null,P=null,H=null,q=null,G.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:xe,bindFramebuffer:Ye,getBoundFramebuffer:ye,drawBuffers:We,useProgram:Xe,setBlending:kt,setMaterial:te,setFlipSided:ge,setCullFace:Le,setLineWidth:De,setPolygonOffset:vt,setScissorTest:Ct,activeTexture:Nt,bindTexture:B,unbindTexture:pt,compressedTexImage2D:mt,compressedTexImage3D:Tt,texImage2D:j,texImage3D:pe,pixelStorei:Me,getParameter:le,updateUBOMapping:ie,uniformBlockBinding:Se,texStorage2D:C,texStorage3D:T,texSubImage2D:_e,texSubImage3D:Bt,compressedTexSubImage2D:Be,compressedTexSubImage3D:et,scissor:we,viewport:J,reset:Oe}}function gS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(C=>f.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):Sa("canvas")}function _(C,T,j){let pe=1,le=et(C);if((le.width>j||le.height>j)&&(pe=j/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Me=Math.floor(pe*le.width),we=Math.floor(pe*le.height);d===void 0&&(d=g(Me,we));let J=T?g(Me,we):d;return J.width=Me,J.height=we,J.getContext("2d").drawImage(C,0,0,Me,we),Je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Me+"x"+we+")."),J}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),C;return C}function w(C){return C.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,T,j,pe,le,Me=!1){if(C!==null){if(n[C]!==void 0)return n[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let we;pe&&(we=e.get("EXT_texture_norm16"),we||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===n.RED&&(j===n.FLOAT&&(J=n.R32F),j===n.HALF_FLOAT&&(J=n.R16F),j===n.UNSIGNED_BYTE&&(J=n.R8),j===n.UNSIGNED_SHORT&&we&&(J=we.R16_EXT),j===n.SHORT&&we&&(J=we.R16_SNORM_EXT)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(J=n.R8UI),j===n.UNSIGNED_SHORT&&(J=n.R16UI),j===n.UNSIGNED_INT&&(J=n.R32UI),j===n.BYTE&&(J=n.R8I),j===n.SHORT&&(J=n.R16I),j===n.INT&&(J=n.R32I)),T===n.RG&&(j===n.FLOAT&&(J=n.RG32F),j===n.HALF_FLOAT&&(J=n.RG16F),j===n.UNSIGNED_BYTE&&(J=n.RG8),j===n.UNSIGNED_SHORT&&we&&(J=we.RG16_EXT),j===n.SHORT&&we&&(J=we.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(J=n.RG8UI),j===n.UNSIGNED_SHORT&&(J=n.RG16UI),j===n.UNSIGNED_INT&&(J=n.RG32UI),j===n.BYTE&&(J=n.RG8I),j===n.SHORT&&(J=n.RG16I),j===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(J=n.RGB8UI),j===n.UNSIGNED_SHORT&&(J=n.RGB16UI),j===n.UNSIGNED_INT&&(J=n.RGB32UI),j===n.BYTE&&(J=n.RGB8I),j===n.SHORT&&(J=n.RGB16I),j===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),j===n.UNSIGNED_INT&&(J=n.RGBA32UI),j===n.BYTE&&(J=n.RGBA8I),j===n.SHORT&&(J=n.RGBA16I),j===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_SHORT&&we&&(J=we.RGB16_EXT),j===n.SHORT&&we&&(J=we.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let ie=Me?Ma:xt.getTransfer(le);j===n.FLOAT&&(J=n.RGBA32F),j===n.HALF_FLOAT&&(J=n.RGBA16F),j===n.UNSIGNED_BYTE&&(J=ie===Pt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&we&&(J=we.RGBA16_EXT),j===n.SHORT&&we&&(J=we.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(C,T){let j;return C?T===null||T===Ni||T===Br?j=n.DEPTH24_STENCIL8:T===Fn?j=n.DEPTH32F_STENCIL8:T===Do&&(j=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ni||T===Br?j=n.DEPTH_COMPONENT24:T===Fn?j=n.DEPTH_COMPONENT32F:T===Do&&(j=n.DEPTH_COMPONENT16),j}function S(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);i.get(C).__ref=T,f.add(T),x.register(C,T,T)}function A(C){let T=i.get(C).__ref;T!==void 0&&(f.delete(T),x.unregister(T))}function D(C){P(C.target)}function U(C){H(C.target)}function P(C){C.removeEventListener("dispose",D),A(C),L(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function H(C){C.removeEventListener("dispose",U),A(C),F(C)}function q(){for(let C of f){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):P(T))}f.clear(),u.clear()}function L(C){let T=i.get(C);if(T.__webglInit===void 0)return;let j=C.source,pe=p.get(j);if(pe){let le=pe[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&I(C),Object.keys(pe).length===0&&p.delete(j)}i.remove(C)}function I(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let j=C.source,pe=p.get(j);delete pe[T.__cacheKey],o.memory.textures--}function F(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=C.depthTexture;if(j&&j.renderTarget===C&&P(j),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let Me=0;Me<T.__webglFramebuffer[le].length;Me++)n.deleteFramebuffer(T.__webglFramebuffer[le][Me]);else n.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)n.deleteFramebuffer(T.__webglFramebuffer[le]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pe=C.textures;for(let le=0,Me=pe.length;le<Me;le++){let we=i.get(pe[le]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),o.memory.textures--),i.remove(pe[le])}i.remove(C)}let V=0;function $(){V=0}function ae(){return V}function Y(C){V=C}function de(){let C=V;return C>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function G(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function se(C,T){let j=i.get(C);if(C.isVideoTexture&&Bt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let pe=C.image;if(pe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(j,C,T);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function ne(C,T){let j=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){kt(j,C,T);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function ue(C,T){let j=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){kt(j,C,T);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function he(C,T){let j=i.get(C);if(C.version>0&&j.__version!==C.version){te(j,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}let xe={[go]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[Ic]:n.MIRRORED_REPEAT},Ye={[en]:n.NEAREST,[lh]:n.NEAREST_MIPMAP_NEAREST,[Jd]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[Lm]:n.LINEAR_MIPMAP_NEAREST,[Fr]:n.LINEAR_MIPMAP_LINEAR},ye={[Om]:n.NEVER,[lf]:n.ALWAYS,[Um]:n.LESS,[of]:n.LEQUAL,[Fm]:n.EQUAL,[af]:n.GEQUAL,[Bm]:n.GREATER,[zm]:n.NOTEQUAL};function We(C,T){let j=T.magFilter,pe=T.minFilter;if(T.type===Fn&&T.format!==Ki&&T.format!==is&&e.has("OES_texture_float_linear")===!1&&((j!==en||pe!==en&&pe!==lh)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=en,pe=pe!==en&&pe!==Vn&&T.mipmaps.length>0?lh:en),n.texParameteri(C,n.TEXTURE_WRAP_S,xe[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,xe[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,xe[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ye[j]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ye[pe]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==Jd&&T.minFilter!==Fr||T.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Xe(C,T){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),R(T));let pe=T.source,le=p.get(pe);le===void 0&&(le={},p.set(pe,le));let Me=G(T);if(Me!==C.__cacheKey){le[Me]===void 0&&(le[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),le[Me].usedTimes++;let we=le[C.__cacheKey];we!==void 0&&(le[C.__cacheKey].usedTimes--,we.usedTimes===0&&I(T)),C.__cacheKey=Me,C.__webglTexture=le[Me].texture}return j}function Ge(C,T,j){return Math.floor(Math.floor(C/j)/T)}function Ft(C,T,j,pe){let Me=C.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,pe,T.data);else{Me.sort((Oe,N)=>Oe.start-N.start);let we=0;for(let Oe=1;Oe<Me.length;Oe++){let N=Me[we],re=Me[Oe],fe=N.start+N.count,ve=Ge(re.start,T.width,4),Te=Ge(N.start,T.width,4);re.start<=fe+1&&ve===Te&&Ge(re.start+re.count-1,T.width,4)===ve?N.count=Math.max(N.count,re.start+re.count-N.start):(++we,Me[we]=re)}Me.length=we+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Oe=0,N=Me.length;Oe<N;Oe++){let re=Me[Oe],fe=Math.floor(re.start/4),ve=Math.ceil(re.count/4),Te=fe%T.width,Re=Math.floor(fe/T.width),tt=ve,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,Te,Re,tt,me,j,pe,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function kt(C,T,j){let pe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=n.TEXTURE_3D);let le=Xe(C,T),Me=T.source;t.bindTexture(pe,C.__webglTexture,n.TEXTURE0+j);let we=i.get(Me);if(Me.version!==we.__version||le===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let me=xt.getPrimaries(xt.workingColorSpace),ct=T.colorSpace===Ps?null:xt.getPrimaries(T.colorSpace),Ve=T.colorSpace===Ps||me===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=_(T.image,!1,s.maxTextureSize);ie=Be(T,ie);let Se=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),N=M(T.internalFormat,Se,Oe,T.normalized,T.colorSpace,T.isVideoTexture);We(pe,T);let re,fe=T.mipmaps,ve=T.isVideoTexture!==!0,Te=we.__version===void 0||le===!0,Re=Me.dataReady,tt=S(T,ie);if(T.isDepthTexture)N=y(T.format===is,T.type),Te&&(ve?t.texStorage2D(n.TEXTURE_2D,1,N,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,N,ie.width,ie.height,0,Se,Oe,null));else if(T.isDataTexture)if(fe.length>0){ve&&Te&&t.texStorage2D(n.TEXTURE_2D,tt,N,fe[0].width,fe[0].height);for(let me=0,ct=fe.length;me<ct;me++)re=fe[me],ve?Re&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,re.width,re.height,Se,Oe,re.data):t.texImage2D(n.TEXTURE_2D,me,N,re.width,re.height,0,Se,Oe,re.data);T.generateMipmaps=!1}else ve?(Te&&t.texStorage2D(n.TEXTURE_2D,tt,N,ie.width,ie.height),Re&&Ft(T,ie,Se,Oe)):t.texImage2D(n.TEXTURE_2D,0,N,ie.width,ie.height,0,Se,Oe,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,N,fe[0].width,fe[0].height,ie.depth);for(let me=0,ct=fe.length;me<ct;me++)if(re=fe[me],T.format!==xi)if(Se!==null)if(ve){if(Re)if(T.layerUpdates.size>0){let Ve=xf(re.width,re.height,T.format,T.type);for(let O of T.layerUpdates){let ce=re.data.subarray(O*Ve/re.data.BYTES_PER_ELEMENT,(O+1)*Ve/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,O,re.width,re.height,1,Se,ce)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,re.width,re.height,ie.depth,Se,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,N,re.width,re.height,ie.depth,0,re.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,re.width,re.height,ie.depth,Se,Oe,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,N,re.width,re.height,ie.depth,0,Se,Oe,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&Te&&t.texStorage2D(n.TEXTURE_2D,tt,N,fe[0].width,fe[0].height);for(let me=0,ct=fe.length;me<ct;me++)re=fe[me],T.format!==xi?Se!==null?ve?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,re.width,re.height,Se,re.data):t.compressedTexImage2D(n.TEXTURE_2D,me,N,re.width,re.height,0,re.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Re&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,re.width,re.height,Se,Oe,re.data):t.texImage2D(n.TEXTURE_2D,me,N,re.width,re.height,0,Se,Oe,re.data)}else if(T.isDataArrayTexture)if(ve){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,N,ie.width,ie.height,ie.depth),Re)if(T.layerUpdates.size>0){let me=xf(ie.width,ie.height,T.format,T.type);for(let ct of T.layerUpdates){let Ve=ie.data.subarray(ct*me/ie.data.BYTES_PER_ELEMENT,(ct+1)*me/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,ie.width,ie.height,1,Se,Oe,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,Oe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,ie.width,ie.height,ie.depth,0,Se,Oe,ie.data);else if(T.isData3DTexture)ve?(Te&&t.texStorage3D(n.TEXTURE_3D,tt,N,ie.width,ie.height,ie.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,Oe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,N,ie.width,ie.height,ie.depth,0,Se,Oe,ie.data);else if(T.isFramebufferTexture){if(Te)if(ve)t.texStorage2D(n.TEXTURE_2D,tt,N,ie.width,ie.height);else{let me=ie.width,ct=ie.height;for(let Ve=0;Ve<tt;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,N,me,ct,0,Se,Oe,null),me>>=1,ct>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let me=n.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==me){me.appendChild(ie),u.add(T),me.onpaint=ce=>{let Ce=ce.changedElements;for(let it of u)Ce.includes(it.image)&&(it.needsUpdate=!0)},me.requestPaint();return}let ct;try{ct=me.getElementImageDefaultSize(ie)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;me.requestPaint();return}let Ve=Math.ceil(ct.width),O=Math.ceil(ct.height);if(Ve===0||O===0)return;(Te||C.__width!==Ve||C.__height!==O)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,O,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ve,C.__height=O),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ie,{width:Ve,height:O}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ve&&Te){let me=et(fe[0]);t.texStorage2D(n.TEXTURE_2D,tt,N,me.width,me.height)}for(let me=0,ct=fe.length;me<ct;me++)re=fe[me],ve?Re&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Se,Oe,re):t.texImage2D(n.TEXTURE_2D,me,N,Se,Oe,re);T.generateMipmaps=!1}else if(ve){if(Te){let me=et(ie);t.texStorage2D(n.TEXTURE_2D,tt,N,me.width,me.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Oe,ie)}else t.texImage2D(n.TEXTURE_2D,0,N,Se,Oe,ie);w(T)&&T.mipmapsAutoUpdate===!0&&b(pe),we.__version=Me.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function te(C,T,j){if(T.image.length!==6)return;let pe=Xe(C,T),le=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+j);let Me=i.get(le);if(le.version!==Me.__version||pe===!0){t.activeTexture(n.TEXTURE0+j);let we=xt.getPrimaries(xt.workingColorSpace),J=T.colorSpace===Ps?null:xt.getPrimaries(T.colorSpace),ie=T.colorSpace===Ps||we===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Se=T.isCompressedTexture||T.image[0].isCompressedTexture,Oe=T.image[0]&&T.image[0].isDataTexture,N=[];for(let O=0;O<6;O++)!Se&&!Oe?N[O]=_(T.image[O],!0,s.maxCubemapSize):N[O]=Oe?T.image[O].image:T.image[O],N[O]=Be(T,N[O]);let re=N[0],fe=r.convert(T.format,T.colorSpace),ve=r.convert(T.type),Te=M(T.internalFormat,fe,ve,T.normalized,T.colorSpace),Re=T.isVideoTexture!==!0,tt=Me.__version===void 0||pe===!0,me=le.dataReady,ct=S(T,re);We(n.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(Te=y(T.format===is,T.type),tt)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,re.width,re.height);else for(let O=0;O<6;O++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Te,re.width,re.height,0,fe,ve,null)}else if(Se){Re&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Te,re.width,re.height);for(let O=0;O<6;O++){Ve=N[O].mipmaps;for(let ce=0;ce<Ve.length;ce++){let Ce=Ve[ce];T.format!==xi?fe!==null?Re?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce,0,0,Ce.width,Ce.height,fe,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce,Te,Ce.width,Ce.height,0,Ce.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce,0,0,Ce.width,Ce.height,fe,ve,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce,Te,Ce.width,Ce.height,0,fe,ve,Ce.data)}}}else{if(Ve=T.mipmaps,Re&&tt){Ve.length>0&&ct++;let O=et(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Te,O.width,O.height)}for(let O=0;O<6;O++)if(Oe){Re?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,N[O].width,N[O].height,fe,ve,N[O].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Te,N[O].width,N[O].height,0,fe,ve,N[O].data);for(let ce=0;ce<Ve.length;ce++){let it=Ve[ce].image[O].image;Re?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce+1,0,0,it.width,it.height,fe,ve,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce+1,Te,it.width,it.height,0,fe,ve,it.data)}}else{Re?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,fe,ve,N[O]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Te,fe,ve,N[O]);for(let ce=0;ce<Ve.length;ce++){let Ce=Ve[ce];Re?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce+1,0,0,fe,ve,Ce.image[O]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce+1,Te,fe,ve,Ce.image[O])}}}w(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Me.__version=le.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ge(C,T,j,pe,le,Me){let we=r.convert(j.format,j.colorSpace),J=r.convert(j.type),ie=M(j.internalFormat,we,J,j.normalized,j.colorSpace),Se=i.get(T),Oe=i.get(j);if(Oe.__renderTarget=T,!Se.__hasExternalTextures){let N=Math.max(1,T.width>>Me),re=Math.max(1,T.height>>Me);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,Me,ie,N,re,T.depth,0,we,J,null):t.texImage2D(le,Me,ie,N,re,0,we,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,le,Oe.__webglTexture,0,Tt(T)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,le,Oe.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(C,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let pe=T.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,Me=y(T.stencilBuffer,le),we=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(T),Me,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(T),Me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,C)}else{let pe=T.textures;for(let le=0;le<pe.length;le++){let Me=pe[le],we=r.convert(Me.format,Me.colorSpace),J=r.convert(Me.type),ie=M(Me.internalFormat,we,J,Me.normalized,Me.colorSpace);_e(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(T),ie,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(T),ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ie,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(C,T,j){let pe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(T.depthTexture);le.__renderTarget=T;let Me=pe?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),pe?he(T.depthTexture,0):se(T.depthTexture,0);let we=le.__webglTexture,J=Tt(T),ie=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Se=T.depthTexture.format===is?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ki)_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,ie,we,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,Se,ie,we,0);else if(T.depthTexture.format===is)_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,ie,we,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,Se,ie,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(C){let T=i.get(C),j=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let pe=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=pe}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let pe=0;pe<6;pe++)De(T.__webglFramebuffer[pe],C,pe);else C.texture.mipmaps.length>0?De(T.__webglFramebuffer[0],C,0):De(T.__webglFramebuffer,C,0);else if(j){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=n.createRenderbuffer(),Le(T.__webglDepthbuffer[pe],C,!1);else{let le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Me)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Le(T.__webglDepthbuffer,C,!1);else{let le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(C,T,j){let pe=i.get(C);T!==void 0&&ge(pe.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&vt(C)}function Nt(C){let T=C.texture,j=i.get(C),pe=i.get(T);C.addEventListener("dispose",U),R(C);let le=C.textures,Me=C.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=T.version,o.memory.textures++),Me){j.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){j.__webglFramebuffer[J]=[];for(let ie=0;ie<T.mipmaps.length;ie++)j.__webglFramebuffer[J][ie]=n.createFramebuffer()}else j.__webglFramebuffer[J]=n.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)j.__webglFramebuffer[J]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(we)for(let J=0,ie=le.length;J<ie;J++){let Se=i.get(le[J]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&_e(C)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let J=0;J<le.length;J++){let ie=le[J];j.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[J]);let Se=r.convert(ie.format,ie.colorSpace),Oe=r.convert(ie.type),N=M(ie.internalFormat,Se,Oe,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),re=Tt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,j.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(j.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),We(n.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)ge(j.__webglFramebuffer[J][ie],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ie);else ge(j.__webglFramebuffer[J],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(we){for(let J=0,ie=le.length;J<ie;J++){let Se=le[J],Oe=i.get(Se),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Oe.__webglTexture),We(N,Se),ge(j.__webglFramebuffer,C,Se,n.COLOR_ATTACHMENT0+J,N,0),w(Se)&&b(N)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,pe.__webglTexture),We(J,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)ge(j.__webglFramebuffer[ie],C,T,n.COLOR_ATTACHMENT0,J,ie);else ge(j.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,J,0);w(T)?b(J):T.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&vt(C)}function B(C){let T=C.textures;for(let j=0,pe=T.length;j<pe;j++){let le=T[j];if(w(le)&&le.mipmapsAutoUpdate===!0){let Me=v(C),we=i.get(le).__webglTexture;t.bindTexture(Me,we),b(Me),t.unbindTexture()}}}let pt=[];function mt(C){if(C.samples>0){if(_e(C)===!1){let T=C.textures,j=C.width,pe=C.height,le=n.COLOR_BUFFER_BIT,Me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(C),J=T.length>1;if(J)for(let Se=0;Se<T.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let Oe=i.get(T[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,j,pe,0,0,j,pe,le,n.NEAREST),l===!0&&(pt.length=0,pt.push(n.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&pt.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let Se=0;Se<T.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let Oe=i.get(T[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Tt(C){return Math.min(s.maxSamples,C.samples)}function _e(C){let T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Be(C,T){let j=C.colorSpace,pe=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==ba&&j!==Ps&&(xt.getTransfer(j)===Pt?(pe!==xi||le!==Yn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",j)),T}function et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=$,this.getTextureUnits=ae,this.setTextureUnits=Y,this.setTexture2D=se,this.setTexture2DArray=ne,this.setTexture3D=ue,this.setTextureCube=he,this.rebindTextures=Ct,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=_e,this.dispose=q}function xS(n,e){function t(i,s=Ps){let r,o=xt.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qd)return n.BYTE;if(i===ef)return n.SHORT;if(i===Do)return n.UNSIGNED_SHORT;if(i===ch)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===sf)return n.ALPHA;if(i===rf)return n.RGB;if(i===xi)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===nr)return n.RG;if(i===ph)return n.RG_INTEGER;if(i===mh)return n.RGBA_INTEGER;if(i===tl||i===nl||i===il||i===sl)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gh||i===xh||i===yh||i===_h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vh||i===bh||i===Mh||i===Sh||i===wh||i===rl||i===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vh||i===bh)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sh)return r.COMPRESSED_R11_EAC;if(i===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===rl)return r.COMPRESSED_RG11_EAC;if(i===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eh||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih||i===Lh||i===Dh||i===kh||i===Nh||i===Oh||i===Uh||i===Fh||i===Bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ch)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ph)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zh||i===Hh||i===Gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zh)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===$h||i===ol||i===Wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var yS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_S=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Tn({vertexShader:yS,fragmentShader:_S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rf=class extends Li{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",m=new Af,g={},_=t.getContextAttributes(),w=null,b=null,v=[],M=[],y=new be,S=null,R=null,A=new Qt;A.viewport=new St;let D=new Qt;D.viewport=new St;let U=[A,D],P=new oh,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let se=v[G];return se===void 0&&(se=new bo,v[G]=se),se.getTargetRaySpace()},this.getControllerGrip=function(G){let se=v[G];return se===void 0&&(se=new bo,v[G]=se),se.getGripSpace()},this.getHand=function(G){let se=v[G];return se===void 0&&(se=new bo,v[G]=se),se.getHandSpace()};function L(G){let se=M.indexOf(G.inputSource);if(se===-1)return;let ne=v[se];ne!==void 0&&(ne.update(G.inputSource,G.frame,c||o),ne.dispatchEvent({type:G.type,data:G.inputSource}))}function I(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",F);for(let G=0;G<v.length;G++){let se=M[G];se!==null&&(M[G]=null,v[G].disconnect(se))}H=null,q=null,m.reset();for(let G in g)delete g[G];if(e.setRenderTarget(w),p=null,d=null,u=null,s=null,b=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),R!==null){let G=R.camera;G.fov=R.fov,G.zoom=R.zoom,G.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",I),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ue=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=_.stencil?is:Ki,ue=_.stencil?Br:Ni);let xe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new hn(d.textureWidth,d.textureHeight,{format:xi,type:Yn,depthTexture:new Es(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new hn(p.framebufferWidth,p.framebufferHeight,{format:xi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(G){for(let se=0;se<G.removed.length;se++){let ne=G.removed[se],ue=M.indexOf(ne);ue>=0&&(M[ue]=null,v[ue].disconnect(ne))}for(let se=0;se<G.added.length;se++){let ne=G.added[se],ue=M.indexOf(ne);if(ue===-1){for(let xe=0;xe<v.length;xe++)if(xe>=M.length){M.push(ne),ue=xe;break}else if(M[xe]===null){M[xe]=ne,ue=xe;break}if(ue===-1)break}let he=v[ue];he&&he.connect(ne)}}function V(G,se){se===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(se.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let se=G.near,ne=G.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),P.near=D.near=A.near=se,P.far=D.far=A.far=ne,(H!==P.near||q!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),H=P.near,q=P.far),P.layers.mask=G.layers.mask|6,A.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let ue=G.parent,he=P.cameras;V(P,ue);for(let xe=0;xe<he.length;xe++)V(he[xe],ue);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&G.isPerspectiveCamera&&(R={camera:G,fov:G.fov,zoom:G.zoom}),$(G,P,ue)};function $(G,se,ne){ne===null?G.matrix.copy(se.matrixWorld):(G.matrix.copy(ne.matrixWorld),G.matrix.invert(),G.matrix.multiply(se.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(se.projectionMatrix),G.projectionMatrixInverse.copy(se.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Rr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(G){return g[G]};let ae=null;function Y(G,se){if(h=se.getViewerPose(c||o),f=se,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ue=!1;ne.length!==P.cameras.length&&(P.cameras.length=0,ue=!0);for(let ye=0;ye<ne.length;ye++){let We=ne[ye],Xe=null;if(p!==null)Xe=p.getViewport(We);else{let Ft=u.getViewSubImage(d,We);Xe=Ft.viewport,ye===0&&(e.setRenderTargetTextures(b,Ft.colorTexture,Ft.depthStencilTexture),e.setRenderTarget(b))}let Ge=U[ye];Ge===void 0&&(Ge=new Qt,Ge.layers.enable(ye),Ge.viewport=new St,U[ye]=Ge),Ge.matrix.fromArray(We.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(We.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ye===0&&(P.matrix.copy(Ge.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ue===!0&&P.cameras.push(Ge)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let ye=u.getDepthInformation(ne[0]);ye&&ye.isValid&&ye.texture&&m.init(ye,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let ye=0;ye<ne.length;ye++){let We=ne[ye].camera;if(We){let Xe=g[We];Xe||(Xe=new Da,g[We]=Xe);let Ge=u.getCameraImage(We);Xe.sourceTexture=Ge}}}}for(let ne=0;ne<v.length;ne++){let ue=M[ne],he=v[ne];ue!==null&&he!==void 0&&he.update(ue,se,c||o)}ae&&ae(G,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),f=null}let de=new yg;de.setAnimationLoop(Y),this.setAnimationLoop=function(G){ae=G},this.dispose=function(){}}},vS=new ut,Rg=new at;Rg.set(-1,0,0,0,1,0,0,0,1);function bS(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,pf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),w=_.envMap,b=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(vS.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function MS(n,e,t,i){let s={},r={};function o(_,w){let b=w.program;i.uniformBlockBinding(_,b,s[_.id])}function a(_,w){let b=s[_.id];b===void 0&&(f(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let v=w.program;i.updateUBOMapping(_,v);let M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let w=n.createBuffer(),b=_.__size,v=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,v),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],b=_.uniforms,v=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,y=b.length;M<y;M++){let S=b[M];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],M,R,v);else h(S,M,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,b,v){if(d(_,w,b,v)===!0){let M=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let R=0;R<y.length;R++){let A=y[R],D=x(A,!0);u(A,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function u(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function d(_,w,b,v){let M=_.value,y=w+"_"+b;if(Array.isArray(M)){v[y]===void 0&&(v[y]=[]);let S=v[y],R=!1;for(let A=0;A<M.length;A++)p(M[A],S,A)===!0&&(R=!0);return R}return p(M,v,y)}function p(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let v=w[b];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function f(_){let w=_.uniforms,b=0,v=16;for(let y=0,S=w.length;y<S;y++){let R=Array.isArray(w[y])?w[y]:[w[y]];for(let A=0,D=R.length;A<D;A++){let U=R[A],P=Array.isArray(U.value)?U.value:[U.value],H=Array.isArray(w[y])||Array.isArray(U.value),q=b;for(let I=0,F=P.length;I<F;I++){let V=P[I],$=x(V,H),ae=b%v,Y=ae%$.boundary,de=ae+Y;b+=Y,de!==0&&v-de<$.storage&&(b+=v-de),I===0&&(q=b),b+=$.storage}let L=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new L((b-q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=q}}let M=b%v;return M>0&&(b+=v-M),_.__size=b,_.__cache={},this}function x(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let w=_.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var SS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function wS(){return ss===null&&(ss=new To(SS,16,16,nr,yn),ss.name="DFG_LUT",ss.minFilter=Vn,ss.magFilter=Vn,ss.wrapS=ji,ss.wrapT=ji,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Oo=class{constructor(e={}){let{canvas:t=Gm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Yn}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=p,m=new Set([mh,ph,fh]),g=new Set([Yn,Ni,Do,Br,hh,uh]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,M=null,y=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,P=null,H=null,q=null;this._outputColorSpace=Gn;let L=0,I=0,F=null,V=-1,$=null,ae=new St,Y=new St,de=null,G=new Ue(0),se=0,ne=t.width,ue=t.height,he=1,xe=null,Ye=null,ye=new St(0,0,ne,ue),We=new St(0,0,ne,ue),Xe=!1,Ge=new qs,Ft=new Oc,kt=!1,te=!1,ge=new ut,Le=new k,De=new St,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Nt(){return F===null?he:1}let B=i;function pt(E,z){return t.getContext(E,z)}let mt,Tt,_e,Bt,Be,et,C,T,j,pe,le,Me,we,J,ie,Se,Oe,N,re,fe,ve,Te,Re;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",O,!1),B===null){let z="webgl2";if(B=pt(z,E),B===null)throw pt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(E){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",O,!1),st("WebGLRenderer: "+E.message),E}function tt(){mt=new N1(B),mt.init(),ve=new xS(B,mt),Tt=new w1(B,mt,e,ve),_e=new mS(B,mt),Tt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),P=B.createFramebuffer(),H=B.createFramebuffer(),q=B.createFramebuffer(),Bt=new F1(B),Be=new tS,et=new gS(B,mt,_e,Be,Tt,ve,Bt),C=new k1(A),T=new U_(B),Te=new M1(B,T),j=new O1(B,T,Bt,Te),pe=new z1(B,j,T,Te,Bt),N=new B1(B,Tt,et),ie=new T1(Be),le=new eS(A,C,mt,Tt,Te,ie),Me=new bS(A,Be),we=new iS,J=new cS(mt),Oe=new b1(A,C,_e,pe,f,l),Se=new pS(A,pe,Tt),Re=new MS(B,Bt,Tt,_e),re=new S1(B,mt,Bt),fe=new U1(B,mt,Bt),Bt.programs=le.programs,A.capabilities=Tt,A.extensions=mt,A.properties=Be,A.renderLists=we,A.shadowMap=Se,A.state=_e,A.info=Bt}x!==Yn&&(R=new G1(x,t.width,t.height,a,s,r));let me=new Rf(A,B);this.xr=me,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(E){E===void 0||E===he||(he=E,this.setSize(ne,ue,!1))},this.getSize=function(E){return E.set(ne,ue)},this.setSize=function(E,z,ee=!0){if(me.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=E,ue=z,t.width=Math.floor(E*he),t.height=Math.floor(z*he),ee===!0&&(t.style.width=E+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(ne*he,ue*he).floor()},this.setDrawingBufferSize=function(E,z,ee){ne=E,ue=z,he=ee,t.width=Math.floor(E*ee),t.height=Math.floor(z*ee),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===Yn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ae)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,z,ee,Z){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,z,ee,Z),_e.viewport(ae.copy(ye).multiplyScalar(Nt()).round())},this.getScissor=function(E){return E.copy(We)},this.setScissor=function(E,z,ee,Z){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,z,ee,Z),_e.scissor(Y.copy(We).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(E){_e.setScissorTest(Xe=E)},this.setOpaqueSort=function(E){xe=E},this.setTransparentSort=function(E){Ye=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,ee=!0){let Z=0;if(E){let K=!1;if(F!==null){let Ee=F.texture.format;K=m.has(Ee)}if(K){let Ee=F.texture.type,ze=g.has(Ee),Ae=Oe.getClearColor(),Ie=Oe.getClearAlpha(),Qe=Ae.r,ot=Ae.g,bt=Ae.b;ze?(_[0]=Qe,_[1]=ot,_[2]=bt,_[3]=Ie,B.clearBufferuiv(B.COLOR,0,_)):(w[0]=Qe,w[1]=ot,w[2]=bt,w[3]=Ie,B.clearBufferiv(B.COLOR,0,w))}else Z|=B.COLOR_BUFFER_BIT}z&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",O,!1),R!==null&&R.dispose(),Oe.dispose(),we.dispose(),J.dispose(),et.dispose(),Be.dispose(),C.dispose(),pe.dispose(),j.dispose(),Te.dispose(),Re.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",un),me.removeEventListener("sessionend",zn),Fi.stop()};function ct(E){E.preventDefault(),hf("WebGLRenderer: Context Lost."),D=!0}function Ve(){hf("WebGLRenderer: Context Restored."),D=!1;let E=Bt.autoReset,z=Se.enabled,ee=Se.autoUpdate,Z=Se.needsUpdate,K=Se.type;tt(),Bt.autoReset=E,Se.enabled=z,Se.autoUpdate=ee,Se.needsUpdate=Z,Se.type=K}function O(E){st("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let z=E.target;z.removeEventListener("dispose",ce),Ce(z)}function Ce(E){it(E),Be.remove(E)}function it(E){let z=Be.get(E).programs;z!==void 0&&(z.forEach(function(ee){le.releaseProgram(ee)}),(E.isShaderMaterial||E.isNodeMaterial)&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,ee,Z,K,Ee){z===null&&(z=vt);let ze=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ae=Jx(E,z,ee,Z,K);_e.setMaterial(Z,ze);let Ie=ee.index,Qe=1;if(Z.wireframe===!0){if(Ie=j.getWireframeAttribute(ee),Ie===void 0)return;Qe=2}let ot=ee.drawRange,bt=ee.attributes.position,qe=ot.start*Qe,gt=(ot.start+ot.count)*Qe;Ee!==null&&(qe=Math.max(qe,Ee.start*Qe),gt=Math.min(gt,(Ee.start+Ee.count)*Qe)),Ie!==null?(qe=Math.max(qe,0),gt=Math.min(gt,Ie.count)):bt!=null&&(qe=Math.max(qe,0),gt=Math.min(gt,bt.count));let rn=gt-qe;if(rn<0||rn===1/0)return;Te.setup(K,Z,Ae,ee,Ie);let Vt,Ht=re;if(Ie!==null&&(Vt=T.get(Ie),Ht=fe,Ht.setIndex(Vt)),K.isMesh)Z.wireframe===!0?(_e.setLineWidth(Z.wireframeLinewidth*Nt()),Ht.setMode(B.LINES)):Ht.setMode(B.TRIANGLES);else if(K.isLine){let Ln=Z.linewidth;Ln===void 0&&(Ln=1),_e.setLineWidth(Ln*Nt()),K.isLineSegments?Ht.setMode(B.LINES):K.isLineLoop?Ht.setMode(B.LINE_LOOP):Ht.setMode(B.LINE_STRIP)}else K.isPoints?Ht.setMode(B.POINTS):K.isSprite&&Ht.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ln=K._multiDrawStarts,He=K._multiDrawCounts,Hn=K._multiDrawCount,Lt=Ie?T.get(Ie).bytesPerElement:1,dr=Be.get(Z).currentProgram.getUniforms();for(let Dn=0;Dn<Hn;Dn++)dr.setValue(B,"_gl_DrawID",Dn),Ht.render(Ln[Dn]/Lt,He[Dn])}else if(K.isInstancedMesh)Ht.renderInstances(qe,rn,K.count);else if(ee.isInstancedBufferGeometry){let Ln=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,He=Math.min(ee.instanceCount,Ln);Ht.renderInstances(qe,rn,He)}else Ht.render(qe,rn)};function je(E,z,ee,Z){U!==null&&E.isNodeMaterial&&U.setObject(Z,E),kt===!0&&ie.setState(E,ee,!1),E.transparent===!0&&E.side===pn&&E.forceSinglePass===!1?(E.side=Pn,E.needsUpdate=!0,qo(E,z,Z),E.side=er,E.needsUpdate=!0,qo(E,z,Z),E.side=pn):qo(E,z,Z)}this.compile=function(E,z,ee=null){ee===null&&(ee=E),U!==null&&U.renderStart(E,z,ee),M=J.get(ee),M.init(z),S.push(M),ee.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),E!==ee&&E.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),te=this.localClippingEnabled,kt=ie.init(this.clippingPlanes,te),kt===!0&&ie.setGlobalState(this.clippingPlanes,z),U!==null&&Se.render(M.state.shadowsArray,ee,z);let Z=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let ze=0;ze<Ee.length;ze++){let Ae=Ee[ze];je(Ae,ee,z,K),Z.add(Ae)}else je(Ee,ee,z,K),Z.add(Ee)}),M=S.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(E,z,ee=null){let Z=this.compile(E,z,ee);return new Promise(K=>{function Ee(){if(Z.forEach(function(ze){let Ie=Be.get(ze).currentProgram;(Ie===void 0||Ie.isReady())&&Z.delete(ze)}),Z.size===0){K(E);return}setTimeout(Ee,10)}mt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Mt=null;function Sn(E){Mt&&Mt(E)}function un(){Fi.stop()}function zn(){Fi.start()}let Fi=new yg;Fi.setAnimationLoop(Sn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(E){Mt=E,me.setAnimationLoop(E),E===null?Fi.stop():Fi.start()},me.addEventListener("sessionstart",un),me.addEventListener("sessionend",zn),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(E,z);let ee=me.enabled===!0&&me.isPresenting===!0,Z=R!==null&&(F===null||ee)&&R.begin(A,F);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,F),M=J.get(E,S.length),M.init(z),M.state.textureUnits=et.getTextureUnits(),S.push(M),ge.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ft.setFromArrayCamera(z):Ge.setFromProjectionMatrix(ge,mi,z.reversedDepth),te=this.localClippingEnabled,kt=ie.init(this.clippingPlanes,te),v=we.get(E,y.length),v.init(),y.push(v),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let ze=A.xr.getDepthSensingMesh();ze!==null&&Xo(ze,z,-1/0,A.sortObjects)}Xo(E,z,0,A.sortObjects),v.finish(),U!==null&&U.updateLights(M.state.lightsArray),A.sortObjects===!0&&v.sort(xe,Ye),Ct=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ct&&Oe.addToRenderList(v,E),this.info.autoReset===!0&&this.info.reset(),kt===!0&&ie.beginShadows();let K=M.state.shadowsArray;if(Se.render(K,E,z),kt===!0&&ie.endShadows(),(Z&&R.hasRenderPass())===!1){let ze=v.opaque,Ae=v.transmissive;if(M.setupLights(),z.isArrayCamera){let Ie=z.cameras;if(Ae.length>0)for(let Qe=0,ot=Ie.length;Qe<ot;Qe++){let bt=Ie[Qe];El(ze,Ae,E,bt)}Ct&&Oe.render(E);for(let Qe=0,ot=Ie.length;Qe<ot;Qe++){let bt=Ie[Qe];Tl(v,E,bt,bt.viewport)}}else Ae.length>0&&El(ze,Ae,E,z),Ct&&Oe.render(E),Tl(v,E,z)}F!==null&&I===0&&(et.updateMultisampleRenderTarget(F),et.updateRenderTargetMipmap(F)),Z&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),Te.resetDefaultState(),V=-1,$=null,S.pop(),S.length>0?(M=S[S.length-1],et.setTextureUnits(M.state.textureUnits),kt===!0&&ie.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?v=y[y.length-1]:v=null,U!==null&&U.renderEnd()};function Xo(E,z,ee,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let ze=z.isArrayCamera?Ft:Ge;if(!E.frustumCulled||E.intersectsFrustum(ze)){Z&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let Ae=pe.update(E),Ie=E.material;Ie.visible&&v.push(E,Ae,Ie,ee,De.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let ze=z.isArrayCamera?Ft:Ge;if(!E.frustumCulled||E.intersectsFrustum(ze)){let Ae=pe.update(E),Ie=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),De.copy(Ae.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Ie)){let Qe=Ae.groups;for(let ot=0,bt=Qe.length;ot<bt;ot++){let qe=Qe[ot],gt=Ie[qe.materialIndex];gt&&gt.visible&&v.push(E,Ae,gt,ee,De.z,qe,z)}}else Ie.visible&&v.push(E,Ae,Ie,ee,De.z,null,z)}}}let Ee=E.children;for(let ze=0,Ae=Ee.length;ze<Ae;ze++)Xo(Ee[ze],z,ee,Z)}function Tl(E,z,ee,Z){let{opaque:K,transmissive:Ee,transparent:ze}=E;M.setupLightsView(ee),kt===!0&&ie.setGlobalState(A.clippingPlanes,ee),Z&&_e.viewport(ae.copy(Z)),K.length>0&&qr(K,z,ee),Ee.length>0&&qr(Ee,z,ee),ze.length>0&&qr(ze,z,ee),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function El(E,z,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let qe=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new hn(1,1,{generateMipmaps:!0,type:qe?yn:Yn,minFilter:Fr,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ee=M.state.transmissionRenderTarget[Z.id],ze=Z.viewport||ae;Ee.setSize(ze.z*A.transmissionResolutionScale,ze.w*A.transmissionResolutionScale);let Ae=A.getRenderTarget(),Ie=A.getActiveCubeFace(),Qe=A.getActiveMipmapLevel();A.setRenderTarget(Ee),A.getClearColor(G),se=A.getClearAlpha(),se<1&&A.setClearColor(16777215,.5),A.clear(),Ct&&Oe.render(ee);let ot=A.toneMapping;A.toneMapping=ns;let bt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),kt===!0&&ie.setGlobalState(A.clippingPlanes,Z),qr(E,ee,Z),et.updateMultisampleRenderTarget(Ee),et.updateRenderTargetMipmap(Ee),mt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let gt=0,rn=z.length;gt<rn;gt++){let Vt=z[gt],{object:Ht,geometry:Ln,material:He,group:Hn}=Vt;if(He.side===pn&&Ht.layers.test(Z.layers)){let Lt=He.side;He.side=Pn,He.needsUpdate=!0,up(Ht,ee,Z,Ln,He,Hn),He.side=Lt,He.needsUpdate=!0,qe=!0}}qe===!0&&(et.updateMultisampleRenderTarget(Ee),et.updateRenderTargetMipmap(Ee))}A.setRenderTarget(Ae,Ie,Qe),A.setClearColor(G,se),bt!==void 0&&(Z.viewport=bt),A.toneMapping=ot}function qr(E,z,ee){let Z=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Ee=E.length;K<Ee;K++){let ze=E[K],{object:Ae,geometry:Ie,group:Qe}=ze,ot=ze.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Ae.layers.test(ee.layers)&&up(Ae,z,ee,Ie,ot,Qe)}}function up(E,z,ee,Z,K,Ee){U!==null&&K.isNodeMaterial&&U.setObject(E,K),E.onBeforeRender(A,z,ee,Z,K,Ee),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(A,z,ee,Z,E,Ee),K.transparent===!0&&K.side===pn&&K.forceSinglePass===!1?(K.side=Pn,K.needsUpdate=!0,A.renderBufferDirect(ee,z,Z,K,E,Ee),K.side=er,K.needsUpdate=!0,A.renderBufferDirect(ee,z,Z,K,E,Ee),K.side=pn):A.renderBufferDirect(ee,z,Z,K,E,Ee),E.onAfterRender(A,z,ee,Z,K,Ee)}function dp(E){let z=0;for(let ee of E)ee.texture!==null&&z++;return z}function qo(E,z,ee){z.isScene!==!0&&(z=vt);let Z=Be.get(E),K=M.state.lights,Ee=M.state.shadowsArray,ze=K.state.version,Ae=le.getParameters(E,K.state,Ee,z,ee,M.state.lightProbeGridArray),Ie=le.getProgramCacheKey(Ae),Qe=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let ot=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=C.get(E.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Qe===void 0&&(E.addEventListener("dispose",ce),Qe=new Map,Z.programs=Qe,Z.programVariants=new Map);let bt=Qe.get(Ie);if(bt!==void 0){if(Z.currentProgram===bt&&Z.lightsStateVersion===ze)return pp(E,Ae),bt}else Ae.uniforms=le.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,ee,Ae),E.onBeforeCompile(Ae,A),bt=le.acquireProgram(Ae,Ie),Qe.set(Ie,bt),Z.uniforms=Ae.uniforms;let qe=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qe.clippingPlanes=ie.uniform),pp(E,Ae),Z.needsLights=ey(E),Z.lightsStateVersion=ze,Z.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.sunLights.value=K.state.sun,qe.sunLightShadows.value=K.state.sunShadow,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.sunShadowMatrix.value=K.state.sunShadowMatrix,qe.sunShadowCascade.value=K.state.sunShadowCascade,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=dp(M.state.lightProbeGridArray),Z.currentProgram=bt,Z.uniformsList=null,bt}function Kx(E,z,ee,Z,K){let Ee=Be.get(E),ze=Ee.currentProgram.id+","+Z+","+K,Ae=Ee.programVariants.get(ze);return Ae===void 0?(Ae=qo(E,z,ee),Ee.programVariants.set(ze,Ae)):(Ee.currentProgram=Ae,Ee.uniformsList=null,Ee.outputColorSpace=Z,Ee.toneMapping=K),Ae}function fp(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=ko.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function pp(E,z){let ee=Be.get(E);ee.outputColorSpace=z.outputColorSpace,ee.batching=z.batching,ee.batchingColor=z.batchingColor,ee.instancing=z.instancing,ee.instancingColor=z.instancingColor,ee.instancingMorph=z.instancingMorph,ee.skinning=z.skinning,ee.morphTargets=z.morphTargets,ee.morphNormals=z.morphNormals,ee.morphColors=z.morphColors,ee.morphTargetsCount=z.morphTargetsCount,ee.numClippingPlanes=z.numClippingPlanes,ee.numIntersection=z.numClipIntersection,ee.vertexAlphas=z.vertexAlphas,ee.vertexTangents=z.vertexTangents,ee.toneMapping=z.toneMapping}function Jx(E,z,ee,Z,K){z.isScene!==!0&&(z=vt),et.resetTextureUnits();let Ee=z.fog,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Ae=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:xt.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Qe=C.get(Z.envMap||ze,Ie),ot=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,bt=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),qe=!!ee.morphAttributes.position,gt=!!ee.morphAttributes.normal,rn=!!ee.morphAttributes.color,Vt=ns;Z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Vt=A.toneMapping);let Ht=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ln=Ht!==void 0?Ht.length:0,He=Be.get(Z),Hn=M.state.lights;if(kt===!0&&(te===!0||E!==$)){let qt=E===$&&Z.id===V;ie.setState(Z,E,qt)}let Lt=!1,dr=!1;Z.version===He.__version?He.needsLights&&He.lightsStateVersion!==Hn.state.version||K.isBatchedMesh&&He.batching===!1||!K.isBatchedMesh&&He.batching===!0||K.isBatchedMesh&&He.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&He.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&He.instancing===!1||!K.isInstancedMesh&&He.instancing===!0||K.isSkinnedMesh&&He.skinning===!1||!K.isSkinnedMesh&&He.skinning===!0||K.isInstancedMesh&&He.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&He.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&He.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&He.instancingMorph===!1&&K.morphTexture!==null||He.envMap!==Qe||Z.fog===!0&&He.fog!==Ee||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ie.numPlanes||He.numIntersection!==ie.numIntersection)||He.vertexAlphas!==ot||He.vertexTangents!==bt||He.morphTargets!==qe||He.morphNormals!==gt||He.morphColors!==rn||He.morphTargetsCount!==Ln||He.numLightProbeGrids!==dp(M.state.lightProbeGridArray)?Lt=!0:(He.outputColorSpace!==Ae||He.toneMapping!==Vt)&&(dr=!0):(Lt=!0,He.__version=Z.version);let Dn=He.currentProgram;(Lt===!0||dr===!0)&&(Dn=dr===!0?Kx(Z,z,K,Ae,Vt):qo(Z,z,K),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,Dn,He));let Al=!1,Os=!1,fr=!1,Rt=Dn.getUniforms(),wn=He.uniforms;if(_e.useProgram(Dn.program)&&(Al=!0,Os=!0,fr=!0),Z.id!==V&&(V=Z.id,Os=!0),Al||$!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(B,"projectionMatrix",E.projectionMatrix),Rt.setValue(B,"viewMatrix",E.matrixWorldInverse);let gn=Rt.map.cameraPosition;gn!==void 0&&gn.setValue(B,Le.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&Rt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Rt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,Os=!0,fr=!0)}if(He.needsLights&&(Hn.state.sunShadowMap.length>0&&Rt.setValue(B,"sunShadowMap",Hn.state.sunShadowMap,et),Hn.state.directionalShadowMap.length>0&&Rt.setValue(B,"directionalShadowMap",Hn.state.directionalShadowMap,et),Hn.state.spotShadowMap.length>0&&Rt.setValue(B,"spotShadowMap",Hn.state.spotShadowMap,et),Hn.state.pointShadowMap.length>0&&Rt.setValue(B,"pointShadowMap",Hn.state.pointShadowMap,et)),K.isSkinnedMesh){Rt.setOptional(B,K,"bindMatrix"),Rt.setOptional(B,K,"bindMatrixInverse");let qt=K.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Rt.setValue(B,"boneTexture",qt.boneTexture,et))}K.isBatchedMesh&&(Rt.setOptional(B,K,"batchingTexture"),Rt.setValue(B,"batchingTexture",K._matricesTexture,et),Rt.setOptional(B,K,"batchingIdTexture"),Rt.setValue(B,"batchingIdTexture",K._indirectTexture,et),Rt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Rt.setValue(B,"batchingColorTexture",K._colorsTexture,et));let Mi=ee.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&N.update(K,ee,Dn),(Os||He.receiveShadow!==K.receiveShadow)&&(He.receiveShadow=K.receiveShadow,Rt.setValue(B,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(wn.envMapIntensity.value=z.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=wS()),Os){if(Rt.setValue(B,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&Qx(wn,fr),Ee&&Z.fog===!0&&Me.refreshFogUniforms(wn,Ee),Me.refreshMaterialUniforms(wn,Z,he,ue,M.state.transmissionRenderTarget[E.id]),He.needsLights&&He.numLightProbeGrids>0){let qt=b,gn=0;for(let Bi of M.state.lightProbeGridArray)Bi.texture!==null&&(qt.textures[gn]=Bi.texture,qt.min[gn]=Bi.boundingBox.min,qt.max[gn]=Bi.boundingBox.max,qt.resolution[gn]=Bi.resolution,qt.intensity[gn]=Bi.intensity,gn++);for(let Bi in qt)qt[Bi].length=gn;wn.probesSH.value=qt.textures,wn.probesMin.value=qt.min,wn.probesMax.value=qt.max,wn.probesResolution.value=qt.resolution,wn.probesIntensity.value=qt.intensity}ko.upload(B,fp(He),wn,et)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ko.upload(B,fp(He),wn,et),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Rt.setValue(B,"center",K.center),Rt.setValue(B,"modelViewMatrix",K.modelViewMatrix),Rt.setValue(B,"normalMatrix",K.normalMatrix),Rt.setValue(B,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let qt=Z.uniformsGroups;for(let gn=0,Bi=qt.length;gn<Bi;gn++){let gp=qt[gn];Re.update(gp,Dn),Re.bind(gp,Dn)}}return Dn}function Qx(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function ey(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,z,ee){let Z=Be.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Be.get(E.texture).__webglTexture=z,Be.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let ee=Be.get(E);ee.__webglFramebuffer=z,ee.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,ee=0){F=E,L=z,I=ee;let Z=null,K=!1,Ee=!1;if(E){let Ae=Be.get(E);if(Ae.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,Ae.__webglFramebuffer),ae.copy(E.viewport),Y.copy(E.scissor),de=E.scissorTest,_e.viewport(ae),_e.scissor(Y),_e.setScissorTest(de),V=-1;return}else if(Ae.__webglFramebuffer===void 0)et.setupRenderTarget(E);else if(Ae.__hasExternalTextures)et.rebindTextures(E,Be.get(E.texture).__webglTexture,Be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ot=E.depthTexture;if(Ae.__boundDepthTexture!==ot){if(ot!==null&&Be.has(ot)&&(E.width!==ot.image.width||E.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(E)}}let Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ee=!0);let Qe=Be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qe[z])?Z=Qe[z][ee]:Z=Qe[z],K=!0):E.samples>0&&et.useMultisampledRTT(E)===!1?Z=Be.get(E).__webglMultisampledFramebuffer:Array.isArray(Qe)?Z=Qe[ee]:Z=Qe,ae.copy(E.viewport),Y.copy(E.scissor),de=E.scissorTest}else ae.copy(ye).multiplyScalar(he).round(),Y.copy(We).multiplyScalar(he).round(),de=Xe;if(ee!==0&&(Z=P),_e.bindFramebuffer(B.FRAMEBUFFER,Z)&&_e.drawBuffers(E,Z),_e.viewport(ae),_e.scissor(Y),_e.setScissorTest(de),K){let Ae=Be.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae.__webglTexture,ee)}else if(Ee){let Ae=z;for(let Ie=0;Ie<E.textures.length;Ie++){let Qe=Be.get(E.textures[Ie]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ie,Qe.__webglTexture,ee,Ae)}}else if(E!==null&&ee!==0){let Ae=Be.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ae.__webglTexture,ee)}V=-1};function mp(E){let z=Be.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Tt.textureFormatReadable(E.format),z.__typeReadable=Tt.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,ee,Z,K,Ee,ze,Ae=0){if(!(E&&E.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Qe=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ie);try{let ot=E.textures[Ae],bt=ot.format,qe=ot.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let gt=mp(ot);if(gt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&ee>=0&&ee<=E.height-K&&B.readPixels(z,ee,Z,K,ve.convert(bt),ve.convert(qe),Ee)}finally{_e.bindFramebuffer(B.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(E,z,ee,Z,K,Ee,ze,Ae=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(z>=0&&z<=E.width-Z&&ee>=0&&ee<=E.height-K){let Qe=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ie);let ot=E.textures[Ae],bt=ot.format,qe=ot.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let gt=mp(ot);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,rn),B.bufferData(B.PIXEL_PACK_BUFFER,Ee.byteLength,B.STREAM_READ),B.readPixels(z,ee,Z,K,ve.convert(bt),ve.convert(qe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(B.READ_FRAMEBUFFER,Qe);let Vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await $m(B,Vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,rn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ee),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(rn),B.deleteSync(Vt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,ee=0){let Z=Math.pow(2,-ee),K=Math.floor(E.image.width*Z),Ee=Math.floor(E.image.height*Z),ze=z!==null?z.x:0,Ae=z!==null?z.y:0;et.setTexture2D(E,0),_e.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,ze,Ae,K,Ee),_e.unbindTexture()},this.copyTextureToTexture=function(E,z,ee=null,Z=null,K=0,Ee=0){let ze,Ae,Ie,Qe,ot,bt,qe,gt,rn,Vt=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(ee!==null)ze=ee.max.x-ee.min.x,Ae=ee.max.y-ee.min.y,Ie=ee.isBox3?ee.max.z-ee.min.z:1,Qe=ee.min.x,ot=ee.min.y,bt=ee.isBox3?ee.min.z:0;else{let Rt=Math.pow(2,-K);ze=Math.floor(E.width*Rt),Ae=Math.floor(E.height*Rt),E.isDataArrayTexture?Ie=Vt.depth:E.isData3DTexture?Ie=Math.floor(Vt.depth*Rt):Ie=1,Qe=0,ot=0,bt=0}Z!==null?(qe=Z.x,gt=Z.y,rn=Z.z):(qe=0,gt=0,rn=0);let Ht=ve.convert(z.format),Ln=ve.convert(z.type),He;z.isData3DTexture?(et.setTexture3D(z,0),He=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(et.setTexture2DArray(z,0),He=B.TEXTURE_2D_ARRAY):(et.setTexture2D(z,0),He=B.TEXTURE_2D),_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let Hn=_e.getParameter(B.UNPACK_ROW_LENGTH),Lt=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),dr=_e.getParameter(B.UNPACK_SKIP_PIXELS),Dn=_e.getParameter(B.UNPACK_SKIP_ROWS),Al=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,Vt.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Vt.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Qe),_e.pixelStorei(B.UNPACK_SKIP_ROWS,ot),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,bt);let Os=E.isDataArrayTexture||E.isData3DTexture,fr=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Rt=Be.get(E),wn=Be.get(z),Mi=Be.get(Rt.__renderTarget),qt=Be.get(wn.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Mi.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let gn=0;gn<Ie;gn++)Os&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.get(E).__webglTexture,K,bt+gn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.get(z).__webglTexture,Ee,rn+gn)),B.blitFramebuffer(Qe,ot,Qe+ze,ot+Ae,qe,gt,qe+ze,gt+Ae,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Be.has(E)){let Rt=Be.get(E),wn=Be.get(z);_e.bindFramebuffer(B.READ_FRAMEBUFFER,H),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Mi=0;Mi<Ie;Mi++)Os?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.__webglTexture,K,bt+Mi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rt.__webglTexture,K),fr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wn.__webglTexture,Ee,rn+Mi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wn.__webglTexture,Ee),K!==0?B.blitFramebuffer(Qe,ot,Qe+ze,ot+Ae,qe,gt,qe+ze,gt+Ae,B.COLOR_BUFFER_BIT,B.NEAREST):fr?B.copyTexSubImage3D(He,Ee,qe,gt,rn+Mi,Qe,ot,ze,Ae):B.copyTexSubImage2D(He,Ee,qe,gt,Qe,ot,ze,Ae);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else fr?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(He,Ee,qe,gt,rn,ze,Ae,Ie,Ht,Ln,Vt.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(He,Ee,qe,gt,rn,Vt.width,Vt.height,Ie,Ht,Vt.data):B.texSubImage3D(He,Ee,qe,gt,rn,ze,Ae,Ie,Ht,Ln,Vt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ee,qe,gt,ze,Ae,Ht,Ln,Vt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ee,qe,gt,Vt.width,Vt.height,Ht,Vt.data):B.texSubImage2D(B.TEXTURE_2D,Ee,qe,gt,ze,Ae,Ht,Ln,Vt);_e.pixelStorei(B.UNPACK_ROW_LENGTH,Hn),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Lt),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,dr),_e.pixelStorei(B.UNPACK_SKIP_ROWS,Dn),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,Al),Ee===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(He),_e.unbindTexture()},this.initRenderTarget=function(E){Be.get(E).__webglFramebuffer===void 0&&et.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?et.setTextureCube(E,0):E.isData3DTexture?et.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?et.setTexture2DArray(E,0):et.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){L=0,I=0,F=null,_e.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Cg={type:"change"},Pf={type:"start"},Ig={type:"end"},Qh=new Ts,Pg=new ni,TS=Math.cos(70*Xh.DEG2RAD),bn=new k,jn=2*Math.PI,Dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cf=1e-6,eu=class extends Wa{constructor(e,t=null){super(e,t),this.state=Dt.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:Qs.ROTATE,TWO:Qs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new ii,this._lastTargetPosition=new k,this._quat=new ii().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Po,this._sphericalDelta=new Po,this._scale=1,this._panOffset=new k,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new k,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=AS.bind(this),this._onPointerDown=ES.bind(this),this._onPointerUp=RS.bind(this),this._onContextMenu=NS.bind(this),this._onMouseWheel=IS.bind(this),this._onKeyDown=LS.bind(this),this._onTouchStart=DS.bind(this),this._onTouchMove=kS.bind(this),this._onMouseDown=CS.bind(this),this._onMouseMove=PS.bind(this),this._interceptControlDown=OS.bind(this),this._interceptControlUp=US.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Cg),this.update(),this.state=Dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;bn.copy(t).sub(this.target),bn.applyQuaternion(this._quat),this._spherical.setFromVector3(bn),this.autoRotate&&this.state===Dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=jn:i>Math.PI&&(i-=jn),s<-Math.PI?s+=jn:s>Math.PI&&(s-=jn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(bn.setFromSpherical(this._spherical),bn.applyQuaternion(this._quatInverse),t.copy(this.target).add(bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=bn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qh.origin.copy(this.object.position),Qh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qh.direction))<TS?this.object.lookAt(this.target):(Pg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qh.intersectPlane(Pg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cf||this._lastTargetPosition.distanceToSquared(this.target)>Cf?(this.dispatchEvent(Cg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jn/60*this.autoRotateSpeed*e:jn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bn.setFromMatrixColumn(t,0),bn.multiplyScalar(-e),this._panOffset.add(bn)}_panUp(e,t){this.screenSpacePanning===!0?bn.setFromMatrixColumn(t,1):(bn.setFromMatrixColumn(t,0),bn.crossVectors(this.object.up,bn)),bn.multiplyScalar(e),this._panOffset.add(bn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;bn.copy(s).sub(this.target);let r=bn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ES(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function AS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function RS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ig),this.state=Dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function CS(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Dt.DOLLY;break;case Js.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Dt.ROTATE}break;case Js.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Dt.PAN}break;default:this.state=Dt.NONE}this.state!==Dt.NONE&&this.dispatchEvent(Pf)}function PS(n){switch(this.state){case Dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function IS(n){this.enabled===!1||this.enableZoom===!1||this.state!==Dt.NONE||(n.preventDefault(),this.dispatchEvent(Pf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ig))}function LS(n){this.enabled!==!1&&this._handleKeyDown(n)}function DS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Qs.ROTATE:if(this.enableRotate===!1){this.state=Dt.NONE;break}this._handleTouchStartRotate(n),this.state=Dt.TOUCH_ROTATE;break;case Qs.PAN:if(this.enablePan===!1){this.state=Dt.NONE;break}this._handleTouchStartPan(n),this.state=Dt.TOUCH_PAN;break;default:this.state=Dt.NONE}break;case 2:switch(this.touches.TWO){case Qs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Dt.TOUCH_DOLLY_PAN;break;case Qs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Dt.TOUCH_DOLLY_ROTATE;break;default:this.state=Dt.NONE}break;default:this.state=Dt.NONE}this.state!==Dt.NONE&&this.dispatchEvent(Pf)}function kS(n){switch(this._trackPointer(n),this.state){case Dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Dt.NONE}}function NS(n){this.enabled!==!1&&n.preventDefault()}function OS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function US(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var tu=class extends si{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ln;e.deleteAttribute("uv");let t=new Zt({side:Pn}),i=new Zt,s=new ts(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Fe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Xs(e,i,6),a=new fn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Fe(e,Bo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Fe(e,Bo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Fe(e,Bo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Fe(e,Bo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Fe(e,Bo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Fe(e,Bo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Bo(n){return new Fa({color:0,emissive:16777215,emissiveIntensity:n})}var zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},FS=new kr(-1,1,1,-1,0,1),If=class extends jt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},BS=new If,ir=class{constructor(e){this._mesh=new Fe(BS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,FS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var nu=class extends ai{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Is.clone(e.uniforms),this.material=new Tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ir(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var dl=class extends ai{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},iu=class extends ai{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var su=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new be);this._width=i.width,this._height=i.height,t=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nu(zo),this.copyPass.material.blending=Rs,this.timer=new Ga}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}dl!==void 0&&(o instanceof dl?i=!0:o instanceof iu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fl=class extends ai{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Lg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ho=class n extends ai{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,o,{type:yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new hn(r,o,{type:yn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new hn(r,o,{type:yn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Lg;this.highPassUniforms=Is.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new be(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Is.clone(zo.uniforms),this.blendMaterial=new Tn({uniforms:this.copyUniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader,premultipliedAlpha:!0,blending:Nr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new tn,this._fsQuad=new ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Tn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ho.BlurDirectionX=new be(1,0);Ho.BlurDirectionY=new be(0,1);var pl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ru=class extends ai{constructor(){super(),this.isOutputPass=!0,this.uniforms=Is.clone(pl.uniforms),this.material=new Ao({name:pl.name,uniforms:this.uniforms,vertexShader:pl.vertexShader,fragmentShader:pl.fragmentShader}),this._fsQuad=new ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ur?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ml=new k;function yi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ml.copy(e),ml[i]=0,ml.normalize();let c=.5*o/(o+a),h=1-ml.angleTo(n)/l;return Math.sign(ml[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ou=class n extends ln{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,x=new k,m=.5/o;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/f)){case 0:x.set(1,0,0),p[_+0]=yi(x,c,"z","y",r,i),p[_+1]=1-yi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[_+0]=1-yi(x,c,"z","y",r,i),p[_+1]=1-yi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[_+0]=1-yi(x,c,"x","z",r,e),p[_+1]=yi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),p[_+0]=1-yi(x,c,"x","z",r,e),p[_+1]=1-yi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),p[_+0]=1-yi(x,c,"x","y",r,e),p[_+1]=1-yi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[_+0]=yi(x,c,"x","y",r,e),p[_+1]=1-yi(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function kg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new jt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Dg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let f=Dg(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Dg(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new cn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let x=h.getComponent(d,f);a.setComponent(d+u,f,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var zS=new Float64Array(1),YA=new Int32Array(zS.buffer);var HS={},au=1,Ot=()=>(au=au*16807%2147483647,au/2147483647),yt=(n,e)=>n+Ot()*(e-n),_i=(n,e=1)=>`rgba(${n>>16},${n>>8&255},${n&255},${e})`,Ls=(n,e)=>[16,8,0].reduce((t,i)=>t|Math.max(0,Math.min(255,(n>>i&255)*e))<<i,0);function Kt(n,e,t,{color:i=!0}={}){let s=document.createElement("canvas");s.width=n,s.height=e,au=7,t(s.getContext("2d"),n,e);let r=new Ia(s);return r.wrapS=r.wrapT=go,r.anisotropy=8,i&&(r.colorSpace=Gn),r}var sr=(n,e,t,i,s,r=2)=>{for(let o=0;o<i;o++)n.fillStyle=Ot()<.5?`rgba(0,0,0,${s*Ot()})`:`rgba(255,255,255,${s*Ot()})`,n.fillRect(Ot()*e,Ot()*t,yt(1,r),yt(1,r))};function Lf(n,e,t,i,s,r){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip(),n.fillStyle=_i(r),n.fillRect(e,t,i,s);for(let o=0;o<s*.9;o++){let a=t+Ot()*s,l=yt(-5,5);n.strokeStyle=_i(Ls(r,yt(.62,1.22)),yt(.06,.3)),n.lineWidth=yt(.5,2.4),n.beginPath(),n.moveTo(e,a),n.bezierCurveTo(e+i*.3,a+l,e+i*.7,a-l,e+i,a+yt(-3,3)),n.stroke()}if(Ot()<.55){let o=e+yt(.15,.85)*i,a=t+yt(.3,.7)*s;for(let l=Math.min(s*.24,17);l>1;l-=2.2)n.strokeStyle=_i(Ls(r,.5),.35),n.beginPath(),n.ellipse(o,a,l*1.8,l,.1,0,7),n.stroke()}n.restore()}var GS={floor:()=>Kt(1024,1024,(n,e,t)=>{let s=t/6;for(let r=0;r<6;r++){let o=yt(.25,.75)*e;for(let[a,l]of[[0,o],[o,e-o]])Lf(n,a,r*s,l,s,Ls(8806463,yt(.78,1.12)));n.fillStyle="rgba(20,10,4,.75)",n.fillRect(0,r*s,e,3),n.fillRect(o,r*s,3,s),n.fillStyle="rgba(255,230,190,.12)",n.fillRect(0,r*s+3,e,2);for(let a of[o-12,o+14])for(let l of[.2,.8])n.fillStyle="rgba(25,15,8,.8)",n.beginPath(),n.arc(a,(r+l)*s,3,0,7),n.fill()}sr(n,e,t,5e3,.08)}),lino:()=>Kt(1024,1024,(n,e,t)=>{let s=e/4;for(let r=0;r<4;r++)for(let o=0;o<4;o++){let a=Ls((r+o)%2?3095103:14275264,yt(.95,1.05));n.fillStyle=_i(a),n.fillRect(o*s,r*s,s,s);for(let l=0;l<26;l++){n.strokeStyle=_i(Ls(a,yt(.8,1.25)),.22),n.lineWidth=yt(1,5);let c=o*s+Ot()*s,h=r*s+Ot()*s;n.beginPath(),n.moveTo(c,h),n.lineTo(Math.min((o+1)*s,c+yt(8,46)),Math.min((r+1)*s,h+yt(2,16))),n.stroke()}n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=2,n.strokeRect(o*s,r*s,s,s)}sr(n,e,t,5e3,.07)}),concrete:()=>Kt(1024,1024,(n,e,t)=>{n.fillStyle="#85888a",n.fillRect(0,0,e,t);for(let i=0;i<420;i++){let s=Ot()*e,r=Ot()*t,o=yt(20,150),a=Ls(8751242,yt(.78,1.2)),l=n.createRadialGradient(s,r,0,s,r,o);l.addColorStop(0,_i(a,.13)),l.addColorStop(1,_i(a,0));for(let c of[-e,0,e])for(let h of[-t,0,t])n.setTransform(1,0,0,1,c,h),n.fillStyle=l,n.fillRect(s-o,r-o,o*2,o*2)}n.setTransform(1,0,0,1,0,0),sr(n,e,t,22e3,.12,2),n.fillStyle="rgba(30,32,34,.55)",n.fillRect(0,0,e,4),n.fillRect(0,0,4,t)}),herringbone:()=>Kt(1024,1024,(n,e)=>{for(let s=-8;s<16;s++)for(let r=-2;r<3;r++)for(let o of[!0,!1]){let a=s*128+r*512*2+(o?0:512),l=s*128+(o?0:-384);if(a>e||l>e||a+512<0||l+512<0)continue;let c=Math.abs(Math.sin((s%8+8)%8*12.9+(o?5:0))*43758.5)%1,h=Ls(11566412,.8+c*.34);n.save(),n.translate(a,l),o||(n.translate(128,0),n.rotate(Math.PI/2)),Lf(n,0,0,512,128,h),n.strokeStyle="rgba(35,18,6,.65)",n.lineWidth=3,n.strokeRect(0,0,512,128),n.restore()}}),award:n=>Kt(270,350,(e,t,i)=>{e.fillStyle="#f7f1df",e.fillRect(0,0,t,i),e.strokeStyle=n===4?"#b9851c":"#5c7f86",e.lineWidth=6,e.strokeRect(16,16,t-32,i-32),e.lineWidth=1.5,e.strokeRect(25,25,t-50,i-50);let s=["","KNOWN|ON THE|STREET","A|TRUSTED|SHOP","TALK|OF THE|TOWN","BEST|IN THE|CITY"][n].split("|");e.fillStyle="#26343a",e.textAlign="center",e.font="800 34px Georgia, serif",s.forEach((r,o)=>e.fillText(r,t/2,88+o*42)),e.fillStyle=n===4?"#d9a530":"#b5563c",e.beginPath();for(let r=0;r<24;r++){let o=r%2?34:41;e.lineTo(t/2+Math.cos(r*Math.PI/12)*o,264+Math.sin(r*Math.PI/12)*o)}e.fill(),e.fillStyle="#fff6e2",e.font="700 30px sans-serif",e.fillText("\u2605",t/2,275)}),rain:()=>Kt(256,512,(n,e,t)=>{for(let i=0;i<130;i++){let s=Ot()*e,r=Ot()*t,o=yt(26,90);n.strokeStyle=`rgba(215,230,240,${yt(.1,.5)})`,n.lineWidth=yt(.6,1.5);for(let a of[0,-t])n.beginPath(),n.moveTo(s,r+a),n.lineTo(s-o*.06,r+o+a),n.stroke()}}),wood:n=>Kt(1024,512,(e,t,i)=>{for(let r=0;r<3;r++)Lf(e,0,r*i/3,t,i/3,Ls(n,yt(.9,1.08))),e.fillStyle="rgba(30,15,5,.35)",e.fillRect(0,r*i/3,t,1.5)}),plaster:n=>Kt(512,512,(e,t,i)=>{e.fillStyle=_i(n),e.fillRect(0,0,t,i);for(let s=0;s<240;s++){let r=Ot()*t,o=Ot()*i,a=yt(16,80),l=e.createRadialGradient(r,o,0,r,o,a),c=Ls(n,yt(.84,1.14));l.addColorStop(0,_i(c,.16)),l.addColorStop(1,_i(c,0));for(let h of[-t,0,t])for(let u of[-i,0,i])e.setTransform(1,0,0,1,h,u),e.fillStyle=l,e.fillRect(r-a,o-a,a*2,a*2)}e.setTransform(1,0,0,1,0,0),sr(e,t,i,14e3,.1,2.5)}),metal:()=>Kt(512,512,(n,e,t)=>{n.fillStyle="#e8e8e8",n.fillRect(0,0,e,t);for(let i=0;i<2600;i++)n.fillStyle=`rgba(${Ot()<.5?"0,0,0":"255,255,255"},${yt(.02,.1)})`,n.fillRect(yt(-100,e),Ot()*t,yt(60,420),1)}),rubber:n=>Kt(512,512,(e,t,i)=>{e.fillStyle=_i(n),e.fillRect(0,0,t,i),sr(e,t,i,16e3,.16),e.strokeStyle="rgba(235,245,250,.3)",e.lineWidth=1.6;for(let s=0;s<=4;s++)e.beginPath(),e.moveTo(s*t/4,0),e.lineTo(s*t/4,i),e.moveTo(0,s*i/4),e.lineTo(t,s*i/4),e.stroke()}),card:()=>Kt(256,256,(n,e,t)=>{n.fillStyle="#b98e5b",n.fillRect(0,0,e,t);for(let i=0;i<t;i+=5)n.fillStyle=`rgba(80,50,20,${yt(.04,.14)})`,n.fillRect(0,i,e,2);sr(n,e,t,3e3,.12)}),board:n=>{let e=n==="moss"||n==="slate"?244:305,t=4,i={moss:2059061,slate:1513498,slatepro:2829355,flint:1316377,basalt:14672612,basaltpro:855569,veil:15724782,anvil:1184016}[n],s=i>8421504;return Kt(244*t,e*t,r=>{r.scale(t,t),r.fillStyle=_i(i),r.fillRect(0,0,244,e);let o=(a,l,c)=>{r.strokeStyle=a,r.lineWidth=l,r.beginPath(),c.forEach(([h,u],d)=>d?r.lineTo(h,u):r.moveTo(h,u)),r.stroke()};if(n==="slate")for(let a=0;a<15;a++){r.strokeStyle=`rgba(190,198,204,${.16+a%3*.09})`,r.lineWidth=.7,r.beginPath();for(let l=0;l<=244;l+=6)r.lineTo(l,130+a*9+Math.sin(l/26+a*.32)*(8+a)+Math.sin(l/11+a)*2);r.stroke()}if(n==="slatepro"){r.fillStyle="#a58d63";for(let a of[[[0,170],[70,170],[110,215],[40,244],[0,230]],[[150,250],[244,215],[244,270],[190,290]],[[60,270],[120,252],[150,305],[70,305]]])r.beginPath(),a.forEach(([l,c],h)=>h?r.lineTo(l,c):r.moveTo(l,c)),r.fill();r.fillStyle="rgba(0,0,0,.35)";for(let a=0;a<9;a++)r.fillRect(176+a*7,258,3,18)}if(n==="flint"&&(r.fillStyle="#4a5157",r.beginPath(),r.moveTo(120,305),r.lineTo(190,160),r.lineTo(214,160),r.lineTo(144,305),r.fill(),o("#27b7ac",2,[[150,305],[220,160]])),n==="basaltpro")for(let a=0;a<13;a++)o(`rgba(150,165,190,${.1+a%4*.05})`,1.1,[[212,208],[212+Math.cos(2+a*.17)*330,208+Math.sin(2+a*.17)*330]]);if(n==="basalt")for(let a=0;a<6;a++)o("rgba(120,130,138,.4)",.6,[[20+a*5,305],[20+a*5,240-a*5],[80+a*5,180-a*5]]);if(n!=="veil"){let a={moss:"rgba(120,190,110,.7)",anvil:"rgba(190,120,60,.75)"}[n]||(s?"rgba(170,178,184,.7)":"rgba(95,104,112,.5)");for(let l=0;l<(n==="moss"||n==="anvil"?150:90);l++){let c=Math.round(Ot()*48)*5,h=Math.round(Ot()*(e/5))*5,u=[[c,h]];for(let d=0;d<4;d++){let p=Math.floor(Ot()*8)*(Math.PI/4),f=yt(4,24);c+=Math.cos(p)*f,h+=Math.sin(p)*f,u.push([c,h])}o(a,yt(.35,.9),u),r.fillStyle="#c8b26a",r.beginPath(),r.arc(c,h,.8,0,7),r.fill()}for(let l=0;l<170;l++){let c=Ot()*240,h=Ot()*e,u=yt(1.4,3.6),d=Ot()<.5;r.fillStyle=Ot()<.5?"#1b1f22":"#b59b6c",r.fillRect(c,h,d?1.4:u,d?u:1.4),r.fillStyle="#d9dddf",r.fillRect(c,h,d?1.4:.6,d?.6:1.4)}}r.strokeStyle=r.fillStyle=s?"rgba(40,48,54,.75)":"rgba(240,245,245,.8)",r.lineWidth=.5,r.font="600 4.4px monospace";for(let[a,l,c,h]of[[84,124,20,9],[168,262,30,8],[20,232,26,14]])r.strokeRect(a,l,c,h);for(let[a,l,c]of[["CPU_FAN",160,11],["DIMM",184,166],["PCIE_1",100,178],["M2_1",26,149],["CMOS",44,229]])r.fillText(a,l,c);n==="moss"&&(r.font="700 5px monospace",r.fillText("MADE FOR WORK  REV A02",120,236)),n==="flint"&&(r.fillStyle="#27b7ac",r.font="700 9px sans-serif",r.fillText("flint",60,262))})},fins:()=>Kt(256,256,(n,e)=>{n.fillStyle="#14171a",n.fillRect(0,0,e,e);for(let t=0;t<8;t++){n.fillStyle="#3d444a",n.fillRect(0,t*32,e,5),n.strokeStyle="#6d777f",n.lineWidth=2,n.beginPath();for(let i=0;i<=e;i+=8)n.lineTo(i,t*32+(i/8%2?30:7));n.stroke()}}),rainbow:()=>Kt(256,4,(n,e,t)=>{for(let i=0;i<e;i++)n.fillStyle=`hsl(${i/e*360},100%,55%)`,n.fillRect(i,0,1,t)}),comet:()=>Kt(256,4,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"#060606"),i.addColorStop(.55,"#0c0c0c"),i.addColorStop(.95,"#fff"),i.addColorStop(1,"#060606"),n.fillStyle=i,n.fillRect(0,0,e,t)}),stars:()=>Kt(256,4,(n,e,t)=>{for(let i=0;i<e;i+=8){let s=Math.round(Ot()**2*255);n.fillStyle=`rgb(${s},${s},${s})`,n.fillRect(i,0,8,t)}}),half:()=>Kt(256,4,(n,e,t)=>{for(let i=0;i<e;i++)n.fillStyle=i<e/2?`hsl(${i/e*720},100%,55%)`:"#050505",n.fillRect(i,0,1,t)}),poster1:()=>Kt(512,700,(n,e,t)=>{n.fillStyle="#e2683c",n.fillRect(0,0,e,t),n.fillStyle="#ffd98a",n.beginPath(),n.arc(e/2,300,170,0,7),n.fill(),n.fillStyle="#22303a",n.fillRect(150,210,212,250),n.fillStyle="#3f9bd8",n.beginPath(),n.arc(256,290,52,0,7),n.fill(),n.fillStyle="#22303a",n.beginPath(),n.arc(256,290,16,0,7),n.fill(),n.strokeStyle="#fff",n.lineWidth=9,n.beginPath(),n.moveTo(362,420),n.bezierCurveTo(480,400,400,560,512,540),n.stroke(),n.fillStyle="#fff6e2",n.textAlign="center",n.font="800 58px sans-serif",n.fillText("DUST NEVER",e/2,575),n.fillText("SLEEPS",e/2,640),n.font="700 26px sans-serif",n.fillText("CLEAN PC WEEK 1998",e/2,80),sr(n,e,t,5e3,.1)}),poster2:()=>Kt(512,700,(n,e,t)=>{n.fillStyle="#1e4258",n.fillRect(0,0,e,t),n.strokeStyle="rgba(220,240,250,.8)",n.lineWidth=3,n.strokeRect(90,120,332,420);for(let[i,s,r,o]of[[150,170,100,100],[310,160,20,160],[345,160,20,160],[120,400,240,24],[130,320,110,24]])n.strokeRect(i,s,r,o);n.beginPath(),n.arc(200,220,36,0,7),n.stroke(),n.fillStyle="rgba(220,240,250,.92)",n.textAlign="center",n.font="700 38px monospace",n.fillText("KNOW YOUR BOARD",e/2,80),n.font="22px monospace",n.fillText("FIG. 1: THE PATIENT",e/2,590),sr(n,e,t,5e3,.08)}),screen:()=>Kt(512,300,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#1d6f9b"),i.addColorStop(1,"#2d3f7c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#f4f7f9",n.fillRect(140,46,300,190),n.fillStyle="#d3dee4",n.fillRect(140,46,300,24);for(let s=0;s<5;s++)n.fillStyle=s?"#8fa3ae":"#ffc83d",n.fillRect(158,88+s*28,14,14),n.fillStyle="#60727c",n.fillRect(184,90+s*28,yt(110,230),9);for(let s=0;s<4;s++)n.fillStyle=["#ffc83d","#e2683c","#7ff0d0","#fff"][s],n.fillRect(28,34+s*54,34,30);n.fillStyle="rgba(10,20,30,.7)",n.fillRect(0,t-26,e,26)}),clock:()=>Kt(512,512,(n,e)=>{n.fillStyle="#f7f3e8",n.fillRect(0,0,e,e),n.translate(e/2,e/2),n.fillStyle="#20282d",n.textAlign="center",n.textBaseline="middle",n.font="700 54px sans-serif";for(let t=0;t<60;t++){let i=t*Math.PI/30;n.save(),n.rotate(i),n.fillRect(-(t%5?1.5:5),-232,t%5?3:10,t%5?12:26),n.restore(),t%5===0&&n.fillText(String(t/5||12),Math.sin(i)*172,-Math.cos(i)*172)}}),note:()=>Kt(256,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#f5dc6a"),i.addColorStop(1,"#ffeb8c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#3a4660",n.lineWidth=5,n.lineCap="round";for(let s=60;s<220;s+=36){n.beginPath(),n.moveTo(26,s);for(let r=26;r<yt(150,228);r+=9)n.lineTo(r,s+yt(-6,6));n.stroke()}}),shadow:()=>Kt(256,256,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,8,e/2,e/2,e/2);t.addColorStop(0,"rgba(0,0,0,.62)"),t.addColorStop(.6,"rgba(0,0,0,.3)"),t.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),town:()=>Kt(1024,512,(n,e,t)=>{for(let[i,s,r,o]of[["rgba(70,92,112,.85)",90,210,16],["rgba(38,52,66,1)",50,140,13]])for(let a=0;a<o;a++){let l=e/o+8,c=yt(s,r),h=a*e/o;n.fillStyle=i,n.fillRect(h,t-c,l,c),Ot()<.5&&(n.beginPath(),n.moveTo(h,t-c),n.lineTo(h+l/2,t-c-34),n.lineTo(h+l,t-c),n.fill())}}),townlights:()=>Kt(1024,512,(n,e,t)=>{for(let i=0;i<150;i++)n.fillStyle=`rgba(255,${Math.round(yt(190,225))},130,${yt(.5,1)})`,n.fillRect(Math.round(Ot()*85)*12,t-12-Math.round(Ot()*9)*13,5,7)})};function En(n,e){let t=`${n}:${e??""}`;return HS[t]??=GS[n](e)}function Ng(n,e,t,i,s){let r=n.attributes.uv,o=[[i,t],[i,t],[e,i],[e,i],[e,t],[e,t]],a=r.count/6;for(let l=0;l<r.count;l++){let[c,h]=o[Math.floor(l/a)];r.setXY(l,r.getX(l)*c/s,r.getY(l)*h/s)}}var wt=n=>n/90,Oi=-.95,VS=-2.44,$S=1.96,as=(n,e)=>[VS+wt(n),$S-wt(e)];function sn(n,{tex:e,tone:t,rough:i=.62,metal:s=0,bump:r=.6,tile:o,fit:a,round:l,keep:c,...h}={}){let u=e?En(e,t):null;return new Zt({color:t===void 0?n:16777215,map:u,bumpMap:u,bumpScale:r,roughness:i,metalness:s,...h})}function Go(n,e,t){let{tex:i,tone:s,rough:r=.62,metal:o=0,bump:a=.6,tile:l,fit:c,round:h,keep:u,...d}=t;return!u&&!Object.keys(d).length&&Object.assign(n.userData,{finish:JSON.stringify([i,s,r,o,a]),color:s===void 0?e:16777215}),n.castShadow=n.receiveShadow=!0,n}function X(n,e,t,i,s,r=0,o=0,a=0,l={}){let c=Math.min(e,t,i),h=l.round??(c>.09?Math.min(c*.16,.06):0),u=h>.006?new ou(e,t,i,1,h):new ln(e,t,i);l.tex&&!l.fit&&Ng(u,e,t,i,l.tile||4);let d=Go(new Fe(u,sn(s,l)),s,l);return d.position.set(r,o,a),n.add(d),d}function rt(n,e,t,i,s,r,o,a=24,l={}){let c=Go(new Fe(new es(e,e,t,a),sn(i,l)),i,l);return c.rotation.x=Math.PI/2,c.position.set(s,r,o),n.add(c),c}function uu(n,e,t,i,s,r,o,a={}){let l=Go(new Fe(new Cn(e,t,6,28),sn(i,a)),i,a);return l.position.set(s,r,o),n.add(l),l}function Wn(n,e,t,i,s,r=!1){let o=new Fe(e,new tn({color:2106923}));return o.position.set(t,i,s),o.name="lamp",o.userData.dots=r,n.add(o),o}var Ds=(n,e,t)=>new ln(n,e,t),lt={round:0},Df={};function WS(n){if(Df[n])return Df[n];let[e,t,i,s,r]=JSON.parse(n),o=sn(16777215,{tex:e??void 0,tone:t??void 0,rough:i,metal:s,bump:r});return o.color.set(16777215),o.vertexColors=!0,o.userData.shared=!0,Df[n]=o}function xl(n){n.updateMatrixWorld(!0);let e=n.matrixWorld.clone().invert(),t=new Map,i=[],s=o=>{for(let a of o.children)a.name==="rotor"?xl(a):a.userData.go===void 0&&a.name!=="keep"&&(a.isMesh&&a.userData.finish&&(t.has(a.userData.finish)||t.set(a.userData.finish,[]),t.get(a.userData.finish).push(a),i.push(a)),s(a))};s(n);let r=new Ue;for(let[o,a]of t){let l=a.map(h=>{let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();u.applyMatrix4(e.clone().multiply(h.matrixWorld)),r.set(h.userData.color);let d=u.attributes.position.count,p=new Float32Array(d*3);for(let f=0;f<d;f++)r.toArray(p,f*3);return u.setAttribute("color",new cn(p,3)),u}),c=new Fe(kg(l),WS(o));c.castShadow=a.some(h=>h.castShadow),c.receiveShadow=!0,n.add(c);for(let h of l)h.dispose()}for(let o of i)o.removeFromParent(),o.geometry.dispose(),o.material.dispose();return n.name==="rotor"&&n.traverse(o=>{o.castShadow=!1}),n}var kf=new Map;function lu(n,e){if(!kf.has(n)){let t=new nt;e(t),xl(t),t.traverse(i=>{i.isMesh&&(i.geometry.userData.shared=!0,i.material.userData.shared=!0)}),kf.set(n,t)}return kf.get(n).clone()}var li={metal:.85,rough:.36,tex:"metal",tile:1.6,bump:.15},Et={metal:.6,rough:.42},nn={metal:.9,rough:.28},Mn={rough:.45},ls={metal:.9,rough:.34};function rr(n,e,t,i,s,{color:r=5858155,frame:o=2303787,blades:a=7,joined:l=!1,leds:c=0,square:h=!0,deep:u=.26}={}){let d=new nt;d.position.set(t,i,s);let p=e*1.075;if(h){for(let x of[-1,1])X(d,p*2,p*.09,u,o,0,x*p*.955,0,{...Mn,round:0}),X(d,p*.09,p*2,u,o,x*p*.955,0,0,{...Mn,round:0});for(let x of[0,1,2,3]){let m=X(d,p*.5,p*.16,u*.9,o,Math.cos(x*1.571+.785)*p*1.13,Math.sin(x*1.571+.785)*p*1.13,0,lt);m.rotation.z=x*1.571+2.356}}uu(d,e*.985,e*.05,o,0,0,u*.36,Mn),uu(d,e*.985,e*.05,o,0,0,-u*.36,Mn);for(let x of[.5,2.6,4.7]){let m=X(d,e,.05,.03,o,Math.cos(x)*e*.5,Math.sin(x)*e*.5,-u*.4,lt);m.rotation.z=x}c&&(Wn(d,new Cn(e*.93,e*.045,6,48),0,0,u*.42),c>30&&Wn(d,new Cn(e*.3,e*.03,6,32),0,0,u*.4));let f=new nt;f.name="rotor";for(let x=0;x<a;x++){let m=new ln(e*.66,e*(a>7?.32:.44),.02,3,1,1),g=m.attributes.position;for(let w=0;w<g.count;w++)g.setY(w,g.getY(w)-(g.getX(w)/e)**2*e*.3*Math.sign(g.getX(w)));m.computeVertexNormals(),m.translate(e*.56,0,0),m.applyMatrix4(new ut().makeRotationX(.55));let _=Go(new Fe(m,sn(r,{rough:.5})),r,{rough:.5});_.rotation.z=x*Math.PI*2/a,f.add(_)}return l&&uu(f,e*.88,e*.035,r,0,0,0,{rough:.5}),rt(f,e*.28,u*.55,r,0,0,.02,20,{rough:.5}),rt(f,e*.17,.01,14278627,0,0,u*.3+.022,16,{rough:.8}),d.add(f),n.add(d),d}var Zn={psu:{at:[-1.6,-2.1,0],size:[1.78,.96,1.67],screws:[[-.8,.39,.86],[.8,-.39,.86]]},board:{at:[-1.085,.265,Oi],size:[2.71,3.39,.06],screws:[[.475,1.625,.07],[1.285,1.625,.07],[-1.245,-.125,.07],[1.285,-.125,.07]]},cpu:{at:[-1.03,1,Oi+.09],size:[.5,.5,.1],screws:[]},cooler:{at:[-1.03,1,Oi+.15],size:[1.1,1.3,1],mid:[0,0,.5],screws:[[-.52,-.5,.06],[.52,.5,.06]]},ram1:{at:[-.29,1.01,Oi+.09],size:[.1,1.5,.46],mid:[0,0,.23],screws:[]},ram2:{at:[-.07,1.01,Oi+.09],size:[.1,1.5,.46],mid:[0,0,.23],screws:[]},ssd:{at:[-1.41,.14,Oi+.08],size:[.92,.27,.09],screws:[[.55,0,.04]]},gpu:{at:[-2.47,-.06,Oi+.13],size:[3,.55,1.45],mid:[1.5,-.22,.72],screws:[[.05,.15,.95]]},fan1:{at:[2.32,1.62,.05],size:[.28,1.33,1.33],screws:[[0,.6,.73]]},fan2:{at:[2.32,.2,.05],size:[.28,1.33,1.33],screws:[[0,-.6,.73]]},fan3:{at:[-1,2.44,.05],size:[1.33,.28,1.33],screws:[[.6,0,.73]]},sleeves:{at:[-.6,-2.05,.5],size:[.16,.5,.46],screws:[]},hub:{at:[1.35,-1.45,-1.02],size:[.75,.42,.16],screws:[]},strip1:{at:[0,2.5,.97],size:[4.5,.18,.18],screws:[]},strip2:{at:[2.44,-.05,.97],size:[.18,4.5,.18],screws:[]},strip3:{at:[.75,-2.5,.97],size:[3.4,.18,.18],screws:[]},panel:{at:[0,0,1.16],size:[5.1,5.3,.06],screws:[[2.42,2.4,.07],[2.42,-2.4,.07]]}},Vg=[[-1,1.9,.35],[.95,-.75,-.75],[-1.6,-1.5,.55],[1.2,1.4,-.85],[-.5,.12,.35],[1.5,-2.45,.35]],fu={240:3.08,280:3.5,360:4.41};function pu(n,e){return e==="top"?{x:n===360?0:-.35,y:2.42,z:.06,turn:0}:{x:2.34,y:(n===360?.05:.85)*(e==="low"?-1:1),z:.06,turn:-Math.PI/2}}function $g(n,e){let t=pu(n,e),i=fu[n],s=n===280?1.55:1.33;return{x:t.x-(t.turn?.15:0),y:t.y-(t.turn?0:.15),z:t.z,size:t.turn?[.6,i,s]:[i,.6,s]}}function Of(n,e){let t=pu(n,e),i=fu[n]/2-.14;return[.28,-.28].map(s=>t.turn?new k(t.x-.18,t.y-i,s+.06):new k(t.x+i,t.y-.18,s+.06))}function Wg(n,e){let{at:t,screws:i}=Zn[n],s=oe[e?.id],r=i.map(o=>o.map((a,l)=>a+t[l]));if(n==="cooler"&&s?.rad){let o=pu(s.rad,e.at),a=fu[s.rad]/2-.32;for(let l of[-1,1])r.push(o.turn?[o.x,o.y+l*a,.8]:[o.x+l*a,o.y,.8]);if(s.loop)for(let l of[gl.blockIn,gl.blockOut,gl.tank])r.push([l.x,l.y,l.z+.16])}return r}var $e=(n,e,t)=>new k(n,e,t);function XS(n,e,t){let{at:i}=Zn.board,s=new nt;s.position.set(-i[0],-i[1],-i[2]),n.add(s);let r=e.short?244:304.8,o=Oi+.03,a=(f,x,m,g,_,w,b,v=0)=>{let[M,y]=as((f+m)/2,(x+g)/2);return X(s,wt(m-f),wt(g-x),wt(_),w,M,y,o+wt(v+_/2),b)},l=(f,x,m,g,_,w)=>{let[b,v]=as(f,x);return rt(s,wt(m),wt(g),_,b,v,o+wt(g/2),14,w)};{let[f,x]=as(122,r/2);X(s,wt(244),wt(r),.05,16777215,f,x,Oi,{tex:"board",tone:t,fit:!0,rough:.5,metal:.08,bump:.7,round:0})}let c={moss:{slot:2843332,slot2:1842978,choke:13148211},slate:{slot:1382685,choke:7041656},slatepro:{slot:3815991,choke:7041656,sink:5066314},flint:{slot:1382685,choke:7041656,sink:5989226},basalt:{slot:15330542,choke:12107716,sink:13225939},basaltpro:{slot:1382685,choke:3817542,sink:1776930},veil:{slot:15330542,choke:12107716,sink:15132903},anvil:{slot:1382685,choke:9067056,sink:2367517}}[t],h=["basalt","veil"].includes(t)?{rough:.5,metal:.35}:Et;for(let[f,x,m]of[[8,34,11976645],[40,66,11976645],[72,96,11976645],[104,126,11976645],[132,152,11976645]])a(-4,f,24,x,26,m,li);for(let[f,x]of[[44,11740702],[52,2053576],[60,1382685]])a(-5,f,25,f+5,20,x,lt,6);a(96,50,157,123,4,11450559,nn),a(103,60,150,113,5,t==="basalt"||t==="veil"?15790575:1777442,Mn),a(108,66,145,107,5.6,11112270,{metal:.8,rough:.45}),a(159,56,161,118,6,14015970,nn);for(let f=0;f<9;f++)a(80,46+f*8.6,87,53+f*8.6,7,c.choke,{rough:.55,metal:t==="moss"?.6:.2}),l(92,49.5+f*8.6,3,8,13620954,nn);for(let f=0;f<7;f++)a(92+f*9.4,37,100+f*9.4,44,7,c.choke,{rough:.55,metal:t==="moss"?.6:.2});for(let f=0;f<4;f++){let x=184+f*10,m=f%2?c.slot:c.slot2||c.slot;a(x-3.4,13,x+3.4,158,7,m,Mn),a(x-.8,20,x+.8,151,7.4,724238,lt);for(let g of[12,154])a(x-3.2,g,x+3.2,g+6,12,t==="moss"?15328472:12963024,Mn);if(["basaltpro","anvil","slatepro"].includes(t))for(let g of[-3.6,3.3])a(x+g,16,x+g+.4,155,7.6,13226454,nn)}a(232,45,243,96,13,t==="moss"?15328472:c.slot,Mn);for(let f=0;f<12;f++)for(let x of[234.6,239])a(x,47+f*4.1,x+2.6,49.6+f*4.1,13.2,329223,lt);for(let f of t==="moss"?[56]:[42,62])a(f,3,f+18,13,13,t==="moss"?15328472:c.slot,Mn);let u=[[182,89]];if(e.short?u.push([222,25]):u.push([243,89],[284,25]),u.forEach(([f,x],m)=>{!m&&!["moss","slate"].includes(t)&&a(41,f-5,43+x,f+5,9,13226454,nn),a(42,f-3.7,42+x,f+3.7,11,c.slot,Mn),a(44,f-.8,40+x,f+.8,11.3,329223,lt),a(42+x,f-3,48+x,f+3,9,c.slot,Mn)}),l(53,208,10,5,14278627,nn),!e.short)for(let f=0;f<4;f++)l(20+f*5.4,285-f%2*5,2.6,9,t==="moss"?1777442:13212206,Mn);for(let f=0;f<9;f++){let x=40+f*21;a(x,r-9,x+14,r-4,8,f%4===3?2843332:1382685,lt);for(let m=0;m<5;m++)a(x+1.2+m*2.6,r-7.4,x+2+m*2.6,r-6.6,11,14268506,lt)}for(let f=0;f<3;f++)a(228,185+f*16,243,197+f*16,9,f?1382685:c.slot,Mn);for(let f=0;f<e.argb+e.rgb;f++)a(168+f*9,3,174+f*9,8,7,f<e.argb?15790575:1382685,lt);let d=(f,x,m,g,_,w,b,v=h)=>{a(f,x,m,g,_,w,v);let M=g-x>m-f;for(let y=1;y<b;y++){let S=y/b;M?a(f-.2,x+(g-x)*S-.9,m+.2,x+(g-x)*S+.9,_+.4,724238,lt):a(f+(m-f)*S-.9,x-.2,f+(m-f)*S+.9,g+.2,_+.4,724238,lt)}},p=(f,x,m,g,_,w,b=h)=>a(f,x,m,g,_,w,b);if(t==="moss"&&d(188,196,216,224,14,10134699,6,li),t==="slate"&&(d(50,46,74,130,22,4870487,9),d(186,192,220,226,10,2896182,5)),t==="slatepro"){d(46,40,77,136,28,c.sink,7),d(76,3,156,33,28,c.sink,7),a(47,14,78,42,27,10849635,{rough:.7}),p(180,170,226,244,9,c.sink),a(184,176,222,190,10,10849635,{rough:.7}),a(28,150,150,172,8,3815991,Et);for(let[f,x]of[[50,20],[150,8],[184,238],[222,238],[32,154],[146,154]]){let m=l(f,x,2.6,x>100?11:30,13219983,nn);m.geometry.dispose(),m.geometry=new es(wt(2.8),wt(2.8),wt(x>100?11:30),6)}}if(t==="flint"){a(-3,2,46,154,30,2369580,Et),d(48,18,76,142,26,c.sink,5),d(78,3,156,32,26,c.sink,4),p(182,170,226,244,8,c.sink),a(186,230,210,233,8.6,2602924,lt),a(26,150,152,172,8,c.sink,Et);{let f=a(8,60,34,63,31,2602924,lt);f.rotation.z=.8}}if(t==="basalt"){a(-3,2,46,154,30,14672869,h),d(48,16,77,144,26,c.sink,3),d(78,2,158,33,26,c.sink,3),p(180,168,226,250,8,c.sink),a(24,149,162,173,8,c.sink,h),a(24,194,172,216,7,c.sink,h),a(4,20,14,138,31,16777215,{tex:"wood",tone:13215612,tile:1.5,rough:.7}),a(180,232,226,244,9,16777215,{tex:"wood",tone:13215612,tile:1.5,rough:.7});{let[f,x]=as(30,30);Wn(s,Ds(wt(2),wt(40),.02),f,x-.2,o+wt(31))}}if(t==="basaltpro"){let f={metal:.75,rough:.16};a(-3,1,46,156,34,1316378,f),d(47,12,78,146,32,2764341,9),d(77,1,159,35,32,2764341,7),a(20,148,168,174,10,1316378,f),a(20,193,172,234,9,1316378,f),a(20,252,172,276,8,1316378,f),a(172,166,226,292,10,1316378,f);for(let[g,_]of[[70,.12],[90,.12]]){let[w]=as(62,0),[,b]=as(0,g),v=rt(s,wt(3),wt(60),12089928,w,b,o+wt(33),12,ls);v.rotation.set(0,0,0),v.scale.y=_*8}let[x,m]=as(199,210);for(let g of[-.5,0,.5]){let _=Wn(s,Ds(.02,.42,.012),x+Math.sin(g)*.24,m+Math.cos(g)*.24,o+wt(10.6));_.rotation.z=-g}Wn(s,new es(.05,.05,.012,20).rotateX(Math.PI/2),x,m,o+wt(10.6));{let[g,_]=as(20,80);Wn(s,Ds(.025,1.1,.012),g,_,o+wt(34.6))}a(226,104,240,114,7,329223,Mn);for(let g of[229,234])a(g,105.6,g+3,112.4,7.4,14168618,lt)}if(t==="veil"){a(-3,0,95,48,26,c.sink,h),a(-3,48,77,146,26,c.sink,h),a(95,0,160,35,26,c.sink,h),a(14,126,178,176,9,c.sink,h),a(14,189,226,236,9,c.sink,h),a(14,250,226,291,9,c.sink,h),a(178,163,226,190,9,c.sink,h);for(let f of[40,110])a(f,212,f+46,213,9.4,12173507,lt)}if(t==="anvil"){d(46,14,78,146,36,c.sink,14),d(78,1,158,35,36,c.sink,10),p(182,176,226,236,10,c.sink),a(24,149,152,173,9,c.sink,Et);for(let f of[40,52]){let[x,m]=as(120,f-30);rt(s,wt(3.2),wt(84),12089928,x,m,o+wt(37),12,ls).rotation.set(0,0,Math.PI/2)}a(206,2,230,11,8,329223,Mn);for(let f=0;f<4;f++)a(208+f*5.4,3.6,211+f*5.4,9.4,8.4,14837820,lt);for(let f=0;f<4;f++)l(226,112+f*11,3.6,7,[11740702,10134699,10134699,13212206][f],Mn);{let[f,x]=as(204,206);Wn(s,new Cn(.17,.015,6,32),f,x,o+wt(10.6))}}}function Og(n,e,{white:t=!1,leds:i=0,color:s,at:r}){let o=pu(e,r),a=Zn.cooler.at,l=fu[e],c=e===280?1.55:1.33,h=t?15527661:1909029,u=new nt;u.position.set(o.x-a[0],o.y-a[1],o.z-a[2]),u.rotation.z=o.turn,n.add(u),X(u,l-.42,.26,c-.1,16777215,0,0,0,{tex:"fins",tone:0,tile:.7,rough:.6,metal:.4,round:0});for(let p of[-1,1])X(u,.21,.3,c,h,p*(l/2-.105),0,0,Et),X(u,l,.3,.05,h,0,0,p*(c/2-.025),{...Et,round:0});let d=e===280?2:e/120;for(let p=0;p<d;p++){let f=rr(u,c*.465,(p-(d-1)/2)*c*1.005,-.29,0,{color:s??(t?14673126:3818057),frame:t?15922420:1909029,leds:i,blades:9});f.rotation.x=Math.PI/2}}var Ug=(n,e,t)=>{let i=Zn.cooler.at;return rt(n,.1,.14,t,e.x-i[0],e.y-i[1],e.z-i[2],16,nn)},Fg=(n,e,t,i,s,r,o,a=.05,l={metal:.85,rough:.4})=>{for(let c=i;c<=s;c+=a)X(n,e,t,.012,o,r,0,c,{...l,round:0})},Nf=(n,e,t,i,s=12089928,r=ls)=>{for(let o of e)for(let a of t)rt(n,.036,i,s,o,a,i/2,10,r)},cu=(n,e,t,i,s)=>{let r=rr(n,i,e,0,t,s);return r.rotation.y=Math.PI/2,r},qS={round(n,e){rt(n,.2,e*.7,12089928,0,0,e*.35,24,ls);for(let t=0;t<40;t++){let i=t*.157,s=X(n,.34,.012,e*.62,13818333,Math.cos(i)*.36,Math.sin(i)*.36,e*.36,{...Et,round:0});s.rotation.z=i+.35}rr(n,.44,0,0,e*.86,{square:!1,color:2303787,deep:.18});for(let t of[.785,2.356,3.927,5.498]){let i=X(n,.32,.09,.06,1777443,Math.cos(t)*.6,Math.sin(t)*.6,.16,Mn);i.rotation.z=t,rt(n,.06,.22,15330542,Math.cos(t)*.72,Math.sin(t)*.72,.12,12,Mn)}},flat(n,e){X(n,.48,.48,.1,12089928,0,0,.05,ls);for(let t of[-.2,0,.2])X(n,1.1,.07,.07,12089928,0,t,.15,ls);for(let t=-.55;t<=.55;t+=.05)X(n,.012,1.02,e*.42,13818333,t,0,.2+e*.21,{...Et,round:0});rr(n,.48,0,0,e-.1,{color:3818057,deep:.18})},flower(n,e){rt(n,.24,.12,12089928,0,0,.06,24,ls);for(let t=0;t<44;t++){let i=t*Math.PI*2/44;X(n,.42,.012,e*.78,t%2?15043240:15906504,Math.cos(i)*.4,Math.sin(i)*.4,e*.5,{metal:.6,rough:.35,round:0}).rotation.set(0,0,i)}uu(n,.44,.025,14278627,0,0,e*.92,nn),rr(n,.36,0,0,e*.72,{square:!1,color:15527661,frame:14278627,deep:.16})},tower(n,e,t){let i=t.pair,s=i?15330540:13818333;X(n,.5,.5,.11,13226454,0,0,.055,nn),Nf(n,[-.2,.02],[-.42,-.15,.15,.42],e-.02,i?15330540:12089928,i?Et:ls),Fg(n,.6,1.36,.5,e-.07,-.1,s),X(n,.62,1.38,.03,i?16053748:2303787,-.1,0,e-.045,Et);let r={color:i?10334372:5858155,frame:i?15922420:2303787,joined:i};cu(n,.34,(e+.5)/2,.61,r),i&&cu(n,-.55,(e+.5)/2,.61,r)},dual(n,e,t){let[i,s,r]=t.leds?[3159611,1316634,3818057]:t.level>4?[13818333,3104670,4161476]:[2896182,1777443,4870487];X(n,.52,.52,.11,13226454,0,0,.055,nn),Nf(n,[-.88,-.62,-.06,.12],[-.5,-.18,.18,.5],e-.02,13226454,nn),X(n,1.1,.06,.05,13226454,-.38,.18,.14,nn),X(n,1.1,.06,.05,13226454,-.38,-.18,.14,nn);for(let o of[-.75,.03])Fg(n,.48,1.44,.5,e-.07,o,i,.05,{metal:.8,rough:.42}),X(n,.5,1.46,.035,s,o,0,e-.045,Et);if(cu(n,-.36,(e+.5)/2,.62,{color:r}),cu(n,.42,(e+.5)/2,.62,{color:r}),t.leds)for(let o of[-.75,.03])Wn(n,Ds(.03,1.1,.014),o,0,e-.02)},arch(n,e){X(n,.5,.5,.11,13226454,0,0,.055,nn);for(let t=0;t<6;t++){let i=-.45+t*.18,s=new As([$e(.2,i*.5,.12),$e(-.45,i*.8,.14),$e(-.8,i,.4),$e(-.78,i,e-.55),$e(-.4,i,e-.33),$e(.5,i,e-.33)]),r=Go(new Fe(new Ys(s,24,.036,8),sn(2896182,Et)),2896182,Et);n.add(r)}for(let t=-.62;t<=.55;t+=.05)X(n,.012,1.5,.3,3817542,t,0,e-.4,{...Et,round:0});rr(n,.62,-.03,0,e-.13,{color:4870487})},fanless(n,e){X(n,.56,.56,.12,2896182,0,0,.06,Et),Nf(n,[-.4,-.1,.2],[-.4,.4],e,1909029,Et);for(let t=0;t<9;t++)X(n,1.36,1.62,.035,2303787,-.12,0,.42+t*((e-.46)/8),{metal:.5,rough:.55,round:.012})},aio(n,e,t,i){let s=t.white?15790833:1909029,r=Zn.cooler.at,o=new nt;o.name="body",n.add(o),rt(o,.46,.2,2896182,0,0,.1,24,Et),rt(o,.44,e-.2,s,0,0,.2+(e-.2)/2,6,{rough:.35,metal:.3}),rt(o,.33,.03,t.white?14278627:790032,0,0,e+.01,6,{rough:.1,metal:.7}),Wn(o,new Cn(.375,.022,6,6),0,0,e+.012),Og(n,t.rad,{white:t.white,at:i}),Of(t.rad,i).forEach((l,c)=>{Ug(n,l,s);let h=$e(.42,.13-c*.26,.3),u=$e(l.x-r[0],l.y-r[1],l.z-r[2]),d=i==="top"?[$e(.95,.12-c*.3,.75),$e(u.x-.1+c*.12,.55,1)]:[$e(.95,-.1-c*.28,.85),$e((u.x+.9)/2,(u.y-.6)/2-c*.12,1.25)],p=Go(new Fe(new Ys(new As([h,...d,u]),40,.062,10),sn(t.white?14935781:1382427,{rough:.9})),t.white?14935781:1382427,{rough:.9});n.add(p)})},loop(n,e,t,i){let s=Zn.cooler.at,r=new nt;r.name="body",n.add(r),X(r,.78,.78,.12,2303787,0,0,.06,Et),X(r,.72,.72,.06,14278627,0,0,.15,nn),X(r,.3,.42,.03,12089928,0,0,.19,ls),X(r,.74,.74,.2,15398650,0,0,.29,{transparent:!0,opacity:.22,rough:.05}).castShadow=!1,Wn(r,Ds(.7,.02,.02),0,-.36,.2),Og(n,t.rad,{at:i});let o=new nt;o.position.set(du.x-s[0],du.y-s[1],du.z-s[2]),n.add(o),X(o,.86,.5,.86,2303787,0,-.85,0,Et);{let a=rt(o,.38,.06,14278627,0,-.57,0,28,nn);a.rotation.x=0;let l=rt(o,.36,.12,2303787,0,.62,0,28,Et);l.rotation.x=0}{let a=rt(o,.32,1.12,15398650,0,.02,0,28,{transparent:!0,opacity:.2,rough:.05});a.rotation.x=0,a.castShadow=!1}{let a=Wn(o,new Cn(.34,.018,6,32),0,-.53,0);a.rotation.x=Math.PI/2}for(let a of[...Of(t.rad,i),gl.pump])Ug(n,a,13226454)}},du={x:1.05,y:-1.72,z:.15},gl={blockIn:$e(-1.2,1,-.35),blockOut:$e(-.86,1,-.35),pump:$e(.75,-2.55,.62),tank:$e(1.05,-1,.15)};function YS(n,e){let t=wt(e.length),i=wt(e.high),s=wt(e.thick),r=e.shell??2369580,o=e.color,a=!!e.shell,l={rough:.42,metal:.25};for(let u=0;u<Math.max(2,Math.round(s/.225));u++)X(n,.04,.2,i+.12,12831696,0,.02-u*.225,i/2-.02,li);X(n,t-.05,.02,i-.14,1316891,t/2,0,i/2-.02,lt),X(n,.95,.02,.12,13215050,1,0,-.04,{...nn,round:0});let c=(u,d,p,f=i+.012)=>Wn(n,Ds(u,.05,.016),d,p,f),h=(u,d,p)=>{let f=rr(n,u,d,-s+.02,i/2,{square:!1,deep:.16,color:3818057,frame:r,...p});f.rotation.x=Math.PI/2};if(e.shape==="single"){X(n,t*.86,s*.62,i*.86,r,t*.48,-s*.52,i*.5,l),X(n,t*.3,.06,.012,o,t*.5,-s*.5,i*.935,lt);for(let u=0;u<12;u++)X(n,.02,s*.3,i*.84,11450559,.25+u*(t*.062),-s*.16,i*.5,{...Et,round:0});h(Math.min(.5,i*.38),t*.48)}if(e.shape==="dual"||e.shape==="triple"){let u=e.shape==="dual"?2:3;X(n,t,.03,i,a?14672868:3817542,t/2,.045,i/2,li);for(let d=.2;d<t-.06;d+=.05)X(n,.012,s*.45,i*.95,11976645,d,-s*.28,i/2,{...Et,round:0});X(n,t-.04,s*.5,i,r,t/2,-s*.68,i/2,l),X(n,t*.62,s*.2,.05,r,t*.42,-s*.32,i-.02,l),X(n,t*.5,.05,.02,o,t*.42,-s*.62,i+.005,lt);for(let d=0;d<7;d++)X(n,.05,.034,i*.5,724238,t-.62+d*.075,.05,i/2,lt);for(let d=0;d<u;d++)h(Math.min(.55,t/u*.46),t*(d+.5)/u,a?{color:9413526}:{});e.leds&&c(t*.3,t*.3,-s*.3)}if(e.shape==="blower"){X(n,t,s,i,1909029,t/2,-s/2+.03,i/2,l),X(n,t,.03,i,3817542,t/2,.045,i/2,li);for(let u=0;u<6;u++)X(n,.02,s*.7,.02,o,.4+u*.12,-s*.45,i+.004,lt);X(n,t*.38,s*.32,.02,12831696,t*.56,-s*.45,i+.005,li),h(.38,t-.55)}if(e.shape==="slim"){X(n,t,.05,i,5989226,t/2,.03,i/2,li);for(let u of[.06,i-.06])X(n,t,s,.1,11450559,t/2,-s/2+.03,u,li);for(let u of[.1,t/2,t-.06])X(n,.1,s,i,11450559,u,-s/2+.03,i/2,li);for(let u=.2;u<t-.1;u+=.045)X(n,.01,s*.72,i*.84,2896182,u,-s*.45,i/2,{...Et,round:0});for(let u of[.27,.74])h(.55,t*u);c(t*.26,t*.5,-s*.4)}if(e.shape==="flagship"){X(n,t,.05,i,2896182,t/2,.055,i/2,Et),X(n,t*.3,.054,i*.5,o,t*.62,.058,i*.5,{rough:.5});for(let u=.2;u<t-.05;u+=.05)X(n,.012,s*.55,i*.97,10134699,u,-s*.32,i/2,{...Et,round:0});for(let u of[-.2,-.34])rt(n,.04,t*.7,12089928,t*.55,u,i+0,10,ls).rotation.set(0,0,Math.PI/2);X(n,t,s*.42,i+.04,1909029,t/2,-s*.78,i/2,l);for(let u of[.2,.75]){let d=X(n,.5,s*.32,.05,o,t*u,-s*.66,i+.02,l);d.rotation.z=.3}for(let u=0;u<3;u++)h(.55,t*(u+.5)/3);c(t*.82,t*.5,.02,i+.02),c(t*.5,t*.36,-s*.72,i+.045),X(n,.09,1.5-s,.09,3817542,t-.35,-s-(1.5-s)/2,i-.2,Et),X(n,.3,.05,.3,3817542,t-.35,-s,i-.2,Et)}e.shape==="water"&&(X(n,t,.04,i,2303787,t/2,.045,i/2,Et),X(n,t-.1,.1,i-.1,14278627,t/2,-.08,i/2,nn),X(n,t-.14,.16,i-.14,15398650,t/2,-.21,i/2,{transparent:!0,opacity:.24,rough:.05}).castShadow=!1,X(n,.75,.3,.22,2303787,t*.52,-.12,i+.02,Et)),e.watts>75&&X(n,.42,.14,.14,987668,t*.62+(e.water?.5:0),-.09,i-.02,Mn)}var Bg=[14201132,11740702,1777443,14250027,1777443,14201132],zg={psu(n,e){let t={bare:10134699,black:2303787,white:15330540,best:1777443}[e.grade],i=e.grade==="bare"?li:{rough:.55,metal:.4};X(n,1.78,.96,1.67,t,0,0,0,{...i,round:.03}),X(n,1.1,.52,.01,e.grade==="bare"?16052712:e.grade==="white"?9413526:3817542,-.05,0,.838,lt),X(n,.62,.1,.01,e.grade==="best"?13212206:16054007,-.24,.12,.845,lt);for(let s=0;s<3;s++)X(n,.5-s*.1,.035,.01,e.grade==="bare"?5727339:11976645,-.3,-.02-s*.08,.845,lt);for(let[s,r]of[[-.8,-.4],[.8,.4]])rt(n,.05,.02,13226454,s,r,.84,6,nn);if(e.grade==="best"||e.grade==="white")for(let s=0;s<3;s++)for(let r=0;r<3;r++)X(n,.02,.2,.38,724238,.89,.28-s*.28,.5-r*.48,lt);else(e.grade==="bare"?Bg:Bg.map(()=>1382427)).forEach((s,r)=>{rt(n,.028,.34,s,1.04,-.05+r%3*.06,.2+Math.floor(r/3)*.07,8).rotation.set(0,0,Math.PI/2)})},board:XS,cpu(n,e){X(n,.5,.5,.04,3107401,0,0,0,lt),X(n,.42,.42,.06,14278626,0,0,.035,{...li,round:.03});for(let t of[-1,1])X(n,.12,.05,.06,14278626,t*.17,0,.034,li);X(n,.2,.05,.003,e.socket==="V2"?3104670:12079919,0,.09,.067,lt);for(let t=0;t<3;t++)X(n,.24-t*.05,.016,.003,8029580,-.02,.02-t*.045,.067,lt)},cooler(n,e,t,i){let s=new nt;n.add(s),qS[e.shape](s,wt(e.height)-(e.rad?0:.06),e,i||"top")},ram(n,e){let t=wt(e.tall);if(X(n,.02,1.48,Math.min(t,.34),e.bare?e.color:1382427,0,0,Math.min(t,.34)/2,lt),X(n,.024,1.4,.03,13215050,0,0,.015,{...nn,round:0}),e.bare){for(let s=0;s<8;s++)for(let r of[-1,1])X(n,.02,.13,.17,987668,r*.018,-.62+s*.177,.19,lt);return}let i=e.leds?t-.1:t;X(n,.08,1.46,i-.06,e.color,0,0,.06+(i-.06)/2,{metal:.5,rough:.38,round:.012});for(let s of[-1,1])X(n,.086,.3,.1,e.tones[0]==="white"?13226454:5989226,0,s*.45,i*.55,{...Et,round:0});if(e.leds){let s=Wn(n,Ds(1.4,.07,.1),0,0,t-.05);s.rotation.z=Math.PI/2}else if(e.tall<40)for(let s=0;s<5;s++)X(n,.082,.18,.03,e.color,0,-.56+s*.28,t+.01,{metal:.5,rough:.38,round:0})},ssd(n,e){if(X(n,.89,.245,.02,1316891,0,0,0,lt),X(n,.04,.22,.024,13215050,-.43,0,0,{...nn,round:0}),e.sink){X(n,.85,.27,.05,3817542,0,0,.035,Et);for(let t=0;t<5;t++)X(n,.83,.022,.05,5858155,0,-.1+t*.05,.075,{...Et,round:0});return}for(let t of[-.25,.04])X(n,.22,.19,.02,987925,t,0,.02,lt);X(n,.5,.16,.004,e.gb>=1e3?3108784:15328472,-.1,0,.032,lt)},gpu:YS,fan(n,e,t,i){let s=rr(n,.62,0,0,0,{color:e.color,frame:e.frame,blades:e.blades,joined:e.ring,leds:e.leds});i==="fan3"?s.rotation.x=Math.PI/2:i&&(s.rotation.y=-Math.PI/2)},strip(n,e,t,i){let s=new nt;n.add(s),i==="strip2"&&(s.rotation.z=Math.PI/2);let r=Math.min(wt(e.length),i==="strip3"?3.3:4.5);if(X(s,r,.05,.12,e.id==="dots"?15328472:1382427,0,0,-.03,lt),e.leds>12)Wn(s,Ds(r-.05,.075,.05),0,0,.05);else for(let o=0;o<e.leds;o++)Wn(s,Ds(.07,.07,.03),-r/2+r*(o+.5)/e.leds,0,.045,!0);X(s,.14,.09,.1,1382427,-r/2-.05,0,0,lt)},hub(n){X(n,.75,.42,.14,1909029,0,0,0,Et);for(let e=0;e<6;e++)X(n,.08,.09,.03,15790575,-.27+e*.108,.1,.075,lt);X(n,.4,.04,.01,8384720,-.1,-.09,.072,lt)},sleeve(n,e){X(n,.04,.12,.44,14278627,0,0,0,lt);for(let t=0;t<7;t++)for(let i of[-.03,.03])rt(n,.026,.16,e.color,0,i,-.18+t*.06,8,{rough:.9}).rotation.set(0,0,Math.PI/2)}},Xg=n=>({rough:.45,metal:n.look>1?.3:.05});function Hg(n,e,t){let i=e.color,s=Xg(e),r=e.look===1?li:{rough:.6,metal:.4},o=e.look===1?10134699:new Ue(i).multiplyScalar(.62).getHex();X(n,5.1,5.3,.06,o,0,0,-1.12,r);for(let[l,c]of[[.62,1.2],[.62,-.9]])X(n,.3,.75,.02,724238,l,c,-1.085,{rough:1,round:.01});for(let l of[-1,1])X(n,5.16,.1,2.3,i,0,l*2.67,0,s);X(n,.08,5.3,2.26,o,-2.55,0,0,r);for(let l=0;l<6;l++)X(n,.02,.06,.9,724238,-2.5,-.5-l*.16,.1,lt);for(let l=0;l<9;l++)X(n,.02,.05,.9,724238,-2.5,1.9-l*.14,.35,lt);for(let l=0;l<12;l++)X(n,.1,.02,1.1,724238,-2+l*.32,2.71,0,lt);let a=(l,c,h,u,d,p,f,x=2.6)=>X(n,l,c,h,u,x,d,p,f);if(a(.1,5.3,2.3,e.front==="wood"?2367775:i,0,0,s),e.front==="office"){a(.06,.62,1.9,13221798,2.1,0,s,2.66),a(.02,.05,1.5,5722175,2.1,0,lt,2.7),a(.06,.62,1.9,13221798,1.4,0,s,2.66);for(let l=0;l<7;l++)a(.03,.08,1.3,5722175,-.7-l*.18,0,lt,2.66)}if(e.front==="panel"){a(.08,5,1.5,i,0,.1,s,2.69);for(let l of[-.85,1])for(let c=0;c<16;c++)a(.03,.16,.16,724238,-2.2+c*.29,l,lt,2.655)}if(e.front==="mesh"){a(.05,5,2,new Ue(i).multiplyScalar(.55).getHex(),0,0,{rough:.7},2.66);for(let l=-2.35;l<=2.4;l+=.19)for(let c=-.85;c<=.9;c+=.19)a(.02,.11,.11,724238,l,c,lt,2.685)}if(e.front==="padded")for(let l of[-1.7,0,1.7])a(.14,1.62,2.1,new Ue(i).multiplyScalar(.8).getHex(),l,0,{rough:1,round:.07},2.68);if(e.front==="wood"){a(.1,3.7,2.2,16777215,.7,0,{tex:"wood",tone:9067064,tile:3,rough:.5},2.68),a(.04,.05,2.2,13212206,-1.2,0,nn,2.68);for(let l=0;l<6;l++)a(.03,.06,1.8,724238,-1.45-l*.18,0,lt,2.66)}if(e.front==="smoked"){X(n,.05,5,2.1,2765112,2.69,0,0,{transparent:!0,opacity:.82,rough:.06,metal:.4});for(let l of[-1.1,1.1])a(.12,5.2,.08,i,0,l,s,2.68)}for(let l of[-2,2])X(n,.6,.16,1.9,1843493,l,-2.79,0,{rough:.9});rt(n,.09,.05,16054007,2.2,2.73,.6,18).rotation.x=0,t&&X(n,5.1,5.3,.06,i,0,0,1.13,s)}function jS(n,e){X(n,4.72,4.95,.04,12575722,0,0,0,{transparent:!0,opacity:.1,rough:.05,depthWrite:!1}).castShadow=!1;let t=new Fe(new qn(4.72,4.95),new Zt({color:0,roughness:.04,metalness:0,envMapIntensity:1.1,transparent:!0,blending:Nr,depthWrite:!1}));t.position.z=.025,n.add(t);let i=Xg(e);for(let s of[2.56,-2.56])X(n,5.1,.18,.08,e.color,0,s,0,i);for(let s of[2.45,-2.45])X(n,.2,5.3,.08,e.color,s,0,0,i)}function cs(n,e,t){let i=oe[e];return n==="case"?lu(`case ${e}`,s=>Hg(s,i)):n==="shelf"?lu(`shelf ${e}`,s=>Hg(s,i,!0)):n==="panel"?lu(`panel ${e}`,s=>jS(s,i)):lu(`${e} ${t||""} ${i.type==="fan"||i.type==="strip"?n:""}`,s=>i.type==="cooler"?zg.cooler(s,i,e,t):zg[i.type](s,{...i,id:e},e,n))}function mu(n,e){n.add(e==="panel"?cs("panel","crate"):oe[e].type==="case"?cs("shelf",e):cs(null,e,oe[e].rad?"top":void 0))}var Uf=n=>{let e=oe[n.parts.gpu?.id],[t,i,s]=Zn.gpu.at;return e?$e(t+wt(e.length)*.62+(e.water?.5:0),i-.09,s+wt(e.high)):$e(0,0,0)},ZS=n=>oe[n.parts.cooler?.id];function qg(n,e){let t=Uf(n),i=n.tidy;return e==="main"?i?[$e(.62,1.2,-1.05),$e(.52,1.2,-.75),$e(.2,1.18,-.72)]:[$e(-.55,-2,.3),$e(.95,-1.5,.45),$e(.95,.5,-.1),$e(.2,1.18,-.72)]:e==="cpu"?i?[$e(-1.75,2.4,-1.05),$e(-1.77,2.15,-.75),$e(-1.78,1.9,-.72)]:[$e(-.9,-1.6,.3),$e(-2.2,-1.2,-.3),$e(-2.38,1.4,-.35),$e(-1.78,1.9,-.7)]:e==="gpu"?i?[$e(.62,-.9,-1.05),$e(t.x+.35,-1.05,.2),$e(t.x+.05,-.65,t.z+.35),t]:[$e(-.55,-2.1,.55),$e(t.x+.6,-1.7,1),$e(t.x+.35,-.6,t.z+.5),t]:[n.parts.cooler?.at?$e(-.7,1.35,-.45):$e(-.6,1.5,0),$e(-.55,1.75,-.4),$e(-.66,1.86,-.72)]}var Gg=(n,e,t,i)=>$e(n.x+e,n.y+t,n.z+i);function hu(n,e=.2){let t=new Oa,i=n[0];for(let s=1;s<n.length;s++){if(s===n.length-1){t.add(new Ir(i,n[s]));break}let r=n[s].clone().sub(n[s-1]).normalize(),o=n[s+1].clone().sub(n[s]).normalize(),a=Math.min(e,n[s].distanceTo(n[s-1])*.45,n[s].distanceTo(n[s+1])*.45),l=n[s].clone().addScaledVector(r,-a),c=n[s].clone().addScaledVector(o,a);t.add(new Ir(i,l)),t.add(new Lr(l,n[s],c)),i=c}return t}function Yg(n,e){let{blockIn:t,blockOut:i,pump:s,tank:r}=gl,[o,a]=Of(ZS(n).rad,n.parts.cooler.at),c=oe[n.parts.gpu?.id]?.water&&[Gg(Uf(n),-.85,0,.14),Gg(Uf(n),-.45,0,.14)],h=.92,u=n.parts.cooler.at!=="top",d=p=>u?[p,$e(p.x,p.y,h),$e(1.75,p.y,h),$e(1.75,o.y,h),$e(1.75,o.y,o.z),o]:[p,$e(p.x,p.y,h),$e(o.x,p.y,h),$e(o.x,o.y-.4,o.z),o];return hu(e==="tube1"?[s,$e(s.x,s.y,h),$e(-1.95,s.y,h),$e(-1.95,1,h),$e(t.x,1,h),t]:e==="tube2"?c?[i,$e(i.x,1,h+.1),$e(c[0].x,1,h+.1),$e(c[0].x,c[0].y,h+.1),c[0]]:d(i):e==="tube4"?d(c[1]):u?[a,$e(1.5,a.y,a.z),$e(1.5,r.y+.35,r.z),$e(r.x,r.y+.35,r.z),r]:[a,$e(a.x,r.y+.35,a.z),$e(r.x,r.y+.35,r.z),r])}var hs=du,jg={clear:12902376,cyan:428212,red:11539476,violet:5183408,white:15330538,pink:14641816,murky:5592607};var yl=16762941,Zg={screw:0,cable:0,dust:0,paste:1,fill:1,drain:1,tie:1,slot:2,part:3},us=n=>n.traverse(e=>{e.geometry?.userData.shared||e.geometry?.dispose(),e.material?.userData.shared||e.material?.dispose()}),Ff=(n,e)=>n&&e&&n.kind===e.kind&&n.slot===e.slot&&n.i===e.i;function _l(n,{still:e=!1,lit:t=!1}={}){let i=new nt;n.add(i);let s=[],r=[],o=[],a={},l=[];function c(b,v,M,y,S,R,A){let D=new Fe(new ln(S,R,A));D.position.set(v,M,y),D.visible=!1,D.userData.target=b,i.add(D),s.push(D)}let h=new ts(16777215,0,5,1.6);h.position.set(.9,.7,.5),t&&n.add(h);function u(b,v=[],M="",y=null){if(us(i),i.clear(),s=[],r=[],o=[],a={},l=[],h.intensity=0,!b)return;let S=(Y,de,G)=>v.find(se=>se.kind===Y&&se.slot===de&&(G===void 0||se.i===G)),R=(Y,de)=>{Y.material.userData.shared&&(Y.material=Y.material.clone(),Y.material.userData={}),Y.material.emissive.set(yl),Y.userData.strong=Ff(de,y),r.push(Y)},A=(Y,de)=>Y.traverse(G=>{G.material?.emissive&&R(G,de)}),D=(Y,de)=>(Zn[Y]&&de.position.set(...Zn[Y].at),de.userData.slot=Y,a[Y]=de,i.add(de),de),U=(Y,de,G,se,ne,ue,he)=>{let xe=X(i,de,G,se,yl,ne,ue,he,{transparent:!0,opacity:.35,depthWrite:!1});xe.castShadow=!1,R(xe,Y),c(Y,ne,ue,he,Math.max(de,.4),Math.max(G,.4),se+.1)},P=(Y,de,G)=>Wg(Y,G).forEach(([se,ne,ue],he)=>{let xe=de[he],Ye=Y==="cooler"&&he>=4,ye=new nt;if(ye.position.set(se,ne,ue+(xe?0:Ye?.07:.13)),Ye){rt(ye,.13,.17,13226454,0,0,0,12,{metal:.9,rough:.25});for(let Xe=0;Xe<6;Xe++){let Ge=X(ye,.02,.28,.1,5858155,0,0,0,{round:0});Ge.rotation.z=Xe*Math.PI/6}}else{rt(ye,.09,.06,14673384,0,0,0,14,{metal:.9,rough:.25});let Xe=X(ye,.12,.026,.02,2106923,0,0,.03);Xe.rotation.z=xe?.7:0,rt(ye,.035,.16,11450559,0,0,-.08,8,{metal:.9,rough:.3})}ye.userData.screw=`${Y}${he}`,i.add(ye);let We=S("screw",Y,he);if(We){let Xe=new Fe(new Cn(.19,.03,8,28),new Zt({color:2759680,toneMapped:!1}));Xe.userData.bright=3.2,Xe.position.z=.06,ye.add(Xe),R(Xe,We),c(We,se,ne,ue+.1,.42,.42,.42)}Ye&&!xe&&b.coolant.level&&H(se,ne-.1,ue)}),H=(Y,de,G)=>{for(let ne=0;ne<4;ne++){let ue=rt(i,.035+ne*.006,.05,q(),Y+ne%2*.02,de-ne*.2-ne*ne*.03,G,10,{rough:.1});ue.rotation.x=0}let se=rt(i,.34,.015,q(),Y,-2.6,.5,20,{rough:.08});se.rotation.x=0,se.scale.x=1.5},q=()=>jg[b.coolant.murky?"murky":b.coolant.color];for(let Y of["case",...Object.keys(Zn)]){let de=b.parts[Y],G=oe[de?.id],se=Zn[Y]||{at:[0,0,0],size:[5.1,5.3,2.26]},{at:ne,size:ue,mid:he=[0,0,0]}=se;if(Y==="panel"?b.panel.on:de){let xe=D(Y,Y==="panel"?cs("panel",b.parts.case.id):cs(Y,de.id,de.at));Y==="panel"?P("panel",b.panel.screws):Y!=="case"&&P(Y,de.screws,de);let Ye=S("part",Y);if(Ye)if(A(xe,Ye),G?.rad&&G.type==="cooler")c(Ye,ne[0],ne[1],ne[2]+.35,1,1,.8);else{let ye=new Rn().setFromObject(xe),We=ye.getCenter(new k).sub(i.position),Xe=ye.getSize(new k);c(Ye,We.x,We.y,We.z,Math.max(Xe.x,.3),Math.max(Xe.y,.3),Xe.z)}}for(let xe of v){if(xe.kind!=="slot"||xe.slot!==Y)continue;if(Y==="cooler"&&/radiator (at the top|at the front)$/.exec(xe.label)){let ye=$g(xe.rad,["top","front"][xe.i]);U(xe,...ye.size,ye.x,ye.y,ye.z)}else U(xe,...ue,ne[0]+he[0],ne[1]+he[1],ne[2]+he[2])}}let[L,I,F]=Zn.cpu.at;b.paste&&!b.parts.cooler&&rt(i,.13,.03,14014678,L,I,F+.08,12,{rough:.4});let V=S("paste","cpu");V&&(R(X(i,.42,.42,.04,yl,L,I,F+.09),V),c(V,L,I,F+.15,.8,.8,.4));let $=oe[b.parts.sleeves?.id],ae=oe[b.parts.psu?.id]?.grade==="bare";for(let Y of $i(b)){let de=S("cable",Y);if(!b.cables[Y]&&!de)continue;let G=Qn[Y].tube,se=G?Yg(b,Y):new As(qg(b,Y)),ne=(xe,Ye,ye={},We=0,Xe=0)=>{let Ge=new Fe(new Ys(se,G?90:40,xe,10),sn(Ye,ye));return Ge.position.set(We,Xe,-We),Ge.castShadow=Ge.receiveShadow=!ye.transparent,i.add(Ge),Ge};if(de)ne(.06,yl,{transparent:!0,opacity:.25});else if(G)b.coolant.level&&ne(["white","pink"].includes(b.coolant.color)?.085:.066,q(),{rough:.15,emissive:q(),emissiveIntensity:.08}),ne(.09,15398650,{transparent:!0,opacity:.22,rough:.04,depthWrite:!1});else if(Y==="fan")ne(.025,1777700,{rough:.8});else if($)for(let xe=0;xe<6;xe++){let Ye=ne(.024,$.color,{rough:.9},xe%3*.05-.05,Math.floor(xe/3)*.052-.026);$.lit&&(Ye.material.dispose(),Ye.material=new tn,Ye.name="lamp",Ye.userData.slot="sleeves")}else ae?[14201132,11740702,1777443,14250027].forEach((xe,Ye)=>ne(.026,xe,{rough:.7},Ye%2*.05-.025,Math.floor(Ye/2)*.05-.025)):ne(.065,1382427,{rough:.8});let ue=se.getPointAt(1);if(G&&!de)continue;let he=X(i,Y==="main"?.14:.2,Y==="main"?.55:.14,.18,$?$.color:ae?15328472:1382427,ue.x,ue.y,ue.z);de&&(R(he,de),c(de,ue.x,ue.y,ue.z+.1,.6,.6,.6))}for(let Y of v){let de=(G,se,ne,ue,he,xe,Ye=.6)=>{R(X(i,ue,he,xe,yl,G,se,ne),Y),c(Y,G,se,ne,Math.max(ue,Ye),Math.max(he,Ye),Math.max(xe,Ye))};if(Y.kind==="cable"&&Y.slot.startsWith("led-")){let G=Y.slot.slice(4),[se,ne,ue]=Zn[G].at;G==="strip2"?de(se-.14,ne-2.2,ue,.2,.2,.2):G.startsWith("strip")?de(se-(G==="strip3"?1.6:2.15),ne+(G==="strip3"?.14:-.14),ue,.2,.2,.2):de(se-.2,ne+(G==="fan3"?-.2:0),ue+.6,.18,.18,.18)}Y.kind==="tie"&&de(.95,-.55,.25,.3,.1,.3,.8),Y.kind==="fill"&&de(hs.x,hs.y+.72,hs.z,.3,.1,.3,.9),Y.kind==="drain"&&de(hs.x,hs.y-.75,hs.z+.5,.2,.2,.12,.9)}if(b.tidy)for(let Y of[.6])X(i,.2,.06,.2,724238,.54,Y+.6,-.8,{round:.02});if(oe[b.parts.cooler?.id]?.loop&&b.coolant.level){let Y=1.06*b.coolant.level/ys,de=rt(i,.29,Y,q(),hs.x,hs.y-.5+Y/2,hs.z,24,{rough:.1,emissive:q(),emissiveIntensity:.07,transparent:b.coolant.color==="clear",opacity:.6});de.rotation.x=0}b.dust.forEach((Y,de)=>{if(!Y||!b.parts.case)return;let[G,se,ne]=Vg[de],ue=new nt;ue.position.set(G,se,ne);let he=S("dust",null,de);for(let[xe,Ye,ye]of[[0,0,.17],[.18,.05,.12],[-.16,.04,.13],[.04,.14,.1]]){let We=new Fe(new Ua(ye,1),sn(10129796,{rough:1,flatShading:!0}));We.scale.y=.75,We.castShadow=!0,We.position.set(xe,Ye,0),ue.add(We),he&&(R(We,he),We.userData.dim=.35)}i.add(ue),he&&c(he,G,se,ne,.75,.6,.6)}),b.parts.board&&["cpu","dram","vga","boot"].forEach((Y,de)=>{let G=M===Y||M==="all",se=["ok","heat","trip","leak"].includes(M)||["cpu","dram","vga","boot"].indexOf(M)>de,ne=G?16730942:se?4444540:3752778;X(i,.09,.09,.06,ne,.19,.42-de*.14,Oi+.1,G||se?{emissive:ne,emissiveIntensity:1.6}:{})});for(let Y of v)console.assert(s.some(de=>Ff(de.userData.target,Y)),`Nothing to click for: ${Y.label}`);b.on&&i.traverse(Y=>{Y.name==="rotor"&&o.push(Y)}),p(b)}let d=["rainbow","comet","starry"];function p(b){let{lit:v,over:M}=Gi(b),{color:y,effect:S,fault:R}=b.glow,A=b.on&&y!=="Off",D=P=>{for(;P&&P.userData.slot===void 0;)P=P.parent;return P?.userData.slot},U=0;i.traverse(P=>{if(P.name!=="lamp")return;let H=D(P);if(P.material=P.material.userData.shared?P.material.clone():P.material,P.material.userData={},!A||!v.includes(H)){P.material.color.set(1053461);return}let q=oe[b.parts[H].id],L=R==="odd"&&H==="strip2"?"odd":R==="half"&&H.startsWith("strip")?"half":S;q.plug===12&&d.includes(L)&&(L=L==="rainbow"?"cycle":"static"),P.userData.dots&&L==="rainbow"&&(L="dots");let I={rainbow:"rainbow",comet:"comet",starry:"stars",half:"half"}[L];I&&(P.material.map=En(I)),l.push({m:P.material,mode:L,nth:U++,weak:M&&H===v.filter(F=>b.cables[di(F)]).at(-1)})}),f.set(Fs[y]),x=b.on?g(b):0,l.length&&(h.color.copy(f),h.intensity=2.8)}let f=new Ue,x=0,m=new Ue,g=b=>Math.min(1,Math.max(0,(b.heat-40)/45)),_=b=>Math.min(4,Math.max(1.5,1.2/(.2126*b.r+.7152*b.g+.0722*b.b+.001)));function w(b){if(!l.length)return;let v=e?0:b/1e3;En("rainbow").offset.x=-v/5,En("half").offset.x=0,En("comet").offset.x=-v/1.5,En("stars").offset.x=Math.floor(v*1.2)*.13;for(let{m:M,mode:y,nth:S,weak:R}of l){let A=1;y==="rainbow"||y==="half"?m.set(16777215):y==="cycle"?m.setHSL(v/12%1,1,.55):y==="odd"?m.setHSL((v/2.3+.4)%1,1,.55):y==="dots"?m.setHSL((v/5+S/10)%1,1,.55):y==="heat"?m.setHSL(.36*(1-x),1,.5):(m.copy(f),y==="breathing"&&(A=e?1:.2+.8*(.5-.5*Math.cos(v*Math.PI/2)))),R&&(A*=e?.3:.15+.25*Math.abs(Math.sin(v*9)*Math.sin(v*2.3))),M.color.copy(m).multiplyScalar(_(m)*A),S===0&&(h.color.copy(y==="rainbow"?m.setHSL(v/5%1,.8,.6):m),h.intensity=2.8*A)}}return{group:i,set:u,shine:w,part:b=>a[b],screw:b=>i.children.find(v=>v.userData.screw===`${b.slot}${b.i}`),spot:b=>s.find(v=>Ff(v.userData.target,b)),pick:b=>b.intersectObjects(s,!1).sort((v,M)=>Zg[v.object.userData.target.kind]-Zg[M.object.userData.target.kind]||v.distance-M.distance)[0]?.object.userData.target,pulse(b){for(let v of r)v.material.emissiveIntensity=v.userData.strong?.6:b*(v.userData.dim??v.userData.bright??1)},spin(b){for(let v of o)v.rotation.z+=b}}}var It=-6.2,Vo={tex:"wood",tone:12158546,tile:5,rough:.6},or={tex:"wood",tone:7031347,tile:5,rough:.7},KS={tex:"plaster",tile:7,rough:.95,bump:.8,round:0},Gr={rough:.55},Bf=[[5,791588,3359846,0,.12],[6.5,6969976,16751206,.5,.35],[8,15976864,16765088,3,.75],[10,11130606,16773336,5,1],[14.5,9685996,16774370,5,1],[16.5,14274478,16766874,4.2,.92],[18,15764044,16748362,2.4,.7],[19,9063010,16738874,.5,.35],[20.5,1055280,3359846,0,.12],[24,659488,3359846,0,.1]];function Kg(n){let e=new nt;n.add(e);let t={y0:-1.6,y1:6.2,z0:1.8,z1:10.2};X(e,36,.2,21,16777215,0,9.5,5,{tex:"plaster",tone:14999248,tile:8,rough:1,round:0});let i=new nt;n.add(i);function s({paint:te,floor:ge,lamps:Le}){us(i),i.clear();let De=(pt,mt,Tt,_e,Bt,Be)=>X(i,pt,mt,Tt,16777215,_e,Bt,Be,{...KS,tone:$t[te].tone}),{tex:vt,tile:Ct,rough:Nt}=$t[ge];X(i,36,.2,21,16777215,0,It-.1,5,{tex:vt,tile:Ct,rough:Nt,bump:ge==="boards"?1.4:.5,round:0}),De(36,16,.3,0,1.6,-5.15),De(.3,16,21,17.15,1.6,5),De(36,16,.3,0,1.6,15.15),De(.3,t.y0-It+.2,21,-17.15,(t.y0+It)/2,5),De(.3,9.6-t.y1,21,-17.15,(9.6+t.y1)/2,5),De(.3,t.y1-t.y0,t.z0+5.5,-17.15,(t.y0+t.y1)/2,(t.z0-5.5)/2),De(.3,t.y1-t.y0,15.5-t.z1,-17.15,(t.y0+t.y1)/2,(t.z1+15.5)/2),r=[];let B=(pt,mt,Tt)=>{let _e=new Fe(pt,new Zt({color:16777215,emissive:$t[Le].tone}));_e.position.set(mt,Tt,5),i.add(_e),r.push(_e)};for(let pt of[-9.5,9.5])if(Le==="panels"){X(i,7,.22,2.2,2764852,pt,8.5,5,{metal:.6,rough:.4}),B(new ln(6.7,.06,1.9),pt,8.37);for(let mt of[-3,3])rt(i,.02,1,2106923,pt+mt,9,5,6).rotation.x=0}else if(rt(i,.03,1.4,2106923,pt,8.8,5,8).rotation.x=0,Le==="globes")rt(i,.3,.3,12159546,pt,8.15,5,20,{metal:.9,rough:.3}).rotation.x=0,B(new Un(.75,28,18),pt,7.4);else{let mt=new Fe(new Pr(1.3,.9,32,1,!0),sn(3103317,{rough:.4,metal:.3,side:pn}));mt.position.set(pt,7.9,5),i.add(mt),B(new Un(.3,18,12),pt,7.6)}xl(i),o=$t[Le].bright;for(let pt of a)pt.color.set($t[Le].tone)}let r=[],o=1,a=[],l=(t.y0+t.y1)/2,c=(t.z0+t.z1)/2;for(let te of[t.y0,t.y1])X(e,.55,.32,t.z1-t.z0+.6,15854816,-17,te,c,Gr);for(let te of[t.z0,c,t.z1])X(e,te===c?.2:.5,t.y1-t.y0,te===c?.18:.32,15854816,-17,l,te,Gr);X(e,.18,.16,t.z1-t.z0,15854816,-17,l+1,c,Gr),X(e,1.1,.14,t.z1-t.z0+1,15854816,-16.5,t.y0-.1,c,Gr),rt(e,.42,.7,11884604,-16.4,t.y0+.32,3.1,20,{rough:.9}).rotation.x=0;for(let te=0;te<16;te++){let ge=te*2.4;X(e,.12,1+te%4*.22,.03,te%3?5012803:7051855,-16.4+Math.cos(ge)*.32,t.y0+1.1,3.1+Math.sin(ge)*.32,{rough:.8}).rotation.set(Math.sin(ge)*.55,ge,-Math.cos(ge)*.55)}let h=(te,ge,Le,De,vt,Ct,Nt)=>{let B=new Fe(new qn(te,ge),Le);return B.position.set(De,vt,Ct),B.rotation.y=Nt,e.add(B),B},u=h(80,50,new tn({toneMapped:!1}),-40,6,c,Math.PI/2),d=h(70,22,new tn({map:En("town"),transparent:!0,toneMapped:!1}),-36,4,c,Math.PI/2),p=h(70,22,new tn({map:En("townlights"),transparent:!0,opacity:0,toneMapped:!1}),-35.8,4,c,Math.PI/2),f=h(30,26,new tn({map:En("rain").clone(),transparent:!0,toneMapped:!1,depthWrite:!1}),-21,3,c,Math.PI/2);f.material.map.repeat.set(3,1.4),f.visible=!1;for(let[te,ge,Le,De]of[[36,.12,0,-4.94],[36,.12,0,14.94],[.12,21,16.94,5],[.12,21,-16.94,5]])X(e,te,.6,ge,15722971,Le,It+.3,De,Gr);let x=(te,ge,Le,De,vt=0,Ct=e)=>{let Nt=new Fe(new qn(te,ge),new tn({map:En("shadow"),transparent:!0,depthWrite:!1,opacity:.75}));Nt.rotation.set(-Math.PI/2,0,vt),Nt.position.set(Le,It+.02,De),Ct.add(Nt)};x(13,8,0,.2),x(9,6,-11,-.5,.45),x(9,5,11,-2.4,-.35);let m=(te,ge,Le,De,vt=0)=>{let Ct=new nt;return Ct.position.set(ge,Le,De),Ct.rotation.y=vt,Ct.userData.go=te,e.add(Ct),Ct},g=m("bench",0,0,0);X(g,9.6,.35,4.8,16777215,0,-2.53,.2,Vo),X(g,7,.06,3.6,16777215,0,-2.33,.3,{tex:"rubber",tone:2841202,tile:2,rough:.9,round:.02});for(let te of[-4.3,4.3])for(let ge of[-1.7,2.1])X(g,.45,3.5,.45,16777215,te,-4.45,ge,or);X(g,8.4,.25,.2,16777215,0,-5.2,-1.7,or);for(let te of[-4.3,4.3])X(g,.2,.25,3.6,16777215,te,-5.2,.2,or);rt(g,.28,.6,14837820,-4.1,-2.05,-1.1,22,{rough:.3}).rotation.x=0,X(g,1.3,.12,.8,9148319,4,-2.28,1.7,{metal:.7,rough:.4});for(let te=0;te<9;te++)rt(g,.05,.06,15265264,3.6+te%4*.25,-2.19,1.5+te%3*.2,8,{metal:.9,rough:.3}).rotation.x=.3*te;X(e,7,3.4,.14,16777215,0,5.2,-4.9,{tex:"wood",tone:11041100,tile:5});for(let te=-3.2;te<=3.2;te+=.4)for(let ge=3.8;ge<=6.7;ge+=.4){let Le=rt(e,.035,.02,3811352,te,ge,-4.825,6);Le.castShadow=!1}[[-2.6,14837820],[-1.9,16762941],[-1.2,4168664],[-.5,5012803]].forEach(([te,ge])=>{X(e,.26,.95,.26,ge,te,5.7,-4.65,{rough:.4}),rt(e,.05,1.2,13620954,te,4.7,-4.65,10,{metal:.9,rough:.3}).rotation.x=0});for(let te of[-1,1]){let ge=X(e,.16,1.7,.14,te<0?12724269:11018792,.55+te*.17,5.1,-4.68,{rough:.5});ge.rotation.z=te*.16}let _=new Fe(new Cn(.55,.09,10,30),sn(2106923,{rough:.6}));_.position.set(1.9,5,-4.65),_.castShadow=!0,e.add(_);let w=m("computer",-11,0,-.5,.45);X(w,6.4,.3,3.4,16777215,0,-2.9,0,Vo);for(let te of[-2.9,2.9])X(w,.35,3.2,3,16777215,te,-4.6,0,or);X(w,3.8,2.35,.2,1843493,0,-.9,-.6,{rough:.35});let b=new Fe(new qn(3.5,2.05),new Zt({color:0,emissive:16777215,emissiveMap:En("screen"),emissiveIntensity:.9,roughness:.25}));b.position.set(0,-.9,-.485),w.add(b),X(w,.4,.9,.3,1843493,0,-2.3,-.7,{rough:.4}),X(w,1.5,.08,.9,1843493,0,-2.71,-.7,{rough:.4}),X(w,2.6,.1,.8,14209990,0,-2.7,.8,{rough:.6});for(let te=0;te<4;te++)for(let ge=0;ge<13;ge++)X(w,.15,.05,.13,16052714,-1.14+ge*.19,-2.63,.53+te*.18,{rough:.5,round:.015});X(w,.36,.14,.55,16052714,1.8,-2.68,.8,{rough:.4,round:.06});let v=new nt;v.position.set(-6.9,It,-2.6),v.rotation.y=-.6,e.add(v),X(v,2,.35,2,3493980,0,2.6,0,{rough:.95,round:.15}),X(v,1.8,2,.3,3493980,0,4,-.95,{rough:.95,round:.13}),rt(v,.12,2,9148319,0,1.5,0,14,{metal:.8,rough:.3}).rotation.x=0;for(let te=0;te<5;te++){let ge=X(v,1.2,.14,.2,2106923,Math.cos(te*1.257)*.6,.45,Math.sin(te*1.257)*.6);ge.rotation.y=-te*1.257}let M=m("shelf",11,0,-2.4,-.35);for(let te of[-5.6,-2.2,1.2])X(M,6.4,.25,2.6,16777215,0,te,0,Vo);for(let te of[-3.2,3.2])for(let ge of[-1.15,1.15])X(M,.28,8.4,.28,16777215,te,-2,ge,or);X(M,6.4,.2,.1,16777215,0,2,-1.2,or);let y=m("door",16.95,It,7.5),S=new Fe(new qn(4.6,10.4),new tn({toneMapped:!1}));S.rotation.y=-Math.PI/2,S.position.set(-.01,5.2,0),y.add(S);for(let te of[-2.55,2.55])X(y,.3,10.9,.5,15722971,-.02,5.45,te,Gr);X(y,.3,.5,5.6,15722971,-.02,10.75,0,Gr);let R=new nt;R.name="keep",R.position.set(-.1,0,-2.3),y.add(R),X(R,.16,10.4,4.6,16777215,0,5.2,2.3,{tex:"wood",tone:9060140,tile:6,rough:.5});for(let te of[2.1,4.1])X(R,.22,1.5,3.4,16777215,0,te,2.3,{tex:"wood",tone:7943460,tile:6,rough:.5});let A=X(R,.22,3,3,10470604,0,7.8,2.3,{rough:.25,emissive:10470604,emissiveIntensity:.4});rt(R,.18,.3,14263600,-.2,4.9,4.1,18,{metal:.9,rough:.25}).rotation.set(0,0,Math.PI/2);let D=m("counter",9,0,11.6);X(D,1.7,3.6,4.6,16777215,0,It+1.8,0,{tex:"wood",tone:8016438,tile:5,rough:.65});for(let te of[-1.5,0,1.5])X(D,.08,2.6,1.2,16777215,.86,It+1.9,te,{tex:"wood",tone:9265731,tile:4,rough:.6});X(D,2,.18,5,16777215,0,It+3.7,0,Vo),X(D,1.3,.05,2.4,16777215,0,It+3.81,1.15,{tex:"rubber",tone:3095360,tile:2,rough:.9,round:.02}),X(D,.7,.3,.9,2764595,-.35,It+3.92,-1.7,{rough:.4});{let te=X(D,.08,.75,1,1843493,-.15,It+4.4,-1.7,{rough:.3});te.rotation.z=-.35}rt(D,.2,.06,2303787,.4,It+3.82,-.65,24).rotation.x=0;{let te=new Fe(new Un(.19,24,12,0,7,0,1.6),sn(14266442,{metal:.9,rough:.25}));te.position.set(.4,It+3.87,-.65),te.castShadow=!0,D.add(te)}rt(D,.035,.06,14266442,.4,It+4.09,-.65,10,{metal:.9,rough:.25}).rotation.x=0,x(4.4,7.4,9,11.6),X(e,3.4,.08,4.6,4604474,14.6,It+.04,7.5,{rough:1});let U=(te,ge,Le=3.4,De=4.65)=>{X(e,Le+.24,De+.24,.1,2106923,ge,3,14.94);let vt=h(Le,De,new Zt({map:En(te),roughness:.9}),ge,3,14.87,Math.PI);vt.receiveShadow=!0};U("poster1",-6.5),U("poster2",-1.4);for(let te=0;te<12;te++)X(e,.28,2.6,.5,15657178,4+te*.36,It+1.7,14.6,{rough:.4,round:.1});for(let[te,ge,Le,De]of[[-14.6,.9,13.2,1.8],[-14.4,2.45,13.3,1.3],[-12.4,.7,13.5,1.4]])X(e,De*1.1,De,De,16777215,te,It+ge,Le,{tex:"card",tile:2,rough:.95,round:.03}),X(e,.3,De+.01,De+.01,14203274,te,It+ge,Le,{round:.03});let P=new nt;P.position.set(6.2,5.9,-4.9),e.add(P),rt(P,1.25,.24,2106923,0,0,0,48,{rough:.35});let H=new Fe(new Cr(1.1,48),new Zt({map:En("clock"),roughness:.6}));H.position.z=.125,P.add(H);let q=(te,ge,Le,De)=>{let vt=new nt;return vt.name="keep",vt.position.z=De,X(vt,ge,te,.02,Le,0,te/2-.1,0),P.add(vt),vt},L=q(.68,.09,2106923,.15),I=q(.98,.06,2106923,.18);rt(P,.07,.05,14837820,0,0,.2,14);let F=(te,ge,Le,De,vt,Ct=0,Nt=0,B=.06)=>{let pt=new Fe(new qn(.8,.8),new Zt({map:En("note"),roughness:.9,side:pn}));return pt.position.set(Le,De,vt),pt.rotation.set(Ct,Nt,B),pt.userData.go=`note:${te}`,pt.receiveShadow=!0,ge.add(pt),pt},V=[F("toolwall",e,2.85,6.2,-4.8),F("window",e,-16.9,.5,11.2,0,Math.PI/2),F("poster",e,-8.55,1.3,14.85,0,Math.PI,-.1),F("door",e,16.96,It+6.5,4.1,0,-Math.PI/2)];F("monitor",w,1.62,.1,-.47),F("desk",w,3.1,-4.3,.6,0,Math.PI/2,-.08),F("bench",g,-4.2,-2.33,1.4,-Math.PI/2,0,.3),F("shelf",M,-2.3,.72,1.32);let $=m("bench2",-1.2,0,12.8,Math.PI);X($,6.4,.3,3.2,16777215,0,-2.6,0,Vo);for(let te of[-2.9,2.9])for(let ge of[-1.3,1.3])X($,.35,3.45,.35,16777215,te,-4.47,ge,or);X($,5.6,.2,2.6,16777215,0,-5.1,0,or),X($,4.6,.05,2.5,16777215,0,-2.43,0,{tex:"rubber",tone:5917242,tile:2,rough:.9,round:.02}),x(8.6,5,0,0,0,$);let ae=m("window",-15.3,0,6);X(ae,3,2.9,9.4,16777215,0,It+1.45,0,{tex:"wood",tone:3093559,tile:5,rough:.6}),X(ae,3.3,.16,9.7,16777215,0,It+2.98,0,Vo);for(let te of[-2.4,2.4])rt(ae,1.45,.12,1843493,0,It+3.1,te,40,{rough:.35,metal:.4}).rotation.x=0;x(5.4,11,.3,0,0,ae),$.visible=ae.visible=!1;let Y=[1,2,3,4].map(te=>{let ge=new nt;ge.position.set(7.4+te*1.85,5.7,-4.95),e.add(ge),ge.name="keep",X(ge,1.55,1.95,.09,te===4?13212206:2762017,0,0,0,{rough:.4,metal:te===4?.7:0});let Le=new Fe(new qn(1.35,1.75),new Zt({map:En("award",te),roughness:.8}));return Le.position.z=.055,ge.add(Le),ge.visible=!1,ge});for(let te of[g,w,M,y,R,D,$,ae,...Y,e])xl(te);let de=new ki(16774886,8020552,.9);n.add(de);let G=new gi(16777215,4);G.castShadow=!0,Object.assign(G.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:90}),G.shadow.normalBias=.05,G.shadow.bias=-4e-4,n.add(G,G.target),G.target.position.set(-5,-3,5);let se=new Ha(16769716,1,40,.72,.55,1.6);se.position.set(2.2,8,8.5),se.target.position.set(0,-.8,0),se.castShadow=!0,se.shadow.normalBias=.03,se.shadow.bias=-5e-4,Object.assign(se.shadow.camera,{near:2,far:24}),n.add(se,se.target);for(let te of[-9.5,9.5]){let ge=new ts(16769200,1,34,1.7);ge.position.set(te,6.4,5),n.add(ge),a.push(ge)}let ne=new ts(7321318,5,11,1.6);ne.position.set(-10,-.6,1.6),n.add(ne);let ue=.4,he=9,xe=1,Ye=1,ye=!1,We=new Ue,Xe=new Ue;function Ge(){let te=Math.max(1,Bf.findIndex(([C])=>C>=he)),[ge,Le,De,vt,Ct]=Bf[te-1],[Nt,B,pt,mt,Tt]=Bf[te],_e=Math.min(1,Math.max(0,(he-ge)/(Nt-ge))),Bt=(C,T)=>C+(T-C)*_e,Be=Bt(Ct,Tt)*(ye?.72:1);u.material.color.copy(We.set(Le)).lerp(Xe.set(B),_e),ye&&u.material.color.lerp(Xe.set(7898252).multiplyScalar(Be),.85),u.material.color.multiplyScalar(Ye),S.material.color.copy(u.material.color),f.material.color.setScalar((.25+Be*.75)*Ye),d.material.color.setScalar((.25+Be*.75)*Ye),p.material.opacity=Math.max(0,1-Be*2.2),G.color.copy(We.set(De)).lerp(Xe.set(pt),_e),G.intensity=Bt(vt,mt)*ue*(ye?.06:1);let et=(he-13.5)/6;G.position.copy(G.target.position).add(new k(-34,Math.max(6,25-Math.abs(et)*17),-et*16)),de.intensity=(.12+Be*.75+xe*.3*o)*ue,n.environmentIntensity=(.05+Be*.2+xe*.12)*ue,se.intensity=175*xe*ue,A.material.emissiveIntensity=.45*Be*ue,b.material.emissiveIntensity=.36;for(let C of a)C.intensity=48*xe*o*ue;for(let C of r)C.material.emissiveIntensity=.05+1.5*xe;ne.intensity=(7+9*(1-xe))*ue}let Ft="";function kt(te){let ge=[te.paint,te.floor,te.lamps,...te.owned].join();return ge===Ft?!1:(Ft=ge,s(te),$.visible=te.owned.includes("bench2"),ae.visible=te.owned.includes("window"),Ge(),!0)}return kt({paint:"teal",floor:"boards",lamps:"shades",owned:[]}),{bench:g,desk:w,shelf:M,door:y,bench2:$,plinth:ae,dress:kt,get targets(){return[w,g,M,y,D,...V,...[$,ae].filter(te=>te.visible)]},counter:D,monitor:b,setRank(te){Y.forEach((ge,Le)=>{ge.visible=Le<te})},swing(te,ge){let De=(te?1.75:0)-R.rotation.y;return Math.abs(De)<.002?!1:(R.rotation.y+=De*(1-Math.exp(-ge*6)),!0)},setRain(te){ye=f.visible=te,Ge()},fall(te){ye&&(f.material.map.offset.y+=te)},setClock(te,ge=te){he=te,L.rotation.z=-(ge/12)*Math.PI*2,I.rotation.z=-ge*Math.PI*2,Ge()},setOutside(te){Ye=te,Ge()},setLamps(te){xe=te,Ge()},setShadows(te){for(let ge of[G,se])ge.shadow.mapSize.set(te,te),ge.shadow.map?.dispose(),ge.shadow.map=null}}}var mn=(n,e,t)=>new k(n,e,t),xu=(n,e,t)=>n+(e-n)*t,yu=[{at:mn(-.185,0,-.3),long:[.275,.175,.13],thick:[.053,.046,.043,.034],turn:.09},{at:mn(-.063,.012,-.33),long:[.305,.2,.14],thick:[.055,.047,.044,.035],turn:.02},{at:mn(.06,.004,-.315),long:[.285,.185,.135],thick:[.052,.045,.042,.033],turn:-.05},{at:mn(.17,-.014,-.265),long:[.22,.135,.115],thick:[.046,.039,.036,.029],turn:-.14},{at:mn(-.15,-.045,.06),long:[.2,.18,.14],thick:[.074,.057,.052,.037],turn:.72}],_u=[{parent:-1,at:mn(0,0,0),turn:0}];for(let n of yu)n.long.forEach((e,t)=>_u.push({parent:t?_u.length-1:0,at:t?mn(0,0,-n.long[t-1]):n.at,turn:t?0:n.turn}));function Qg(){let n=_u.map(()=>new wo);return _u.forEach(({parent:e,at:t,turn:i},s)=>{n[s].position.copy(t),n[s].rotation.set(0,i,0,"YXZ"),e>=0&&n[e].add(n[s])}),n[0].updateMatrixWorld(!0),n}function JS(){let n=Qg(),e=[],t=[],i=(s,r,o,a,l)=>[s.x,s.y,s.z,r.x,r.y,r.z,o,a,l];yu.forEach((s,r)=>{let o=[0,1,2].map(l=>n[1+r*3+l].getWorldPosition(mn())),a=n[3+r*3].localToWorld(mn(0,0,-s.long[2]+s.thick[3]));t.push([...o,a].slice(0,3).map((l,c)=>i(l,[...o,a][c+1],s.thick[c],s.thick[c+1],1+r*3+c))),r<4&&e.push(i(mn(s.at.x*.55,0,.24),mn(s.at.x,s.at.y-.012,s.at.z),.088,s.thick[0]+.014,0))}),e.push(i(mn(-.05,-.05,.22),mn(-.15,-.05,.05),.1,.09,0),i(mn(.1,-.05,.2),mn(.15,-.045,-.12),.085,.07,0));for(let s of[-1,1])e.push(i(mn(s*.052,.005,.24),mn(s*.055,.005,.5),.086,.09,0),i(mn(s*.055,.005,.5),mn(s*.085,.005,1.5),.09,.155,0));return{palm:e,chains:t}}var zf=(n,e,t)=>{let i=Math.max(t-Math.abs(n-e),0)/t;return Math.min(n,e)-i*i*t/4};function Hf(n,e,t,i){let s=n[3]-n[0],r=n[4]-n[1],o=n[5]-n[2],a=e-n[0],l=t-n[1],c=i-n[2],h=Math.min(1,Math.max(0,(a*s+l*r+c*o)/(s*s+r*r+o*o)));return Math.hypot(a-s*h,l-r*h,c-o*h)-xu(n[6],n[7],h)}function QS(n,e,t,i){let s=[0,1,2].map(h=>Math.ceil((t[h]-e[h])/i)+1),r=(h,u,d)=>h+s[0]*(u+s[1]*d),o=new Float32Array(s[0]*s[1]*s[2]);for(let h=0;h<s[2];h++)for(let u=0;u<s[1];u++)for(let d=0;d<s[0];d++)o[r(d,u,h)]=n(e[0]+d*i,e[1]+u*i,e[2]+h*i);let a=new Int32Array(o.length).fill(-1),l=[],c=[];for(let h=0;h<s[2]-1;h++)for(let u=0;u<s[1]-1;u++)for(let d=0;d<s[0]-1;d++){let p=0,f=0,x=0,m=0;for(let g=0;g<3;g++)for(let _=0;_<2;_++)for(let w=0;w<2;w++){let b=[0,0,0];b[(g+1)%3]=_,b[(g+2)%3]=w;let v=[...b];v[g]=1;let M=o[r(d+b[0],u+b[1],h+b[2])],y=o[r(d+v[0],u+v[1],h+v[2])];M<0!=y<0&&(b[g]=M/(M-y),p+=b[0],f+=b[1],x+=b[2],m++)}m&&(a[r(d,u,h)]=l.length,l.push([e[0]+(d+p/m)*i,e[1]+(u+f/m)*i,e[2]+(h+x/m)*i]))}for(let h=1;h<s[2]-1;h++)for(let u=1;u<s[1]-1;u++)for(let d=1;d<s[0]-1;d++){let p=o[r(d,u,h)]<0,f=(x,m,g,_,w)=>{p!==x<0&&(p?c.push(m,g,_,m,_,w):c.push(m,_,g,m,w,_))};f(o[r(d+1,u,h)],a[r(d,u-1,h-1)],a[r(d,u,h-1)],a[r(d,u,h)],a[r(d,u-1,h)]),f(o[r(d,u+1,h)],a[r(d-1,u,h-1)],a[r(d-1,u,h)],a[r(d,u,h)],a[r(d,u,h-1)]),f(o[r(d,u,h+1)],a[r(d-1,u-1,h)],a[r(d,u-1,h)],a[r(d,u,h)],a[r(d-1,u,h)])}return{points:l,faces:c}}function ew(n=.02){let{palm:e,chains:t}=JS(),i=(m,g,_)=>{let w=9;for(let b of e)w=zf(w,Hf(b,m,g,_),.09);return w},s=(m,g,_,w)=>{let b=9;for(let v of m)b=zf(b,Hf(v,g,_,w),.02);return b},r=(m,g,_)=>{let w=i(m,g,_),b=w;if(_<.35)for(let[v,M]of t.entries())b=Math.min(b,zf(w,s(M,m,g,_),v===4?.08:.045));return b},{points:o,faces:a}=QS(r,[-.64,-.24,-1.06],[.32,.2,1.42],n),l=o.length,c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*3),d=new Uint16Array(l*4),p=new Float32Array(l*4),f=.004;o.forEach(([m,g,_],w)=>{let b=mn(r(m+f,g,_)-r(m-f,g,_),r(m,g+f,_)-r(m,g-f,_),r(m,g,_+f)-r(m,g,_-f)).normalize();c.set([m,g,_],w*3),h.set([b.x,b.y,b.z],w*3);let v=Math.max(0,i(m,g,_)),M=0,y=9;t.forEach((q,L)=>{let I=s(q,m,g,_);I<y&&(y=I,M=L)});let S=[1/(v+.012)**3,...t[M].map(q=>1/(Math.max(0,Hf(q,m,g,_))+.012)**3)];_>.2&&S.fill(0,1);let R=S.reduce((q,L)=>q+L,0);d.set([0,1+M*3,2+M*3,3+M*3],w*4),p.set(S.map(q=>q/R),w*4);let A=Math.min(1,Math.max(0,r(m+b.x*.045,g+b.y*.045,_+b.z*.045)/.045)),D=0;t[M].forEach((q,L)=>{let I=Math.exp(-(((m-q[0])**2+(_-q[2])**2)/.0016));D=Math.max(D,I*(g>0?.8:.25)*(L?1:.8))});let[,,,U,,P]=t[M][2];D=Math.max(D,Math.exp(-(((m-U)**2+(_-P)**2)/.004))*.9);let H=xu(.42,1,A);u.set([H,H*xu(1,.84,D),H*xu(1,.8,D)],w*3)});let x=new jt;return x.setAttribute("position",new cn(c,3)),x.setAttribute("normal",new cn(h,3)),x.setAttribute("color",new cn(u,3)),x.setAttribute("skinIndex",new cn(d,4)),x.setAttribute("skinWeight",new cn(p,4)),x.setIndex(a),x}var gu={relaxed:{fingers:[[.18,.32,.2],[.26,.38,.24],[.34,.44,.28],[.42,.5,.3]],thumb:[.12,.05,.25]},open:{fingers:[[-.06,.12,.08],[-.02,.12,.08],[.02,.14,.08],[.06,.18,.1]],thumb:[-.1,-.2,.05]},grab:{fingers:[[.62,.75,.4],[.68,.8,.42],[.74,.85,.45],[.8,.9,.5]],thumb:[.55,.3,.45]},grip:{fingers:[[.85,1.15,.55],[1.12,1.35,.75],[1.2,1.42,.8],[1.28,1.45,.85]],thumb:[.62,.5,.6]},pinch:{fingers:[[.6,.82,.35],[.66,.9,.42],[1.05,1.25,.7],[1.15,1.35,.8]],thumb:[.42,.42,.3]},hold:{fingers:[[.34,.5,.3],[.38,.55,.32],[.42,.58,.34],[.48,.6,.36]],thumb:[.2,-.12,.3]}},Jg=null;function ex(n,e,t){Jg??=ew();let i=Qg(),s=new Aa(Jg,n);s.frustumCulled=!1,s.add(i[0]),s.bind(new Ra(i)),yu.forEach((c,h)=>{let u=new Fe(new Un(1,14,10),e),d=c.thick[3];u.scale.set(d*.72,d*.24,d*1.05),u.position.set(0,d*.93,-c.long[2]+d*.95),u.rotation.x=-.16,i[3+h*3].add(u)});let r=new nt;r.add(s),t&&(r.scale.x=-1);let o=gu.relaxed.fingers.flat().concat(gu.relaxed.thumb),a=[...o],l=()=>{for(let c=0;c<4;c++)for(let h=0;h<3;h++)i[1+c*3+h].rotation.x=-o[c*3+h];i[13].rotation.set(-o[12]*.7,yu[4].turn-o[13],0,"YXZ"),i[14].rotation.set(-o[12]*.5,-o[14]*.45,0,"YXZ"),i[15].rotation.set(-o[14]*.5,-o[14]*.55,0,"YXZ")};return l(),{group:r,mesh:s,pose(c){a=gu[c].fingers.flat().concat(gu[c].thumb)},update(c,h=0){let u=1-Math.exp(-c*13);for(let d=0;d<o.length;d++)o[d]+=(a[d]+h*(d%3?.03:.015)-o[d])*u;l()}}}var nx=50,tx=Math.tan(nx*Math.PI/360),Vr={x:1.12,y:-.98,z:-3.15},$o=(n,e,t)=>new k(n,e,t);function ix({box:n,disc:e,drawItem:t,still:i,reflections:s}){let r=new si;r.environment=s,r.environmentIntensity=.1;let o=new Qt(nx,1,.1,20);r.add(new ki(16774109,9075304,.6));let a=new gi(16773332,.95);a.position.set(-2.5,5,2.5),r.add(a);let l=new Zt({vertexColors:!0,roughness:.62}),c=new Zt({roughness:.32}),h=new Zt({roughness:.95,side:pn});function u(L){let I=L?.62:.36,F=110,V=4.6,$=40,ae=[],Y=[];for(let G=0;G<=F;G++)for(let se=0;se<=$;se++){let ne=G/F,ue=I+ne*(V-I),he=ue-I,xe=se/$*Math.PI*2,Ye=Math.exp(-((he/(L?.13:.08))**2))*(L?.06:.022)+(G?0:-.03),ye=Math.sin(ue*21+Math.sin(xe*2+ue*3)*1.6)*.011*Math.min(1,he*5)+Math.sin(xe*3+ue*8)*.008,We=.185+Math.min(1.3,ue-.36)*.09+Ye+ye;if(ae.push(Math.cos(xe)*We*1.22,Math.sin(xe)*We+.005,ue),G<F&&se<$){let Xe=G*($+1)+se;Y.push(Xe,Xe+1,Xe+$+1,Xe+1,Xe+$+2,Xe+$+1)}}let de=new jt;return de.setAttribute("position",new ht(ae,3)),de.setIndex(Y),de.computeVertexNormals(),de}let d=[];function p(L){let I=ex(l,c,L<0),F=new nt;F.add(I.group);let V=new Fe(u(!0),h);return I.group.add(V),d.push(V),F.position.set(L*Vr.x,-2.4,Vr.z),F.rotation.set(.42,L*.24,L*.36),r.add(F),{arm:F,hand:I,side:L,turn:F.rotation.clone(),act:null}}let f=p(1),x=p(-1),m="";function g({skin:L,sleeve:I,short:F}){let V=`${L} ${I} ${F}`;if(V!==m){if(!m.endsWith(` ${F}`))for(let $ of d)$.geometry.dispose(),$.geometry=u(F);m=V,l.color.set(L),c.color.set(L).lerp(new Ue(15978432),.5),h.color.set(I)}}g({skin:13208931,sleeve:12079919,short:!0});let _={driver(L){let I=e(L,.085,.52,16762941,-.02,-.175,-.33,8,{rough:.4});I.name="spins",e(L,.055,.1,2764595,-.02,-.175,-.62,14,{rough:.5});let F=e(L,.028,.75,14015970,-.02,-.175,-1,6,{metal:.8,rough:.3});return F.name="spins",["grip",-.02,-.175,-1.4]},can(L){let I=(F,V,$,ae,Y)=>e(L,F,V,$,ae,-.185,-.34,24,Y).rotation.set(0,0,Math.PI/2);return I(.125,.72,4168664,.02,{rough:.3,metal:.3}),I(.127,.16,16052714,.08,{rough:.5}),I(.09,.1,15328472,-.39),e(L,.018,.5,14837820,-.4,-.185,-.64,8),["grip",-.4,-.185,-.9,-1.15]},plug(L){n(L,.2,.13,.22,2304044,-.13,-.2,-.66,{rough:.45,round:.02}),n(L,.17,.1,.1,15328472,-.13,-.2,-.8,{rough:.4,round:.01});for(let I=0;I<4;I++)e(L,.017,1.1,[14201132,1777700,11740702,1777700][I],-.19+I*.04,-.2,-.02,8,{rough:.7});return["pinch",-.13,-.2,-.86]},paste(L){return e(L,.06,.5,16053488,-.13,-.19,-.6,18,{rough:.35}),e(L,.062,.14,4168664,-.13,-.19,-.55,18,{rough:.5}),e(L,.02,.18,9148319,-.13,-.19,-.92,10),["pinch",-.13,-.19,-1.02]},bottle(L){let I=(V,$,ae,Y)=>e(L,V,$,ae,Y,-.185,-.34,22,{rough:.35}).rotation.set(0,0,Math.PI/2);I(.125,.62,16054007,.04),I(.05,.14,14837820,-.33);let F=e(L,.028,.42,14837820,-.52,-.185,-.46,10);return F.rotation.set(0,0,Math.PI/2),F.rotateX(.7),["grip",-.66,-.185,-.6,-1.15]},item(L,I){let F=new nt;t(F,I);let V=new Rn().setFromObject(F),$=V.getSize($o(0,0,0)),ae=1/Math.max($.x,$.y,$.z);F.scale.setScalar(ae),F.position.copy(V.getCenter($o(0,0,0)).multiplyScalar(-ae));let Y=new nt;return Y.position.set(-.08,.1+$.y*ae/2,-.62),Y.rotation.set(-.35,.3,0),Y.add(F),L.add(Y),["hold",-.08,.1+$.y*ae/2,-.62]}},w=0,b=new nt,v=$o(0,0,-.75),M=null,y="relaxed",S=1;f.arm.add(b);function R(L,I){let F=`${L}:${I||""}`;if(F===M)return;M=F,b.traverse(G=>{G.geometry?.userData.shared||G.geometry?.dispose(),G.material?.userData.shared||G.material?.dispose()}),b.removeFromParent(),b=new nt,f.arm.add(b);let[V,$,ae,Y,de=0]=L==="none"?["relaxed",0,0,-.75]:_[L](b,I);y=V,v=$o($,ae,Y),w=de,S=0,f.hand.pose(y)}R("none");let A={x:0,y:0},D=$o(-.1,-.12,-.78),U={turn:{who:f,time:.14,push:0},push:{who:f,time:.42,push:.34},twist:{who:f,time:.42,push:.22,twist:.5},spray:{who:f,time:.4,push:.05,shake:.05},grab:{who:x,time:.62,push:.12,pull:.5},press:{who:x,time:.34,push:.2}},P=$o(0,0,0);function H(L,I="press"){let F=U[I],{who:V}=F;V.act?.kind===I&&I==="turn"?(V.act.at=L,V.act.t=0):V.act={...F,kind:I,at:L,t:0}}function q(L,I,F){let V=(L===f?v.clone():D.clone().setX(-D.x)).applyEuler(L.arm.rotation),$=-(Vr.z+V.z);P.set(I.at.x*tx*F*$-V.x,I.at.y*tx*$-V.y,Vr.z)}return{scene:r,camera:o,setTool:R,setLook:g,reach:H,follow(L){A=L},update(L,{walking:I,stride:F,turning:V,low:$}){let{aspect:ae}=o,Y=Math.min($?1.32:Vr.x,ae*.95),de=$?-1.34:Vr.y,G=i?0:I,se=performance.now()/1e3;S=Math.min(1,S+L*4.5);for(let ne of[f,x]){let{side:ue,arm:he,hand:xe,turn:Ye}=ne,{act:ye}=ne,We=0,Xe=9;if(ye){ye.t+=L;let Ge=ye.t/ye.time;Xe=20,q(ne,ye,ae);let Ft=Math.max(0,Math.sin(Math.min(1,Ge)*Math.PI));P.z-=ye.push*Ft,ye.pull&&(xe.pose(Ge<.38?"open":"grab"),Ge>.5&&(P.z+=ye.pull*(Ge-.5)*2,P.y-=(Ge-.5)*.5)),ye.kind==="press"&&xe.pose("open"),ye.twist&&!i&&(We=Math.sin(Ge*Math.PI*3)*ye.twist*Ft),ye.shake&&!i&&(P.x+=Math.sin(ye.t*60)*ye.shake,P.y+=Math.cos(ye.t*47)*ye.shake),Ge>=1&&(ne.act=null,xe.pose(ne===f?y:"relaxed"))}else{let Ge=Math.sin(F)*ue,Ft=i?0:Math.sin(se*1.3+ue)*.008;P.set(ue*Y+A.x*.12+Math.sin(F)*.04*G,de+A.y*.08+Math.abs(Math.sin(F+(ue<0?Math.PI/2:0)))*.07*G+Ft,Vr.z+Ge*.16*G),ue>0&&(P.y-=Math.sin(S*Math.PI)*.55)}V&&ue>0&&!i&&(We=Math.sin(se*13)*.22),he.position.lerp(P,1-Math.exp(-L*Xe)),he.rotation.z+=(Ye.z+We+(ue>0?w:0)-he.rotation.z)*(1-Math.exp(-L*16)),xe.update(L,i?0:Math.sin(se*.9+ue*2))}if(V&&!i)for(let ne of b.children)ne.name==="spins"&&(ne.rotation.y+=L*14)}}}var ks=(n,e)=>n[Math.floor(e*n.length)%n.length];function tw(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822519)+3266489917>>>0,((e^e>>>13)>>>0)/2**32)}var $r=[15780006,14724226,13208931,10841157,8211504,5583647],nw=[1840916,3022872,5913122,9198126,13081173,9408397,10238754],Gf=[4157327,11884092,5208658,13673020,8018572,13223094,3095365,11026262,6131594],iw=[2831424,3951196,4866616,2369322,6972504],sw={"Mrs Okafor":[4,3022872,8011642,"scarf","plain",!0],"Big Dave":[0,10238754,11022127,"short","hood",!1,1.2],"Professor Lindqvist":[0,9408397,4872764,"bun","jacket",!0],Pixelpanda:[1,14184360,2895670,"long","hood",!1],"Mr Tan":[1,1840916,13223094,"thin","plain",!0],"Aunt Marisol":[2,3022872,13656124,"curly","plain",!1],Vesper:[0,1118227,1907234,"long","jacket",!1,.88],"Coach Bruno":[3,1840916,3111498,"beanie","short",!1,1.15],"R.":[0,14276560,5982778,"thin","jacket",!0,1]},ar=[[16.9,7.5],[14,7.6],[12.3,9],[11.75,11]].map(([n,e])=>new k(n,It,e)),rw=new k(9,-.94,12.75),ow=.5;function aw(n){let e=n==="R.",t=tw(n),i=sw[n],[s,r,o,a]=[i?$r[i[0]]:ks($r,t()),i?.[1]??ks(nw,t()),i?.[2]??ks(Gf,t()),ks(iw,t())],l=i?.[4]??ks(["jacket","hood","short","plain"],t()),c=e?4141865:ks([3093562,4930092,3885631,5722186],t()),h=l==="jacket"?c:o,u=new nt,d=(A,D,U,P,H,q,L,I={})=>{let F=new Fe(new ka(D,U,8,20),sn(P,{rough:.85,...I}));return F.position.set(H,q,L),F.castShadow=F.receiveShadow=!0,A.add(F),F},p=(A,D,U,P,H,q,L=1,I=1,F=1,V={})=>{let $=new Fe(new Un(D,24,18),sn(U,{rough:.75,...V}));return $.position.set(P,H,q),$.scale.set(L,I,F),$.castShadow=!0,A.add($),$},f=(A,D,U,P)=>{let H=new nt;return H.position.set(D,U,P),A.add(H),H},x=e?.95:.93+t()*.12,m=i?.[6]??.9+t()*.25;u.scale.setScalar(x);let g=[-1,1].map(A=>{let D=f(u,A*.42*m,4.1,0);d(D,.4,1.3,a,0,-.95,0);let U=f(D,0,-1.95,0);return d(U,.33,1.3,a,0,-.85,0),X(U,.62,.42,1.15,t()<.5?2762018:14999766,0,-1.93,.2,{rough:.7,round:.18}),{hip:D,knee:U}}),_=f(u,0,4.1,0);if(d(_,.86,1.35,o,0,1.4,0).scale.set(m,1,.68),d(_,.8,.2,a,0,.2,0).scale.set(m*.98,.7,.7),l==="jacket"){let A=new Fe(new es(.9,.96,2.35,30,1,!0,.34,Math.PI*2-.68),sn(c,{rough:.95,side:pn}));A.scale.set(m*1.03,1,.75),A.position.y=1.3,A.castShadow=!0,_.add(A),d(_,.5,.9,c,0,2.42,-.12).rotation.z=Math.PI/2}else l==="hood"&&(d(_,.45,.35,o,0,2.45,-.38).rotation.z=Math.PI/2);let w=[-1,1].map(A=>{let D=f(_,A*.98*m,2.35,0);d(D,.27,.95,h,0,-.55,0);let U=f(D,0,-1.25,0);return d(U,.21,.85,l==="short"?s:h,0,-.5,0),p(U,.25,s,0,-1.2,.03,.85,1.15,.7),{shoulder:D,elbow:U}}),b=f(_,0,2.95,0);rt(b,.27,.6,s,0,0,.02,18,{rough:.75}).rotation.x=0;let v=f(b,0,.95,.06);p(v,.72,s,0,0,0,.94,1.12,.98),p(v,.42,s,0,-.45,.2,1.05,.8,1);for(let A of[-1,1])p(v,.16,s,A*.68,-.05,0,.5,1.1,.9),p(v,.115,16184300,A*.25,.06,.63,1,.9,.5,{rough:.3}),p(v,.07,2103055,A*.245,.055,.69,1,1,.5,{rough:.15});p(v,.13,s,0,-.14,.74,.85,1.1,1);let M=[-1,1].map(A=>X(v,.26,.055,.07,r,A*.26,.27,.665,{round:.02})),y=new Fe(new Cn(.17,.028,6,16,Math.PI*.8),sn(8139820,{rough:.6}));y.position.set(0,-.36,.67),y.rotation.z=Math.PI*1.1,v.add(y);let S=(A,D=1.75,U=.78)=>{let P=new Fe(new Un(U,26,16,0,Math.PI*2,0,D),sn(r,{rough:.95,side:pn}));P.scale.set(.97,1.12,1.02),P.rotation.x=A,P.castShadow=!0,v.add(P)},R=i?.[3]??ks(["short","bun","long","curly","beanie","short","scarf"],t());if(R==="short"&&(S(-.82),p(v,.4,r,.12,.74,.2,1.3,.5,.95)),R==="bun"&&(S(-.8),p(v,.34,r,0,.82,-.42)),R==="long"&&(S(-.82),d(v,.6,.95,r,0,-.45,-.32,{rough:.95}).scale.set(1.18,1,.62)),R==="curly")for(let A=0;A<26;A++){let D=A*2.4,U=.95-A/26*1.15,P=Math.sqrt(Math.max(.05,1-(U/1.02)**2))*.74,H=Math.sin(D)*P-.12;(H<.42||U>.5)&&p(v,.27,r,Math.cos(D)*P,U,H)}if(R==="beanie"){let A=ks(Gf,t()),D=new Fe(new Un(.82,26,14,0,7,0,1.5),sn(A,{rough:1,side:pn}));D.scale.y=1.15,D.rotation.x=-.5,D.position.y=.05,v.add(D)}if(R==="scarf"){let A=ks(Gf,t()),D=new Fe(new Un(.83,28,20,0,Math.PI*2,0,2.2),sn(A,{rough:.95,side:pn}));D.scale.set(1,1.12,1.02),D.rotation.x=-1.12,v.add(D),d(v,.52,.2,A,0,-.95,-.08,{rough:.95}).scale.set(1.15,1,.9)}if(R==="thin"){S(-1.12,1.6);for(let A of[-1,1])p(v,.2,r,A*.62,-.1,-.12,.5,1.4,1.2);p(v,.3,r,0,-.27,.62,1.05,.3,.5)}if(i?i[5]:t()<.3){for(let A of[-1,1]){let D=new Fe(new Cn(.19,.022,8,24),sn(2303786,{rough:.3,metal:.4}));D.position.set(A*.25,.05,.75),v.add(D),X(v,.02,.03,.7,2303786,A*.52,.09,.42).rotation.y=A*.28}X(v,.14,.025,.02,2303786,0,.07,.77)}return{g:u,legs:g,arms:w,body:_,head:v,mouth:y,brows:M}}function sx(n,{still:e,onDoor:t,onMove:i}){let s=new nt;s.userData.go="counter",n.add(s);let r=null,o=[],a=null,l=v=>{v.removeFromParent(),v.traverse(M=>{M.geometry?.userData.shared||M.geometry?.dispose(),M.material?.userData.shared||M.material?.dispose()})},c=v=>{let M=cs("shelf",v);return M.scale.setScalar(ow),M},h=v=>{a=c(v),a.position.copy(rw),a.rotation.y=-Math.PI/2,s.add(a),i()},u=()=>{a&&(l(a),a=null,i())},d=(v,M)=>{v.load=c(M),v.load.position.set(0,1.35,1.35),v.body.add(v.load)};function p(v,M=!1){if(M){for(let y of[r,...o])y&&l(y.g);o.length=0,r=null,u()}r?.key!==v?.key&&(r&&(r.takes&&a&&(u(),r.load||d(r,r.box)),r.wait=r.takes||r.mood?.9:.2,o.push(r),r=null,u()),v&&(r=Object.assign(aw(v.name),{key:v.key,box:v.box,far:0,wait:o.length?2.4:.35,bringing:v.bringing,takes:!v.bringing,mood:"",t:0,talk:0,phase:0,in:!0}),r.g.visible=!1,s.add(r.g),v.bringing?d(r,v.box):h(v.box)))}let f=ar.slice(1).map((v,M)=>v.distanceTo(ar[M])),x=f.reduce((v,M)=>v+M,0);function m(v,M,y=!1){let S=Math.max(0,Math.min(v.far,x)),R=0;for(;R<f.length-1&&S>f[R];)S-=f[R],R++;if(y)return ar[R].clone().lerp(ar[R+1],S/f[R]);v.g.position.lerpVectors(ar[R],ar[R+1],S/f[R]);let A=ar[R+1].clone().sub(ar[R]).multiplyScalar(M?-1:1);return Math.atan2(A.x,A.z)}let g=(v,M,y)=>{let S=(M-v)%(Math.PI*2);return S>Math.PI&&(S-=Math.PI*2),S<-Math.PI&&(S+=Math.PI*2),v+S*y};function _(v,M,y,S){v.t+=M,v.phase+=M*6.2*y;let R=Math.sin(v.phase)*.55*y,A=1-Math.exp(-M*8);v.legs.forEach(({hip:P,knee:H},q)=>{let L=q?-R:R;P.rotation.x=-L,H.rotation.x=Math.max(0,Math.sin(v.phase+(q?0:Math.PI)+.9))*.75*y}),v.g.position.y=It+Math.abs(Math.cos(v.phase))*.09*y;let D=v.mood==="happy"&&v.t<2.4;v.arms.forEach(({shoulder:P,elbow:H},q)=>{let L=q?1:-1,I=v.load?[-.85,-.75,L*-.1]:D?[-2.5+Math.sin(v.t*14)*.2,-.5,L*.35]:v.talk>0&&q?[-.6-Math.sin(v.t*3.1)*.25,-.9-Math.sin(v.t*4.3)*.25,.1]:v.mood==="cross"?[-.75,-1.75,L*-.75]:[(q?R:-R)*.8,-.12-.2*y,L*.07];P.rotation.x+=(I[0]-P.rotation.x)*A,H.rotation.x+=(I[1]-H.rotation.x)*A,P.rotation.z+=(I[2]-P.rotation.z)*A}),v.body.scale.y=1+(e?0:Math.sin(v.t*1.7)*.006),D&&!e&&(v.g.position.y+=Math.abs(Math.sin(v.t*7))*.28);let U=S&&!y?Math.max(-1,Math.min(1,g(0,Math.atan2(S.x-v.g.position.x,S.z-v.g.position.z)-v.g.rotation.y,1))):0;v.head.rotation.y+=(U+(v.mood==="cross"&&v.t<1.6?Math.sin(v.t*9)*.3:0)-v.head.rotation.y)*A,v.head.rotation.x=v.talk>0&&!e?Math.sin(v.t*5)*.05:0,v.mouth.scale.y=v.talk>0&&!e?.6+Math.abs(Math.sin(v.t*11))*1.3:v.mood?1.25:.55,v.mouth.rotation.z=v.mood==="cross"?Math.PI*.1:Math.PI*1.1,v.mouth.position.y=v.mood==="cross"?-.5:-.36,v.brows.forEach((P,H)=>{P.rotation.z=(H?1:-1)*(v.mood==="cross"?.4:v.mood==="happy"?-.15:0)}),v.talk=Math.max(0,v.talk-M)}let w=3.6;function b(v,M){let y=!1;for(let S of[...o,...r?[r]:[]]){let R=S!==r;if(S.wait>0){if(S.wait-=v,!R)continue;_(S,v,0,M);continue}let D=Math.abs((R?0:x)-S.far)>.01;if(S.g.visible=!0,D){let U=m({...S,far:S.far+(R?-1.2:1.2)},R,!0),P=Math.hypot(M.x-U.x,M.z-U.z)<2.4;S.held=P?(S.held||0)+v:0;let H=P&&S.held<5;H||(S.far=R?Math.max(0,S.far-w*v):Math.min(x,S.far+w*v)),S.g.rotation.y=g(S.g.rotation.y,m(S,R),Math.min(1,v*9)),_(S,v,H?0:1,null),i(),S.far<3.4&&(y=!0),R&&S.far===0&&(o.splice(o.indexOf(S),1),l(S.g))}else S.g.rotation.y=g(S.g.rotation.y,-Math.PI/2,Math.min(1,v*7)),S.in&&(S.in=!1,S.load&&(l(S.load),S.load=null,h(S.box))),_(S,v,0,M),(S.mood||S.talk)&&i()}t(y)}return{group:s,set:p,update:b,ready:()=>!!r&&!r.in,face:()=>r?new k(r.g.position.x,It+8.05,r.g.position.z):null,talk(v){r&&(r.talk=v)},react(v){r&&(r.mood=v,r.t=0)},takesPc(v){r&&(r.takes=v)}}}function rx(n,e){let t=new si;t.environment=e,t.environmentIntensity=.3,t.add(new ki(16777215,12104874,.6));let i=new gi(16774372,1.25);i.position.set(-3,5,6),t.add(i);let s=new gi(14216447,.7);s.position.set(5,2,-2),t.add(s);let r=new Qt(26,1,.1,200),o=_l(t,{still:!0}),a=new Map;function l(p,f,x,m,g=0){let _=n.domElement,w=n.getPixelRatio(),b=Math.min(2,_.width/x,_.height/m),v=Math.floor(x*b),M=Math.floor(m*b),y=new St;n.getViewport(y);let S=new Ue;n.getClearColor(S);let R=n.getClearAlpha();n.setRenderTarget(null),n.setViewport(0,0,v/w,M/w),n.setScissor(0,0,v/w,M/w),n.setScissorTest(!0),n.setClearColor(g,1),n.clear(),n.render(p,f);let A=document.createElement("canvas");A.width=x,A.height=m;let D=A.getContext("2d");return D.imageSmoothingQuality="high",D.drawImage(_,0,_.height-M,v,M,0,0,x,m),n.setScissorTest(!1),n.setViewport(y),n.setClearColor(S,R),A.toDataURL("image/jpeg",.86)}function c(p,f,x){t.updateMatrixWorld(!0);let m=new Rn().setFromObject(p),g=m.getCenter(new k),_=m.getSize(new k);r.aspect=f/x,r.updateProjectionMatrix();let w=Math.tan(r.fov*Math.PI/360),b=Math.max((_.y*.6+_.z*.25)/w,(_.x*.58+_.z*.28)/w/r.aspect)+_.z*.5;r.position.copy(g).add(new k(-.42,.34,1).normalize().multiplyScalar(b*1.08)),r.lookAt(g)}let h=11122365;function u(p,f=220,x=165){if(!a.has(p)){let m=new nt;mu(m,p),t.add(m),m.traverse(g=>{g.name==="lamp"&&(g.material=new tn({color:5885951}))}),c(m,f,x),a.set(p,l(t,r,f,x,h)),t.remove(m),us(m)}return a.get(p)}function d(p,f,x=260,m=220){return a.has(p)||(o.set({...f,on:!1}),c(o.group,x,m),a.set(p,l(t,r,x,m,13616306)),o.set(null)),a.get(p)}return{photo:u,photoPc:d,snap:l}}var Ui=matchMedia("(prefers-reduced-motion: reduce)").matches;function ox(n,{onAct:e,onMiss:t,onHover:i,onGo:s,onLook:r,onPause:o,onFrame:a,onSound:l}){let c=new Oo({canvas:n,antialias:!0,powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1,c.toneMapping=Ur,c.toneMappingExposure=1.95,c.autoClear=!1;let h=new si,u=new Qt(62,1,.1,160),d=new eu(u,n);Object.assign(d,{enablePan:!1,minDistance:4.5,maxDistance:13.5,minAzimuthAngle:-1.1,maxAzimuthAngle:1.1,minPolarAngle:.7,maxPolarAngle:1.9,enableDamping:!0});let p=new No(c).fromScene(new tu).texture;h.environment=p;let f=Kg(h),x=2,m=new nt;f.shelf.add(m);let g=new nt;h.add(g);let _=new nt;f.bench2.add(_);let w=[-2.4,2.4].map((O,ce)=>{let Ce=_l(f.plinth,{still:Ui});return Ce.group.position.set(0,It+5.36,O),Ce.group.rotation.y=Math.PI/2-Math.sign(O)*.3,Ce.group.scale.setScalar(.78),Ce.group.userData.go=`show:${ce}`,{v:Ce,pc:null}}),b=_l(h,{still:Ui,lit:!0}),v=b.group;v.userData.go="bench",v.position.y=.52;let M=[];function y(...O){b.set(...O),x=2}function S(O,ce){let Ce=b.part(O);!Ce||Ui||(ce&&(v.remove(Ce),Ce.position.add(v.position),h.add(Ce),Ce.traverse(it=>{it.material?.userData.shared||it.material?.emissive?.set(0)})),M.push({g:Ce,out:ce,from:Ce.position.clone(),t:0}))}function R(O){let ce=new nt;return O?ce.add(cs("shelf",O)):X(ce,4.4,4.6,2.6,16777215,0,-.45,0,{tex:"card",tile:2,rough:.95,round:.05}),ce}let A=!1,D=!1,U=null,P=sx(h,{still:Ui,onDoor(O){A=O},onMove(){x=Math.max(x,1)}});function H({pcs:O,boxes:ce,spare:Ce=null,shown:it=[],keepsake:je=null}){if(x=2,us(_),_.clear(),_.userData.go=Ce?`job:${Ce.id}`:void 0,Ce&&(_.add(R(Ce.box)),_.scale.setScalar(.72),_.position.y=-.66),w.forEach((Mt,Sn)=>{let un=it[Sn]||null;Mt.pc!==un&&(Mt.pc=un,Mt.v.set(un&&{...un,on:!0}))}),us(m),m.clear(),se=ce>0,O.forEach(({id:Mt,box:Sn},un)=>{let zn=R(Sn);zn.userData.go=`job:${Mt}`,zn.scale.setScalar(.5),zn.position.set(un%2?1.6:-1.6,[-.64,-4.04,2.76][Math.floor(un/2)],0),m.add(zn)}),je){let Mt=R(je);Mt.scale.setScalar(.5),Mt.position.set(0,2.76,0),m.add(Mt)}us(g),g.clear();for(let Mt=0;Mt<Math.min(ce,6);Mt++){let Sn=5.9+Mt%2*1.5,un=It+.6+Math.floor(Mt/2)*1.15;X(g,1.4,1.1,1.3,16777215,Sn,un,4,{tex:"card",tile:1.6,rough:.95,round:.03}),X(g,.25,1.12,1.32,14203274,Sn,un,4,{round:.03})}}let q=It+8.3,L=9,I={x:0,z:11,yaw:0,pitch:-.16},F={bench:{x:0,z:7.4,yaw:0,pitch:-.26},desk:{x:-8.4,z:4.9,yaw:.45,pitch:-.22}},V=[[-4.8,4.8,-2.2,2.6],[-14.6,-7.6,-3.6,2.4],[7.6,14.6,-5,.2],[8,10,9.1,14.1]],$=[5.2,8.2,3.3,4.7],ae=[-4.4,2,11.2,14.6],Y=[-17,-13.6,1.1,10.9],de=1.1,G=11,se=!1,ne=new Set,ue={x:0,y:0},he=0,xe=0,Ye=(O,ce)=>O<-15.8||O>15.6||ce<-3.6||ce>13.6||[...V,...se?[$]:[],...f.bench2.visible?[ae]:[],...f.plinth.visible?[Y]:[]].some(([Ce,it,je,Mt])=>O>Ce-de&&O<it+de&&ce>je-de&&ce<Mt+de),ye=()=>new k(-Math.sin(I.yaw)*Math.cos(I.pitch),Math.sin(I.pitch),-Math.cos(I.yaw)*Math.cos(I.pitch)),We=()=>new k(I.x,q+(Ui?0:Math.abs(Math.sin(he))*.14*xe),I.z);function Xe(O,ce){I.yaw-=O,I.pitch=Math.max(-1.2,Math.min(1.1,I.pitch-ce))}function Ge(O){let ce=(...El)=>El.some(qr=>ne.has(qr))?1:0;Xe((ce("ArrowRight")-ce("ArrowLeft"))*O*2,0);let Ce=ce("KeyW","ArrowUp")-ce("KeyS","ArrowDown")-ue.y,it=ce("KeyD")-ce("KeyA")+ue.x,je=Math.hypot(Ce,it);je>1&&(Ce/=je,it/=je);let Mt=(-Math.sin(I.yaw)*Ce+Math.cos(I.yaw)*it)*L*O,Sn=(-Math.cos(I.yaw)*Ce-Math.sin(I.yaw)*it)*L*O,{x:un,z:zn}=I,Fi=Ye(un,zn);(Fi||!Ye(un+Mt,zn))&&(I.x+=Mt),(Fi||!Ye(I.x,zn+Sn))&&(I.z+=Sn);let Xo=Math.hypot(I.x-un,I.z-zn)/(L*O||1);xe+=(Math.min(Xo,1)-xe)*Math.min(O*10,1);let Tl=Math.floor(he/Math.PI);he+=O*9*xe,Math.floor(he/Math.PI)!==Tl&&l("step")}let Ft={bench:[[1.9,1.9,11.2],[0,.42,0]],desk:[[-8.6,.2,5],[-11,-.9,-.8]],door:[[13.4,2.1,9.6],[-5,-.6,.6]],title:[[7.8,2,11.2],[-2.2,.7,0]]},kt={w:3.5,h:2.05},te=Math.tan(42*Math.PI/360),ge=()=>Math.max(kt.h/.8,kt.w/.94/u.aspect)/(2*te),Le="room",De=null;function vt(O,ce){if(Le===O&&!ce)return;Le=O;let Ce,it;O==="room"?(he=0,xe=0,Ce=We(),it=Ce.clone().add(ye().multiplyScalar(8))):(Object.assign(I,F[O]||{x:10.4,z:6.4,yaw:1.05,pitch:-.12}),[Ce,it]=Ft[O].map(je=>new k(...je)),Ce.sub(it).multiplyScalar(Math.min(Math.max(1,1.05/u.aspect),1.8)).add(it),O==="desk"&&(f.monitor.getWorldPosition(it),Ce.copy(f.monitor.getWorldDirection(new k)).multiplyScalar(ge()).add(it))),ne.clear(),d.enabled=!1,r(null),Be=null,De={p0:u.position.clone(),t0:d.target.clone(),f0:u.fov,p:Ce,t:it,f:O==="room"?u.aspect<.8?76:62:O==="door"||O==="title"?55:42,k:ce||Ui?1:0}}function Ct(){let{clientWidth:O,clientHeight:ce}=n.parentElement;c.setSize(O,ce,!1),fe.setPixelRatio(c.getPixelRatio()),fe.setSize(O,ce),u.aspect=O/ce,N.camera.aspect=O/ce,N.camera.updateProjectionMatrix(),vt(Le,!0)}new ResizeObserver(Ct).observe(n.parentElement);let Nt=new Va;function B(O,ce){let Ce=n.getBoundingClientRect();return{x:(O-Ce.left)/Ce.width*2-1,y:1-(ce-Ce.top)/Ce.height*2}}let pt=O=>Nt.setFromCamera(new be(...Object.values(B(O.clientX,O.clientY))),u),mt=(O,ce)=>{for(;O&&O.userData[ce]===void 0;)O=O.parent;return O?.userData[ce]};function Tt(O){return pt(O),b.pick(Nt)}function _e(O){return pt(O),mt(Nt.intersectObject(v,!0).find(ce=>ce.object.visible)?.object,"slot")}function Bt(O,ce=G){Nt.setFromCamera(new be(O.x,O.y),u);let Ce=Nt.intersectObjects([...f.targets,P.group,v],!0).find(it=>it.object.visible);return Ce&&Ce.distance<ce?mt(Ce.object,"go"):null}let Be=null;function et(){Le==="room"&&!De&&Be&&(N.reach({x:0,y:-.1},"press"),s(Be))}let C=()=>document.pointerLockElement===n;function T(O){Promise.resolve(n.requestPointerLock?.()).catch(O||(()=>{}))}let j=!1;function pe(){C()&&(j=!0,document.exitPointerLock())}document.addEventListener("pointerlockchange",()=>{if(C()){Me()&&pe();return}!j&&!Me()&&o(),j=!1});let le=1,Me=()=>Le!=="room"||document.querySelector("dialog[open]");addEventListener("keydown",O=>{Me()||O.ctrlKey||O.metaKey||O.altKey||!/^(Key[WASD]|Arrow\w+)$/.test(O.code)||(O.preventDefault(),ne.add(O.code))}),addEventListener("keyup",O=>ne.delete(O.code)),addEventListener("blur",()=>ne.clear());let we=["screw","fill"],J=null,ie=null;function Se(O,ce,Ce){J={target:O,x:ce,y:Ce,k:0}}function Oe(){J=null,i(null)}n.addEventListener("pointerdown",O=>{if(ie={x:O.clientX,y:O.clientY,lastX:O.clientX,lastY:O.clientY},Le==="room"&&!C()&&n.setPointerCapture(O.pointerId),Le!=="bench")return;let ce=Tt(O);we.includes(ce?.kind)&&(d.enabled=!1,ie=null,Se(ce,O.clientX,O.clientY))}),addEventListener("pointerup",O=>{if(J&&Oe(),De||(d.enabled=Le==="bench"),!ie||O.target!==n){ie=null;return}let ce=Math.hypot(O.clientX-ie.x,O.clientY-ie.y);if(ie=null,ce>7)return;if(Le==="room"){if(O.pointerType==="touch"){let it=B(O.clientX,O.clientY),je=Bt(it)||Bt(it,1/0)&&"far";je&&s(je)}else C()?et():T(et);return}if(Le!=="bench")return;let Ce=Tt(O);if(Ce&&!we.includes(Ce.kind))e(Ce);else if(!Ce){let it=_e(O);it&&t(it)}}),addEventListener("pointercancel",()=>{ie=null,J&&Oe(),De||(d.enabled=Le==="bench")}),n.addEventListener("pointermove",O=>{if(Le==="room"){C()?Xe(O.movementX*.0024*le,O.movementY*.0024*le):ie&&(Xe((ie.lastX-O.clientX)*.005,(ie.lastY-O.clientY)*.005),ie.lastX=O.clientX,ie.lastY=O.clientY),n.style.cursor="";return}if(Le!=="bench"||(N.follow(B(O.clientX,O.clientY)),J||O.buttons||O.pointerType==="touch"))return;let ce=Tt(O),Ce=ce?null:_e(O);n.style.cursor=ce?"pointer":"grab",i(ce||Ce?{target:ce,slot:Ce,x:O.clientX,y:O.clientY}:null)}),n.addEventListener("pointerleave",()=>{J||i(null)});let N=ix({box:X,disc:rt,still:Ui,drawItem:mu,reflections:p}),re=!1,fe=new su(c,new hn(1,1,{type:yn,samples:4})),ve=new fl(N.scene,N.camera);ve.clear=!1,ve.clearDepth=!0;let Te=new Ho(new be(256,256),.4,.5,1.05);for(let O of[new fl(h,u),ve,Te,new ru])fe.addPass(O);let Re=0,tt=.6,me=performance.now();c.setAnimationLoop(O=>{let ce=Math.min((O-me)/1e3,.1);if(me=O,a(ce),J){J.k+=ce/tt,J.click=(J.click||0)+ce,J.click>.055&&J.target.kind==="screw"&&(J.click=0,l("ratchet")),i({target:J.target,x:J.x,y:J.y,progress:Math.min(J.k,1)});let je=b.screw(J.target);if(je&&!Ui&&(je.rotation.z+=ce*14),N.reach(B(J.x,J.y),J.target.kind==="fill"?"push":"turn"),J.k>=1){let Mt=J.target;J=null,i(null),e(Mt)}}let Ce=Ui?.2:.15+.1*Math.sin(O/220);if(b.pulse(Ce),!Ui){b.spin(ce*16),f.fall(ce*2.4);for(let je of w)je.pc&&(je.v.spin(ce*12),je.v.shine(O))}M.length&&(x=2);for(let je of[...M]){je.t=Math.min(je.t+ce/.28,1);let Mt=je.out?je.t**2:(1-je.t)**2;je.g.position.set(je.from.x,je.from.y+Mt*.6,je.from.z+Mt*4),je.t===1&&(M.splice(M.indexOf(je),1),je.out&&(h.remove(je.g),us(je.g)))}if(De){De.k=Math.min(De.k+ce/.7,1);let je=De.k*De.k*(3-2*De.k);u.position.lerpVectors(De.p0,De.p,je),d.target.lerpVectors(De.t0,De.t,je),u.fov=De.f0+(De.f-De.f0)*je,u.updateProjectionMatrix(),u.lookAt(d.target),De.k===1&&(De=null,d.enabled=Le==="bench")}else if(Le==="bench")d.update();else if(Le==="title"&&!Ui){let[je]=Ft.title;u.position.set(je[0]+Math.sin(O/9e3)*3.2,je[1]+Math.sin(O/13e3)*.5,je[2]),u.lookAt(d.target)}else if(Le==="room"){if(Me()&&ne.clear(),U){let je=U.clone().sub(u.position),Mt=1-Math.exp(-ce*7),Sn=Math.atan2(-je.x,-je.z)-I.yaw,un=Math.atan2(je.y-.9,Math.hypot(je.x,je.z))-I.pitch,zn=Math.atan2(Math.sin(Sn),Math.cos(Sn));Xe(-zn*Mt,-un*Mt),Math.abs(zn)+Math.abs(un)<.01&&(U=null)}if(Ge(ce),u.position.copy(We()),d.target.copy(u.position).add(ye().multiplyScalar(8)),u.lookAt(d.target),Re-=ce,Re<=0){Re=.08;let je=[0,-.3,-.6,-.9].reduce((Mt,Sn)=>Mt||Bt({x:0,y:Sn}),null);je!==Be&&(Be=je,r(Be))}}P.update(ce,u.position),f.swing(A,ce)&&(x=Math.max(x,1)),P.ready()!==D&&(D=P.ready(),Le==="room"&&r(Be)),b.shine(O),_.visible=Le!=="bench",x>0&&(c.shadowMap.needsUpdate=!0,x--);let it=Le==="room"||Le==="bench";if(it&&N.update(ce,{walking:Le==="room"?xe:0,stride:he,turning:!!J,low:Le==="bench"}),re){ve.enabled=it,fe.render();return}c.clear(),c.render(h,u),it&&(c.clearDepth(),c.render(N.scene,N.camera))});let ct=rx(c,p),Ve=null;return Ct(),{setPc:y,setRoom:H,setView:vt,slide:S,startHold:Se,stopHold:Oe,use:et,lock:T,unlock:pe,setClock(O,ce){f.setClock(O,ce),x=1},setLamps(O){f.setLamps(O)},setRain(O){f.setRain(O)},setGuest:P.set,guestReady:P.ready,guestTakes:P.takesPc,guestTalk:P.talk,guestReact:P.react,faceGuest(){U=P.face()},setRank(O){f.setRank(O)},dress(O){Ve=O,f.dress(O)&&(x=2)},glass(){let O=n.clientHeight/(2*ge()*te);return{w:kt.w*O,h:kt.h*O}},photo:ct.photo,photoPc:ct.photoPc,photoRoom(O,ce,Ce){let it=Ve;f.dress(O);let je=new Qt(58,ce/Ce,.1,160);je.position.set(12.6,3.4,10.6),je.lookAt(-5,-1.4,1.5);let Mt=P.group.visible;P.group.visible=!1;let Sn=ct.snap(h,je,ce,Ce);return P.group.visible=Mt,it&&f.dress(it),Sn},nearness:()=>Le==="bench"?1:Math.min(1,4/Math.max(4,u.position.length()-4)),setMouseSpeed(O){le=O},setQuality(O){re=O,f.setOutside(O?.42:1),c.setPixelRatio(O?Math.min(devicePixelRatio,2):.8),f.setShadows(O?4096:1024),x=2,Ct()},setTool:N.setTool,setStick(O,ce){ue={x:O,y:ce}},reach(O,ce){N.reach(B(O.x,O.y),ce)},setHands:N.setLook,setHoldTime(O){tt=O},where(O){let ce=b.spot(O);if(!ce)return null;let Ce=ce.getWorldPosition(new k).project(u),it=n.getBoundingClientRect();return{x:it.left+(Ce.x+1)/2*it.width,y:it.top+(1-Ce.y)/2*it.height}}}}function ax(n){let e=null,t,i,s,r,o,a,l,c,h,u=()=>e.currentTime,d=(L,I,F=.4)=>L.setTargetAtTime(I,u(),F),p=(L,I=0)=>{let F=e.createGain();return F.gain.value=I,F.connect(L),F},f=(L,I,F,V=.7)=>{let $=e.createBiquadFilter();return $.type=I,$.frequency.value=F,$.Q.value=V,$.connect(L),$};function x(L,I){let F=e.createBufferSource();return F.buffer=o,F.loop=I,F.connect(L),F}function m(){if(e){e.state==="suspended"&&!document.hidden&&e.resume();return}try{e=new AudioContext}catch{return}o=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let L=o.getChannelData(0);for(let V=0;V<L.length;V++)L[V]=Math.random()*2-1;let I=e.createDynamicsCompressor();I.threshold.value=-10,I.ratio.value=12,I.attack.value=.002,I.connect(e.destination),t=p(I),i=p(t,1),s=p(t,1),r=p(t),l=p(s),a=f(l,"bandpass",500,.6),x(a,!0).start();let F=f(p(l,.22),"lowpass",420);c=[1,2.01].map(V=>{let $=e.createOscillator();return $.type="sawtooth",$.frequency.value=80*V,$.connect(F),$.start(),[$,V]}),h=p(s),x(f(f(h,"highpass",700),"lowpass",4200),!0).start(0,1),g(),setInterval(q,400)}function g(){e&&(d(t.gain,n.sound?n.volume**1.5:0,.05),d(r.gain,n.music?.5:0,.3))}document.addEventListener("visibilitychange",()=>{document.hidden?e?.suspend():e?.resume()});let _=()=>e&&n.sound;function w(L,I,{type:F="sine",at:V=0,loud:$=.1,to:ae=L,rise:Y=.003,out:de=i}={}){if(!_())return;let G=u()+V,se=G+I/1e3,ne=e.createOscillator(),ue=p(de);ne.type=F,ne.frequency.setValueAtTime(L,G),ne.frequency.exponentialRampToValueAtTime(ae,se),ue.gain.setValueAtTime(1e-4,G),ue.gain.exponentialRampToValueAtTime($,G+Y),ue.gain.exponentialRampToValueAtTime(1e-4,se),ne.connect(ue),ne.start(G),ne.stop(se),ne.onended=()=>ue.disconnect()}function b(L,I,{type:F="bandpass",at:V=0,loud:$=.2,to:ae=L,q:Y=1,rise:de=.002}={}){if(!_())return;let G=u()+V,se=G+I/1e3,ne=p(i),ue=f(ne,F,L,Y);ue.frequency.setValueAtTime(L,G),ue.frequency.exponentialRampToValueAtTime(ae,se),ne.gain.setValueAtTime(1e-4,G),ne.gain.exponentialRampToValueAtTime($*3,G+de),ne.gain.exponentialRampToValueAtTime(1e-4,se);let he=x(ue,!1);he.start(G,Math.random()*1),he.stop(se),he.onended=()=>ne.disconnect()}let v=(L,I,F)=>[[1,1100,1],[2.76,620,.5],[5.4,260,.3]].forEach(([V,$,ae])=>w(L*V,$,{at:I,loud:F*ae})),M=(L,I,F)=>{for(let V=0;V<L;V++){let $=I+Math.random()*(F-I);w($,70+Math.random()*60,{at:V*.09+Math.random()*.05,loud:.09,to:$*1.7,rise:.012})}},y={boards:[170,900],lino:[240,1500],concrete:[260,2400],oak:[210,1300]},S={chat(L="",I=40){let F=7;for(let ae of L)F=(F*31+ae.charCodeAt(0))%997;let V=115+F%12*13,$=Math.min(16,3+Math.round(I/14));for(let ae=0;ae<$;ae++){let Y=V*(.88+Math.random()*.34);w(Y,95,{type:"triangle",at:ae*.115+Math.random()*.02,loud:.06,to:Y*(ae===$-1?.8:.94+Math.random()*.14),rise:.015})}},ratchet(){b(3400+Math.random()*500,24,{loud:.16,q:2})},screw(){b(1700,45,{loud:.24,q:2}),w(190,70,{loud:.14,to:110})},part(){b(2600,70,{loud:.09,to:1500}),b(340,130,{type:"lowpass",at:.05,loud:.5})},slot(){b(420,110,{type:"lowpass",loud:.55}),b(2300,28,{at:.09,loud:.3,q:3}),w(240,60,{at:.09,loud:.1,to:150})},cable(){b(1500,22,{loud:.22,q:3}),b(2700,20,{at:.07,loud:.26,q:4})},dust(){b(3600,420,{type:"highpass",loud:.07,rise:.05})},tie(){for(let L=0;L<8;L++)b(1900+L*190,13,{at:L*.026,loud:.15,q:5})},fill(){M(6,170,330)},drain(){M(9,110,240),b(700,700,{loud:.05,rise:.1,to:350})},gurgle(){M(14,90,210)},paste(){b(650,220,{type:"lowpass",loud:.28,rise:.06,to:260})},page(){b(1500,190,{loud:.13,to:4200,rise:.05})},good(){[523,659,784].forEach((L,I)=>w(L,420,{at:I*.1,loud:.075,type:"triangle"}))},bad(){w(196,300,{loud:.12,type:"triangle"}),w(147,520,{at:.17,loud:.12,type:"triangle"})},cash(){b(2200,40,{loud:.25,q:2}),b(500,90,{type:"lowpass",at:.05,loud:.4}),v(1870,.13,.07),v(2350,.2,.05)},bell(){v(1240,0,.09),v(1240,.17,.055),v(1310,.33,.03)},knock(){for(let L of[0,.17,.34])b(260,90,{type:"lowpass",at:L,loud:.9}),w(150,80,{at:L,loud:.16,to:90})},tap(){b(2400,14,{loud:.12,q:2})},click(){b(1300,24,{loud:.4,q:2}),w(140,50,{loud:.12,to:90})},beep(L=0){w(880+L*70,70,{type:"square",loud:.05})},step(L){let[I,F]=y[L]||y.boards,V=.85+Math.random()*.3;b(I*V,95,{type:"lowpass",loud:.42}),b(F*V,22,{loud:.05,q:1.5})},hammer(){for(let L of[0,.22,.44])b(900,45,{at:L,loud:.35,q:1.5}),w(260,90,{at:L,loud:.12,to:180})}};function R(L,I=1){if(!e)return;let F=L?Math.min(1,Math.max(0,(L-24)/20)):0;d(l.gain,L?(.012+.2*F*F)*I:0,L?.7:.35),d(a.frequency,380+900*F,.7);for(let[V,$]of c)d(V.frequency,(L?62+95*F:30)*$,.8)}function A(L){e&&d(h.gain,L?.045:0,1.2)}let D=[{name:"Slow afternoon",about:"For tightening screws to.",art:["#e2683c","#ffc83d"],bar:4.2,often:.3,chords:[[50,57,60,64,65],[43,55,59,62,64],[48,55,59,62,64],[45,55,60,64,67]],scale:[72,74,76,79,81,84]},{name:"Night shift",about:"One lamp on. Everyone else asleep.",art:["#1d2b4a","#7a6be0"],bar:5.6,often:.2,chords:[[45,52,57,60,64],[41,53,57,60,64],[48,55,60,64,67],[43,50,55,59,62]],scale:[69,72,74,76,79]},{name:"Saturday rush",about:"Three jobs due and the kettle on.",art:["#1f5f63","#7ff0d0"],bar:2.6,often:.45,chords:[[48,55,60,64],[45,52,60,64],[41,53,57,60],[43,55,59,62]],scale:[72,74,76,79,81,84,86]}],U=0,P=0,H=L=>440*2**((L-69)/12);function q(){if(!_()||!n.music||e.state!=="running"){U=0;return}if(U<u()&&(U=u()+.2),U>u()+1)return;let L=U-u(),{chords:I,scale:F,bar:V,often:$}=D[n.station%D.length];if(I[P%4].forEach((ae,Y)=>{for(let de of[.998,1.002])w(H(ae)*de,V*1150,{type:Y?"triangle":"sine",at:L+Y*.05,loud:Y?.017:.05,rise:.5,out:r})}),P%8>1)for(let ae=0;ae<8;ae++)Math.random()<$&&w(H(F[Math.floor(Math.random()*F.length)]),1300,{at:L+ae*V/8,loud:.028,rise:.012,out:r});U+=V,P++}return{stations:D,start:m,apply:g,play:S,fans:R,rain:A,get on(){return!!e}}}var ci=(n,e,t,i)=>`<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="g-${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${n}"/><stop offset="1" stop-color="${e}"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="11" fill="url(#g-${i})"/>${t}</svg>`,vi='fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"',In={mail:ci("#5aa9e6","#2f6fb0",'<rect x="10" y="14" width="28" height="20" rx="3" fill="#fff"/><path d="M11 16l13 10 13-10" fill="none" stroke="#2f6fb0" stroke-width="2.6"/>',"mail"),web:ci("#3bb3a4","#1f5f63",`<circle cx="24" cy="24" r="12" ${vi}/><path d="M12 24h24M24 12c-8 7-8 17 0 24c8-7 8-17 0-24" ${vi} stroke-width="2.2"/>`,"web"),parts:ci("#f2a03d","#d0702a",'<path d="M12 19l12-6 12 6v12l-12 6-12-6z" fill="#fff2dc"/><path d="M12 19l12 6 12-6M24 25v12" fill="none" stroke="#c26526" stroke-width="2.4"/>',"parts"),loft:ci("#b98a5e","#7a5236",`<path d="M10 24L24 12l14 12" ${vi}/><path d="M14 23v13h20V23" fill="#fff2dc"/><rect x="20" y="27" width="8" height="9" fill="#7a5236"/>`,"loft"),stock:ci("#8fa3ae","#566872",`<path d="M11 15h26M11 24h26M11 33h26" ${vi}/><path d="M14 10h6v4h-6zM24 18h9v5h-9zM13 27h8v5h-8z" fill="#ffc83d"/>`,"stock"),plan:ci("#e2705a","#b0432f",`<path d="M11 12h26v24H11zM11 24h12M29 24h8M23 12v7M23 29v7" ${vi} stroke-width="2.6"/>`,"plan"),bank:ci("#f29bb7","#d05f86",`<ellipse cx="23" cy="25" rx="11" ry="8.5" fill="#fff"/><path d="M16 31v5M29 31v5" ${vi}/><circle cx="33" cy="24" r="4" fill="#fff"/><path d="M20 19h6" stroke="#d05f86" stroke-width="2.4" stroke-linecap="round"/><circle cx="29" cy="22.500" r="1.300" fill="#7a2f4c"/>`,"bank"),hum:ci("#7a6be0","#4a3aa8",`<path d="M19 33V15l14-3v17" ${vi}/><circle cx="15.500" cy="33" r="4" fill="#fff"/><circle cx="29.500" cy="29.500" r="4" fill="#fff"/>`,"hum"),school:ci("#5c9e58","#33683a",`<path d="M8 20l16-7 16 7-16 7z" fill="#fff"/><path d="M15 25v7c5 4 13 4 18 0v-7M38 21v9" ${vi} stroke-width="2.4"/>`,"school"),news:ci("#4a555c","#22292d",'<rect x="11" y="12" width="26" height="24" rx="2" fill="#f4efe2"/><path d="M14 17h20" stroke="#22292d" stroke-width="3"/><path d="M14 23h9M14 27h9M14 31h9M27 23h7v8h-7z" stroke="#6b757b" stroke-width="1.800" fill="none"/>',"news"),sieve:ci("#4fb0c9","#23708a",`<path d="M10 17h28c0 10-6 17-14 17s-14-7-14-17z" fill="#fff"/><path d="M36 15l5-4" ${vi}/><g fill="#23708a"><circle cx="18" cy="22" r="1.700"/><circle cx="24" cy="22" r="1.700"/><circle cx="30" cy="22" r="1.700"/><circle cx="21" cy="27" r="1.700"/><circle cx="27" cy="27" r="1.700"/></g>`,"sieve"),mark:ci("#e24f7a","#7a1f5c",`<path d="M11 33a13 13 0 1 1 26 0" ${vi}/><path d="M24 33l7-11" stroke="#ffc83d" stroke-width="3.400" stroke-linecap="round"/><circle cx="24" cy="33" r="3" fill="#fff"/>`,"mark"),system:ci("#7e8c94","#444f56",`<rect x="14" y="14" width="20" height="20" rx="3" ${vi}/><rect x="20" y="20" width="8" height="8" fill="#ffc83d"/><path d="M19 9v5M29 9v5M19 34v5M29 34v5M9 19h5M9 29h5M34 19h5M34 29h5" ${vi} stroke-width="2.200"/>`,"system"),folder:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 13a3 3 0 0 1 3-3h11l4 5h17a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#e0a52e"/><path d="M5 20h38v17a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#ffc957"/></svg>',flame:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6c2 8 9 11 9 19a9 9 0 0 1-18 0c0-5 3-7 4-11 2 2 3 4 3 6 2-3 3-8 2-14z" fill="#ffc83d"/><path d="M24 22c1 4 4 5 4 8a4 4 0 0 1-8 0c0-3 3-4 4-8z" fill="#fff6dc"/><rect x="12" y="36" width="24" height="6" rx="3" fill="#e9e4d8"/></svg>'};var cr={mail:{name:"Mail",w:860,h:500},web:{name:"Lookabout",w:930,h:545},stock:{name:"Storeroom",w:720,h:450},plan:{name:"Room planner",w:830,h:505},bank:{name:"Piggybank",w:560,h:490},hum:{name:"Hum",w:330,h:390}},Ns={home:{name:"New tab",url:"lookabout://start"},parts:{name:"Parts & Parcel",url:"parts-and-parcel.shop"},loft:{name:"Loft Finds",url:"loft-finds.town"},school:{name:"Elbow Grease Academy",short:"Academy",url:"elbowgrease.academy"},news:{name:"The Corner Lamp",short:"Corner Lamp",url:"cornerlamp.news"}},ux=["mail","web","parts","loft","stock","plan","bank","hum","school","news"],An=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),lw=n=>[...n].reduce((e,t)=>(e*31+t.charCodeAt(0))%360,7),Vf=n=>`<i class="face" style="--h:${lw(n)}">${An(n.replace(/^(Mrs?|Big|Aunt|Coach|Professor|Royal|The) /,"")[0])}</i>`,lx=n=>`<span class="star" aria-label="${n} of 5 stars">${"\u2605".repeat(n)}<s>${"\u2605".repeat(5-n)}</s></span>`,lr=(n,e="")=>`<img src="${n}" alt="${An(e)}" draggable="false">`,vl=(n,e)=>{let t=n.state.day-e;return t<=0?"Today":t===1?"Yesterday":`Day ${e}`},cw={inbox:"Inbox",jobs:"Jobs",paid:"Receipts",junk:"Junk"};function dx({state:n}){return[...n.inbox.map(t=>({id:t.id,day:t.arrived,from:t.name,subject:t.subject,text:t.text,kind:"job",read:t.read,job:t})),...n.mails].sort((t,i)=>i.day-t.day||i.id-t.id)}var cx=(n,e)=>e==="inbox"?n.kind!=="junk":e==="jobs"?n.kind==="job":e==="paid"?n.kind==="receipt"||n.kind==="bank":n.kind==="junk",fx=n=>dx(n).filter(e=>!e.read&&e.kind!=="junk").length;function hw(n){let{ui:e,state:t}=n,i=dx(n),s=i.filter(l=>cx(l,e.folder)),r=i.find(l=>l.id===e.mailAt),o=t.jobs.length>=Hs(t),a=()=>{let l=r.job;return`<header>${Vf(r.from)}<div><h3>${An(r.subject)}${l?.rush?' <span class="tag">Rush</span>':""}</h3><small>From <b>${An(r.from)}</b> to you, ${vl(n,r.day).toLowerCase()}</small></div></header>
      <div class="body"><p>${An(r.text)}</p>${l?`<div class="card"><b>${n.payText(l)}</b><span>${l.rush?`${n.money(l.rush.extra)} more if it is ready by ${Xi(l.rush.by)} today.`:`You would have ${n.many(ia(t,l),"day")}.`}</span></div>`:""}</div>
      <footer>${l?o?'<p class="bad">Every place in the shop is taken. Finish something first.</p>':`<button class="main" data-act="accept" data-id="${l.id}" data-key="accept-${l.id}">\u21A9 Reply: \u201CBring it in\u201D</button>`:`<button data-act="bin" data-id="${r.id}" data-key="bin-${r.id}">Delete</button>`}</footer>`};return`<div class="mail ${r?"reading":""}"><nav aria-label="Folders">${Object.entries(cw).map(([l,c])=>{let h=i.filter(u=>cx(u,l)&&!u.read).length;return`<button data-act="folder" data-id="${l}" data-key="folder-${l}" aria-pressed="${e.folder===l}">${c}${h?`<b>${h}</b>`:""}</button>`}).join("")}<small>${t.jobs.length} of ${Hs(t)} places in the shop are taken.</small></nav>
    <ul class="list" data-scroll="mail">${s.map(l=>`<li><button data-act="mail" data-id="${l.id}" data-key="mail-${l.id}" class="${l.read?"":"new"}" aria-pressed="${l===r}">${Vf(l.from)}<span><b>${An(l.from)}</b><i>${vl(n,l.day)}</i></span><strong>${An(l.subject)}</strong><small>${l.job?`${n.money(l.job.pay)}${l.job.rush?", rush":""} \xB7 `:""}${An(l.text.slice(0,60))}</small></button></li>`).join("")||'<li class="none">Nothing here.</li>'}</ul>
    <article data-scroll="letter">${r?`<button class="all" data-act="mail" data-id="" data-key="mail-up">\u2039 All mail</button>${a()}`:`<div class="empty">${In.mail}<p>Choose a message to read it.</p></div>`}</article></div>`}function uw(n){let{ui:e}=n,t=Ns[e.site],i={home:dw,parts:fw,loft:pw,school:gw,news:yw}[e.site](n),s=e.site==="parts"?e.shop.at?`/item/${e.shop.at}`:e.shop.page==="basket"?"/basket":`/${e.type}`:"";return`<div class="web"><div class="bar"><button data-act="back" data-key="back" aria-label="Back" ${e.past.length?"":"disabled"}>\u2039</button><button data-act="site" data-id="home" data-key="site-home" aria-label="Start page">\u2302</button><div class="url"><span aria-hidden="true">${e.site==="loft"?"\u26A0":"\u{1F512}"}</span>${t.url}<i>${s}</i></div></div>
    <div class="marks">${Object.entries(Ns).slice(1).map(([r,o])=>`<button data-act="site" data-id="${r}" data-key="site-${r}" aria-pressed="${e.site===r}">${In[r]}${An(o.name)}</button>`).join("")}</div>
    <div class="page ${e.site}" data-scroll="${e.site}${s}">${i}</div></div>`}var dw=()=>`<div class="start"><h2>Lookabout</h2><p>Where to?</p><div>${Object.entries(Ns).slice(1).map(([n,e])=>`<button data-act="site" data-id="${n}" data-key="tile-${n}">${In[n]}<b>${An(e.name)}</b></button>`).join("")}</div></div>`;function fw(n){let{state:e,ui:t,pc:i}=n,{shop:s}=t,r=Jt(e),o=t.basket.reduce((x,m)=>x+Vl(e,m),0),a=`<div class="shoptop"><b class="logo">Parts <em>&amp;</em> Parcel</b><input type="search" data-act="find" data-key="find" placeholder="Search parts" aria-label="Search parts" value="${An(s.find)}"><button data-act="basket" data-key="basket" class="${t.basket.length?"main":""}">Basket (${t.basket.length}) ${t.basket.length?n.money(o):""}</button></div>`,l=x=>n.money(Vl(e,x)),c=(x,m)=>oe[x].level>r?`<span class="soft">Trade only: level ${oe[x].level}</span>`:`<button class="${m?"main":""}" data-act="add" data-id="${x}" data-key="add-${x}" aria-label="Add ${oe[x].name} to the basket, ${l(x)}">${m?"Add to basket":"Add"}</button>`,h=x=>i&&!Wu(i,x)?'<span class="no">Does not fit the PC on your bench</span>':i?'<span class="yes">Fits the PC on your bench</span>':"";if(s.page==="basket"){let x=[...new Set(t.basket)];return`${a}<div class="basket"><h2>Your basket</h2>${x.map(m=>`<div class="row">${lr(n.photo(m))}<div><b>${oe[m].name}</b><small>${ps(oe[m])}</small></div><span>${t.basket.filter(g=>g===m).length} \xD7 ${l(m)}</span><button data-act="drop" data-id="${m}" data-key="drop-${m}" aria-label="Remove one ${oe[m].name}">Remove</button></div>`).join("")||"<p>Nothing in here yet. Cardboard is standing by.</p>"}
      ${x.length?`<h3>Delivery</h3><div class="deliver">${Object.entries(Dl).map(([m,g])=>`<button class="${m==="slow"?"main":""}" data-act="buy" data-id="${m}" data-key="buy-${m}"><b>${g.name}</b><small>${sa(e,m)?`${n.money(sa(e,m))} delivery`:"Free delivery"}</small>Pay ${n.money(o+sa(e,m))}</button>`).join("")}</div>`:""}
      ${e.orders.length?`<p class="soft">On its way for tomorrow: ${e.orders.map(m=>oe[m].name).join(", ")}.</p>`:""}</div>`}if(s.at){let x=oe[s.at],m=Object.keys(oe).filter(g=>oe[g].type===x.type&&g!==s.at&&oe[g].level<=r).sort((g,_)=>Math.abs(oe[g].price-x.price)-Math.abs(oe[_].price-x.price)).slice(0,4);return`${a}<div class="product"><button class="link" data-act="product" data-id="" data-key="product-back">\u2039 ${Us[x.type]}</button><div class="hero">${lr(n.photo(s.at),x.name)}<div><h2>${x.name}</h2><p class="price">${l(s.at)}</p>${h(s.at)}<ul>${ps(x).split(/, (?![^(]*\))|\. /).filter(Boolean).map(g=>`<li>${g[0].toUpperCase()}${g.slice(1)}</li>`).join("")}</ul>${c(s.at,!0)}</div></div>
      ${m.length?`<h3>Others like it</h3><div class="grid">${m.map(g=>u(g)).join("")}</div>`:""}</div>`}function u(x){let m=oe[x];return`<div class="item ${m.level>r?"locked":""}"><button class="see" data-act="product" data-id="${x}" data-key="see-${x}">${lr(n.photo(x))}<b>${m.name}</b><small>${ps(m)}</small></button><div><span class="price">${l(x)}</span>${c(x)}</div></div>`}let d=s.find.trim().toLowerCase(),p=t.fitsOnly&&i,f=Object.keys(oe).filter(x=>{let m=oe[x];return(d?`${m.name} ${Us[m.type]} ${ps(m)}`.toLowerCase().includes(d):m.type===t.type)&&(!p||Wu(i,x))}).sort((x,m)=>(oe[x].price-oe[m].price)*(s.sort==="high"?-1:1));return`${a}<div class="shop"><nav aria-label="Departments">${Object.entries(Us).map(([x,m])=>`<button data-act="type" data-id="${x}" data-key="type-${x}" aria-pressed="${!d&&t.type===x}">${m}</button>`).join("")}</nav>
    <div><div class="tools"><b>${d?`\u201C${An(s.find)}\u201D`:Us[t.type]}</b><small>${n.many(f.length,"item")}</small>${i?`<label><input type="checkbox" data-act="fits" data-key="fits" ${t.fitsOnly?"checked":""}> Fits the PC on my bench</label>`:""}<label>Sort <select data-act="sort" data-key="sort"><option value="low" ${s.sort==="low"?"selected":""}>Cheapest first</option><option value="high" ${s.sort==="high"?"selected":""}>Dearest first</option></select></label></div>
    <div class="grid">${f.map(u).join("")||`<p>Nothing here ${p?"fits that PC":"matches"}.${p&&t.type==="strip"?" There is nowhere on the board to plug a light in.":""}</p>`}</div></div></div>`}function pw(n){let{state:e}=n,t=e.jobs.length>=Hs(e),i=`<div class="lofttop"><b>loft finds</b><span>One person's junk is another person's junk.</span></div>`;return Jt(e)<2?`${i}<div class="empty"><p>Sellers only answer shops with a bit of a name.</p><p class="soft">Come back at level 2.</p></div>`:`${i}${e.market.map(s=>{let r=Mr(e,s.pc),o=[s.pc.parts.cpu,s.pc.parts.gpu].map(a=>oe[a.id].name);return`<article class="ad">${lr(n.photoPc(`pc${s.id}`,s.pc),"Photo of the PC")}<div><h3>PC, ${o[0]}, ${o[1]}</h3><p class="who">${Vf(s.seller)}<b>${An(s.seller)}</b><small>listed ${vl(n,s.arrived).toLowerCase()}</small></p><p class="says">\u201C${An(s.note)}\u201D</p>
    <ul><li>${Ti(s.pc)} GB memory</li><li>${oe[s.pc.parts.ssd.id].name}</li><li>${oe[s.pc.parts.case.id].name} case</li></ul>${zt(e,"eye")?`<p class="yes">${n.wrongText(Bl(s.pc))}</p>`:""}</div>
    <aside><span class="price">${n.money(s.price)}</span><small>Working ones go for about ${n.money(r)}.</small><button class="main" data-act="used" data-id="${s.id}" data-key="used-${s.id}" ${t||e.cash<s.price?"disabled":""}>Buy now</button>${t?'<small class="bad">No room in the shop.</small>':e.cash<s.price?'<small class="bad">Not enough money.</small>':"<small>No returns. No promises.</small>"}</aside></article>`}).join("")||'<div class="empty"><p>Nothing in the loft today.</p></div>'}`}function mw(){let n={},e=[],t=[],i=0,s=(r,o)=>{let a=Object.keys(on).filter(c=>on[c].needs===r),l=i;a.length?a.forEach(c=>s(c,o+1)):i++,n[r]={x:o,y:a.length?a.reduce((c,h)=>c+n[h].y,0)/a.length:l},a.forEach(c=>e.push([r,c]))};for(let r of Object.keys(ku))t.push([r,i]),i+=.55,Object.keys(on).filter(o=>on[o].branch===r&&!on[o].needs).forEach(o=>s(o,0)),i+=.25;return{at:n,lines:e,heads:t,rows:i}}function gw(n){let{state:e,ui:t}=n,{at:i,lines:s,heads:r,rows:o}=mw(),a=158,l=66,c=ra(e),h=Gl(e),u=x=>[i[x].x*a+12,i[x].y*l+8],d=t.node&&on[t.node]?t.node:null,p=on[d],f=d&&!zt(e,d)?$l(e,d):"";return`<div class="acad"><div class="schooltop"><b>Elbow Grease <em>Academy</em></b><span><b>${n.many(c,"skill point")}</b> to spend. ${h?"Each level brings one.":"Every 1,000 experience brings another."}</span></div>
    <div class="map" data-scroll="map"><div style="width:${4*a+8}px;height:${o*l+6}px"><svg width="${4*a}" height="${o*l}" aria-hidden="true">${s.map(([x,m])=>{let[g,_]=u(x),[w,b]=u(m);return`<path d="M${g+134} ${_+24}C${g+150} ${_+24} ${w-16} ${b+24} ${w} ${b+24}" class="${zt(e,x)?"lit":""}"/>`}).join("")}</svg>
    ${r.map(([x,m])=>`<h3 style="top:${m*l+8}px">${ku[x]}</h3>`).join("")}
    ${Object.keys(on).map(x=>{let[m,g]=u(x),_=zt(e,x),w=!_&&$l(e,x);return`<button class="${_?"has":w?"shut":"can"}" style="left:${m}px;top:${g}px" data-act="node" data-id="${x}" data-key="node-${x}" aria-pressed="${x===d}"><b>${on[x].name}</b><small>${_?on[x].price?"\u2713 Owned":"\u2713 Learned":on[x].price?n.money(on[x].price):"1 point"}</small></button>`}).join("")}</div></div>
    <aside>${d?`<h3>${p.name}</h3><p>${p.text}</p>${zt(e,d)?`<p class="good">\u2713 ${p.price?"Owned":"Learned"}</p>`:`<button class="main" data-act="upgrade" data-id="${d}" data-key="upgrade-${d}" ${f?"disabled":""}>${p.price?`Buy for ${n.money(p.price)}`:"Learn for 1 point"}</button>${f?`<p class="soft">${f}</p>`:""}`}`:'<p class="soft">Pick a course to see what it teaches. Tools cost money, and skills cost points.</p>'}</aside></div>`}var xw=[["Old repair shop opens its doors again","A light was seen on at the back. Nobody knows who is in there, but the kettle has been heard."],["\u201CThey fixed it,\u201D says local person","Word is getting round about the little shop with the red door. Some people have even been back twice."],["The shop you can trust with your PC","Readers have written in, and for once it was not about the bins."],["Everybody is talking about the shop with the red door","The queue on Saturday reached the bakery. The bakery is delighted."],["Best in the city, and it is on our street","We asked who the best was. Nobody even stopped to think."]];function yw(n){let{state:e}=n,t=Wi(e),i=Hi[t+1],[s,r]=xw[t],o=e.finale===hi.length?"A former owner was seen leaving the shop with the red door on Tuesday. He was smiling. Witnesses are certain.":e.finale?`A retired repairer has ordered three PCs for a children's workroom. ${e.finale} of 3 are done, we hear.`:i?"SEEN: older gentleman, round glasses, looking in at the window of his old shop. He only ever comes back for the best.":Jt(e)<Cl?"SEEN: older gentleman, round glasses, outside the shop again. \u201CNearly,\u201D he told us. We do not know what he meant.":"SEEN: older gentleman, round glasses, carrying three empty boxes.",a=e.ratings,l=a.length?a.reduce((u,d)=>u+d,0)/a.length:0,c=a.length-e.reviews.length,h=Object.entries(wi).sort((u,d)=>e.goals.includes(d[0])-e.goals.includes(u[0]));return`<div class="paper"><header><h1>The Corner Lamp</h1><p>Day ${e.day} \xB7 Tomorrow: ${oa(e.day+1)?"rain, bring a coat":"dry, more or less"} \xB7 Free, and worth it</p></header>
    <section class="lead"><div><h2>${s}</h2><p>${r}</p></div><div class="rank"><small>Our readers call it</small><b>${Hi[t].name}</b>${i?`<progress max="${i.at-Hi[t].at}" value="${e.rep-Hi[t].at}" aria-label="Reputation"></progress><small>${i.at-e.rep} more good words until \u201C${i.name}\u201D</small>`:"<small>There is nowhere higher to go.</small>"}</div></section>
    <div class="cols"><section><h3>Reader reviews</h3>${a.length?`<p class="avg"><b>${l.toFixed(1)}</b>${lx(Math.round(l))}<small>${n.many(a.length,"review")}</small></p>`:""}${[...e.reviews].reverse().slice(0,12).map(u=>`<blockquote>${lx(u.stars)}<p>${An(u.text)}</p><footer>${An(u.name)}, ${vl(n,u.day).toLowerCase()}</footer></blockquote>`).join("")}${c>0?`<p class="soft">And ${n.many(c,"older review")} with stars but no words.</p>`:a.length?"":"<p>Nobody has written in yet.</p>"}</section>
    <section><h3>The Lamp Awards</h3><p class="soft">${e.goals.length} of ${h.length} won</p><div class="badges">${h.map(([u,d])=>{let p=e.goals.includes(u),f=Math.min(d.now(e),d.of);return`<div class="badge ${p?"won":""}"><i style="--p:${p?1:f/d.of}">${p?"\u2605":""}</i><b>${d.name}</b><small>${d.text}</small><small>${p?"Won":`${f} of ${d.of} \xB7 ${n.money(d.cash)}`}</small></div>`}).join("")}</div>
    <h3>Small ads</h3><p class="small">${o}</p></section></div></div>`}function _w({state:n}){let e=zt(n,"tester"),t=new Map;return n.items.forEach((i,s)=>{let r=[i.id,i.used?1:0,i.used&&e?i.broken?1:0:""].join("-");t.has(r)||t.set(r,{key:r,item:i,n:s,count:0}),t.get(r).count++}),[...t.values()].sort((i,s)=>Object.keys(Us).indexOf(oe[i.item.id].type)-Object.keys(Us).indexOf(oe[s.item.id].type))}function vw(n){let{state:e,ui:t}=n,i=_w(n),s=[...new Set(i.map(a=>oe[a.item.id].type))],r=i.filter(a=>!s.includes(t.kind)||oe[a.item.id].type===t.kind),o=i.find(a=>a.key===t.shelfAt);return`<div class="stock"><nav aria-label="Shelves"><button data-act="kind" data-id="" data-key="kind-" aria-pressed="${!s.includes(t.kind)}">Everything</button>${s.map(a=>`<button data-act="kind" data-id="${a}" data-key="kind-${a}" aria-pressed="${t.kind===a}">${Us[a]}</button>`).join("")}</nav>
    <div class="racks" data-scroll="racks">${r.map(a=>`<button data-act="shelfat" data-id="${a.key}" data-key="shelf-${a.key}" aria-pressed="${a===o}">${lr(n.photo(a.item.id))}${a.count>1?`<em>\xD7${a.count}</em>`:""}<b>${oe[a.item.id].name}</b><small class="${n.condition(a.item).includes("faulty")?"bad":""}">${n.condition(a.item)}</small></button>`).join("")||'<div class="empty"><p>The shelves are bare.</p></div>'}
    ${e.orders.length?`<div class="van"><b>On the van for tomorrow</b><small>${e.orders.map(a=>oe[a].name).join(", ")}</small></div>`:""}</div>
    ${o?`<aside>${lr(n.photo(o.item.id),oe[o.item.id].name)}<h3>${oe[o.item.id].name}</h3><p>${n.condition(o.item)}. ${ps(oe[o.item.id])}</p><button data-act="sell" data-id="${o.n}" data-key="sell-${o.key}">Sell one for ${n.money(Zu(e,o.item))}</button></aside>`:""}</div>`}var px=(n,e)=>`<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M42 14L18 26 ${e?"8 48 24 56 32 44 32 92 88 92 88 44 96 56 112 48":"6 88 22 92 32 50 32 92 88 92 88 50 98 92 114 88"} 102 26 78 14C72 24 48 24 42 14z" fill="${n}" stroke="#0003" stroke-width="2"/><path d="M60 22v68" stroke="#0003" stroke-width="2"/></svg>`,vu=n=>`#${n.toString(16).padStart(6,"0")}`,bw={boards:"repeating-linear-gradient(0deg,#7d5a3b 0 11px,#5d4029 11px 12px)",lino:"conic-gradient(#2f3a3f 25%,#d9d2c0 0 50%,#2f3a3f 0 75%,#d9d2c0 0) 0 0/24px 24px",concrete:"linear-gradient(135deg,#8d9092,#787b7d)",oak:"repeating-linear-gradient(45deg,#b07d4c 0 8px,#8f6238 8px 9px,#c18d5a 9px 17px,#8f6238 17px 18px)"};function Mw(n){let e=$t[n];return e.kind==="paint"?`<i style="background:${vu(e.tone)}"></i>`:e.kind==="floor"?`<i style="background:${bw[n]}"></i>`:e.kind==="lamps"?`<i style="background:radial-gradient(circle at 50% 60%,#fff,${vu(e.tone)} 45%,#38424a 47%)"></i>`:e.kind==="sleeves"?`<i>${px(vu(e.tone),e.short)}</i>`:`<i class="wood">${n==="window"?"\u25A3":"\u2293"}</i>`}function Sw(n){let{state:e,ui:t}=n,i=$t[t.planAt]?t.planAt:null,s=$t[i],r=Xl(e),o=i&&Ai(e,i),a=i?td(e,i):"",l=i&&(e.fit[s.kind]===i||o&&s.kind==="extra"),c=!i||s.kind==="sleeves"?e.fit:s.kind==="extra"?{...e.fit,owned:[...new Set([...e.fit.owned,i])]}:{...e.fit,[s.kind]:i},h=u=>e.fit[$t[u].kind]===u||$t[u].kind==="extra"&&Ai(e,u);return`<div class="plan"><nav data-scroll="plan" aria-label="Things to choose">${[["extra","Furniture"],...Object.entries(jo)].map(([u,d])=>`<h3>${d}</h3><div>${Object.keys($t).filter(p=>$t[p].kind===u).map(p=>`<button data-act="planat" data-id="${p}" data-key="plan-${p}" aria-pressed="${p===i}" class="${h(p)?"up":""}">${Mw(p)}<small>${$t[p].name}</small></button>`).join("")}</div>`).join("")}</nav>
    <section><div class="view">${s?.kind==="sleeves"?px(vu(s.tone),s.short):lr(n.photoRoom(c),"Your shop with this choice")}<span>${i&&!l?"Preview":"Your shop now"}</span></div>
    ${i?`<div class="about"><div><h3>${s.name}</h3><p>${[s.text,s.appeal?`Appeal ${s.appeal}.`:s.price?"Just for you.":"Came with the shop."].filter(Boolean).join(" ")}</p></div>${l?`<b class="good">\u2713 ${s.kind==="extra"?"Yours":"In use"}</b>`:`<div><button class="main" data-act="fit" data-id="${i}" data-key="fit-${i}" ${a?"disabled":""}>${o?"Use this":`Buy: ${n.money(s.price)}`}</button>${a?`<small>${a}</small>`:""}</div>`}</div>`:'<p class="soft">Choose something to see it in your shop before you pay.</p>'}
    <p class="appeal"><b>Appeal ${r}</b> ${r?`New customers pay ${c0(e)}% more for your work.`:"A smarter shop brings customers who pay more."}</p>
    ${Ai(e,"window")?`<h3>In the window (${e.display.length} of ${Pl})</h3>${e.display.map((u,d)=>`<div class="shown">${lr(n.photoPc(`show${u.pc.shot??u.subject}${u.paid}`,u.pc))}<div><b>${An(u.subject)}</b><small>${n.showText(u)}</small></div><button data-act="unshow" data-id="${d}" data-key="unshow-${d}">Sell for ${n.money(Mr(e,u.pc))}</button></div>`).join("")||'<p class="soft">Empty. Finish a used PC, then put it in the window.</p>'}`:""}</section></div>`}var hx={jobs:["Jobs","\u{1F527}"],parts:["Parts","\u{1F4E6}"],used:["Used PCs","\u{1F5A5}"],shop:["Shop and tools","\u{1FA91}"],rent:["Rent and power","\u{1F3E0}"],goals:["Awards","\u2605"]};function ww(n){let{state:e}=n,t=e.ledger.filter(o=>e.day-o.day<7),i=o=>o.reduce((a,l)=>a+l.amount,0),s=[...new Set(e.ledger.map(o=>o.day))].reverse().slice(0,14),r=ea-e.day%ea;return`<div class="bank" data-scroll="bank"><header><small>Shop account</small><b class="${e.cash<0?"minus":""}">${n.money(e.cash)}</b><small>You can go ${n.money(-Ll)} below zero. Rent of ${n.money(Jo)} is due in ${n.many(r,"day")}.</small></header>
    <section><h3>Last seven days</h3>${Object.entries(hx).map(([o,[a,l]])=>{let c=t.filter(h=>h.kind===o);return c.length?`<div class="sum"><i>${l}</i><span>${a}</span><b class="${i(c)<0?"":"plus"}">${i(c)<0?"":"+"}${n.money(i(c))}</b></div>`:""}).join("")||'<p class="soft">No payments yet.</p>'}${t.length?`<div class="sum total"><i></i><span>Altogether</span><b class="${i(t)<0?"":"plus"}">${i(t)<0?"":"+"}${n.money(i(t))}</b></div>`:""}</section>
    <section><h3>Statement</h3>${s.map(o=>`<h4>${vl(n,o)}</h4>${e.ledger.filter(a=>a.day===o).reverse().map(a=>`<div class="sum"><i>${hx[a.kind]?.[1]||"\u2022"}</i><span>${An(a.text)}</span><b class="${a.amount>0?"plus":""}">${a.amount>0?"+":""}${n.money(a.amount)}</b></div>`).join("")}`).join("")||'<p class="soft">Your statement starts with your next payment.</p>'}</section></div>`}function Tw(n){let{prefs:e,stations:t}=n,i=e.station%t.length,s=e.music&&e.sound;return`<div class="hum ${s?"on":""}"><div class="cover" style="--a:${t[i].art[0]};--b:${t[i].art[1]}">${"<i></i>".repeat(9)}</div><h3>${t[i].name}</h3><p class="soft">${t[i].about}</p>
    <div class="keys"><button data-act="station" data-id="-1" data-key="st-prev" aria-label="Previous">\u23EE</button><button class="main" data-act="tune" data-key="tune" aria-label="${s?"Pause":"Play"}">${s?"\u275A\u275A":"\u25B6"}</button><button data-act="station" data-id="1" data-key="st-next" aria-label="Next">\u23ED</button></div>
    <label>Volume <input type="range" data-act="volume" data-key="volume" min="0" max="1" step="0.05" value="${e.volume}"></label></div>`}var mx={mail:hw,web:uw,stock:vw,plan:Sw,bank:ww,hum:Tw};var gx=()=>({win:[],top:0,folder:"inbox",mailAt:null,site:"home",past:[],shop:{find:"",sort:"low",at:"",page:""},node:"",planAt:"",shelfAt:"",kind:""}),Ew=n=>Ns[n]?"web":n,bi={w:1e3,h:560,small:!1},xx=(n,e,t)=>{bi={w:n,h:e-44,small:t}},$f=n=>n.win.filter(e=>!e.min).sort((e,t)=>t.z-e.z)[0];function bu(n,e){let t=Ew(e);Ns[e]&&Wf(n,e);let i=n.win.find(s=>s.app===t);if(!i){let s=n.win.length,r=cr[t];i={app:t,x:Math.max(8,Math.min(118+s*26,bi.w-r.w-8)),y:Math.max(6,Math.min(12+s*22,bi.h-r.h-6))},n.win.push(i)}i.min=!1,i.z=++n.top}function Wf(n,e){(n.site!==e||n.shop.at||n.shop.page)&&(n.past=[...n.past,{site:n.site,at:n.shop.at,page:n.shop.page}].slice(-20)),n.site=e,Object.assign(n.shop,{at:"",page:"",find:""})}function yx(n){let e=n.past.pop();e&&(n.site=e.site,Object.assign(n.shop,{at:e.at,page:e.page}))}var Xf=(n,e)=>{n.win=n.win.filter(t=>t.app!==e)};function _x(n,e){let t=n.win.find(i=>i.app===e);if(!t)return bu(n,e);$f(n)===t?t.min=!0:(t.min=!1,t.z=++n.top)}function vx(n){let e=$f(n);return e&&Xf(n,e.app),!!e}var bx=n=>{let e=n.win.some(t=>!t.min);for(let t of n.win)t.min=e};function Mx(n){let{ui:e,state:t}=n,i=$f(e),s=fx(n),r=o=>o.app==="web"?`${Ns[e.site].name} - Lookabout`:cr[o.app].name;return`<div class="os ${bi.small?"small":""}"><div class="icons">${ux.map(o=>`<button data-act="app" data-id="${o}" data-key="app-${o}">${In[o]}<span>${Ns[o]?.short||(cr[o]||Ns[o]).name}</span>${o==="mail"&&s?`<em>${s}</em>`:""}</button>`).join("")}</div>
    ${e.win.filter(o=>!o.min).map(o=>{let a=cr[o.app],l=Math.min(a.w,bi.w-12),c=Math.min(a.h,bi.h-10);return`<section class="win ${o===i?"front":""}" data-win="${o.app}" aria-label="${r(o)}" style="z-index:${o.z};${bi.small?"":`left:${Math.min(o.x,bi.w-80)}px;top:${Math.min(o.y,bi.h-40)}px;width:${l}px;height:${c}px`}">
      <header data-drag="${o.app}"><span>${In[o.app]}${r(o)}</span><button data-act="win-min" data-id="${o.app}" data-key="min-${o.app}" aria-label="Minimise ${a.name}">\u2013</button><button data-act="win-close" data-id="${o.app}" data-key="close-${o.app}" aria-label="Close ${a.name}">\u2715</button></header><div class="inner">${mx[o.app](n)}</div></section>`}).join("")}
    <footer class="task"><button data-act="all-away" data-key="all-away" aria-label="Show the desktop">${In.flame}</button>${Object.keys(cr).map(o=>{let a=e.win.find(l=>l.app===o);return`<button data-act="task" data-id="${o}" data-key="task-${o}" class="${a?"open":""}" aria-pressed="${a===i&&!!a}" aria-label="${cr[o].name}" title="${cr[o].name}">${In[o]}${o==="mail"&&s?`<em>${s}</em>`:""}</button>`}).join("")}
    <span class="gap"></span><b>${n.money(t.cash)}</b><b class="osclock"></b><button class="stand" data-act="away" data-key="stand">Stand up <kbd>E</kbd></button></footer></div>`}function Sx(n,e){let t=null;n.addEventListener("pointerdown",i=>{let s=i.target.closest(".win");if(!s)return;let r=e(),o=r.win.find(a=>a.app===s.dataset.win);if(o){if(o.z!==r.top){o.z=++r.top,s.style.zIndex=o.z;for(let a of n.querySelectorAll(".win"))a.classList.toggle("front",a===s);for(let a of n.querySelectorAll(".task [data-act=task]"))a.setAttribute("aria-pressed",a.dataset.id===o.app)}bi.small||!i.target.closest("[data-drag]")||i.target.closest("button")||(t={w:o,win:s,dx:i.clientX-o.x,dy:i.clientY-o.y},s.setPointerCapture?.(i.pointerId),i.preventDefault())}}),n.addEventListener("pointermove",i=>{if(!t)return;let{w:s,win:r}=t;s.x=Math.max(60-r.offsetWidth,Math.min(bi.w-60,i.clientX-t.dx)),s.y=Math.max(0,Math.min(bi.h-34,i.clientY-t.dy)),r.style.left=`${s.x}px`,r.style.top=`${s.y}px`});for(let i of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(i,()=>{t=null})}var Wr=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Aw(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822519)+3266489917>>>0,((e^e>>>13)>>>0)/2**32)}var wx=[["#2f6fb0","#8fd3f4"],["#33683a","#bfe3a0"],["#4a3aa8","#e79ac8"],["#23708a","#ffe0a3"],["#7a5236","#f1d9b5"],["#3b4a57","#9fb4c0"],["#a83f56","#ffc9a3"],["#1d2b4a","#6f7fd0"]];function Rw(n){if(!n.before||!Object.keys(n.before).length)return{wall:["#1f5f63","#ffc83d"],files:n.type==="flip"?["backup","backup of backup","stuff"]:[]};if(Ou[n.name])return Ou[n.name];let e=Aw(n.name),t=[...bp].map(i=>[e(),i]).sort((i,s)=>i[0]-s[0]).slice(0,3+Math.floor(e()*7)).map(([,i])=>i);return{wall:wx[Math.floor(e()*wx.length)],files:t}}var qf={sieve:"Sieve",mark:"FrameMark",system:"About this PC"},Mu=()=>({open:!1,shows:"dark",app:"",ads:[],picks:[],stage:"idle",note:""});function Yf({job:n,cl:e,seconds:t,busy:i}){let{pc:s}=n,r=l=>oe[s.parts[l]?.id]?.name;if(e.shows==="dark")return"";if(e.shows==="nosignal")return'<div class="nosignal"><b>No signal</b><span>Check the cable. It is never the cable.</span></div>';if(e.shows==="post")return`<div class="post"><b>${Wr(r("board")||"")}</b><p>Processor . . . . ${Wr(r("cpu")||"none")}</p><p>Memory . . . . . . ${s.parts.ram1||s.parts.ram2?`${Ti(s)} GB`:"none"}</p><p>Storage . . . . . ${i?"looking":Wr(r("ssd")||"none")}</p><p class="blink">_</p></div>`;if(e.shows==="nodisk")return'<div class="post"><b>No boot device found.</b><p>Insert something to start from, and press any key.</p><p class="blink">_</p></div>';if(e.shows==="logo")return`<div class="splash">${In.flame}<b>Tealight</b><i></i></div>`;let{wall:o,files:a}=Rw(n);return`<div class="cdesk" style="--a:${o[0]};--b:${o[1]}"><div class="cicons">${Object.entries(qf).map(([l,c])=>`<button data-act="run" data-id="${l}" data-key="run-${l}" ${i?"disabled":""}>${In[l]}<span>${c}</span></button>`).join("")}${a.map((l,c)=>`<button class="file" data-act="snoop" data-id="${c}" data-key="file-${c}">${In.folder}<span>${Wr(l)}</span></button>`).join("")}</div>
    ${e.app?`<section class="cwin ${e.app}"><header><span>${In[e.app]}${qf[e.app]}</span><button data-act="run" data-id="" data-key="run-close" aria-label="Close ${qf[e.app]}" ${i?"disabled":""}>\u2715</button></header>${{sieve:Cw,mark:Iw,system:Lw}[e.app]({job:n,cl:e,seconds:t})}</section>`:""}
    ${e.ads.map((l,c)=>`<section class="ad${l%Si.length} advert" style="left:${90+c*197%460}px;top:${50+c*113%250}px"><button class="shut" data-act="ad" data-id="${c}" data-key="ad-${c}" aria-label="Close this advert">\u2715</button><b>${Si[l%Si.length][0]}</b><p>${Si[l%Si.length][1]}</p><button data-act="bait" data-key="bait-${c}">${Si[l%Si.length][2]}</button></section>`).join("")}
    <footer class="cbar"><span>${In.flame}Tealight</span><span>${n.type==="flip"?"Somebody":Wr(n.name)}</span></footer></div>`}function Cw({job:n,cl:e,seconds:t}){let{pc:i}=n;return e.stage==="run"?`<div class="cbody mid"><p>Shaking out every folder\u2026</p><div class="load" style="--t:${t}s"></div></div>`:e.stage==="found"&&i.found?`<div class="cbody"><p><b>${i.found.length} things look odd.</b> Sieve cannot tell what is junk and what is somebody's homework. Tick what should go.</p>
    <table><thead><tr><th></th><th>Name</th><th>Where</th><th>Last opened</th></tr></thead><tbody>${i.found.map((s,r)=>`<tr class="${e.picks.includes(r)?"on":""}"><td><input type="checkbox" data-act="pick" data-id="${r}" data-key="pick-${r}" aria-label="Remove ${Wr(s.name)}" ${e.picks.includes(r)?"checked":""}></td><td>${Wr(s.name)}</td><td>${s.where}</td><td>${s.opened}</td></tr>`).join("")}</tbody></table>
    <div class="cfoot"><span>${e.note}</span><button class="main" data-act="sweep" data-key="sweep" ${e.picks.length?"":"disabled"}>Remove ${e.picks.length||""}</button></div></div>`:`<div class="cbody mid">${In.sieve}<p>${e.note||"Looks for anything that should not be here."}</p><button class="main" data-act="scan" data-key="scan">${e.stage==="done"?"Scan again":"Scan this PC"}</button></div>`}var Pw=[["Office PC, long lunch",1500],["A good gaming PC",3600],["Tournament rig",6500]];function Iw({job:n,cl:e}){let{pc:t}=n;if(e.stage==="run")return'<div class="cbody film"><canvas class="fm" width="640" height="360"></canvas><button data-act="skip" data-key="skip">Skip \u25B8</button></div>';if(!t.score)return`<div class="cbody mid">${In.mark}<p>A short flight through a city that does not exist. The faster the PC, the smoother the flight.</p><button class="main" data-act="mark" data-key="mark">Start the test</button></div>`;let i=n.goals.score,s=[...Pw,["This PC",t.score],...i?[["What was asked for",i]]:[]].sort((o,a)=>o[1]-a[1]),r=s.at(-1)[1];return`<div class="cbody result"><small>FrameMark score</small><b>${t.score.toLocaleString("en-US")}</b><p>About ${Su(t.score)} frames a second.</p>${s.map(([o,a])=>`<div class="race ${o==="This PC"?"me":""}"><span>${o}</span><i style="--w:${a/r*100}%"></i><em>${a.toLocaleString("en-US")}</em></div>`).join("")}<button data-act="mark" data-key="mark">Run it again</button></div>`}var Su=n=>Math.round(n/60);function Lw({job:n}){let{pc:e}=n,t=[["Processor","cpu"],["Graphics","gpu"],["Motherboard","board"],["Storage","ssd"],["Cooler","cooler"],["Power supply","psu"]],i=Vi(e),s=gs(e);return`<div class="cbody"><dl>${t.map(([r,o])=>`<dt>${r}</dt><dd>${oe[e.parts[o].id].name}</dd>`).join("")}<dt>Memory</dt><dd>${Ti(e)} GB</dd></dl><div class="gauges"><div><small>Processor, working hard</small><b class="${i>85?"bad":""}">${i} \xB0C</b><meter min="24" max="105" high="85" value="${i}"></meter></div><div><small>Noise, working hard</small><b>${s} dB</b><meter min="15" max="50" high="40" value="${s}"></meter></div></div></div>`}function Tx(n){let e=new Oo({antialias:!0,preserveDrawingBuffer:!0});e.setSize(640,360,!1);let t=new si;t.background=new Ue(1182250),t.fog=new Ta(2757190,18,95);let i=new Qt(66,16/9,.1,140);t.add(new ki(9076223,2101290,1.1));let s=new gi(16748378,2.4);s.position.set(-4,5,-20),t.add(s);let r=5,o=()=>(r=r*16807%2147483647,r/2147483647),a=Math.min(520,120+n*5),l=new Xs(new ln(1,1,1),new Zt({roughness:.4,metalness:.4}),a),c=new Xs(new ln(1,1,1),new tn,a),h=new ut,u=new Ue;for(let v=0;v<a;v++){let y=(o()<.5?-1:1)*(4+o()**1.6*34),S=-o()*190,R=3+o()**2*20,A=1.6+o()*2.6;l.setMatrixAt(v,h.makeScale(A,R,A).setPosition(y,R/2,S)),l.setColorAt(v,u.setHSL(.68+o()*.14,.4,.2+o()*.12)),c.setMatrixAt(v,h.makeScale(A*1.02,.12,A*1.02).setPosition(y,R*(.3+o()*.65),S)),c.setColorAt(v,u.setHSL([.5,.92,.12][Math.floor(o()*3)],1,.6))}t.add(l,c);let d=new $a(200,80,16732067,5910410);d.position.z=-90,t.add(d);let p=new Fe(new Cr(16,48),new tn({color:16753756,fog:!1}));t.add(p);let f=new nt,x=new Fe(new Pr(.32,1.7,4),new Zt({color:15330800,roughness:.3,metalness:.6,flatShading:!0}));x.rotation.x=-Math.PI/2;let m=new Fe(new ln(2,.05,.5),x.material);m.position.z=.35;let g=new Fe(new Un(.17,12,8),new tn({color:5890303}));g.position.z=.9,f.add(x,m,g),t.add(f);let _=-1,w=0,b=Math.min(60,n/2.4);return{canvas:e.domElement,draw(v){if(v<w&&_>=0)return!1;w=v+1/b*(b<25?.6+Math.random()*.9:1),_=v;let M=-v*21,y=Math.sin(v*.9);return i.position.set(y*1.6,3.4+Math.sin(v*.6)*.9,M+6),i.lookAt(y*.8,3,M-14),i.rotation.z=-Math.cos(v*.9)*.1,f.position.set(y*2.3,2.9+Math.sin(v*1.3)*.5,M),f.rotation.z=-Math.cos(v*.9)*.5,p.position.set(0,9,M-118),e.render(t,i),!0},dispose(){for(let v of[l,c,p,x,m,g,d])v.geometry.dispose(),v.material.dispose();e.dispose(),e.forceContextLoss()}}}var Ze=n=>document.getElementById(n),Tu="pc-workshop",Iu="pc-workshop-settings",Xt=n=>`${n<0?"\u2212":""}$${Math.abs(n).toLocaleString("en-US")}`,Xr=n=>new Promise(e=>setTimeout(e,n)),Dw=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n),Kn=(n,e)=>`${n} ${e}${n===1?"":"s"}`,Px={remove:"Remove",install:"Install",cable:"Cables",clean:"Clean"},ep=matchMedia("(pointer: fine)").matches,Ix=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},wl=(n,e)=>{try{return localStorage.setItem(n,typeof e=="string"?e:JSON.stringify(e)),!0}catch{return!1}},Ut={sound:!0,music:!0,volume:.7,mouse:1,high:!0,skin:2,station:0,...Ix(Iu)},Eu=Ix(Tu),Q=null;try{Q=Kp(Eu)}catch{}var Lx=!1;try{let n=localStorage.getItem(Tu);Lx=!!n&&!Q&&wl(`${Tu}-damaged`,n)}catch{}var Dx=()=>({...gx(),cl:Mu(),view:"title",mode:"remove",held:null,light:"",screen:"",busy:"",type:"gpu",fitsOnly:!0,basket:[],focus:null,guest:null,cheers:[],warned:new Set,jobShut:innerWidth<900}),W=Dx(),kx="This browser is not letting the game save. Your shop will be gone when you close it.",Ex=!1;function ur(){if(!Q)return!0;let n=wl(Tu,Q);return!n&&!Ex&&(Ex=!0,Wt(kx)),n}var ds=()=>["room","bench","computer"].includes(W.view),At=()=>(Q&&W.view!=="title"?Q.jobs.find(n=>n.id===Q.bench):null)||null,Au=()=>At()&&!W.busy?Gp(At().pc,W.mode,W.held):[],Nx=Xn(ta(1,Math.random,!1),{case:"gust",psu:"brick1000",board:"basaltpro",cpu:"volt7",cooler:"drift360",ram1:"flux32",ram2:"flux32",ssd:"dash4000",gpu:"tiger90",fan1:"aurora",fan2:"aurora",fan3:null,sleeves:"sleeveb",strip1:"silk",strip2:null,strip3:"silk"});Object.assign(Nx,{on:!0,tidy:!0,dust:[],panel:{on:!0,screws:[!0,!0]},glow:{color:"Cyan",effect:"breathing",fault:""}});var fs=ax(Ut),_t=fs.play;for(let n of["pointerdown","keydown"])addEventListener(n,()=>{let e=!fs.on;fs.start(),e&&Ru()},!0);function Ru(){let n=ds()&&At()?.pc;fs.fans(n?.on?gs(n)-(W.busy==="mark"?0:3):0,Ne.nearness()),fs.rain(ds()&&oa(Q.day))}var Ne=ox(Ze("view"),{onAct:Fx,onMiss(n){let e=At()&&Vp(At().pc,W.mode,n);e&&Wt(e)},onHover:tp,onLook(n){Ze("prompt").innerHTML=n&&Q?`<kbd>E</kbd> ${kw(n)}`:"",Ze("cross").classList.toggle("on",!!n)},onGo(n){let e=Ux(n);e==="far"?Wt("Too far away."):e==="computer"?hr("computer"):e==="door"?qx():e==="counter"?W.guest&&Ne.guestReady()?Ww():Wt(W.guest?"Give them a second.":"Nobody here at the moment."):e.startsWith("note:")?Nw(e.slice(5)):e.startsWith("job:")?(Sl(Number(e.slice(4))),_t.part(),Wt(`${Cu(At())} is on the bench.`),ke()):e.startsWith("show:")?Vw(Number(e.slice(5))):e==="window"?Wt(Q.display.length?"There is room for one more here.":"A PC of your own would look good here."):e==="bench"&&At()?hr("bench"):Wt("Nothing here yet.")},onPause:Du,onFrame:Qw,onSound:n=>_t[n](Q?.fit.floor)}),Cu=n=>n.type==="flip"?`The ${n.subject}`:`${n.name}'s PC`;function Ox(){let n=Q.jobs.filter(e=>e.id!==Q.bench);return{spare:Ai(Q,"bench2")?n.shift():null,rest:n}}function Ux(n){let{spare:e,rest:t}=Ox(),i=n==="shelf"?t[0]:n==="bench2"&&e;return i?`job:${i.id}`:n}function kw(n){let e=Ux(n);if(e.startsWith("note:"))return"Read the note";if(e.startsWith("job:")){let t=Q.jobs.find(i=>i.id===Number(e.slice(4)));return t?`Put ${Cu(t).replace("The ","the ")} on the bench`:""}return e.startsWith("show:")?`Look at the ${Q.display[e.slice(5)]?.subject}`:e==="counter"&&W.guest&&Ne.guestReady()?W.guest.pickup?`Give ${W.guest.pickup.name} the PC`:`Talk to ${W.guest.caller.job.name}`:{counter:"Counter",bench2:"Second bench",window:"Display window",computer:"Use the computer",door:"Close up and go home",shelf:"Empty shelf",bench:At()?`Work on ${Cu(At()).replace("The ","the ")}`:"Workbench"}[e]}function Fx(n){let{pc:e}=At(),{held:t}=W,i=Ne.where(n);i&&Ne.reach(i,{part:"grab",slot:"push",paste:"push",cable:"twist",tie:"grab",dust:"spray",drain:"grab",fill:"push",screw:"turn"}[n.kind]),n.kind==="part"&&Ne.slide(n.slot,!0);let s=$p(Q,e,n,t);_t[n.kind](),Wo(),n.kind==="slot"&&(W.held=null,t.id&&!oe[t.id].rad&&(W.held=Q.items.find(r=>r.id===t.id&&r.used===t.used&&kn.some(o=>!zs(e,r.id,o)))||null)),(n.kind==="paste"||n.kind==="fill"&&!zl(e))&&(W.held=null),s&&Zf(`${oe[s.id].name} is in your stock.`),ke(),n.kind==="slot"&&Ne.slide(n.slot,!1),W.focus=null}function Ax(n){if(n==="panel")return"Side panel";let e=At().pc.parts[n],t=zt(Q,"tester")&&n!=="case"?e.broken?". Tester: faulty":". Tester: works":"";return`${oe[e.id].name}${n==="case"?"":`, ${ps(oe[e.id])}`}${t}`}function tp(n){let e=Ze("tip");e.hidden=!n,n&&(Ze("tiptext").textContent=n.target?.kind==="part"&&n.target.slot!=="panel"?`${n.target.label}. ${Ax(n.target.slot)}`:n.target?n.target.label:Ax(n.slot),Ze("ring").style.setProperty("--k",n.progress??0),Ze("ring").hidden=n.progress===void 0,e.style.left=`${Math.min(n.x+16,innerWidth-240)}px`,e.style.top=`${Math.min(n.y+16,innerHeight-90)}px`)}Ze("view").addEventListener("keydown",n=>{if(W.view!=="bench")return;let e=Au();if(["ArrowRight","ArrowDown","ArrowLeft","ArrowUp"].includes(n.key)){if(n.preventDefault(),!e.length)return Zf("Nothing to do in this mode.");let t=e.findIndex(i=>i.label===W.focus?.label&&i.i===W.focus?.i&&i.slot===W.focus?.slot);W.focus=e[(t+(n.key==="ArrowRight"||n.key==="ArrowDown"?1:-1)+e.length+(t<0&&n.key.match(/Left|Up/)?1:0))%e.length],Bx(),Zf(W.focus.label)}else if((n.key==="Enter"||n.key===" ")&&!n.repeat&&W.focus){n.preventDefault();let t=Ne.where(W.focus);if(!t)return;["screw","fill"].includes(W.focus.kind)?Ne.startHold(W.focus,t.x,t.y):Fx(W.focus)}});Ze("view").addEventListener("keyup",n=>{(n.key==="Enter"||n.key===" ")&&Ne.stopHold()});function Bx(){if(W.view==="title"||!Q){Q&&(Ne.dress(Q.fit),Ne.setRank(Wi(Q))),Ne.setPc(Nx,[],"ok"),Ne.setRoom({pcs:[],boxes:0}),Ru();return}let n=At();n?.pc.on&&(n.pc.heat=Vi(n.pc)),Ne.setPc(n?.pc,W.view==="bench"?Au():[],W.light,W.focus),lp(),Ne.setHoldTime(zt(Q,"quick")?.2:.55);let{spare:e,rest:t}=Ox(),i=r=>({id:r.id,box:r.pc.parts.case?.id});Ne.dress(Q.fit),Ne.setRank(Wi(Q)),Ne.setRoom({keepsake:Q.keepsake,pcs:t.map(i),spare:e&&i(e),boxes:Q.orders.length,shown:Q.display.map(r=>(r.pc.heat=50,r.pc))}),Ru();let{held:s}=W;W.view!=="bench"?Ne.setTool("none"):s==="paste"?Ne.setTool("paste"):s?.coolant?Ne.setTool("bottle"):s?Ne.setTool("item",s.id||"panel"):Ne.setTool({cable:"plug",clean:"can"}[W.mode]||"driver")}var Rx;function Wt(n){Ze("toast").textContent=n,Ze("toast").hidden=!1,clearTimeout(Rx),Rx=setTimeout(()=>{Ze("toast").hidden=!0},4200)}var Zf=n=>{Ze("live").textContent=n};function Jn(n,e=[["ok","OK"]],t=""){Ne.unlock();let i=Ze("dialog");return i.open&&i.close(""),i.className=t,i.innerHTML=`${n}<form method="dialog">${e.map(([s,r],o)=>`<button value="${s}" class="${o?"":"main"}" ${o?"":"autofocus"}>${r}</button>`).join("")}</form>`,i.returnValue="",i.showModal(),new Promise(s=>{i.addEventListener("close",()=>{W.view==="room"&&ep&&Ne.lock(),s(i.returnValue)},{once:!0})})}function Nw(n){let e=!Q.notes.includes(n);e&&(Q.notes.push(n),ur()),_t.page(),Jn(`<p>${zi[n].text}</p>${e?`<small>Copied into your notebook. ${Object.keys(zi).filter(t=>Q.notes.includes(t)).length} of ${Object.keys(zi).length} found.</small>`:""}`,[["ok","Put it back"]],"sticky")}function np(){let n=i=>`<article><h3>${i.title}</h3><p>${i.text}</p></article>`,e=Object.keys(zi).filter(i=>Q.notes.includes(i)).map(i=>n(zi[i])),t=Object.keys(Yr).filter(i=>Q.notes.includes(`fault:${i}`)).map(i=>n(Yr[i]));return _t.page(),Jn(`<h2>Notebook</h2>${t.length?`<h3 class="soft">Faults you have met</h3>${t.join("")}`:""}<h3 class="soft">The old owner's notes (${e.length} of ${Object.keys(zi).length})</h3>${e.join("")||"<p>Empty. He used to stick them everywhere.</p>"}`,[["ok","Close"]],"book")}function zx(){if(Ze("top").hidden=!ds(),Ze("away").hidden=W.view!=="bench"||W.cl.open,Ze("walk").hidden=W.view!=="room",Ze("top").hidden)return;let n=Jt(Q),e=Gl(Q),t=Q.ratings.length?(Q.ratings.reduce((i,s)=>i+s,0)/Q.ratings.length).toFixed(1):"\u2013";Ze("top").innerHTML=`<span id="time"></span><span>Day <b>${Q.day}</b></span><span class="${Q.cash<0?"low":""}">Cash <b>${Xt(Q.cash)}</b></span>
    <span>Level <b>${n}</b> ${e?`<progress max="${e}" value="${Q.xp}" aria-label="${Q.xp} of ${e} experience"></progress>`:""}</span><span>Rating <b>${t}${t==="\u2013"?"":" \u2605"}</b></span>
    ${W.guest?`<span class="end">At the counter <b>${(W.guest.pickup||W.guest.caller.job).name}</b></span>`:""}<span class="${W.guest?"":"end"}">Email <b>${Q.inbox.length}</b></span><button data-act="book" data-key="book">Notebook (N)</button><button data-act="pause" data-key="pause">Menu</button>`,ip()}function ip(){let n=!Q.relaxed&&Q.time>=vr-60;for(let e of document.querySelectorAll(".osclock"))e.textContent=Q.relaxed?"":Xi(Q.time);Ze("time")&&(Ze("time").innerHTML=Q.relaxed?"Relaxed":`<b class="${n?"late":""}">${Xi(Q.time)}</b>`)}function Hx(n){if(n.type==="flip")return"No deadline.";if(n.rush)return Jr(Q,n)?`Rush missed (${Xi(n.rush.by)}).`:`Rush: today by ${Xi(n.rush.by)}, for ${Xt(n.rush.extra)} extra.`;let e=Kr(Q,n),t=Gu+e;return e>1?`Due in ${e} days.`:e===1?"Due tomorrow.":e===0?"Due today.":`${Kn(-e,"day")} late. ${t>1?`They will take it back in ${t} days.`:"They will take it back in the morning."}`}var sp=n=>n.type==="flip"?`You paid ${Xt(n.paid)}. Working, it would sell for ${Xt(Mr(Q,n.pc))}.`:n.vague?`Pays ${Xt(n.pay)} plus the cost of any faulty part.`:`Pays ${Xt(n.pay)}${n.deposit?`, ${Xt(n.deposit)} of it up front for parts`:""}.`,Ow='<svg viewBox="0 0 30 26"><path d="M4 14c3 2 5 5 7 9C15 13 20 7 28 2"/></svg>';function Uw(){let n=At();if(Ze("job").hidden=W.view!=="bench"||!n,Ze("job").hidden)return;let e=Hl(n),t=n.type==="flip";Ze("job").innerHTML=`<div class="clip" aria-hidden="true"></div>${Q.jobs.length>1?`<div class="chips">${Q.jobs.map(i=>`<button data-act="bench" data-id="${i.id}" data-key="bench-${i.id}" aria-pressed="${i===n}">${i.name}</button>`).join("")}</div>`:""}
    <details ${W.jobShut?"":"open"}><summary><small>Repair ticket ${n.id}</small>${n.subject}</summary>
    <p class="soft">${t?"":`From ${n.name}. `}<span class="${!t&&Kr(Q,n)<0||Jr(Q,n)?"bad":""}">${Hx(n)}</span> ${sp(n)}</p><p>${n.text}</p>
    ${n.goals.style?Fw(n):""}<ul class="check">${e.map(i=>`<li class="${i.ok?"ok":""}"><i aria-hidden="true">${i.ok?Ow:""}</i>${i.text}<span class="sr">${i.ok?" (done)":" (not done)"}</span></li>`).join("")}</ul>
    <div class="row"><button class="main" data-act="finish" data-key="finish" ${e.some(i=>i.must&&!i.ok)?"disabled":""}>${t?"Sell it":n.inPerson?"It is ready":"Send it back"}</button><button data-act="giveup" data-key="giveup">${t?"Break for parts":"Give up"}</button>${t&&nd(Q)?`<button data-act="show" data-key="show" ${e.some(i=>i.must&&!i.ok)?"disabled":""}>Put it in the window</button>`:""}</div></details>`}function Fw(n){let e=br(n.pc,n.goals.style),t=ui[n.goals.style.theme],i=(s,r,o)=>`<div><span>${s}</span><meter min="0" max="${o}" value="${r}">${r} of ${o}</meter><b>${r}</b></div>`;return`<div class="style"><b>${t.name}: ${e.total} of 100</b>${i("Colours",e.colours,40)}${i("Lights",e.lights,25)}${i("Tidiness",e.tidy,20)}${i("Finish",e.finish,15)}</div>`}var Gx=n=>n?`You notice ${Kn(n,"thing")} wrong.`:"Nothing seems broken or unplugged.",Vx=n=>n.used?zt(Q,"tester")?n.broken?"Used, faulty":"Used, works":"Used, untested":"New";function Bw(n){if(n.panel.on)return'<p class="soft">The side panel is on.</p>';let e=(r,o,a,l,c)=>`<button class="item" data-act="hold" data-id="${r}" data-key="hold-${r}" aria-pressed="${l}" ${c?'aria-disabled="true"':""}><b>${o}</b><small>${c||a}</small></button>`,t="";if(n.parts.case&&(t+=e("panel","Side panel","Leaning on the bench",W.held==="panel","")),n.parts.cpu&&!n.parts.cooler&&!n.paste&&(t+=e("paste","Grey tube","Thermal paste",W.held==="paste","")),zl(n))for(let[r,o]of Object.entries(kp))t+=e(`coolant-${r}`,`${o} coolant`,`Squeeze ${n.coolant.level} of ${ys}`,W.held?.coolant===r,"");let i=r=>kn.filter(o=>an[o].type===oe[r.id].type).map(o=>zs(n,r.id,o)),s=Q.items.map((r,o)=>({i:r,n:o,why:i(r).every(Boolean)?i(r).at(-1):""})).sort((r,o)=>!!r.why-!!o.why);return t+=s.map(({i:r,n:o,why:a})=>e(o,oe[r.id].name,`${Vx(r)}. ${ps(oe[r.id])}`,W.held===r,a)).join(""),t+(Q.items.length?"":'<p class="soft">No parts in stock.</p>')}function zw(){let n=At();if(Ze("panel").hidden=W.view!=="bench"||!n,Ze("panel").hidden)return;let{pc:e}=n,t=Au().length,i=e.panel.on&&W.mode!=="remove"?"The side panel is on.":{remove:t?"Hold to turn a screw. Click to lift a part.":"Nothing will come off.",cable:t?Au()[0].kind==="tie"?"All plugged in, and all over the place.":"Something is unplugged.":"Every cable is plugged in and tied back.",clean:t?"Click the dust.":"No dust left. Lovely."}[W.mode];Ze("panel").innerHTML=`<div class="modes" role="group" aria-label="What to do with the PC">${Object.entries(Px).map(([s,r],o)=>`<button data-act="mode" data-id="${s}" data-key="mode-${s}" aria-pressed="${W.mode===s}">${r} <kbd>${o+1}</kbd></button>`).join("")}</div>
    <div class="tray">${W.mode==="install"?Bw(e):`<p class="soft">${i}</p>`}</div>
    <div class="test"><div class="screen"><div class="pcs" inert>${Yf($x()).replace(/ data-(act|key)="[^"]*"/g,"")}</div>${W.cl.shows==="dark"?"<span>Test screen</span>":'<button data-act="sit" data-key="sit" aria-label="Look closer at its screen"></button>'}</div>
    <p class="heard" role="status">${W.busy==="boot"?"\u2026":W.screen||(e.on?`Under load: ${Vi(e)} \xB0C, ${gs(e)} dB.`:"Switched off.")}</p>
    <div class="row"><button class="power" data-act="power" data-key="power" ${W.busy||!e.parts.board?"disabled":""}>${e.on?"Turn off":"Power"}</button>
    ${e.on?`<button class="main" data-act="sit" data-key="use" ${W.busy?"disabled":""}>Use this PC</button>`:""}</div>${e.on?Hw(e):""}</div>`}function Hw(n){let e=Gi(n);if(!e.lit.length&&!mr(n).length)return"";let{color:t,effect:i,fault:s}=n.glow;return`<fieldset class="lights"><legend>Lights</legend><div class="swatches">${Object.entries(Fs).map(([r,o])=>`<button data-act="colour" data-id="${r}" data-key="colour-${r}" aria-pressed="${t===r}" title="${r}" aria-label="${r}" style="--c:${o}">${r==="Off"?"\u2715":""}</button>`).join("")}</div>
    <p>${t}</p><label>Effect <select data-act="effect" data-key="effect">${Object.entries(Ap).map(([r,o])=>`<option value="${r}" ${i===r?"selected":""}>${o}</option>`).join("")}</select></label>
    <small>${e.leds} of ${e.budget} lights on the 5 V plugs${e.over?". That is too many: the last one flickers":""}${e.dark?`. ${Kn(e.dark,"light")} not plugged in`:""}</small>
    <div class="row"><button data-act="sync" data-key="sync">Sync all</button><button data-act="count" data-key="count">Count lights</button></div></fieldset>`}var $x=()=>({job:At(),cl:W.cl,busy:!!W.busy,seconds:cp()});function Gw(){let n=Ze("client");if(n.hidden=W.view!=="bench"||!W.cl.open||!At(),!n.hidden){let{clientWidth:e,clientHeight:t}=Ze("work");n.style.setProperty("--w",`${Math.min(e-28,(t-92)*1.6,1120)}px`),n.innerHTML=`<div class="frame"><div class="pcs">${Yf($x())}</div></div><button data-act="leave" data-key="leave">Back to the bench <kbd>E</kbd></button>`}for(let e of document.querySelectorAll(".pcs"))e.style.setProperty("--k",e.parentElement.clientWidth/960)}var rp=n=>["People walk straight past it.","People slow down to look.","People stop and point.","There are nose prints on the glass."][Wl(n.pc)];async function Vw(n){let e=Q.display[n];if(!e)return;let t=s=>oe[e.pc.parts[s].id].name;await Jn(`<h2>${e.subject}</h2><p>${t("cpu")}, ${t("gpu")}, ${Ti(e.pc)} GB.</p><p>${rp(e)} <span class="soft">Appeal ${Wl(e.pc)}.</span></p>`,[["","Leave it there"],["yes",`Sell for ${Xt(Mr(Q,e.pc))}`]])&&Wx(n)}function Wx(n){let e=d0(Q,n);ke(),hp(e)}function $w(){let n=Wi(Q);for(let t of t0(Q))W.cheers.push(`Goal reached: ${wi[t].name}. ${Xt(wi[t].cash)} richer.`);let e=Wi(Q);e>(W.rank??n)&&W.cheers.push(`Your shop is now \u201C${Hi[e].name}\u201D. There is a new frame on the wall.`),W.rank=e}function Lu(){let{came:n,left:e,caller:t,pickup:i}=n0(Q);e&&(Ne.guestTakes(!0),Ne.guestReact("cross"),Wt(`${e} got tired of waiting and left.`)),n&&(_t.bell(),Wt(t?`${t.job.name} comes in, carrying a PC.`:`${i.name} is here for the PC.`)),W.guest=t?{caller:t}:i?{pickup:i}:null;let s=t?.job||i;Ne.setGuest(s?{key:t?`in${s.id}`:`out${s.name}${s.at}`,name:s.name,box:t?s.pc.parts.case.id:s.box,bringing:!!t}:null),(n||e)&&zx()}async function Ww(){Ne.faceGuest();let{caller:n,pickup:e}=W.guest;if(e)return Xw(e);let t=n.job,i=Q.jobs.length>=Hs(Q);Ne.guestTalk(Math.min(6,t.text.length/22)),_t.chat(t.name,t.text.length);let s=await Jn(`<h2>${t.name}${t.rush?' <span class="tag">Rush</span>':""}</h2><p class="speech">\u201C${t.text}\u201D</p><p><b>${sp(t)}</b> ${t.rush?`${Xt(t.rush.extra)} more if it is ready by ${Xi(t.rush.by)} today.`:`You would have ${Kn(ia(Q,t),"day")}.`}</p>${i?'<p class="bad">There is no room for another PC. Finish one first.</p>':""}`,i?[["","Ask them to wait"],["no","Turn them away"]]:[["yes","Take the job"],["","Ask them to wait"],["no","Turn them away"]],"talk");if(s==="yes"){let r=i0(Q);if(r)return Wt(r);_t.slot(),Wt(`${t.name} leaves the PC with you.`)}else s==="no"&&(s0(Q),Ne.guestTakes(!0));s&&(Lu(),ke())}async function Xw(n){let e=Qu(Q,n),t=e.stars>=4?"happy":"cross",i=e.finale===hi.length?"":e.words;ke(),e.finale===hi.length&&(await qw(),Ne.guestTakes(!1)),Ne.guestReact(e.finale===hi.length?"happy":t),Ne.guestTalk(2.2),i&&_t.chat(e.name,i.length),await hp(e,i,"talk"),Lu(),ke()}async function qw(){for(let[e,t]of Fu.entries())await Jn(e?`<p>${t}</p>`:`<p class="soft">${t}</p>`,[["ok",e<Fu.length-1?"\u2026":"Thank you"]],"letter");let{tally:n}=Q;await Jn(`<h1>First Boot</h1><p>It took you ${Kn(Q.day,"day")}.</p><p>${Kn(n.served,"PC")} sent home, ${n.counter} of them over the counter.</p><p>${Kn(n.flips,"wreck")} brought back to life. ${Kn(Q.goals.length,"goal")} reached.</p><p class="sign">The shop stays open for as long as you like.</p>`,[["ok","Carry on"]],"credits")}var bl=new Map;function Yw(n){let e=JSON.stringify([n,Q.day]);return bl.has(e)||(bl.size>30&&bl.clear(),bl.set(e,Ne.photoRoom(n,520,260))),bl.get(e)}var jw=()=>({state:Q,ui:W,prefs:Ut,pc:At()?.pc,money:Xt,many:Kn,payText:sp,condition:Vx,wrongText:Gx,showText:rp,photo:Ne.photo,photoPc:Ne.photoPc,photoRoom:Yw,stations:fs.stations});function Zw(){let n=Ze("computer");if(n.hidden=W.view!=="computer",n.hidden)return;let e=Ne.glass(),t=e.w<880||e.h<500,{clientWidth:i,clientHeight:s}=Ze("stage"),r=t?i:e.w,o=t?s:e.h;n.className=t?"small":"",n.style.width=`${r}px`,n.style.height=`${o}px`,xx(r,o,t);let a=new Map([...n.querySelectorAll("[data-scroll]")].map(l=>[l.dataset.scroll,[l.scrollTop,l.scrollLeft]]));n.innerHTML=Mx(jw());for(let l of n.querySelectorAll("[data-scroll]"))a.has(l.dataset.scroll)&&([l.scrollTop,l.scrollLeft]=a.get(l.dataset.scroll));ip()}function Kw(){Ze("title").hidden=W.view!=="title",Ze("go-on").hidden=!Q,Q&&(Ze("go-on").textContent=`Continue: day ${Q.day}, ${Xt(Q.cash)}`)}function ke(){let n=document.activeElement,e=n?.dataset?.key,t=n?.type==="search"?n.selectionStart:null,i=W.view!=="title"&&At()?.pc;i&&!W.busy&&i.on!==(W.cl.shows==="desk")&&(i.on||W.cl.shows==="desk")&&(W.cl={...Mu(),open:W.cl.open&&i.on,shows:i.on?"desk":"dark"}),Kw(),zx(),Uw(),zw(),Gw(),Zw();let s=e&&(document.querySelector(`#client:not([hidden]) [data-key="${e}"], #computer:not([hidden]) [data-key="${e}"]`)||document.querySelector(`[data-key="${e}"]`));s&&(s.focus({preventScroll:!0}),t!==null&&s.setSelectionRange(t,t)),ds()&&$w(),Bx(),ds()&&ur()}var jf=0,Cx=0,Kf=-1,Jw=()=>ds()&&!Ze("dialog").open&&!document.hidden;function Qw(n){if(!Q||!ds()||((Cx+=n)>.25&&(Cx=0,Ru()),!Jw()))return;W.cheers.length&&Ze("toast").hidden&&(_t.good(),Wt(W.cheers.shift())),Q.time+=n*Op,jf+=n,jf>5&&(jf=0,ur());let e=Math.floor(Q.time);if(e===Kf)return;if(Kf=e,Lu(),Q.relaxed){let s=new Date;Ne.setClock(11.5,s.getHours()+s.getMinutes()/60);return}Ne.setClock(Q.time/60),ip();let t=(s,r)=>{W.warned.has(s)||(W.warned.add(s),_t.bell(),Wt(r))};Q.time>=vr-60&&t("hour","One hour until closing."),Q.time>=vr-15&&t("soon","Fifteen minutes until closing.");let i=W.guest?.caller;i&&i.until-Q.time<=20&&!i.job.finale&&t(`wait${i.job.id}`,`${i.job.name} is looking at the door.`);for(let s of Q.jobs)s.rush&&!Jr(Q,s)&&s.rush.by-Q.time<=30&&t(`rush${s.id}`,`${s.name} needs that PC by ${Xi(s.rush.by)}.`);Q.time>=vr&&!W.busy&&qx()}var op=!1,Xx=n=>{W.view==="night"&&(n.preventDefault(),op=!0)};addEventListener("keydown",Xx);addEventListener("pointerdown",Xx);async function wu(n,e=()=>{}){let t=performance.now();for(let i=0;i<1;)i=op?1:Math.min((performance.now()-t)/1e3/n,1),e(i),i<1&&await Xr(16)}async function qx(){let n=Q.relaxed?16.5:Q.time/60,e=Q.day,t=!Q.relaxed&&Q.time>=vr,i=y0(Q);Ne.setGuest(null,!0),W.guest=null,ur(),op=!1,Wo(),Object.assign(W,{view:"night",held:null,focus:null,warned:new Set}),Ne.unlock(),tp(null),Ze("toast").hidden=!0,Ne.setView("door"),ke(),await wu(1.1),_t.click(),Ne.setLamps(0),await wu(.5),await wu(3,r=>Ne.setClock(n+(21.5-n)*r)),await wu(.6);let s=Q.jobs.filter(r=>r.type!=="flip"&&Kr(Q,r)<=0);Ze("night").innerHTML=`<div><p class="soft">${t?"Closing time":"You lock up"}</p><h2>Day ${e}</h2><p class="big ${i.earned<0?"low":""}">${i.earned<0?"":"+"}${Xt(i.earned)} <small>in the till</small></p>
    <ul><li>${Kn(i.done,"PC")} finished</li>${i.handed.map(r=>`<li>${r.name} collected a PC at the door: ${Xt(r.due)}, ${r.stars} \u2605</li>`).join("")}${i.level?`<li>You reached level ${i.level}</li>`:""}${i.puddles?'<li class="low">There is a puddle on the shelf. A loop has run dry.</li>':""}${i.collected.map(r=>`<li class="low">${r.name} got tired of waiting and took the PC back${r.cost>0?`: ${Xt(-r.cost)}`:""}</li>`).join("")}${i.bill?`<li>Rent and power: ${Xt(-i.bill)}</li>`:""}<li>${Kn(i.mail,"new email")} for the morning</li>${i.delivered?`<li>${Kn(i.delivered,"part")} on the doorstep</li>`:""}${s.map(r=>`<li class="low">${Cu(r)}: ${Hx(r).replace(/^./,o=>o.toLowerCase())}</li>`).join("")}</ul>
    <button class="main" id="morning">Open up on day ${Q.day}</button></div>`,Ze("night").classList.add("on"),Ze("morning").focus({preventScroll:!0}),Ze("morning").onclick=async()=>{Ze("morning").onclick=null,Ze("fade").classList.add("on"),await Xr(450),Ze("night").classList.remove("on"),ap(),await Xr(80),Ze("fade").classList.remove("on"),_t.bell()}}function ap(){Kf=-1,Ne.setLamps(1),Ne.setClock(Q.relaxed?11.5:Q.time/60),Ne.setRain(oa(Q.day)),W.view="room",W.sat=!1,Ne.setGuest(null,!0),Lu(),Ne.setView("room",!0),ke(),ep&&Ne.lock()}function Yx(){W=Dx(),Ne.unlock(),Ne.setGuest(null,!0),Ne.setLamps(.1),Ne.setRain(!1),Ne.setClock(20.2),Ne.setView("title",!0),ke()}async function e2(){let n=await Jn(`<h2>New shop</h2>${Q?`<p class="bad">This replaces your shop on day ${Q.day}.</p>`:""}<p><b>Normal:</b> the shop is open from 9:00 to 18:00, about eight minutes. Rush jobs pay extra.</p><p><b>Relaxed:</b> no clock. You go home when you feel like it.</p>`,[["normal","Normal"],["relaxed","Relaxed"],["","Back"]]);n&&(Q=Ku(Math.random,n==="relaxed"),Eu=Q,Ne.setView("door",!0),ap(),Jn(`<p>The shop is yours now. The kettle works. The rest you will have to find out.</p><p>I left notes. I never was much good at explaining.</p><p class="sign">R.</p>
    <table class="controls"><tr><td><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></td><td>Walk</td></tr><tr><td>Mouse</td><td>Look</td></tr><tr><td><kbd>E</kbd> or click</td><td>Use, and step away again</td></tr><tr><td><kbd>N</kbd></td><td>Notebook</td></tr><tr><td><kbd>Esc</kbd></td><td>Pause</td></tr></table>`,[["ok","Go in"]],"letter"))}function t2(){let n=Eu?.v===1;Eu=Q,Ne.setView("door",!0),ap(),n&&Jn("<h2>The shop has been refitted</h2><p>Your cash, level, tools and stock came with you. The PCs you were working on went back to their owners.</p>")}function jx(){return Jn(`<h2>Settings</h2><label class="tick"><input type="checkbox" data-act="sound" ${Ut.sound?"checked":""}> Sound</label>
    <label class="tick"><input type="checkbox" data-act="music" ${Ut.music?"checked":""}> Music</label>
    <label class="tick">Volume <input type="range" data-act="volume" min="0" max="1" step="0.05" value="${Ut.volume}"></label>
    <label class="tick"><input type="checkbox" data-act="high" ${Ut.high?"checked":""}> High quality graphics</label>
    <label class="tick"><input type="checkbox" data-act="full" ${document.fullscreenElement?"checked":""}> Full screen</label>
    <div class="tick">Your hands <div class="swatches">${$r.map((n,e)=>`<button data-act="skin" data-id="${e}" aria-pressed="${Ut.skin===e}" aria-label="Skin tone ${e+1} of ${$r.length}" style="--c:#${n.toString(16)}"></button>`).join("")}</div></div>
    <label class="tick">Mouse speed <input type="range" data-act="mouse" min="0.3" max="2.5" step="0.1" value="${Ut.mouse}"></label>`,[["ok","Done"]])}async function Du(){if(!ds()||Ze("dialog").open)return;let n=await Jn(`<h2>Paused</h2><p class="soft">${Q.relaxed?"":"The clock has stopped. "}${ur()?"Your shop is saved.</p>":`</p><p class="bad">${kx}</p>`}`,[["","Carry on"],["book","Notebook"],["set","Settings"],["quit","Quit to title"]],"stack");n==="book"&&await np(),n==="set"&&await jx(),n==="quit"?(ur(),Yx()):n&&Du()}function Ml(){fs.apply(),wl(Iu,Ut)}function lp(){let n=$t[Q?.fit.sleeves||"rolled"];Ne.setHands({skin:$r[Ut.skin]??$r[2],sleeve:n.tone,short:!!n.short})}function Jf(){lp(),Ne.setQuality(Ut.high),Ne.setMouseSpeed(Ut.mouse),fs.apply(),wl(Iu,Ut)}function hr(n){W.view=n,W.cl.open=!1,n==="computer"&&!W.sat&&(W.sat=!0,bu(W,"mail")),Ne.setView(n==="computer"?"desk":n),n!=="room"?Ne.unlock():ep&&Ne.lock(),tp(null),ke()}function Wo(){Object.assign(W,{light:"",screen:"",cl:Mu()})}function Sl(n){Q.bench=n,Wo(),Object.assign(W,{mode:"remove",held:null,focus:null})}async function n2(){let{pc:n}=At();if(n.on){_t.click(),n.on=!1,Wo(),ke();return}let e=_r(n),{open:t}=W.cl;Wo(),Object.assign(W,{busy:"boot",held:null}),W.cl.open=t;let i=async(r,o)=>{W.cl.shows=r,ke(),await Xr(o)};_t.click();let s=e.light!=="none";if(s){let r=["cpu","dram","vga","boot"];for(let o of r){if(W.light=o,o==="boot"&&(W.cl.shows="post"),ke(),await Xr(o==="boot"?700:330),e.light===o||e.light==="all"){s=!1;break}_t.beep(r.indexOf(o))}}else ke(),await Xr(700);s&&(W.light="ok",await i("logo",900),e.ok||await i("desk",900)),Wp(n),Object.assign(W,{busy:"",light:e.light,screen:e.text+(!e.ok&&zt(Q,"ear")?`<br>${Gx(Bl(n))}`:"")}),W.cl.shows=e.ok?"desk":e.light==="boot"?"nodisk":["cpu","dram","vga","all"].includes(e.light)?"nosignal":"dark",e.ok&&n.virus&&(W.cl.ads=[0,1,2].map(r=>(Q.bench+r*2)%Si.length)),W.cl.shows==="dark"&&(W.cl.open=!1),_t[e.ok?"good":/gurgl/.test(e.text)?"gurgle":"bad"](),!e.ok&&!Q.notes.includes(`fault:${e.light}`)&&(Q.notes.push(`fault:${e.light}`),Wt("A new page in your notebook.")),ke()}var cp=()=>zt(Q,"prep")?1:2;async function i2(){let{pc:n}=At(),{cl:e}=W;Object.assign(e,{app:"sieve",stage:"run",note:"",picks:[]}),W.busy="scan",ke(),await Xr(cp()*1e3),W.busy="";let t=Qp(n);Object.assign(e,t.length?{stage:"found"}:{stage:"done",note:"Nothing odd in here. This PC is clean."}),_t[t.length?"page":"good"](),ur(),ke()}function s2(){let{cl:n}=W,{gone:e,lost:t,left:i}=e0(At(),n.picks),s=t.length?` ${t.join(" and ")} went too. That was not junk.`:"";n.picks=[],i?n.note=`Removed ${e}.${s} Something is still busy in here.`:Object.assign(n,{stage:"done",ads:[],note:`Removed ${e}. This PC is clean.${s}`}),_t[t.length?"bad":i?"cable":"good"](),ke()}async function r2(){let{pc:n}=At(),{cl:e}=W,t=Bs(n);Object.assign(e,{app:"mark",stage:"run",skip:!1}),W.busy="mark",ke();let i=null;try{i=Tx(Su(t))}catch{}let s=performance.now(),r=cp()*2.5;for(let o=0;i&&o<r&&!e.skip;o=(performance.now()-s)/1e3){if(i.draw(o))for(let a of document.querySelectorAll("canvas.fm")){let l=a.getContext("2d");l.drawImage(i.canvas,0,0,a.width,a.height),l.font="700 22px system-ui, sans-serif",l.fillStyle="#fff",l.fillText(`${Math.max(1,Math.round(Su(t)*(.93+Math.random()*.14)))} fps`,16,32)}await new Promise(a=>{setTimeout(a,100),requestAnimationFrame(a)})}i?.dispose(),n.score=t,W.busy="",e.stage="done",_t.good(),ke()}function o2(){let n=g0(Q,At());n&&(Sl(Q.bench),Q.jobs.length?ke():hr("room"),n.waiting?(_t.good(),Wt(`You ring ${n.name}, who is on the way to collect it.`)):hp(n))}function hp(n,e="",t=""){_t.cash();let i=n.level?[...Object.values(oe),...Object.values(on),...Object.values($t)].filter(r=>r.level===n.level).map(r=>r.name):[],s=[`${n.name==="R."?"He pays":"Paid"} ${Xt(n.pay)}`,n.refund&&`${Xt(n.refund)} for the faulty parts`,n.extra&&`${Xt(n.extra)} for the rush`,n.praise&&`${Xt(n.praise)} because it looks ${n.style>=90?"incredible":"great"}`,n.tip&&`a tip of ${Xt(n.tip)}`].filter(Boolean).join(", plus ");return Jn(`${e?`<p class="speech">\u201C${e}\u201D</p>`:""}${n.type==="flip"?`<h2>Sold for ${Xt(n.pay)}</h2><p>That is ${n.profit<0?`${Xt(-n.profit)} less`:`${Xt(n.profit)} more`} than you paid, before parts.</p>`:`<h2>${n.stars===5?`${n.name} is delighted`:n.stars===4?`${n.name} says thanks`:`${n.name} is not impressed`}</h2><p class="stars" aria-label="${n.stars} out of 5 stars">${Dw(n.stars)}</p><p>${s}.${n.missed?" The rush was missed.":""}${n.lost?` ${n.lost===1?"One of their files is":"Some of their files are"} missing.`:""}${n.late?` It was ${Kn(n.late,"day")} late.`:""}</p>`}
    <p>You earned ${n.xp} experience.</p>${n.level?`<h3>Level ${n.level}</h3><p>${i.length?`Now available: ${i.join(", ")}.`:"Harder jobs are on their way."}</p><p>You have ${Kn(ra(Q),"skill point")} to spend at the computer.</p>`:""}`,[["ok","Next"]],t)}var Qf={skin(n){Ut.skin=Number(n);for(let e of document.querySelectorAll("[data-act=skin]"))e.setAttribute("aria-pressed",e.dataset.id===n);lp(),wl(Iu,Ut)},book:np,pause:Du,away:()=>hr("room"),"go-on":t2,"new-shop":e2,settings:jx,app(n){bu(W,n),ke()},task(n){_x(W,n),ke()},"all-away":()=>{bx(W),ke()},"win-close":n=>{Xf(W,n),ke()},"win-min":n=>{W.win.find(e=>e.app===n).min=!0,ke()},folder(n){W.folder=n,W.mailAt=null,ke()},mail(n){W.mailAt=Number(n)||null;let e=[...Q.inbox,...Q.mails].find(t=>t.id===W.mailAt);e&&(e.read=!0),ke()},bin(n){Q.mails=Q.mails.filter(e=>e.id!==Number(n)),W.mailAt=null,ke()},site(n){Wf(W,n),ke()},back(){yx(W),ke()},product(n){W.past.push({site:"parts",at:W.shop.at,page:W.shop.page}),Object.assign(W.shop,{at:n,page:""}),ke()},basket(){W.past.push({site:"parts",at:W.shop.at,page:W.shop.page}),Object.assign(W.shop,{at:"",page:"basket"}),ke()},node(n){W.node=n,ke()},planat(n){W.planAt=n,ke()},shelfat(n){W.shelfAt=W.shelfAt===n?"":n,ke()},kind(n){W.kind=n,ke()},tune(){Ut.music=!(Ut.music&&Ut.sound),Ut.music&&(Ut.sound=!0),Ml(),ke()},station(n){Ut.station=(Ut.station+Number(n)+fs.stations.length)%fs.stations.length,Ut.music=Ut.sound=!0,Ml(),ke()},sit(){W.cl.open=!0,ke()},leave(){W.cl.open=!1,ke()},run(n){Object.assign(W.cl,{app:n,stage:n==="sieve"&&At().pc.found?"found":"idle",note:""}),ke()},ad(n){W.cl.ads.splice(n,1),ke()},bait(){W.cl.ads.length<7&&W.cl.ads.push(Math.floor(Math.random()*Si.length)),_t.bad(),ke()},snoop:()=>Wt("Best not. It is not your folder."),sweep:s2,skip(){W.cl.skip=!0},mode(n){W.mode=n,W.held=null,W.focus=null,At().pc.on&&(At().pc.on=!1,Wo()),ke()},hold(n){if(n.startsWith("coolant-")){let i=n.slice(8);return W.held=W.held?.coolant===i?null:{coolant:i},W.focus=null,ke()}let e=n==="panel"||n==="paste"?n:Q.items[n],{pc:t}=At();if(e.id){let i=kn.filter(s=>an[s].type===oe[e.id].type).map(s=>zs(t,e.id,s));if(i.every(Boolean))return Wt(i.at(-1))}W.held=W.held===e?null:e,W.focus=null,ke()},bench:n=>{Sl(Number(n)),ke()},colour(n){At().pc.glow.color=n,_t.cable(),ke()},sync(){let{glow:n}=At().pc;n.fault==="odd"?(n.fault="",_t.good()):_t.cable(),ke()},count(){let{glow:n}=At().pc;n.fault==="half"?(n.fault="",_t.good()):_t.cable(),ke()},power:n2,scan:i2,mark:r2,finish:o2,async giveup(){let n=At(),e=n.type==="flip",t=id(n);await Jn(e?"<h2>Break it for parts?</h2><p>Every part goes into your stock, working or not.</p>":`<h2>Send it back unfinished?</h2><p>${n.name} gives you one star${n.deposit?` and gets the ${Xt(n.deposit)} deposit back`:""}.</p>${t?`<p class="bad">Parts are missing from the PC. You will be charged ${Xt(t)} for them.</p>`:""}`,[["yes",e?"Break it up":"Give up"],["","Keep working"]])&&(sd(Q,n),Sl(Q.bench),Q.jobs.length?ke():hr("room"))},accept(n){let e=ed(Q,Number(n));if(e)return Wt(e);_t.knock(),Wt("Someone knocks, and leaves a PC."),ke()},used(n){let e=p0(Q,Number(n));if(e)return Wt(e);_t.knock(),Wt("It is yours now. For better or worse."),ke()},type:n=>{W.type=n,Object.assign(W.shop,{find:"",at:"",page:""}),ke()},add:n=>{W.basket.push(n),_t.cable(),ke()},drop:n=>{W.basket.splice(W.basket.indexOf(n),1),ke()},buy(n){let e=r0(Q,W.basket,n);if(e)return Wt(e);W.basket=[],_t[n==="fast"?"bell":"cable"](),Wt(n==="fast"?"A courier drops the parts in your stock.":"Ordered for tomorrow."),ke()},sell(n){let e=Q.items[n];W.held===e&&(W.held=null),o0(Q,e),_t.cable(),ke()},fit(n){let e=!Ai(Q,n),t=h0(Q,n);if(t)return Wt(t);_t[e?"hammer":"click"](),ke()},show(){let n=At();u0(Q,n)&&(_t.good(),Sl(Q.bench),Wt(rp(Q.display.at(-1))),Q.jobs.length?ke():hr("room"))},unshow:n=>Wx(Number(n)),upgrade(n){let e=a0(Q,n);if(e)return Wt(e);_t.good(),ke()}};document.addEventListener("click",n=>{let e=n.target.closest("button[data-act]");!e||W.busy&&!["skip","sit","leave"].includes(e.dataset.act)||(e.closest("#computer, #client")&&_t.tap(),Qf[e.dataset.act](e.dataset.id))});var Pu=!1;addEventListener("pointerdown",()=>{Pu=!0},!0);addEventListener("keydown",()=>{Pu=!1},!0);document.addEventListener("input",n=>{let{act:e}=n.target.dataset,t=n.target.checked;if(e==="effect"&&(At().pc.glow.effect=n.target.value,Pu&&n.target.blur(),ke()),e==="find"&&(Object.assign(W.shop,{find:n.target.value,at:"",page:""}),ke()),e==="sort"&&(W.shop.sort=n.target.value,Pu&&n.target.blur(),ke()),e==="pick"){let i=Number(n.target.dataset.id);W.cl.picks=t?[...W.cl.picks,i]:W.cl.picks.filter(s=>s!==i),ke()}e==="fits"&&(W.fitsOnly=t,ke()),e==="sound"&&(Ut.sound=t,Ml()),e==="music"&&(Ut.music=t,Ml()),e==="volume"&&(Ut.volume=Number(n.target.value),Ml()),e==="high"&&(Ut.high=t,Jf()),e==="mouse"&&(Ut.mouse=Number(n.target.value),Jf()),e==="full"&&(t?document.documentElement.requestFullscreen():document.exitFullscreen()).catch(()=>{n.target.checked=!t})});addEventListener("keydown",n=>{if(!(n.repeat||W.busy||!ds()||Ze("dialog").open||n.ctrlKey||n.metaKey||n.altKey)&&!(n.target.closest?.("select, input[type=search]")&&n.key!=="Escape")){if(W.view==="bench"&&W.cl.open&&(n.code==="KeyE"||n.key==="Escape"))return Qf.leave();n.code==="KeyE"&&(W.view==="room"?Ne.use():hr("room")),n.code==="KeyN"&&np(),n.key==="Escape"&&(W.view==="room"?Du():W.view==="computer"&&vx(W)?ke():hr("room")),W.view==="bench"&&!W.cl.open&&/^Digit[1-4]$/.test(n.code)&&At()&&Qf.mode(Object.keys(Px)[n.code.at(-1)-1])}});function Zx(n){let e=Ze("stick").getBoundingClientRect(),t=(n.clientX-e.left)/e.width*2-1,i=(n.clientY-e.top)/e.height*2-1,s=Math.max(1,Math.hypot(t,i));t/=s,i/=s,Ze("stick").style.setProperty("--x",t),Ze("stick").style.setProperty("--y",i),Ne.setStick(t,i)}function a2(){Ze("stick").style.setProperty("--x",0),Ze("stick").style.setProperty("--y",0),Ne.setStick(0,0)}Ze("stick").addEventListener("pointerdown",n=>{Ze("stick").setPointerCapture(n.pointerId),Zx(n)});Ze("stick").addEventListener("pointermove",n=>{n.buttons&&Zx(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Ze("stick").addEventListener(n,a2);Ze("job").addEventListener("toggle",n=>{W.jobShut=!n.target.open},!0);addEventListener("pagehide",()=>{ds()&&ur()});Sx(Ze("computer"),()=>W);addEventListener("resize",()=>{Q&&["computer","bench"].includes(W.view)&&ke()});Jf();Yx();Lx&&Jn("<h2>Your shop could not be opened</h2><p>The save is damaged. A copy has been kept in this browser, and you can start a new shop.</p>");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
