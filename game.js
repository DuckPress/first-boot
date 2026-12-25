(()=>{var ge={ember2:{type:"cpu",name:"Ember 2",price:80,level:1,socket:"E1",speed:75,watts:55},ember3:{type:"cpu",name:"Ember 3",price:110,level:1,socket:"E1",speed:95,watts:65},ember5:{type:"cpu",name:"Ember 5",price:190,level:2,socket:"E1",speed:150,watts:105},ember5x:{type:"cpu",name:"Ember 5X",price:235,level:3,socket:"E1",speed:165,watts:110},ember7:{type:"cpu",name:"Ember 7",price:290,level:4,socket:"E1",speed:185,watts:125},volt3:{type:"cpu",name:"Volt 3",price:175,level:3,socket:"V2",speed:140,watts:65},volt5:{type:"cpu",name:"Volt 5",price:240,level:3,socket:"V2",speed:170,watts:95},volt7:{type:"cpu",name:"Volt 7",price:380,level:5,socket:"V2",speed:210,watts:120},volt7c:{type:"cpu",name:"Volt 7 Cool",price:410,level:6,socket:"V2",speed:200,watts:75},volt9:{type:"cpu",name:"Volt 9",price:560,level:7,socket:"V2",speed:250,watts:170},volt9x:{type:"cpu",name:"Volt 9X",price:760,level:9,socket:"V2",speed:290,watts:190},moss:{type:"board",name:"Moss E1",price:70,level:1,socket:"E1",ram:"DDR4",fans:1,rgb:0,argb:0,short:!0,tones:["green","blue"],about:"office board"},slate:{type:"board",name:"Slate E1",price:90,level:1,socket:"E1",ram:"DDR4",fans:2,rgb:1,argb:0,short:!0,tones:["black","grey"],about:"budget board"},slatepro:{type:"board",name:"Slate Pro E1",price:140,level:3,socket:"E1",ram:"DDR4",fans:3,rgb:1,argb:1,tones:["grey","brown","black"],about:"tough board"},flint:{type:"board",name:"Flint V2",price:125,level:3,socket:"V2",ram:"DDR5",fans:1,rgb:1,argb:1,tones:["black","grey","cyan"],about:"everyday board"},basalt:{type:"board",name:"Basalt V2",price:160,level:3,socket:"V2",ram:"DDR5",fans:2,rgb:0,argb:2,leds:12,tones:["white","silver","wood"],about:"studio board"},basaltpro:{type:"board",name:"Basalt Pro V2",price:245,level:6,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:3,leds:20,tones:["black","silver"],about:"flagship board"},veil:{type:"board",name:"Veil V2",price:220,level:7,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:2,tones:["white","silver"],about:"clean-front board"},anvil:{type:"board",name:"Anvil V2",price:330,level:9,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:2,leds:8,tones:["black","brass"],about:"overclocking board"},swift8:{type:"ram",name:"Swift 8 GB",price:30,level:1,ram:"DDR4",gb:8,tall:31,bare:!0,color:2779973,tones:["green"]},swift16:{type:"ram",name:"Swift 16 GB",price:55,level:1,ram:"DDR4",gb:16,tall:35,color:2303787,tones:["black"]},swift16w:{type:"ram",name:"Swift Glow 16 GB",price:72,level:3,ram:"DDR4",gb:16,tall:44,leds:10,color:15659248,tones:["white"]},swift32:{type:"ram",name:"Swift 32 GB",price:105,level:3,ram:"DDR4",gb:32,tall:35,color:11740702,tones:["red","black"]},flux16:{type:"ram",name:"Flux 16 GB",price:85,level:3,ram:"DDR5",gb:16,tall:35,color:2303787,tones:["black"]},flux32:{type:"ram",name:"Flux 32 GB",price:150,level:5,ram:"DDR5",gb:32,tall:44,leds:12,color:2896182,tones:["black","grey"]},flux32w:{type:"ram",name:"Flux Glow 32 GB",price:168,level:5,ram:"DDR5",gb:32,tall:44,leds:12,color:15922420,tones:["white"]},flux64:{type:"ram",name:"Flux 64 GB",price:290,level:8,ram:"DDR5",gb:64,tall:56,leds:12,color:10134699,tones:["silver","black"]},pika40:{type:"gpu",name:"Pika 40",price:110,level:1,speed:45,watts:60,length:168,high:115,thick:40,noise:27,shape:"single",color:10135472,tones:["black","silver"]},pika50:{type:"gpu",name:"Pika 50",price:160,level:1,speed:60,watts:75,length:200,high:115,thick:40,noise:29,shape:"single",color:15328472,tones:["black"]},pika60:{type:"gpu",name:"Pika 60",price:250,level:1,speed:90,watts:150,length:230,high:123,thick:50,noise:31,shape:"dual",color:15774761,tones:["black","yellow"]},lynx65:{type:"gpu",name:"Lynx 65",price:340,level:2,speed:115,watts:180,length:260,high:111,thick:40,noise:33,shape:"blower",color:7323616,tones:["black","blue"]},lynx70:{type:"gpu",name:"Lynx 70",price:450,level:3,speed:140,watts:220,length:290,high:134,thick:51,noise:33,shape:"dual",color:4168664,tones:["black","blue"]},lynx70q:{type:"gpu",name:"Lynx 70 Quiet",price:510,level:4,speed:140,watts:200,length:305,high:138,thick:65,noise:25,shape:"triple",shell:15264746,color:9413526,tones:["white","silver"]},lynx80:{type:"gpu",name:"Lynx 80",price:620,level:4,speed:170,watts:270,length:315,high:138,thick:65,noise:34,shape:"triple",leds:14,color:3108784,tones:["black","grey"]},lynx80w:{type:"gpu",name:"Lynx 80 Hydro",price:780,level:8,speed:178,watts:270,length:260,high:153,thick:29,noise:0,shape:"water",water:!0,color:14015970,tones:["silver","black"]},tiger85:{type:"gpu",name:"Tiger 85",price:750,level:5,speed:190,watts:300,length:304,high:137,thick:40,noise:35,shape:"slim",leds:10,color:15764043,tones:["black","silver"]},tiger90:{type:"gpu",name:"Tiger 90",price:900,level:6,speed:215,watts:340,length:340,high:142,thick:68,noise:36,shape:"flagship",leds:20,color:14837820,tones:["black","red"]},tiger95:{type:"gpu",name:"Tiger 95",price:1400,level:9,speed:260,watts:420,length:355,high:149,thick:75,noise:37,shape:"flagship",leds:24,color:12724269,tones:["black","red"]},brick450:{type:"psu",name:"Brick 450",price:45,level:1,watts:450,noise:28,grade:"bare"},brick550:{type:"psu",name:"Brick 550",price:60,level:1,watts:550,noise:28,grade:"bare"},brick650:{type:"psu",name:"Brick 650",price:80,level:2,watts:650,noise:27,grade:"black"},hush650:{type:"psu",name:"Hush 650",price:125,level:3,watts:650,noise:15,grade:"white"},brick750:{type:"psu",name:"Brick 750",price:100,level:3,watts:750,noise:27,grade:"black"},hush850:{type:"psu",name:"Hush 850",price:175,level:5,watts:850,noise:15,grade:"white"},brick1000:{type:"psu",name:"Brick 1000",price:170,level:5,watts:1e3,noise:28,grade:"best"},brick1200:{type:"psu",name:"Brick 1200",price:240,level:8,watts:1200,noise:29,grade:"best"},puck:{type:"cooler",name:"Puck",price:20,level:1,resist:.42,height:47,noise:38,shape:"round",tones:["silver","black"]},disc:{type:"cooler",name:"Saucer",price:35,level:1,resist:.36,height:75,noise:35,shape:"flat",tones:["silver","black"]},petal:{type:"cooler",name:"Petal",price:45,level:2,resist:.34,height:62,noise:33,shape:"flower",tones:["pink","silver"]},tower:{type:"cooler",name:"Tower",price:60,level:2,resist:.28,height:150,noise:28,shape:"tower",tones:["silver","black"]},arch:{type:"cooler",name:"Archway",price:75,level:3,resist:.29,height:134,noise:26,shape:"arch",tones:["black","silver"]},whisper:{type:"cooler",name:"Whisper Tower",price:95,level:4,resist:.3,height:152,noise:20,shape:"tower",pair:!0,tones:["white","silver"]},twin:{type:"cooler",name:"Twin Peak",price:85,level:4,resist:.25,height:155,noise:30,shape:"dual",tones:["black","silver"]},drift240:{type:"cooler",name:"Drift 240",price:110,level:4,resist:.2,height:55,noise:27,shape:"aio",rad:240,leds:12,tones:["black"]},glacier:{type:"cooler",name:"Glacier",price:110,level:5,resist:.22,height:165,noise:27,shape:"dual",tones:["silver","blue"]},monolith:{type:"cooler",name:"Monolith",price:110,level:5,resist:.44,height:158,noise:0,shape:"fanless",tones:["black"]},drift280:{type:"cooler",name:"Drift 280",price:130,level:5,resist:.19,height:55,noise:26,shape:"aio",rad:280,leds:12,white:!0,tones:["white"]},drift360:{type:"cooler",name:"Drift 360",price:160,level:6,resist:.18,height:55,noise:25,shape:"aio",rad:360,leds:16,tones:["black"]},frost:{type:"cooler",name:"Frostbite",price:135,level:8,resist:.21,height:168,noise:25,shape:"dual",leds:10,tones:["black","grey"]},tidepool:{type:"cooler",name:"Tidepool loop kit",price:750,level:8,resist:.18,height:40,noise:22,shape:"loop",rad:360,loop:!0,leds:14,tones:["silver","black"]},dash250:{type:"ssd",name:"Dash 250 GB",price:30,level:1,gb:250},dash500:{type:"ssd",name:"Dash 500 GB",price:45,level:1,gb:500},dash1000:{type:"ssd",name:"Dash 1 TB",price:75,level:1,gb:1e3},dash2000:{type:"ssd",name:"Dash 2 TB",price:130,level:2,gb:2e3,sink:!0},dash4000:{type:"ssd",name:"Dash 4 TB",price:280,level:5,gb:4e3,sink:!0},dash8000:{type:"ssd",name:"Dash 8 TB",price:620,level:8,gb:8e3,sink:!0},crate:{type:"case",name:"Crate",price:65,level:1,maxGpu:300,maxCooler:160,maxRad:0,look:1,air:.06,hush:0,front:"office",color:14274746,tones:["beige"]},harbor:{type:"case",name:"Harbor",price:95,level:2,maxGpu:360,maxCooler:170,maxRad:280,look:2,air:.055,hush:0,front:"panel",color:3498106,tones:["blue"]},ember:{type:"case",name:"Coral",price:95,level:3,maxGpu:360,maxCooler:170,maxRad:280,look:2,air:.055,hush:0,front:"mesh",color:12731706,tones:["red"]},gust:{type:"case",name:"Gust",price:120,level:3,maxGpu:365,maxCooler:170,maxRad:360,look:2,air:.04,hush:0,front:"mesh",color:2303787,tones:["black"]},cocoon:{type:"case",name:"Cocoon",price:145,level:4,maxGpu:350,maxCooler:168,maxRad:280,look:2,air:.07,hush:5,front:"padded",color:4541520,tones:["grey","black"]},walnut:{type:"case",name:"Walnut",price:190,level:5,maxGpu:355,maxCooler:168,maxRad:280,look:3,air:.055,hush:2,front:"wood",color:2367775,tones:["wood","black","brass"]},peony:{type:"case",name:"Peony",price:160,level:5,maxGpu:360,maxCooler:170,maxRad:360,look:3,air:.05,hush:0,front:"mesh",color:15770559,tones:["pink"]},arctic:{type:"case",name:"Arctic",price:175,level:5,maxGpu:365,maxCooler:170,maxRad:360,look:3,air:.045,hush:0,front:"smoked",color:15856886,tones:["white"]},whiff:{type:"fan",name:"Whiff fan",price:10,level:1,air:1,noise:27,blades:7,color:3818057,tones:["black"]},breeze:{type:"fan",name:"Breeze fan",price:18,level:2,air:1.2,noise:22,blades:9,color:14673126,frame:15659248,tones:["white"]},gale:{type:"fan",name:"Gale fan",price:26,level:3,air:1.9,noise:32,blades:9,color:11740702,tones:["red","black"]},moth:{type:"fan",name:"Moth fan",price:32,level:4,air:1.1,noise:14,blades:7,ring:!0,color:9413526,frame:5660506,tones:["grey","green"]},aurora:{type:"fan",name:"Halo fan",price:40,level:4,air:1.4,noise:20,blades:7,leds:16,plug:5,color:3818057,tones:["black"]},auroraw:{type:"fan",name:"Halo fan, white",price:42,level:5,air:1.4,noise:20,blades:7,leds:16,plug:5,color:15133420,frame:15922420,tones:["white"]},prism:{type:"fan",name:"Prism fan",price:58,level:7,air:1.5,noise:21,blades:9,ring:!0,leds:40,plug:5,color:3818057,tones:["black","silver"]},dots:{type:"strip",name:"Dot strip",price:8,level:2,leds:10,plug:12,length:300},glowline:{type:"strip",name:"Glowline strip",price:18,level:3,leds:28,plug:5,length:400},silk:{type:"strip",name:"Silk strip",price:30,level:5,leds:44,plug:5,length:430},hub:{type:"hub",name:"Light hub",price:28,level:3},sleeveb:{type:"sleeve",name:"Black cable set",price:25,level:2,color:1777443,tones:["black"]},sleevew:{type:"sleeve",name:"White cable set",price:28,level:3,color:15790574,tones:["white"]},sleever:{type:"sleeve",name:"Red cable set",price:28,level:3,color:11740702,tones:["red"]},sleevep:{type:"sleeve",name:"Pink cable set",price:30,level:4,color:15765428,tones:["pink"]},sleevec:{type:"sleeve",name:"Copper cable set",price:32,level:4,color:11038780,tones:["brown","brass"]},sleeveg:{type:"sleeve",name:"Lit cable set",price:65,level:6,leds:108,lit:!0,color:15133420,tones:["white"]}},Fd={case:"Cases",psu:"Power supplies",board:"Motherboards",cpu:"Processors",cooler:"Coolers",fan:"Case fans",ram:"Memory",ssd:"Storage",gpu:"Graphics cards",strip:"Light strips",hub:"Light hubs",sleeve:"Cable sets"},H0=n=>n>=1e3?`${n/1e3} TB`:`${n} GB`,Ls=n=>n.tones?`, ${n.tones.join(" and ")}`:"",co=n=>n.leds?", lit":"";function ho(n){switch(n.type){case"cpu":return`Socket ${n.socket}, speed ${n.speed}, ${n.watts} W`;case"board":return`Socket ${n.socket}, ${n.ram}, ${n.fans} fan plug${n.fans>1?"s":""}, light plugs: ${[n.rgb&&`${n.rgb} \xD7 12 V`,n.argb&&`${n.argb} \xD7 5 V`].filter(Boolean).join(", ")||"none"}. ${n.about[0].toUpperCase()}${n.about.slice(1)}${Ls(n)}${co(n)}`;case"ram":return`${n.ram}, one stick, ${n.tall} mm tall${Ls(n)}${co(n)}`;case"gpu":return`Speed ${n.speed}, ${n.watts} W, ${n.length} mm, ${n.noise} dB${Ls(n)}${co(n)}${n.water?". Needs a water loop":""}`;case"psu":return`${n.watts} W, ${n.noise} dB, ${{bare:"loose coloured wires",black:"black cables",white:"white",best:"socket panel"}[n.grade]}`;case"cooler":return`${n.rad?`${n.rad} mm radiator`:`${n.height} mm tall`}, ${n.resist<.24?"best":n.resist<.32?"strong":"basic"} cooling, ${n.noise?`${n.noise} dB`:"silent"}${Ls(n)}${co(n)}`;case"ssd":return`${H0(n.gb)}${n.sink?", with heatsink":""}`;case"case":return`Looks ${"\u2605".repeat(n.look)}, cards to ${n.maxGpu} mm, coolers to ${n.maxCooler} mm, ${n.maxRad?`radiators to ${n.maxRad} mm`:"no radiators"}${Ls(n)}${n.air<.05?", airy":""}${n.hush?", padded walls":""}`;case"fan":return`${n.air>=1.6?"Strong":n.air>=1.2?"Good":"Gentle"} airflow, ${n.noise} dB${Ls(n)}${n.leds?`, ${n.leds} lights (5 V)`:""}`;case"strip":return`${n.length} mm, ${n.leds} lights, ${n.plug} V plug${n.plug===12?". One colour at a time, dots show":n.leds>40?". Perfectly smooth":". Smooth"}`;case"hub":return"Runs 200 lights from the power supply, 5 V plugs";case"sleeve":return`Dresses the power cables${Ls(n)}${co(n)}`}}var kd={bench:"At the bench",nose:"A nose for faults",shop:"Front of house"},In={quick:{branch:"bench",name:"Power screwdriver",price:200,level:2,text:"Screws turn three times faster."},auto:{branch:"bench",needs:"quick",name:"Auto screwdriver",price:700,level:5,text:"One click does every screw on a part."},cables:{branch:"bench",needs:"quick",name:"Cable kit",price:350,level:3,text:"One click plugs in every cable."},neat:{branch:"bench",needs:"cables",name:"Neat by nature",text:"Cables are tied back as soon as the last one is in."},stylist:{branch:"bench",needs:"neat",name:"Eye for colour",text:"Customers pay half as much again for a PC that looks great."},prep:{branch:"bench",name:"Second screen",text:"Virus scans and FrameMark take half as long."},blower:{branch:"bench",needs:"prep",name:"Air blower",price:250,level:4,text:"One click clears all the dust."},ear:{branch:"nose",name:"Good ear",text:"When a PC will not run, you can tell how many things are wrong."},tester:{branch:"nose",needs:"ear",name:"Part tester",price:300,level:3,text:"Shows which parts are faulty when you point at them, and in your stock."},salvage:{branch:"nose",needs:"tester",name:"Salvage",text:"Used parts sell for 40% of their price, not 25%."},eye:{branch:"nose",needs:"ear",name:"Trained eye",text:"You can tell how many things are wrong with a used PC before you buy it."},restorer:{branch:"nose",needs:"eye",name:"Restorer",text:"Used PCs you repair sell for 10% more."},charm:{branch:"shop",name:"Warm welcome",text:"Tips are half as big again."},shelf:{branch:"shop",needs:"charm",name:"Bigger shelf",price:400,level:4,text:"Take five jobs at once, not three."},word:{branch:"shop",needs:"charm",name:"Word gets round",text:"One more email every morning."},patience:{branch:"shop",needs:"word",name:"Patient customers",text:"Every new job gets one more day, except rush jobs."},trade:{branch:"shop",name:"Trade account",text:"Next-day delivery is free, and right now costs half."},bulk:{branch:"shop",needs:"trade",name:"Bulk prices",text:"New parts cost 5% less."}};var ph=`Aisha Abel Adaeze Agnes Ahmad Aiko Alejandro Amara Amir Ana Anders Anika Arjun Astrid Ayo Beatriz Ben Bilal Bjorn Bronwyn
Carlos Chidi Chloe Ciara Dalia Daniel Dewi Diego Dmitri Ebele Elif Emeka Enzo Esi Eun-ji Farah Fatima Felix Freya Gabriela
Goran Greta Hana Haruto Hassan Helga Hugo Ibrahim Ines Ingrid Isabel Ivan Jamal Jasper Javier Jia Jin Joao Kai Kamala
Kateryna Keira Khadija Kofi Lars Layla Leila Lena Liam Linh Lucia Maja Malik Marek Mateo Mei Mila Minh Mohini Nadia
Naveen Ngozi Nikolai Noor Nora Obinna Olga Omar Oscar Paolo Pedro Petra Pia Priya Quinn Rafael Rania Ravi Rosa Ruth
Sam Sanjay Sanna Selam Siti Sofia Stefan Tala Tara Tariq Tomas Tuan Uma Valentina Victor Wei Yara Yusuf Zanele Zoe`.split(/\s+/),hr={"Mrs Okafor":{likes:["virus","dust","tuneup"],hello:"Dear young person,",warm:"You did such a lovely job last time. I have told my whole choir.",cold:"I am giving you one more chance. My nephew says I should not.",bye:"Kind regards, Mrs Okafor"},"Big Dave":{likes:["score","loud","hot"],hello:"ALRIGHT MATE",warm:"LAST ONE WAS SPOT ON. TOP WORK",cold:"NOT BEING FUNNY BUT LAST TIME WAS ROUGH",bye:"CHEERS, DAVE"},"Professor Lindqvist":{likes:["cpu","ram","storage"],hello:"To the technician.",warm:"Your previous work was, statistically, excellent.",cold:"I have documented the shortcomings of your previous work. Please improve upon them.",bye:"Prof. E. Lindqvist"},Pixelpanda:{likes:["score","case","style","lights"],hello:"hiii",warm:"chat still talks about how good my pc runs now",cold:"so last time was kind of not it?",bye:"ok thx, pixelpanda"},"Mr Tan":{likes:["replace","diagnose","storage"],hello:"Hello.",warm:"Last time was good. No complaints.",cold:"Last time was not good.",bye:"Tan."},"Aunt Marisol":{likes:["dust","case","virus"],hello:"Hola, my dear!",warm:"Everyone at dinner asked who fixed it. I said, a genius.",cold:"I am not angry. I am only disappointed.",bye:"Kisses, Marisol"},Vesper:{likes:["double","diagnose","hot"],hello:"It is happening again.",warm:"You silenced it last time. I was grateful.",cold:"Last time, you did not listen to it.",bye:"V."},"Coach Bruno":{likes:["ram","cpu","build"],hello:"Let's go, champ!",warm:"You brought the A game last time!",cold:"We lost that last one. Shake it off. Do better.",bye:"Hustle, Coach Bruno"}},Bd={virus:[["Pop-ups everywhere","Every time I open anything, I win another free cruise. Please get rid of whatever this is."],["My mouse has opinions","The pointer moves by itself and opens adverts for hats. I do not even like hats."],["I clicked the thing","It said my PC was slow and offered to fix it for free. It is much slower now."],["Homepage changed itself","My browser speaks a language I do not, and it wants my card number."]],dust:[["Sounds like a hairdryer","It has lived under my bed for three years. Could you give the inside a proper clean?"],["Three cats, one PC","I looked through the vent and something looked back. Please clean it out."],["Workshop PC","It sits next to my table saw. I think it is mostly sawdust by now."]],tuneup:[["Make it like new","It is slow, filthy and full of things I never installed. Give it the full treatment, please."],["Selling it to my brother","He will complain about everything, so I want it clean inside and out. Software too."]],ram:[["Too many tabs","It crawls with a few programs open. I have {now} GB of memory. Please take it to at least {goal} GB."],["Photo editor keeps freezing","The help page says I need {goal} GB of memory. I have {now}. Can you sort it out?"],["Slideshow mode","Switching windows takes so long I make tea. I was told {goal} GB of memory would cure it."]],storage:[["Out of space again","I deleted every photo I could live without. Please fit at least {goal} of storage. I have a backup, so nothing needs copying."],["One game ate my drive","It wants another update and there is nothing left to delete. I would like {goal} or more."],["Wedding videos","I film weddings and I have run out of room for the crying. At least {goal}, please. Everything is backed up."]],replace:[["Dead {part}","A friend tested it and says the {part} has died. It was a {name}. The same or something better, please."],["There was a smell","It was the {part}, a {name}. It is not coming back. Please fit another, no weaker than the old one."]],hot:[["I can fry an egg on it","My legs are sweating from the thing under my desk. Can you get the processor to {goal} \xB0C or lower when it is working hard?"],["Slows down after ten minutes","It starts fast and then wades through glue. A forum told me to ask for {goal} \xB0C or less."],["Attic office","It is warm up here before I even switch it on. I need the processor at {goal} \xB0C or below."]],loud:[["Neighbours have noticed","It sounds like a drone landing. I would like it at {goal} dB or quieter."],["Recording a podcast","Listeners asked who is vacuuming. It must be {goal} dB or less."],["Sleeping baby","The baby sleeps in the same room as my PC. For now. {goal} dB at most, please."]],cpu:[["The program says no","My work software wants a processor with a speed of {goal} or more. Mine is a {name}. Do whatever you have to do."],["Spreadsheet of doom","It has forty thousand rows and it takes an hour. I need a processor rated {goal} or better."]],case:[["It is ugly","The insides are fine. The outside looks like a filing cabinet. Please move everything into a case with at least {goal} for looks."],["It is on camera now","People can see my PC behind me in calls. It needs a new home. {goal} for looks or better, same insides."]],score:[["I need more frames","It scores about {now} in FrameMark. My rival has {goal}. Get me there and I will never mention it again. (I will.)"],["Tournament next week","The organisers want {goal} in FrameMark. I get {now} on a good day."]],build:[["Build me a PC","I want a brand new PC, built by you. Pick whatever you like, as long as it does what I need."],["First ever PC","I have saved since spring. I do not know what any of the parts are called. I trust you."],["Starting a studio","I need a machine that will not embarrass me in front of clients."]],double:[["It got worse","I tried to fix it myself with a video. Now it is broken in a new way as well. Please do not laugh."],["Fell down the stairs","Only the last few steps. It has not been right since."],["Lightning","There was a storm. There was a bang. I would like my PC back."]],style:[["Make it {theme}","The PC is fine. It is just so ugly. I want {words}. And {wish}, please. Change what you need to, but keep it as fast as it is."],["It is for my new room","I painted the whole room to match. The PC has to be {words}. I would love {wish} too."],["My stream needs a backdrop","Picture {words}. That is what I want behind me. Oh, and {wish}."]],showpiece:[["A PC that stops people talking","Build me something from nothing: {words}. With {wish}. I want visitors to walk past the television to look at it."],["The {theme} build","I drew it on a napkin and lost the napkin. It was {words}. It had {wish}. It also needs to be a good PC."]],"lights-odd":[["One of them will not listen","All my lights do one thing and one strip does another. It is like a choir with one drunk."]],"lights-half":[["Half a rainbow","The rainbow runs along and stops in the middle, as if it hit a wall."]],"lights-plug":[["A strip went dark","I moved my desk, and one light strip has not come back on."]],liquid:[["No more fans on fans","I want one of those coolers with the tubes. My {name} looks like a filing cabinet."],["Water. In a computer. On purpose.","My flatmate has liquid cooling and will not shut up about it. Give me the same, but better."]],loop:[["The real thing","Not a box with two hoses. A proper water loop, with a tank, and tubes, and coolant I can see. I know what it costs."],["An aquarium without fish","I want to watch it move. Build me a water loop, and please make sure it does not leak on my carpet."]],"loop-murky":[["Pond water","My loop used to be clear pink. Now something is living in it, and the PC runs hot."]],"loop-leak":[["There is a stain on my desk","It is pink and it was not there on Monday. The PC keeps switching itself off."]],none:[["Completely dead","I press the button and nothing happens at all."],["It has gone quiet","Yesterday it worked. Today it is furniture."]],all:[["Blinks and dies","The lights blink once and then it gives up. My cousin says it is haunted."]],cpuLight:[["Fans but no picture","The fans spin and nothing else happens. I need it for work."],["Pretending to work","It makes all the right noises. The screen disagrees."]],dram:[["Black screen","The fans spin but the screen stays black. It was fine yesterday."],["Moved house","It survived the van. It has not shown a picture since."]],vga:[["No signal","I can hear it start up, but the screen says no signal."],["Monitor is asleep","The PC hums away and the monitor floats a little box around."]],boot:[["White text","It turns on, then shows white text about a missing device."],["It forgot everything","It starts and then asks me where its brain went."]],heat:[["Switches itself off","It runs for a minute and then stops. The side is too hot to touch."],["One minute wonder","I get exactly long enough to type my password."]]},zd=["Worked last time I tried it. That was a while ago.","My ex left it. Take it away.","House clearance. No idea.","Probably just needs a clean.","Selling because I bought a console.","Bit temperamental. Lovely when it feels like it.","Sold as seen. Please do not call me.","It only did the smoke thing once.","Son says it is broken. Son says a lot of things.","Found in the office when we moved in."],Ds={monitor:{title:"On the monitor",text:"They'll tell you what it does. They'll never tell you what's wrong. That's the job."},toolwall:{title:"By the tools",text:"Everything in there is held by something. Nothing worth taking comes out in one go."},bench:{title:"Under the lamp",text:"If it won't come out, something is sitting on it. If it won't go in, read the label again."},shelf:{title:"On the shelf",text:"Dust is a blanket. Computers do not want a blanket."},door:{title:"By the door",text:"Parts come in the night. Patience is cheaper than a courier."},window:{title:"On the window frame",text:"Metal on metal never quite touches. There is a grey paste for that. I once forgot it. Once."},poster:{title:"Behind the poster",text:"Two sticks beat one. But when one goes bad, they look like twins. Send them in alone and see who lies."},desk:{title:"Under the desk",text:"Quiet, cool, cheap. I could always find them two of the three."}},mh={none:{title:"No life at all",text:"Power is a river. Follow it from the wall. It has to arrive somewhere before anything wakes."},all:{title:"One flash, then nothing",text:"The river ran and the town did not wake. Do not blame the river."},cpu:{title:"First light stays on",text:"The thinker is silent. Perhaps it is dead. Perhaps nobody fed it: it has a cable of its own, up in the corner."},dram:{title:"Second light stays on",text:"It woke up and could not remember. There may be two of them. Only one may be guilty."},vga:{title:"Third light stays on",text:"It thinks, it remembers, it cannot draw. Big artists need their own supply."},boot:{title:"Fourth light stays on",text:"All of it works, and it has nowhere to go. Look for the smallest thing on the board."},heat:{title:"Runs, then stops",text:"It is protecting itself. Heat has to climb: chip, paste, metal, fan, out. Find the missing rung."},leak:{title:"Drops where there should be none",text:"Water always tells you where it has been. It never tells you before. Look for the ring that turns under your finger."},trip:{title:"Dies when it works hard",text:"It idles happily and faints when asked to run. Add up what it eats. Then look at who is cooking."}};var uo={paint:"Paint",floor:"Floor",lamps:"Lamps"},on={teal:{kind:"paint",name:"Old teal",tone:6261900,appeal:0},cream:{kind:"paint",name:"Fresh cream",tone:14207920,price:150,level:1,appeal:1},brick:{kind:"paint",name:"Warm terracotta",tone:11100234,price:150,level:1,appeal:1},forest:{kind:"paint",name:"Forest green",tone:4219211,price:200,level:2,appeal:1},navy:{kind:"paint",name:"Midnight blue",tone:3426923,price:200,level:2,appeal:1},slate:{kind:"paint",name:"Charcoal",tone:4672336,price:300,level:4,appeal:2},boards:{kind:"floor",name:"Old floorboards",tex:"floor",tile:9,rough:.55,appeal:0},lino:{kind:"floor",name:"Checked lino",tex:"lino",tile:6,rough:.35,price:350,level:2,appeal:1},concrete:{kind:"floor",name:"Polished concrete",tex:"concrete",tile:11,rough:.3,price:600,level:3,appeal:2},oak:{kind:"floor",name:"Oak herringbone",tex:"herringbone",tile:7,rough:.45,price:1100,level:5,appeal:3},shades:{kind:"lamps",name:"Old tin shades",tone:16769200,bright:1,appeal:0},globes:{kind:"lamps",name:"Glass globes",tone:16767392,bright:1.25,price:300,level:2,appeal:1},panels:{kind:"lamps",name:"Studio panels",tone:15922431,bright:1.6,price:750,level:4,appeal:2},bench2:{kind:"extra",name:"Second bench",text:"Room for one more PC, by the back wall.",price:900,level:3,appeal:0},window:{kind:"extra",name:"Display window",text:"Show off two PCs of your own. The better they look, the more people notice.",price:1200,level:3,appeal:1}},Pa=2;var es={"Ice white":"#eaf4ff","Warm white":"#ffb46b",Red:"#ff1a1a",Orange:"#ff6a00",Green:"#19ff5a",Cyan:"#00e5ff",Blue:"#1f55ff",Violet:"#6a2bff",Magenta:"#ff2bd6",Pink:"#ff6fb5",Off:"#000000"},Vd={static:"Steady",breathing:"Breathing",cycle:"Colour cycle",rainbow:"Rainbow wave",comet:"Comet",starry:"Starry",heat:"Temperature"},V0=["static","breathing","comet","starry"],Jn={snow:{name:"Snow",words:"all white, like the first morning of the holidays",body:["white","silver"],accent:[],light:["Ice white"],effects:["static"]},coalfire:{name:"Coalfire",words:"black and red, like something is burning inside",body:["black","grey"],accent:["red"],light:["Red"],effects:["static","breathing"]},blossom:{name:"Blossom",words:"white and pink, soft as a spring tree",body:["white","silver"],accent:["pink"],light:["Pink"],effects:["static","breathing"]},neon:{name:"Neon night",words:"dark, with pink or cyan light, like a city in the rain",body:["black","grey"],accent:[],light:["Magenta","Cyan"],effects:V0},midnight:{name:"Midnight",words:"black, with just a low violet glow",body:["black","grey"],accent:[],light:["Violet"],effects:["static"]},cabin:{name:"Cabin",words:"wood and warm light, like a cabin with the fire lit",body:["wood","brown","black"],accent:["wood","brass"],light:["Warm white","Off"],effects:["static"]},ghost:{name:"Ghost",words:"black, and not one single light",body:["black"],accent:[],light:["Off"],effects:["static"]},carnival:{name:"Carnival",words:"every colour there is, all moving together",body:null,accent:[],light:null,effects:["rainbow"]}},fo={strips:{text:"two light strips",ok:n=>["strip1","strip2","strip3"].filter(e=>n.parts[e]).length>=2},memory:{text:"memory that lights up",ok:n=>!!ge[n.parts.ram1?.id]?.leds},sleeves:{text:"a cable set",ok:n=>!!n.parts.sleeves},liquid:{text:"liquid cooling",ok:n=>!!ge[n.parts.cooler?.id]?.rad}},Wd=["fan1","fan2","fan3"],Us=["strip1","strip2","strip3"],W0=100,$0=200,Kn=n=>`led-${n}`,Jt=(n,e)=>ge[n.parts[e]?.id],Ns=n=>[...Us,...Wd].filter(e=>Jt(n,e)?.plug);function Gd(n){return n.parts.hub?$0:(Jt(n,"board")?.argb||0)*W0}function po(n,e){let t=Jt(n,e),i=Jt(n,"board");return i?t.plug===12?Us.filter(r=>r!==e&&Jt(n,r)?.plug===12&&n.cables[Kn(r)]).length<i.rgb?"":`${i.name} has no free 12 V light plug.`:n.parts.hub||i.argb?"":`${i.name} has no 5 V light plug. The pins do not match.`:"There is no motherboard to plug it into."}function mi(n){let e=Ns(n).filter(s=>n.cables[Kn(s)]),t=["board","gpu","cooler","ram1","ram2","sleeves"].filter(s=>Jt(n,s)?.leds),i=e.filter(s=>Jt(n,s).plug===5).reduce((s,r)=>s+Jt(n,r).leds,0);return{lit:[...e,...t],leds:i,budget:Gd(n),over:i>Gd(n),dark:Ns(n).length-e.length}}function Hd(n){let[e,t,i]=[1,3,5].map(a=>parseInt(n.slice(a,a+2),16)/255),s=Math.max(e,t,i),r=s-Math.min(e,t,i);return{h:((r?s===e?(t-i)/r%6:s===t?(i-e)/r+2:(e-t)/r+4:0)*60+360)%360,s:s?r/s:0,v:s}}function X0(n,e){let t=Hd(es[n]);return Math.max(...e.map(i=>{if(i==="Off"||n==="Off")return i===n?1:0;let s=Hd(es[i]);if(s.s<.2||t.s<.2)return t.s<.2&&s.s<.2?1:0;let r=Math.abs((t.h-s.h+540)%360-180);return Math.max(0,Math.min(1,(60-r)/40))}))}var q0={case:5,gpu:4,board:3,cooler:3,fans:3,ram:2,sleeves:2};function $d(n,{theme:e,wish:t},i){let s=Jn[e],r=Wd.filter(b=>n.parts[b]),o=["ram1","ram2"].filter(b=>n.parts[b]),a={tones:Jt(n,"psu")?.grade==="bare"?["yellow","red","black"]:["black"]},l={case:[Jt(n,"case")],gpu:[Jt(n,"gpu")],board:[Jt(n,"board")],cooler:[Jt(n,"cooler")],fans:r.map(b=>Jt(n,b)),ram:o.map(b=>Jt(n,b)),sleeves:[Jt(n,"sleeves")||a]};!r.length&&Jt(n,"cooler")?.rad&&(l.fans=l.cooler);let c=[...s.body||[],...s.accent],h=0;for(let[b,g]of Object.entries(q0)){let w=l[b].filter(Boolean);w.length&&(h+=g*w.filter(I=>!s.body||c.includes(I.tones[0])).length/w.length)}let u=Object.values(l).flat().filter(Boolean).flatMap(b=>b.tones),d=s.body?Math.max(0,40*h/22-(s.accent.length&&!s.accent.some(b=>u.includes(b))?10:0)):40*Math.min(1,new Set(u).size/9),p=mi(n),{color:f,effect:_,fault:x}=n.glow,m=p.lit.length>0&&f!=="Off",v;s.light?m?["cycle","rainbow","heat"].includes(_)?v=6:v=25*X0(f,s.light)*(s.effects.includes(_)?1:.6):v=s.light.includes("Off")?25:0:v=m?(_==="rainbow"?25:10)*Math.min(1,p.lit.length/6):0;let E=(n.tidy?5:0)+(i?5:0)+(Us.some(b=>Jt(n,b)?.id==="dots"||Jt(n,b)?.plug===12)?0:5)+(p.dark||p.over||x?0:5),y=(new Set(r.map(b=>n.parts[b].id)).size<=1?5:0)+(new Set(o.map(b=>n.parts[b].id)).size===1?5:0)+(!t||fo[t].ok(n)?5:0),S=Math.round;return{colours:S(d),lights:S(v),tidy:E,finish:y,total:S(d)+S(v)+E+y}}var Xt={case:{type:"case",screws:0,needs:null,name:"case"},psu:{type:"psu",screws:2,needs:"case",name:"power supply"},board:{type:"board",screws:4,needs:"case",name:"motherboard"},cpu:{type:"cpu",screws:0,needs:"board",name:"processor"},cooler:{type:"cooler",screws:2,needs:"cpu",name:"cooler"},ram1:{type:"ram",screws:0,needs:"board",name:"memory, left slot"},ram2:{type:"ram",screws:0,needs:"board",name:"memory, right slot"},ssd:{type:"ssd",screws:1,needs:"board",name:"storage"},gpu:{type:"gpu",screws:1,needs:"board",name:"graphics card"},fan1:{type:"fan",screws:1,needs:"case",name:"upper front fan"},fan2:{type:"fan",screws:1,needs:"case",name:"lower front fan"},fan3:{type:"fan",screws:1,needs:"case",name:"top fan"},sleeves:{type:"sleeve",screws:0,needs:"psu",name:"cable set"},hub:{type:"hub",screws:0,needs:"case",name:"light hub"},strip1:{type:"strip",screws:0,needs:"case",name:"top light strip"},strip2:{type:"strip",screws:0,needs:"case",name:"front light strip"},strip3:{type:"strip",screws:0,needs:"case",name:"floor light strip"}},_n=Object.keys(Xt),ks=["fan1","fan2","fan3"],Bn={main:{from:"psu",to:"board",name:"main power cable"},cpu:{from:"psu",to:"board",name:"processor power cable"},gpu:{from:"psu",to:"gpu",name:"graphics power cable"},fan:{from:"cooler",to:"board",name:"cooler cable"},tube1:{from:"cooler",to:"cooler",name:"tube from the pump to the processor",tube:!0},tube2:{from:"cooler",to:"cooler",name:"tube to the radiator",tube:!0},tube3:{from:"cooler",to:"cooler",name:"tube back to the tank",tube:!0},tube4:{from:"gpu",to:"cooler",name:"tube from the graphics card",tube:!0}},jd={clear:"Clear",cyan:"Cyan",red:"Red",violet:"Violet",white:"Pastel white",pink:"Pastel pink"},Ni=3,Qd=6,_h=[0,80,220,420,700,1050,1500,2100,2900,3900],yh=5,Xd=100,Y0=7,qd=-500,vh=540,zs=1080,ef=(zs-vh)/480,La={slow:{name:"Next day",price:10},fast:{name:"Right now",price:40}},Gt=(n,e)=>n.tools.includes(e),kt=(n,e)=>n[Math.floor(e()*n.length)],He=(n,e)=>n.parts[e]?ge[n.parts[e].id]:null,Z0=n=>_n.filter(e=>Xt[e].needs===n);function bh(){return{parts:{},panel:{on:!1,screws:[!1,!1]},cables:{},paste:!1,dust:Array(Qd).fill(!1),virus:!1,on:!1,verified:!1,score:0,tidy:!1,glow:{color:"Ice white",effect:"rainbow",fault:""},coolant:{color:"clear",level:0,murky:!1,tested:!1}}}function gi(n){let e=He(n,"cooler")?.loop,t=He(n,"gpu")?.water;return Object.keys(Bn).filter(i=>n.parts[Bn[i].from]&&n.parts[Bn[i].to]&&(i!=="gpu"||He(n,"gpu").watts>75)&&(!Bn[i].tube||e&&(i!=="tube4"||t)))}var Ua=n=>Ns(n).filter(e=>!n.cables[Kn(e)]&&!po(n,e)),tf=n=>gi(n).every(e=>n.cables[e])&&!Ua(n).length,J0=["tower","dual","arch"],Yd=(n,e)=>n.height+(J0.includes(n.shape)?Math.max(0,e-45):0),nf=n=>Math.max(0,...["ram1","ram2"].map(e=>He(n,e)?.tall||0)),K0={top:"at the top",front:"at the front",low:"down low"},Mh=55;function Oa(n,e){let t=He(n,"case"),i=t.maxRad?e.rad>t.maxRad?`${t.name} only holds radiators to ${t.maxRad} mm.`:"":`${t.name} has no room for a radiator.`;return{top:i||(n.parts.fan3?"A fan is in the way at the top.":nf(n)>50?"The memory is too tall for a radiator above it.":""),front:i||(n.parts.fan1||n.parts.fan2?"Fans are in the way at the front.":He(n,"gpu")?.length>t.maxGpu-Mh?"The graphics card leaves no room at the front.":"")}}function rs(n,e,t){let i=ge[e];if(i.type!==Xt[t].type)return`That is not a ${Xt[t].name}.`;if(n.parts[t])return`There is already a ${Xt[t].name} fitted.`;if(Xt[t].needs&&!n.parts[Xt[t].needs])return`There is no ${Xt[Xt[t].needs].name} to hold it.`;let s=He(n,"board"),r=He(n,"case");if(t==="cpu"&&i.socket!==s.socket)return`${i.name} needs socket ${i.socket}. ${s.name} has ${s.socket}.`;if(i.type==="ram"&&i.ram!==s.ram)return`${s.name} takes ${s.ram}, not ${i.ram}.`;let o=n.parts.cooler?.at,a=r?.maxGpu-(o==="front"||o==="low"?Mh:0);if(t==="gpu"&&i.length>a)return`${i.name} is ${i.length-a} mm too long for ${r.name}${a<r.maxGpu?" with that radiator":""}.`;if(t==="gpu"&&i.water&&!He(n,"cooler")?.loop)return`${i.name} has no fans. It needs a water loop.`;if(t==="cooler"&&i.rad){let h=Oa(n,i);if(h.top&&h.front)return h.top}let l=t==="cooler"?i:He(n,"cooler"),c=Math.max(nf(n),i.tall||0);if((t==="cooler"||i.type==="ram")&&l&&!l.rad){let h=Yd(l,c)-r.maxCooler;if(h>0)return`${l.name} would be ${h} mm too tall for ${r.name}${Yd(l,c)>l.height?" over that memory":""}.`}return i.type==="ram"&&o==="top"&&i.tall>50?`${i.name} would hit the radiator.`:t==="fan3"&&o==="top"||(t==="fan1"||t==="fan2")&&(o==="front"||o==="low")?"The radiator is in the way.":i.type==="fan"&&s&&ks.filter(h=>n.parts[h]).length>=s.fans?`${s.name} can only run ${s.fans} case fan${s.fans>1?"s":""}.`:""}function sf(n,e){let t={ram:"ram1",fan:"fan1",strip:"strip1",sleeve:"sleeves"}[ge[e].type]||ge[e].type;if(t==="strip1")return!n.parts.board||!po({...n,parts:{...n.parts,strip1:{id:e}}},"strip1");if(t==="fan1"||Xt[t].needs&&!n.parts[Xt[t].needs])return!0;let{[t]:i,...s}=n.parts;return!rs({...n,parts:s},e,t)}var ss=n=>["ram1","ram2"].reduce((e,t)=>e+(He(n,t)?.gb||0),0),j0=n=>(He(n,"cpu")?.watts||0)+(He(n,"gpu")?.watts||0)+100,rf=n=>ks.filter(e=>n.parts[e]&&!n.parts[e].broken).slice(0,He(n,"board").fans).map(e=>He(n,e)),of=n=>n.dust.filter(Boolean).length;function ns(n){let e=He(n,"cpu").watts,t=rf(n).reduce((s,r)=>s+r.air,0)+(He(n,"cooler").rad||0)/200,i=(e+He(n,"gpu").watts)*(He(n,"case").air/(1+.7*t));return Math.round(24+i+e*He(n,"cooler").resist+of(n)*2)}function Fs(n){let e=[He(n,"gpu"),He(n,"cooler"),He(n,"psu"),...rf(n)];return Math.round(10*Math.log10(e.reduce((t,i)=>t+10**(i.noise/10),0))-He(n,"case").hush+of(n)*.4)}function ts(n){let e=(He(n,"cpu").speed**-4+He(n,"gpu").speed**-4)**-.25,t=(n.parts.ram1&&n.parts.ram2?1:.92)*(ss(n)<16?.9:1);return Math.round(e*t*40)}function Bs(n){let e=r=>!n.parts[r]||n.parts[r].broken,t=(r,o)=>({ok:!1,light:r,text:o});if(e("psu")||!n.parts.board||!n.cables.main)return t("none","Nothing. No fans, no lights.");if(n.parts.board.broken)return t("all","Every light flashes once. Then silence.");if(e("cpu")||!n.cables.cpu)return t("cpu","The fans spin. The CPU light stays on.");let i=["ram1","ram2"].filter(r=>n.parts[r]);if(!i.length||i.some(r=>n.parts[r].broken))return t("dram","The fans spin. The CPU light goes out, and the DRAM light stays on.");if(e("gpu")||He(n,"gpu").watts>75&&!n.cables.gpu)return t("vga","It sounds alive, but the screen is black. The VGA light stays on.");if(e("ssd"))return t("boot","White text on a black screen: \u201CNo boot device found.\u201D The BOOT light stays on.");let s=He(n,"cooler");return s?.loop&&n.coolant.level&&n.parts.cooler.screws.includes(!1)?t("leak","A coloured drop falls on the graphics card. Everything switches off."):s?.rad&&!s.loop&&n.parts.cooler.broken?t("heat","The pump reads 0 RPM. Seconds later the processor passes 105 \xB0C and everything switches off."):s?.rad&&n.parts.cooler.at==="low"?t("heat","You hear gurgling, like a drain. The processor climbs past 105 \xB0C and everything switches off."):s?.loop&&n.coolant.murky?t("heat","It warms up slowly, minute by minute, until the processor passes 105 \xB0C. The coolant looks like pond water."):s?.loop&&(n.coolant.level<Ni||gi(n).some(r=>Bn[r].tube&&!n.cables[r]))?t("heat","The pump whines, dry. The processor passes 105 \xB0C and everything switches off."):e("cooler")||!n.paste||!n.cables.fan||ns(n)>100?t("heat","A picture appears. A minute later the processor passes 105 \xB0C and everything switches off."):j0(n)>He(n,"psu").watts?t("trip","It starts, a game begins to load, and the whole PC cuts out."):{ok:!0,light:"ok",text:""}}function Sh(n){let{parts:e,coolant:t}=n,i=He(n,"cooler")?.loop;return[...["psu","board","cpu","cooler","ssd","gpu"].map(r=>!e[r]||e[r].broken),!e.ram1&&!e.ram2,...["ram1","ram2"].map(r=>e[r]?.broken),...gi(n).map(r=>!n.cables[r]),e.cpu&&e.cooler&&!n.paste,e.cooler?.at==="low",i&&t.murky,i&&!t.murky&&(t.level<Ni||e.cooler.screws.includes(!1))].filter(Boolean).length}var Q0=n=>_n.filter(e=>n.parts[e]?.screws.includes(!1)).length>0||n.panel.on&&n.panel.screws.includes(!1);function af(n,e){return Z0(e).filter(i=>n.parts[i]).length?"Something is still attached to it.":""}function lf(n,e,t){let i=[],s=(a,l,c,h)=>i.push({kind:a,slot:l,i:c,label:h}),r=He(n,"cooler"),o=(a,l,c)=>l.forEach((h,u)=>h!==c&&s("screw",a,u,`${c?"Tighten":"Loosen"} ${a==="panel"?"side panel":Xt[a].name} screw`));if(n.panel.on)return e==="remove"&&(o("panel",n.panel.screws,!1),n.panel.screws.includes(!0)||s("part","panel",0,"Take off the side panel")),e==="install"&&o("panel",n.panel.screws,!0),i;if(e==="remove")for(let a of _n){let l=n.parts[a];!l||af(n,a)||(l.screws.includes(!0)?o(a,l.screws,!1):s("part",a,0,`Take out ${ge[l.id].name}`))}if(e==="install"){for(let a of _n)n.parts[a]&&o(a,n.parts[a].screws,!0);if(t==="paste")n.parts.cpu&&!n.parts.cooler&&!n.paste&&s("paste","cpu",0,"Spread thermal paste");else if(t==="panel")n.parts.case&&s("slot","panel",0,"Fit the side panel");else if(t?.coolant)Fa(n)&&s("fill","cooler",0,"Squeeze in coolant");else if(t)for(let a of _n){if(rs(n,t.id,a))continue;let l=ge[t.id];if(a==="cooler"&&l.rad){let c=Oa(n,l);["top","front"].forEach((h,u)=>c[h]||i.push({kind:"slot",slot:a,i:u,rad:l.rad,label:`Fit ${l.name} with the radiator ${K0[h]}`}))}else s("slot",a,0,l.type==="strip"||l.type==="fan"?`Fit ${l.name}, ${Xt[a].name}`:`Fit ${l.name}`)}}if(e==="cable"){for(let a of gi(n))n.cables[a]||s("cable",a,0,`${Bn[a].tube?"Push in":"Plug in"} the ${Bn[a].name}`);for(let a of Ua(n))s("cable",Kn(a),0,`Plug in the ${Xt[a].name}`);!i.length&&!n.tidy&&gi(n).length&&s("tie",null,0,"Tie the cables back")}return e==="clean"&&r?.loop&&n.coolant.murky&&s("drain","cooler",0,"Drain the loop"),e==="clean"&&n.dust.forEach((a,l)=>a&&s("dust",null,l,"Blow away dust")),i}var Fa=n=>!!He(n,"cooler")?.loop&&n.coolant.level<Ni&&!n.coolant.murky&&gi(n).every(e=>!Bn[e].tube||n.cables[e]);function cf(n,e,t){return e!=="remove"?"":n.panel.on?"The side panel is in the way.":af(n,t)||(n.parts[t]?.screws.includes(!0)?"It wobbles, but something is holding it.":"")}var eg=n=>n==="sleeves"||n==="hub"||!!n?.startsWith("strip")||!!n?.startsWith("led-"),Ia=n=>Object.assign(n.coolant,{level:0,murky:!1,tested:!1});function hf(n,e,t,i){let{kind:s,slot:r,i:o}=t;if(e.on=!1,r!=="panel"&&["part","slot","paste","cable","fill","drain"].includes(s)&&!eg(r)&&Object.assign(e,{verified:!1,score:0}),s==="screw"){let a=r==="panel"?e.panel.screws:e.parts[r].screws,l=!a[o];Gt(n,"auto")?a.fill(l):a[o]=l}if(s==="part"&&r==="panel")e.panel.on=!1;else if(s==="part"){let{id:a,broken:l,used:c}=e.parts[r];delete e.parts[r];for(let u of Object.keys(Bn))(Bn[u].from===r||Bn[u].to===r)&&delete e.cables[u];for(let u of Object.keys(e.cables))(u===Kn(r)||u.startsWith("led-")&&(r==="board"||r==="hub"))&&delete e.cables[u];(ge[a].loop||ge[a].water)&&Ia(e),e.tidy=!1,(r==="cooler"||r==="cpu")&&(e.paste=!1);let h={id:a,broken:l,used:c};return n.items.push(h),h}if(s==="slot"&&r==="panel"?e.panel={on:!0,screws:[!1,!1]}:s==="slot"&&(n.items.splice(n.items.indexOf(i),1),e.parts[r]={...i,screws:Array(df(i.id,r)).fill(!1)},ge[i.id].rad&&(e.parts[r].at=["top","front"][o]),ge[i.id].water&&Ia(e),e.tidy=!1),s==="paste"&&(e.paste=!0),s==="cable"){for(let a of Gt(n,"cables")?[...gi(e),...Ua(e).map(Kn)]:[r])e.cables[a]=!0;e.tidy=Gt(n,"neat")&&tf(e)}return s==="tie"&&(e.tidy=!0),s==="fill"&&Object.assign(e.coolant,{color:i.coolant,level:e.coolant.level+1,tested:!1}),s==="drain"&&Ia(e),s==="dust"&&(Gt(n,"blower")?e.dust.fill(!1):e.dust[o]=!1),null}function uf(n){let e=Bs(n);return n.on=e.ok,n.verified=e.ok,e}var jn=(n,e)=>Object.keys(ge).filter(t=>ge[t].type===n&&ge[t].level<=e),df=(n,e)=>Xt[e].screws+(ge[n].loop?5:ge[n].rad?2:0),wh=(n,e,t,i)=>({id:n,broken:!1,used:t,screws:Array(df(n,e)).fill(!0),...i?{at:i}:{}}),ur=n=>!ge[n].loop&&!ge[n].water,Th=n=>{for(let e of[...gi(n),...Ua(n).map(Kn)])n.cables[e]=!0};function mo(n,e,t=!0){for(;;){let i=bh(),s=(c,h)=>{if(rs(i,h,c))return!1;let u=ge[h].rad?Oa(i,ge[h]):null;return i.parts[c]=wh(h,c,t,u&&kt(["top","front"].filter(d=>!u[d]),e)),!0},r=c=>kt(jn(c,n).filter(ur),e),o=r("ram");if(!["case","psu","board","cpu","cooler","ram1","ssd","gpu"].every(c=>s(c,c==="ram1"?o:r(Xt[c].type))))continue;e()<.6&&s("ram2",o);let l=r("fan");if(s("fan1",l),e()<.6&&s("fan2",l),e()<.3&&s("fan3",l),n>=3&&e()<.25&&(s("strip1",r("strip")),po(i,"strip1")&&delete i.parts.strip1),i.tidy=e()<.5,i.glow={color:kt(Object.keys(es).filter(c=>c!=="Off"),e),effect:kt(["static","static","rainbow","cycle"],e),fault:""},i.panel={on:!0,screws:[!0,!0]},i.paste=!0,Th(i),t&&(i.dust=i.dust.map(()=>e()<.3)),Bs({...i,dust:Array(Qd).fill(!0)}).ok)return i}}function Ln(n,e){let t={...n,parts:{},cables:{},paste:!0},i=s=>s in e?e[s]:n.parts[s]?.id;for(let s of _n){let r=i(s);if(!r)continue;if(rs(t,r,s))return null;let o=n.parts[s];if(o?.id===r)t.parts[s]={...o};else{let a;if(ge[r].rad){let l=Oa(t,ge[r]),c=ge[i("gpu")]?.length>ge[t.parts.case.id].maxGpu-Mh,h=["ram1","ram2"].some(u=>ge[i(u)]?.tall>50);if(a=!l.top&&!i("fan3")&&!h?"top":!l.front&&!i("fan1")&&!i("fan2")&&!c?"front":null,!a)return null}t.parts[s]=wh(r,s,!1,a)}}return He(t,"cooler")?.loop&&(t.coolant={color:"clear",level:Ni,murky:!1,tested:!0}),Th(t),Bs(t).ok?t:null}var Gs=(n,e)=>$d(n,e,tf(n)),tg=["case","cooler","fans","ram","sleeves"];function ff(n,e,t,i,s=tg){let r=Jn[e],o=r.body&&[...r.body,...r.accent],a={},l=d=>Ln(n,{...a,...d}),c=d=>ge[a[d]||n.parts[d]?.id];for(let d of s){let p={fans:"fan",sleeves:"sleeve"}[d]||d,f=d==="fans"?ks.filter(v=>n.parts[v]):d==="ram"?["ram1","ram2"].filter(v=>n.parts[v]):[d];if(!o||!f.length||f.every(v=>c(v)&&o.includes(c(v).tones[0])))continue;let _=v=>["sleeves","fans"].includes(d)&&r.accent.includes(ge[v].tones[0])?0:1,m=jn(p,t).filter(ur).filter(v=>o.includes(ge[v].tones[0])&&(p!=="ram"||ge[v].gb>=c(f[0]).gb)&&(e!=="ghost"||!ge[v].leds)&&(p!=="cooler"||ge[v].resist<=c("cooler").resist+.02)).sort((v,E)=>_(v)-_(E)||ge[v].price-ge[E].price).find(v=>l(Object.fromEntries(f.map(E=>[E,v]))));if(m)for(let v of f)a[v]=m}if(e!=="ghost"){let d=jn("strip",t).filter(p=>ge[p].plug===5&&ge[p].leds<40)[0];if(d){for(let p of Us)n.parts[p]&&ge[n.parts[p].id].plug===12&&(a[p]=d);for(let p of r.body?["strip2"]:Us)n.parts[p]||(a[p]=d);!c("board").argb&&!n.parts.hub&&(a.hub="hub")}}else for(let d of Us)n.parts[d]&&(a[d]=null);let h=l({});if(!h)return null;Object.assign(h,{tidy:!0,glow:{color:r.light?kt(r.light,i):"Ice white",effect:r.effects[0],fault:""}});let u=kt(Object.keys(fo).filter(d=>fo[d].ok(h)),i);return{plan:a,glow:h.glow,wish:u,score:Gs(h,{theme:e,wish:u}).total,next:h}}var ng=[...["psu","cpu","ram1","gpu","ssd","cooler","board"].map(n=>({slot:n})),...["main","cpu","gpu","fan"].map(n=>({cable:n})),{paste:!0}],Zd=[{low:!0},{slot:"cooler"}];function gh(n,e,t,i){let r=[...He(n,"cooler").rad&&!He(n,"cooler").loop?[...Zd,...Zd]:[],...ng].filter(a=>(a.cable?n.cables[a.cable]:a.slot!=="board"||t>=5)&&(!a.low||He(n,"cooler").rad!==360&&!n.parts.fan1&&!n.parts.fan2)),o=0;for(let a=0;a<e;a++){let[l]=r.splice(Math.floor(i()*r.length),1);if(!l)break;l.low&&(n.parts.cooler.at="low"),l.slot&&!n.parts[l.slot].broken&&(n.parts[l.slot].broken=!0,o+=He(n,l.slot).price),l.cable&&delete n.cables[l.cable],l.paste&&(n.paste=!1)}return o}var Eh=n=>_n.reduce((e,t)=>e+(He(n,t)?.price||0),0),Os=n=>Object.values(n).reduce((e,t)=>e+(ge[t]?.price||0),0),Da=n=>Math.ceil(n/5)*5,pf=n=>n>=1e3?`${n/1e3} TB`:`${n} GB`,is={virus:{level:1,xp:40,days:2,make(n){return n.virus=!0,{pay:70,goals:{virus:!0}}}},dust:{level:1,xp:45,days:2,make(n){return n.dust.fill(!0),{pay:80,goals:{clean:!0}}}},ram:{level:1,xp:55,days:3,make(n){delete n.parts.ram2;let e=He(n,"ram1");return{words:{now:e.gb,goal:e.gb*2},pay:60+e.price*1.2,plan:{ram2:n.parts.ram1.id},goals:{ram:e.gb*2}}}},storage:{level:2,xp:60,days:3,make(n,e,t){let i=jn("ssd",e).filter(r=>ge[r].gb>He(n,"ssd").gb);if(!i.length)return null;let s=kt(i,t);return{words:{goal:pf(ge[s].gb)},pay:65+ge[s].price*1.1,plan:{ssd:s},goals:{storage:ge[s].gb}}}},tuneup:{level:2,xp:75,days:2,make(n){return n.virus=!0,n.dust.fill(!0),{pay:135,goals:{virus:!0,clean:!0}}}},replace:{level:2,xp:70,days:3,make(n,e,t){let i=kt(["gpu","psu","ssd","cooler"],t);n.parts[i].broken=!0;let s=He(n,i);return{words:{part:Xt[i].name,name:s.name},pay:75+s.price*1.1,plan:{[i]:n.parts[i].id}}}},diagnose:{level:2,xp:100,days:3,make(n,e,t){let i=gh(n,1,e,t),{light:s}=Bs(n);return{mail:s==="cpu"?"cpuLight":s,pay:120,refund:i,vague:!0}}},hot:{level:3,xp:90,days:3,make(n,e){let t=Ln(n,{cooler:"puck"});if(!t)return null;Object.assign(n,{parts:t.parts,cables:t.cables});for(let r of["fan2","fan3"])delete n.parts[r],delete n.cables[Kn(r)];if(!Bs(n).ok)return null;let i=null;for(let r of jn("cooler",e).filter(ur)){let o=He(n,"board").fans>1?{cooler:r,fan2:"breeze"}:{cooler:r},a=Ln(n,o);a&&(!i||ns(a)<i.temp)&&(i={plan:o,temp:ns(a)})}let s=i&&i.temp+3;return!i||ns(n)-s<6?null:{words:{goal:s},pay:95+Os(i.plan)*1.15,plan:i.plan,goals:{temp:s}}}},loud:{level:3,xp:95,days:3,make(n,e){let t=Ln(n,{cooler:"puck"});if(!t)return null;Object.assign(n,{parts:t.parts,cables:t.cables});let i=(a,l=jn(a,e))=>l.sort((c,h)=>ge[c].noise-ge[h].noise),s={};for(let a of ks)n.parts[a]&&([s[a]]=i("fan"));s.cooler=i("cooler").filter(a=>ur(a)&&ge[a].noise).find(a=>Ln(n,{...s,cooler:a}));let r=s.cooler&&Ln(n,s),o=r&&Fs(r)+1;return!r||Fs(n)-o<3?null:{words:{goal:o},pay:100+Os(s)*1.15,plan:s,goals:{noise:o}}}},cpu:{level:3,xp:130,days:4,make(n,e,t){let i=He(n,"cpu"),s=[];for(let o of jn("cpu",e)){let a=ge[o];if(a.speed<i.speed*1.2)continue;let l={cpu:o};if(a.socket!==i.socket){let c=jn("board",e).filter(u=>ge[u].socket===a.socket&&ge[u].fans>=ks.filter(d=>n.parts[d]).length)[0],h=c&&jn("ram",e).find(u=>ge[u].ram===ge[c].ram&&ge[u].gb>=He(n,"ram1").gb);if(!h)continue;l={cpu:o,board:c,ram1:h,...n.parts.ram2?{ram2:h}:{}}}Ln(n,l)&&s.push(l)}if(!s.length)return null;let r=kt(s,t);return{words:{goal:ge[r.cpu].speed,name:i.name},pay:120+(r.board?70:0)+Os(r)*1.06,plan:r,goals:{cpu:ge[r.cpu].speed}}}},case:{level:3,xp:150,days:4,make(n,e,t){let i=jn("case",e).filter(r=>ge[r].look>He(n,"case").look&&Ln(n,{case:r}));if(!i.length)return null;let s=kt(i,t);return{words:{goal:"\u2605".repeat(ge[s].look)},pay:190+ge[s].price*1.1,plan:{case:s},goals:{look:ge[s].look}}}},build:{level:3,xp:160,days:5,make(n,e,t){let i=mo(e,t,!1),s={score:Math.floor(ts(i)*.95/50)*50,ram:ss(i),storage:He(i,"ssd").gb},r=Object.fromEntries(_n.filter(o=>i.parts[o]).map(o=>[o,i.parts[o].id]));if(e>=5&&t()<.4)s.noise=Fs(i)+1;else if(e>=5&&t()<.6){let o=kt(Object.keys(Jn),t),a=ff(i,o,e,t);if(a?.score>=65){Object.assign(r,a.plan);for(let l of Object.keys(r))r[l]||delete r[l];return Object.assign(s,{style:{theme:o,wish:a.wish},score:Math.floor(ts(a.next)*.95/50)*50,ram:ss(a.next)}),{mail:"showpiece",words:mf(o,a.wish),pay:Os(r)*1.03+260,plan:r,glow:a.glow,goals:s,fresh:!0}}}return{pay:Eh(i)*1.03+180,plan:r,goals:s,fresh:!0}}},double:{level:4,xp:150,days:4,make(n,e,t){return{refund:gh(n,2,e,t),pay:190,vague:!0}}},score:{level:4,xp:130,days:4,make(n,e,t){let i=jn("gpu",e).filter(ur).map(a=>[a,Ln(n,{gpu:a})]).filter(([,a])=>a&&ts(a)>ts(n)*1.1);if(!i.length)return null;let[s,r]=kt(i,t),o=Math.floor(ts(r)*.98/50)*50;return{words:{now:ts(n).toLocaleString("en-US"),goal:o.toLocaleString("en-US")},pay:110+ge[s].price*1.08,plan:{gpu:s},goals:{score:o}}}}},mf=(n,e)=>({theme:Jn[n].name,words:Jn[n].words,wish:fo[e]?.text||"something nice inside"});function ig(n){let e=Ln(n,{cooler:"tidepool",fan3:null});return e?(Object.assign(n,{parts:e.parts,cables:e.cables,coolant:{...e.coolant,color:"pink"}}),n.parts.cooler.used=!0,!0):!1}Object.assign(is,{style:{level:4,xp:140,days:4,make(n,e,t){let i=kt(Object.keys(Jn),t),s=ff(n,i,e,t);return!s||s.score<65||!Object.keys(s.plan).length||Gs(n,{theme:i,wish:s.wish}).total>=60?null:{words:mf(i,s.wish),pay:170+Os(s.plan)*1.1,plan:s.plan,glow:s.glow,goals:{style:{theme:i,wish:s.wish}}}}},lights:{level:4,xp:80,days:3,make(n,e,t){let i=kt(["glowline","glowline","silk"].filter(r=>ge[r].level<=e),t);if(!i)return null;for(let r of["strip1","strip2"])n.parts[r]=wh(i,r,!0);if(Ns(n).some(r=>ge[n.parts[r].id].plug===5&&po(n,r))||(Th(n),mi(n).over))return null;let s=kt(["odd","half","plug"],t);return s==="plug"?delete n.cables[Kn("strip2")]:n.glow.fault=s,{mail:`lights-${s}`,pay:95,goals:{lights:!0}}}},liquid:{level:5,xp:120,days:4,make(n,e,t){if(He(n,"cooler").rad)return null;let i=jn("cooler",e).filter(r=>ge[r].rad&&ur(r)).flatMap(r=>[{cooler:r},{cooler:r,fan3:null}]).filter(r=>Ln(n,r));if(!i.length)return null;let s=kt(i,t);return{words:{name:He(n,"cooler").name},pay:130+Os(s)*1.12,plan:s,goals:{liquid:!0}}}},loop:{level:8,xp:260,days:6,make(n){let e=[{cooler:"tidepool"},{cooler:"tidepool",fan3:null}].find(t=>Ln(n,t));return e?{pay:1300,plan:e,goals:{loop:!0}}:null}},loopfix:{level:8,xp:150,days:5,make(n,e,t){if(!ig(n))return null;let i=t()<.5;return i?n.coolant.murky=!0:(n.parts.cooler.screws[4+Math.floor(t()*3)]=!1,n.coolant.level=2),n.coolant.tested=!1,{mail:i?"loop-murky":"loop-leak",pay:240,goals:{loop:!0}}}}});var sg=Object.keys(is),rg=["virus","dust","tuneup","diagnose","replace"];function og(n,e,t){let i=[...n.inbox,...n.jobs].map(r=>r.name),s=Object.keys(hr).filter(r=>hr[r].likes.includes(e)&&!i.includes(r)&&(n.regulars[r]?.bad||0)<2);return s.length&&t()<.4?kt(s,t):kt(ph.filter(r=>!i.includes(r)),t)}var gf=n=>_n.filter(e=>n.parts[e]?.broken);function Ah(n,e,t=Math.random,i=!1){let s=dn(n);for(;;){let r=mo(s,t),o=is[e].make(r,s,t);if(!o){t()<.03&&(e="virus");continue}let{fresh:a,words:l={},mail:c=e,...h}=o,u=a?bh():r,d=Object.fromEntries(_n.filter(E=>u.parts[E]).map(E=>[E,u.parts[E].id])),p=og(n,e,t),f=E=>E.replace(/\{(\w+)\}/g,(y,S)=>l[S]),[_,x]=kt(Bd[c],t).map(f),m={id:n.nextId++,type:e,name:p,subject:_,goals:{},refund:0,plan:{},...h,days:is[e].days,xp:is[e].xp,arrived:n.day,pc:u,before:d,brokenBefore:gf(u)};m.deposit=Os(m.plan),m.pay=Da(m.pay+Math.max(0,m.pay-m.deposit)*za(n)*Mf),i&&s>=2&&rg.includes(e)&&t()<.35&&(m.rush={by:kt([12,13,14,15,16],t)*60,extra:Da((m.pay-m.deposit)*.4)},m.days=0,x+=` I need it back today by ${Hs(m.rush.by)}. I will pay extra.`);let v=hr[p];if(v){let E=n.regulars[p]?.last;x=[v.hello,E&&(E>=4?v.warm:v.cold),x,v.bye].filter(Boolean).join(" ")}return m.text=x,m}}var Hs=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function ag({pc:n,before:e,goals:t}){let i=l=>ge[e[l]],s=t.style||t.liquid||t.loop,r=(l,c,h)=>h.reduce((u,d)=>u+(l(d)?.[c]||0),0),o=l=>He(n,l),a=(l,...c)=>r(o,l,c)>=r(i,l,c);return a("speed","cpu")&&a("speed","gpu")&&a("gb","ssd")&&a("gb","ram1","ram2")&&(t.noise||t.style||a("price","psu"))&&(t.noise||t.temp||t.cpu||s||a("price","cooler"))&&(t.cpu||a("price","board"))&&(t.look||t.style||a("price","case"))&&(t.noise||s||ks.filter(l=>n.parts[l]).length>=ks.filter(l=>e[l]).length)}function ka(n){let{pc:e,goals:t,before:i,type:s}=n,r=[],o=(a,l)=>r.push({text:a,ok:!!l,must:!0});if(t.virus&&o("No viruses",!e.virus),t.clean&&o("No dust",!e.dust.includes(!0)),t.ram&&o(`At least ${t.ram} GB of memory`,ss(e)>=t.ram),t.storage&&o(`At least ${pf(t.storage)} of storage`,(He(e,"ssd")?.gb||0)>=t.storage),t.cpu&&o(`Processor speed of ${t.cpu} or more`,(He(e,"cpu")?.speed||0)>=t.cpu),t.look&&o(`Case with ${"\u2605".repeat(t.look)} looks or better`,(He(e,"case")?.look||0)>=t.look),t.score&&o(`FrameMark score of ${t.score.toLocaleString("en-US")} or more`,e.score>=t.score),t.style){let a=Gs(e,t.style).total;o(`${Jn[t.style.theme].name} style of 60 or more (now ${a})`,a>=60)}return t.lights&&o("Every light working, and in step",!e.glow.fault&&!mi(e).dark&&mi(e).lit.length),t.liquid&&o("Liquid cooling fitted",He(e,"cooler")?.rad),t.loop&&(o("Cooled by a water loop",He(e,"cooler")?.loop),o("Loop left full overnight without a drip",e.coolant.tested)),t.temp&&o(`${t.temp} \xB0C or cooler`,e.verified&&ns(e)<=t.temp),t.noise&&o(`${t.noise} dB or quieter`,e.verified&&Fs(e)<=t.noise),o("Seen starting up properly",e.verified),Object.keys(i).length&&o("No part swapped for a weaker one",ag(n)),o("Every screw tight",!Q0(e)),o("Side panel on",e.panel.on),!t.clean&&Object.keys(i).length&&r.push({text:"Extra star: leave it free of dust",ok:!e.dust.includes(!0),must:!1}),r}function dn(n){return _h.filter(e=>n.xp>=e).length}var Rh=n=>_h[dn(n)]??null,dr=n=>(Gt(n,"shelf")?5:3)+(Ui(n,"bench2")?1:0),Ch=(n,e)=>e.days+(Gt(n,"patience")&&!e.rush?1:0),fr=(n,e)=>e.due-n.day,pr=(n,e)=>!!e.rush&&(n.day>e.arrived||n.time>e.rush.by),Ph=(n,e)=>Math.round(ge[e.id].price*(e.used?Gt(n,"salvage")?.4:.25:.8)),mr=(n,e)=>Math.round(ge[e].price*(Gt(n,"bulk")?.95:1)),Ih=(n,e)=>Gt(n,"trade")?e==="slow"?0:La[e].price/2:La[e].price;function Lh(n=Math.random,e=!1){let t={v:2,relaxed:e,day:1,time:vh,cash:300,xp:0,ratings:[],regulars:{},notes:[],inbox:[],jobs:[],market:[],items:[],orders:[],tools:[],fit:xh(),display:[],bench:null,nextId:1,today:{cash:300,done:0}};for(let i of["virus","dust","ram"])t.inbox.push(Ah(t,i,n));return t}function Jd(n){let e=({pc:t})=>Object.values(t.parts).every(i=>ge[i.id]);for(let t of["inbox","jobs","market"])n[t]=n[t].filter(e);n.items=n.items.filter(t=>ge[t.id]),n.orders=n.orders.filter(t=>ge[t]),n.fit??=xh(),n.display=(n.display||[]).filter(e),n.fit.owned=n.fit.owned.filter(t=>on[t]);for(let t of Object.keys(uo))on[n.fit[t]]?.kind!==t&&(n.fit[t]=xh()[t]);return n.jobs.some(t=>t.id===n.bench)||(n.bench=n.jobs[0]?.id??null),n}function xf(n,e=Math.random){if(n?.v===2){for(let h of[...n.inbox,...n.jobs,...n.market]){let u=bh();for(let d of["tidy","glow","coolant"])h.pc[d]??=u[d];h.brokenBefore??=gf(h.pc)}return Jd(n)}if(n?.v!==1)return null;let{day:t,cash:i,xp:s,ratings:r,tools:o,items:a,orders:l}=n,c={...Lh(e),day:t,cash:i,xp:s,ratings:r,tools:o,items:a,orders:l,today:{cash:i,done:0}};Jd(c),c.inbox=[];for(let h of["virus","dust","ram"])c.inbox.push(Ah(c,h,e));return c}function _f(n,e){if(n.jobs.length>=dr(n))return"Your shelf is full.";let t=n.inbox.findIndex(s=>s.id===e);if(pr(n,n.inbox[t]))return"Too late for that one. They found someone else.";let[i]=n.inbox.splice(t,1);return i.due=n.day+Ch(n,i),n.cash+=i.deposit,n.jobs.push(i),n.bench??=i.id,""}function yf(n,e,t){let i=e.reduce((s,r)=>s+mr(n,r),0)+Ih(n,t);return n.cash-i<qd?`That would take you past your ${-qd} dollar overdraft.`:(n.cash-=i,t==="fast"?n.items.push(...e.map(s=>({id:s,broken:!1,used:!1}))):n.orders.push(...e),"")}function vf(n,e){n.cash+=Ph(n,e),n.items.splice(n.items.indexOf(e),1)}var lg=_h.at(-1);function go(n){return dn(n)-1+Math.max(0,Math.floor((n.xp-lg)/1e3))-n.tools.filter(t=>In[t]&&!In[t].price).length}function Dh(n,e){let{price:t,level:i,needs:s}=In[e];return Gt(n,e)?"You have this already.":s&&!Gt(n,s)?`Needs ${In[s].name}`:t?dn(n)<i?`Needs level ${i}`:n.cash<t?"You cannot afford that yet":"":go(n)>0?"":"Needs a skill point"}function bf(n,e){let t=Dh(n,e);return t||(n.cash-=In[e].price||0,n.tools.push(e),"")}var Mf=.02,xh=()=>({owned:[],paint:"teal",floor:"boards",lamps:"shades"}),Ui=(n,e)=>!on[e].price||n.fit.owned.includes(e),Ba=n=>{let e=Math.max(...Object.keys(Jn).map(t=>Gs(n,{theme:t}).total));return[60,75,90].filter(t=>e>=t).length};function za(n){let e={};for(let t of n.fit.owned){let{kind:i,appeal:s}=on[t],r=i==="extra"?t:i;e[r]=Math.max(e[r]||0,s)}return Object.values(e).reduce((t,i)=>t+i,0)+n.display.reduce((t,i)=>t+Ba(i.pc),0)}var Sf=n=>Math.round(za(n)*Mf*100);function Nh(n,e){let{price:t,level:i}=on[e];return Ui(n,e)?"":dn(n)<i?`Needs level ${i}`:n.cash<t?"You cannot afford that yet":""}function wf(n,e){let t=Nh(n,e);if(t)return t;let{kind:i,price:s}=on[e];return Ui(n,e)||(n.cash-=s,n.fit.owned.push(e)),uo[i]&&(n.fit[i]=e),""}var Uh=n=>Ui(n,"window")&&n.display.length<Pa;function Tf(n,e){return e.type!=="flip"||!Uh(n)||ka(e).some(t=>t.must&&!t.ok)?!1:(n.display.push({pc:e.pc,subject:e.subject,paid:e.paid,xp:e.xp}),Na(n,e),!0)}function Ef(n,e){let[{pc:t,paid:i,xp:s}]=n.display.splice(e,1);return Af(n,t,i,s)}function Af(n,e,t,i){let s=dn(n),r=gr(n,e);return n.cash+=r,n.xp+=i,n.today.done+=1,{type:"flip",pay:r,profit:r-t,xp:i,level:dn(n)>s?dn(n):0}}var Oh=n=>n>1&&Math.abs(Math.sin(n*78.233)*43758.5453)%1<.26,gr=(n,e)=>Da(Eh(e)*(Gt(n,"restorer")?.68:.62));function Kd(n,e=Math.random){let t=dn(n),i=mo(t,e),s=Eh(i)*.62,r=e();return gh(i,r<.15?0:r<.55?1:r<.85?2:3,t,e),i.virus=e()<.3,i.dust=i.dust.map(()=>e()<.6),{id:n.nextId++,seller:kt(ph,e),note:kt(zd,e),price:Da(s*(.5+e()*.35)),arrived:n.day,pc:i}}function Rf(n,e){let t=n.market.find(i=>i.id===e);return n.jobs.length>=dr(n)?"Your shelf is full.":n.cash<t.price?"You cannot afford that.":(n.cash-=t.price,n.market.splice(n.market.indexOf(t),1),n.jobs.push({id:e,type:"flip",name:"Your own",subject:`PC from ${t.seller}`,text:`\u201C${t.note}\u201D`,goals:{virus:!0},before:{},plan:{},pay:0,refund:0,deposit:0,paid:t.price,xp:60,due:null,pc:t.pc}),n.bench??=e,"")}function Na(n,e){n.jobs.splice(n.jobs.indexOf(e),1),n.bench===e.id&&(n.bench=n.jobs[0]?.id??null)}function Cf(n,e,t){n.ratings.push(t),hr[e.name]&&(n.regulars[e.name]={last:t,bad:(n.regulars[e.name]?.bad||0)+(t<=3?1:0)})}function Pf(n,e){let t=ka(e);if(t.some(p=>p.must&&!p.ok))return null;if(e.type==="flip")return Na(n,e),Af(n,e.pc,e.paid,e.xp);let i=dn(n),s=Math.max(0,-fr(n,e)),r=pr(n,e),o=Math.max(1,(t.every(p=>p.ok)?5:4)-s-(r?1:0)),a=hr[e.name]&&(n.regulars[e.name]?.last||0)>=4,l=o===5?Math.round((e.pay-e.deposit)*(a?.3:.15)*(Gt(n,"charm")?1.5:1)):0,c=e.rush&&!r?e.rush.extra:0,h=e.goals.style?Gs(e.pc,e.goals.style).total:0,u=Math.round(e.xp*o*(h>=90?1.5:1)/5),d=h>=75?Math.round((e.pay-e.deposit)*(h>=90?.5:.25)*(Gt(n,"stylist")?1.5:1)):0;return n.cash+=e.pay-e.deposit+e.refund+l+c+d,n.xp+=u,Cf(n,e,o),Na(n,e),n.today.done+=1,{type:e.type,name:e.name,stars:o,pay:e.pay,refund:e.refund,tip:l,extra:c,style:h,praise:d,missed:r,late:s,xp:u,level:dn(n)>i?dn(n):0}}function Fh({pc:n,before:e,brokenBefore:t=[]}){let i=(s,r)=>_n.filter(o=>Xt[o].type===s).reduce((o,a)=>o+(ge[r(a)]?.price||0),0);return[...new Set(_n.map(s=>Xt[s].type))].reduce((s,r)=>s+Math.max(0,i(r,o=>e[o])-i(r,o=>(!n.parts[o]?.broken||t.includes(o))&&n.parts[o]?.id)),0)}function kh(n,e){if(e.type==="flip")for(let{id:t,broken:i,used:s}of Object.values(e.pc.parts))n.items.push({id:t,broken:i,used:s});else n.cash-=e.deposit+Fh(e),Cf(n,e,1);Na(n,e)}function If(n,e=Math.random){let t={done:n.today.done,delivered:n.orders.length,mail:0,bill:0,collected:[]};n.day+=1,n.time=vh;for(let c of n.jobs.filter(h=>h.type!=="flip"&&-fr(n,h)>=yh)){let{cash:h}=n;kh(n,c),t.collected.push({name:c.name,cost:h-n.cash})}t.earned=n.cash-n.today.cash;for(let{pc:c}of n.jobs)!He(c,"cooler")?.loop||c.coolant.level<Ni||(c.parts.cooler.screws.includes(!1)?(Ia(c),t.puddles=(t.puddles||0)+1):c.coolant.murky||(c.coolant.tested=!0));n.items.push(...n.orders.map(c=>({id:c,broken:!1,used:!1}))),n.orders=[],n.day%Y0===0&&(t.bill=Xd,n.cash-=Xd),n.inbox=n.inbox.filter(c=>!c.rush&&n.day-c.arrived<3);let i=dn(n),s=sg.filter(c=>is[c].level<=i),r=[...s,...s.filter(c=>is[c].level>=2),...s.filter(c=>is[c].level>=3)],o=(c,h)=>{n.inbox.push(Ah(n,c,e,h)),t.mail+=1};n.inbox.some(c=>c.type==="virus"||c.type==="dust")||o(kt(["virus","dust"],e),!1);let a=Gt(n,"word")?1:0,l=1+Math.floor(e()*2)+(i>=4?1:0)+a;for(let c=0;c<l&&n.inbox.length<7+a;c++)o(kt(r,e),!n.relaxed);return n.market=n.market.filter(c=>n.day-c.arrived<2),i>=2&&n.market.length<2&&n.market.push(Kd(n,e)),i>=4&&n.market.length<2&&e()<.5&&n.market.push(Kd(n,e)),n.today={cash:n.cash,done:0},t}var xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dp=0,bu=1,fp=2;var Ko=1,pp=2,qr=3,ys=0,pn=1,Xn=2,Xi=0,Yr=1,nr=2,Mu=3,Su=4,mp=5;var ir=100,gp=101,xp=102,_p=103,yp=104,vp=200,bp=201,Mp=202,Sp=203,wu=204,Tu=205,wp=206,Tp=207,Ep=208,Ap=209,Rp=210,Cp=211,Pp=212,Ip=213,Lp=214,ml=0,gl=1,xl=2,Lr=3,_l=4,yl=5,vl=6,bl=7,Yl=0,Dp=1,Np=2,wi=0,jo=1,Qo=2,ea=3,sr=4,ta=5,na=6,ia=7;var Eu=300,qi=301,vs=302,sa=303,ra=304,Dr=1e3,yi=1001,Ml=1002,Ht=1003,Zl=1004;var Au=1005;var En=1006,Up=1007;var rr=1008;var Un=1009,Ru=1010,Cu=1011,Zr=1012,Jl=1013,hi=1014,Rn=1015,jt=1016,Kl=1017,jl=1018,or=1020,Pu=35902,Iu=35899,Lu=1021,Du=1022,ui=1023,bi=1026,Ti=1027,Ql=1028,ec=1029,bs=1030,tc=1031;var nc=1033,oa=33776,aa=33777,la=33778,ca=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37488,uc=37489,ha=37490,dc=37491,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,yc=37814,vc=37815,bc=37816,Mc=37817,Sc=37818,wc=37819,Tc=37820,Ec=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,ua=36285,Lc=36286;var Ao=2300,Sl=2301,fl=2302,hu=2303,uu=2400,du=2401,fu=2402;var Op=3200;var da=0,Fp=1,Yi="",wn="srgb",Ro="srgb-linear",Co="linear",bt="srgb";var pl=7680;var kp=519,Bp=512,zp=513,Gp=514,Nu=515,Hp=516,Vp=517,Uu=518,Ou=519,Wp=35044;var Fu="300 es",ei=2e3,Nr=2001;function hg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var ug={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ug.Float16Array=Float16Array);function dg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $p(){let n=Po("canvas");return n.style.display="block",n}var Lf={},Ur=null;function ku(...n){let e="THREE."+n.shift();Ur?Ur("log",e,...n):console.log(e,...n)}function Xp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=Xp(n);let e="THREE."+n.shift();if(Ur)Ur("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=Xp(n);let e="THREE."+n.shift();if(Ur)Ur("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vi(...n){let e=n.join(" ");e in Lf||(Lf[e]=!0,Ye(...n))}function qp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Yp={[ml]:ml,[xl]:vl,[_l]:_l,[Lr]:yl,[gl]:gl,[vl]:xl,[bl]:bl,[yl]:Lr},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,So=Math.PI/180,Ys=180/Math.PI;function Jr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Bu(n,e){return(n%e+e)%e}function fg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function pg(n,e,t){return n!==e?(t-n)/(e-n):0}function wo(n,e,t){return(1-t)*n+t*e}function mg(n,e,t,i){return wo(n,e,1-Math.exp(-t*i))}function gg(n,e=1){return e-Math.abs(Bu(n,e*2)-e)}function xg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function vg(n,e){return n+Math.random()*(e-n)}function bg(n){return n*(.5-Math.random())}function Mg(n){n!==void 0&&(Df=n);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sg(n){return n*So}function wg(n){return n*Ys}function Tg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Eg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function fa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ag(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),f=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*f,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*f,a*c);break;case"ZYZ":n.set(l*f,l*p,a*h,a*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Dc={DEG2RAD:So,RAD2DEG:Ys,generateUUID:Jr,clamp:st,euclideanModulo:Bu,mapLinear:fg,inverseLerp:pg,lerp:wo,damp:mg,pingpong:gg,smoothstep:xg,smootherstep:_g,randInt:yg,randFloat:vg,randFloatSpread:bg,seededRandom:Mg,degToRad:Sg,radToDeg:wg,isPowerOfTwo:Tg,ceilPowerOfTwo:Eg,floorPowerOfTwo:fa,setQuaternionFromProperEuler:Ag,normalize:Jp,denormalize:Zp},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],f=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==p||h!==f){let x=l*d+c*p+h*f+u*_;x<0&&(d=-d,p=-p,f=-f,_=-_,x=-x);let m=1-a;if(x<.9995){let v=Math.acos(x),E=Math.sin(v);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E,l=l*m+d*a,c=c*m+p*a,h=h*m+f*a,u=u*m+_*a}else{l=l*m+d*a,c=c*m+p*a,h=h*m+f*a,u=u*m+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return e[t]=a*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-a*p,e[t+2]=c*f+h*p+a*d-l*u,e[t+3]=h*f-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bh.copy(this).projectOnVector(e),this.sub(Bh)}reflect(e){return this.sub(Bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bh=new D,Nf=new Vn,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],_=s[0],x=s[3],m=s[6],v=s[1],E=s[4],y=s[7],S=s[2],b=s[5],g=s[8];return r[0]=o*_+a*v+l*S,r[3]=o*x+a*E+l*b,r[6]=o*m+a*y+l*g,r[1]=c*_+h*v+u*S,r[4]=c*x+h*E+u*b,r[7]=c*m+h*y+u*g,r[2]=d*_+p*v+f*S,r[5]=d*x+p*E+f*b,r[8]=d*m+p*y+f*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,f=t*u+i*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zh.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zh.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zh=new je,Uf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let n={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ro]:{primaries:e,whitePoint:i,transfer:Co,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}var ht=Rg();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xr===void 0&&(xr=Po("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cg=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Pg=0,Hh=new D,An=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yi,s=yi,r=En,o=rr,a=ui,l=Un,c=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Jr(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dr:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dr:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Eu;An.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(p+1)/2,S=(m+1)/2,b=(h+d)/4,g=(u+_)/4,w=(f+x)/4;return E>y&&E>S?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=b/i,r=g/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=g/r,s=w/r),this.set(i,s,r,t),this}let v=Math.sqrt((x-f)*(x-f)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(x-f)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Io=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,d,p,f,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,p,f,_,x)}set(e,t,i,s,r,o,a,l,c,h,u,d,p,f,_,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,f=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=f+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d+_*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-f,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,f=a*h,_=a*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,f=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=f*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,p=o*c,f=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Lg)}lookAt(e,t,i){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),os.crossVectors(i,zn),os.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),os.crossVectors(i,zn)),os.normalize(),Ga.crossVectors(zn,os),s[0]=os.x,s[4]=Ga.x,s[8]=zn.x,s[1]=os.y,s[5]=Ga.y,s[9]=zn.y,s[2]=os.z,s[6]=Ga.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],_=i[6],x=i[10],m=i[14],v=i[3],E=i[7],y=i[11],S=i[15],b=s[0],g=s[4],w=s[8],I=s[12],R=s[1],U=s[5],k=s[9],P=s[13],B=s[2],H=s[6],Q=s[10],W=s[14],F=s[3],z=s[7],Z=s[11],he=s[15];return r[0]=o*b+a*R+l*B+c*F,r[4]=o*g+a*U+l*H+c*z,r[8]=o*w+a*k+l*Q+c*Z,r[12]=o*I+a*P+l*W+c*he,r[1]=h*b+u*R+d*B+p*F,r[5]=h*g+u*U+d*H+p*z,r[9]=h*w+u*k+d*Q+p*Z,r[13]=h*I+u*P+d*W+p*he,r[2]=f*b+_*R+x*B+m*F,r[6]=f*g+_*U+x*H+m*z,r[10]=f*w+_*k+x*Q+m*Z,r[14]=f*I+_*P+x*W+m*he,r[3]=v*b+E*R+y*B+S*F,r[7]=v*g+E*U+y*H+S*z,r[11]=v*w+E*k+y*Q+S*Z,r[15]=v*I+E*P+y*W+S*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],_=e[7],x=e[11],m=e[15],v=l*p-c*d,E=a*p-c*u,y=a*d-l*u,S=o*p-c*h,b=o*d-l*h,g=o*u-a*h;return t*(_*v-x*E+m*y)-i*(f*v-x*S+m*b)+s*(f*E-_*S+m*g)-r*(f*y-_*b+x*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],_=e[13],x=e[14],m=e[15],v=t*a-i*o,E=t*l-s*o,y=t*c-r*o,S=i*l-s*a,b=i*c-r*a,g=s*c-r*l,w=h*_-u*f,I=h*x-d*f,R=h*m-p*f,U=u*x-d*_,k=u*m-p*_,P=d*m-p*x,B=v*P-E*k+y*U+S*R-b*I+g*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return e[0]=(a*P-l*k+c*U)*H,e[1]=(s*k-i*P-r*U)*H,e[2]=(_*g-x*b+m*S)*H,e[3]=(d*b-u*g-p*S)*H,e[4]=(l*R-o*P-c*I)*H,e[5]=(t*P-s*R+r*I)*H,e[6]=(x*y-f*g-m*E)*H,e[7]=(h*g-d*y+p*E)*H,e[8]=(o*k-a*R+c*w)*H,e[9]=(i*R-t*k-r*w)*H,e[10]=(f*b-_*y+m*v)*H,e[11]=(u*y-h*b-p*v)*H,e[12]=(a*I-o*U-l*w)*H,e[13]=(t*U-i*I+s*w)*H,e[14]=(_*E-f*S-x*v)*H,e[15]=(h*S-u*E+d*v)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,f=r*u,_=o*h,x=o*u,m=a*u,v=l*c,E=l*h,y=l*u,S=i.x,b=i.y,g=i.z;return s[0]=(1-(_+m))*S,s[1]=(p+y)*S,s[2]=(f-E)*S,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(d+m))*b,s[6]=(x+v)*b,s[7]=0,s[8]=(f+E)*g,s[9]=(x-v)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),a=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);let c=1/o,h=1/a,u=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=ei,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),f,_;if(l)f=r/(o-r),_=o*r/(o-r);else if(a===ei)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Nr)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ei,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),f,_;if(l)f=1/(o-r),_=o/(o-r);else if(a===ei)f=-2/(o-r),_=-(o+r)/(o-r);else if(a===Nr)f=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_r=new D,ri=new wt,Ig=new D(0,0,0),Lg=new D(1,1,1),os=new D,Ga=new D,zn=new D,Ff=new wt,kf=new Vn,Mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dg=0,Bf=new D,yr=new Vn,Oi=new wt,Ha=new D,xo=new D,Ng=new D,Ug=new Vn,zf=new D(1,0,0),Gf=new D(0,1,0),Hf=new D(0,0,1),Vf={type:"added"},Og={type:"removed"},vr={type:"childadded",child:null},Vh={type:"childremoved",child:null},Wh=!0,$h=!0,an=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Mi,i=new Vn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new je}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Wh,this.matrixWorldAutoUpdate=$h,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return Bf.copy(e).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(xo,Ha,this.up):Oi.lookAt(Ha,xo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Oi),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vf),vr.child=e,this.dispatchEvent(vr),vr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Og),Vh.child=e,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vf),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h=e}};an.DEFAULT_UP=new D(0,1,0);var rt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),m=this._getHandJoint(c,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function Xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Bu(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Xh(o,r,e+1/3),this.g=Xh(o,r,e),this.b=Xh(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=wn){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let i=Kp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return ht.workingToColorSpace(vn.copy(this),e),Math.round(st(vn.r*255,0,255))*65536+Math.round(st(vn.g*255,0,255))*256+Math.round(st(vn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=wn){ht.workingToColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Vs),oi.s===0&&(oi.h=Vs.h),Vs.s===0&&(Vs.h=oi.h);let i=wo(oi.h,Vs.h,t),s=wo(oi.s,Vs.s,t),r=wo(oi.l,Vs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ge;Ge.NAMES=Kp;var Hi=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new D,Fi=new D,qh=new D,ki=new D,br=new D,Mr=new D,Wf=new D,Yh=new D,Zh=new D,Jh=new D,Kh=new Pt,jh=new Pt,Qh=new Pt,Lo=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ai.subVectors(s,t),Fi.subVectors(i,t),qh.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Fi),l=ai.dot(qh),c=Fi.dot(Fi),h=Fi.dot(qh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Kh.setScalar(0),jh.setScalar(0),Qh.setScalar(0),Kh.fromBufferAttribute(e,t),jh.fromBufferAttribute(e,i),Qh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(jh,r.y),o.addScaledVector(Qh,r.z),o}static isFrontFacing(e,t,i,s){return ai.subVectors(i,t),Fi.subVectors(e,t),ai.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ai.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,i),Mr.subVectors(r,i),Yh.subVectors(e,i);let l=br.dot(Yh),c=Mr.dot(Yh);if(l<=0&&c<=0)return t.copy(i);Zh.subVectors(e,s);let h=br.dot(Zh),u=Mr.dot(Zh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(br,o);Jh.subVectors(e,r);let p=br.dot(Jh),f=Mr.dot(Jh);if(f>=0&&p<=f)return t.copy(r);let _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Mr,a);let x=h*f-p*u;if(x<=0&&u-h>=0&&p-f>=0)return Wf.subVectors(r,s),a=(u-h)/(u-h+(p-f)),t.copy(s).addScaledVector(Wf,a);let m=1/(x+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(br,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_o),Wa.subVectors(this.max,_o),Sr.subVectors(e.a,_o),wr.subVectors(e.b,_o),Tr.subVectors(e.c,_o),!eu(kg,Sr,wr,Tr,Wa)))return!1;as.subVectors(wr,Sr),ls.subVectors(Tr,wr),Ws.subVectors(Sr,Tr);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Ws.z,Ws.y,as.z,0,-as.x,ls.z,0,-ls.x,Ws.z,0,-Ws.x,-as.y,as.x,0,-ls.y,ls.x,0,-Ws.y,Ws.x,0];return eu(t,Sr,wr,Tr,Wa)?($a.crossVectors(as,ls),t=[$a.x,$a.y,$a.z],eu(t,Sr,wr,Tr,Wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new D,new D,new D,new D,new D,new D,new D,new D],li=new D,Va=new Dn,Sr=new D,wr=new D,Tr=new D,as=new D,ls=new D,Ws=new D,_o=new D,Wa=new D,$a=new D,$s=new D,kg=[1,0,0,0,1,0,0,0,1];function eu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),h=i.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yt=new D,Xa=new ve,Bg=0,Tn=class extends ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wp,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?zu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jp(e,this.array)}};var Br=class extends Tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zr=class extends Tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends Tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},zg=new Dn,yo=new D,tu=new D,hs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):zg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(yo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(tu)),this.expandByPoint(yo.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gg=0,Qn=new wt,nu=new an,Er=new D,Gn=new Dn,vo=new Dn,xi=new D,qa=new D,Ya=new D,ln=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hg(e)?zr:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Gn.min),Ya.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(Gn.min,vo.min),Ya.addVectors(Gn.max,vo.max),Gn.expandByPoint(qa),Gn.expandByPoint(Ya)):(Gn.expandByPoint(vo.min),Gn.expandByPoint(vo.max))}Gn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)xi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xi.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(e,c),xi.add(Er)),s=Math.max(s,i.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new D,l[I]=new D;let h=new D,u=new D,d=new D,p=new ve,f=new ve,_=new ve,x=new D,m=new D;function v(I,R,U){c[I]=c[R]=c[U]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,U),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,R),_.fromBufferAttribute(r,U),u.sub(h),d.sub(h),f.sub(p),_.sub(p);let k=1/(f.x*_.y-_.x*f.y);isFinite(k)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(k),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(k),a[I].add(x),a[R].add(x),a[U].add(x),l[I].add(m),l[R].add(m),l[U].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,R=E.length;I<R;++I){let U=E[I],k=U.start,P=U.count;for(let B=k,H=Math.min(e.count,k+P);B<H;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new D,S=new D,b=new D,g=new D;function w(I){b.fromBufferAttribute(s,I),g.copy(b);let R=a[I];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),S.crossVectors(g,R);let k=S.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,k)}for(let I=0,R=i.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),_=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let m=0;m<h;m++)d[f++]=c[p++]}return new Tn(d,h,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var iu=new D,Hg=new D,Vg=new je,Hn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=iu.subVectors(i,t).cross(Hg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vg.getNormalMatrix(e),s=this.coplanarPoint(iu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wg=0,Vi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Yr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Tu,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zi=new D,su=new D,Za=new D,Ja=new D,Zs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){su.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),Ja.copy(this.origin).sub(su);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Za),a=Ja.dot(this.direction),l=-Ja.dot(Za),c=Ja.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*l-a,d=o*a-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(su).addScaledVector(Za,d),p}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let i=zi.dot(this.direction),s=zi.dot(zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,p=e.z-o.z,f=t.x-o.x,_=t.y-o.y,x=t.z-o.z,m=i.x-o.x,v=i.y-o.y,E=i.z-o.z,y=Math.abs(l),S=Math.abs(c),b=Math.abs(h),g,w,I,R,U,k,P,B,H,Q,W,F;if(y>=S&&y>=b?(I=l,k=u,H=f,F=m,l>=0?(g=c,w=h,R=d,U=p,P=_,B=x,Q=v,W=E):(g=h,w=c,R=p,U=d,P=x,B=_,Q=E,W=v)):S>=b?(I=c,k=d,H=_,F=v,c>=0?(g=h,w=l,R=p,U=u,P=x,B=f,Q=E,W=m):(g=l,w=h,R=u,U=p,P=f,B=x,Q=m,W=E)):(I=h,k=p,H=x,F=E,h>=0?(g=l,w=c,R=u,U=d,P=f,B=_,Q=m,W=v):(g=c,w=l,R=d,U=u,P=_,B=f,Q=v,W=m)),I===0)return null;let z=g/I,Z=w/I,he=1/I,$=R-z*k,me=U-Z*k,V=P-z*H,ae=B-Z*H,oe=Q-z*F,xe=W-Z*F,ce=oe*ae-xe*V,_e=$*xe-me*oe,ze=V*me-ae*$;if(s){if(ce<0||_e<0||ze<0)return null}else if((ce<0||_e<0||ze<0)&&(ce>0||_e>0||ze>0))return null;let Ae=ce+_e+ze;if(Ae===0)return null;let Ce=he*(ce*k+_e*H+ze*F);return(Ae>0?Ce<0:Ce>0)?null:this.at(Ce/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$f=new wt,Xs=new Zs,Ka=new hs,Xf=new D,ja=new D,Qa=new D,el=new D,qf=new D,Yf=new D,Zf=new D,tl=new ve,nl=new ve,il=new ve,ru=new Pt,sl=new Pt,Jf=new D,rl=new D,Qe=class extends an{constructor(e=new ln,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){sl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(ru.fromBufferAttribute(o[c],t),a?sl.addScaledVector(ru,u):sl.addScaledVector(ru.sub(i),u))}i.add(sl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(Ka.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Ka,Xf)===null||Xs.origin.distanceToSquared(Xf)>(e.far-e.near)**2))&&($f.copy(r).invert(),Xs.copy(e.ray).applyMatrix4($f),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let x=d[f],m=o[x.materialIndex],v=Math.max(x.start,p.start),E=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let y=v,S=E;y<S;y+=3){let b=a.getX(y),g=a.getX(y+1),w=a.getX(y+2);s=ol(this,m,e,i,c,h,u,b,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let x=f,m=_;x<m;x+=3){let v=a.getX(x),E=a.getX(x+1),y=a.getX(x+2);s=ol(this,o,e,i,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let x=d[f],m=o[x.materialIndex],v=Math.max(x.start,p.start),E=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let y=v,S=E;y<S;y+=3){let b=y,g=y+1,w=y+2;s=ol(this,m,e,i,c,h,u,b,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=f,m=_;x<m;x+=3){let v=x,E=x+1,y=x+2;s=ol(this,o,e,i,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function $g(n,e,t,i,s,r,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ys,a),l===null)return null;rl.copy(a),rl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(rl);return c<t.near||c>t.far?null:{distance:c,point:rl.clone(),object:n}}function ol(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,ja),n.getVertexAttribute("position",l,Qa),n.getVertexAttribute("position",c,el);let h=$g(n,e,t,i,ja,Qa,el,Jf);if(h){let u=new D;Lo.getBarycoord(Jf,ja,Qa,el,u),s&&(n.getVertexAttribute("uv",a,tl),n.getVertexAttribute("uv",l,nl),n.getVertexAttribute("uv",c,il),h.uv=new ve().addScaledVector(tl,u.x).addScaledVector(nl,u.y).addScaledVector(il,u.z)),r&&(n.getVertexAttribute("uv1",a,tl),n.getVertexAttribute("uv1",l,nl),n.getVertexAttribute("uv1",c,il),h.uv1=new ve().addScaledVector(tl,u.x).addScaledVector(nl,u.y).addScaledVector(il,u.z)),o&&(n.getVertexAttribute("normal",a,qf),n.getVertexAttribute("normal",l,Yf),n.getVertexAttribute("normal",c,Zf),h.normal=new D().addScaledVector(qf,u.x).addScaledVector(Yf,u.y).addScaledVector(Zf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Lo.getNormal(ja,Qa,el,d.normal),h.face=d,h.barycoord=u}return h}var Do=class extends An{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ht,h=Ht,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends Tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new wt,Kf=new wt,al=[],jf=new Dn,Xg=new wt,bo=new Qe,Mo=new hs,No=class extends Qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),jf.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),Mo.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),e.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Kf.multiplyMatrices(i,Ar),bo.matrixWorld=Kf,bo.raycast(e,al);for(let o=0,a=al.length;o<a;o++){let l=al[o];l.instanceId=r,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Do(new Float32Array(s*this.count),s,this.count,Ql,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qs=new hs,qg=new ve(.5,.5),ll=new D,us=class{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],_=r[9],x=r[10],m=r[11],v=r[12],E=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,m-f,S-v).normalize(),s[1].setComponents(c+o,p+h,m+f,S+v).normalize(),s[2].setComponents(c+a,p+u,m+_,S+E).normalize(),s[3].setComponents(c-a,p-u,m-_,S-E).normalize(),i)s[4].setComponents(l,d,x,y).normalize(),s[5].setComponents(c-l,p-d,m-x,S-y).normalize();else if(s[4].setComponents(c-l,p-d,m-x,S-y).normalize(),t===ei)s[5].setComponents(c+l,p+d,m+x,S+y).normalize();else if(t===Nr)s[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=qg.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new wt,Al=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Uo=class extends An{constructor(e=[],t=qi,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oo=class extends An{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends An{constructor(e,t,i=hi,s,r,o,a=Ht,l=Ht,c,h=bi,u=1){if(h!==bi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fo=class extends Wi{constructor(e,t=hi,i=qi,s,r,o=Ht,a=Ht,l,c=bi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ko=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cn=class n extends ln{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,t,e,o,r,0),f("z","y","x",1,-1,i,t,-e,o,r,1),f("x","z","y",1,1,e,i,t,s,o,2),f("x","z","y",1,-1,e,i,-t,s,o,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function f(_,x,m,v,E,y,S,b,g,w,I){let R=y/g,U=S/w,k=y/2,P=S/2,B=b/2,H=g+1,Q=w+1,W=0,F=0,z=new D;for(let Z=0;Z<Q;Z++){let he=Z*U-P;for(let $=0;$<H;$++){let me=$*R-k;z[_]=me*v,z[x]=he*E,z[m]=B,c.push(z.x,z.y,z.z),z[_]=0,z[x]=0,z[m]=b>0?1:-1,h.push(z.x,z.y,z.z),u.push($/g),u.push(1-Z/w),W+=1}}for(let Z=0;Z<w;Z++)for(let he=0;he<g;he++){let $=d+he+H*Z,me=d+he+H*(Z+1),V=d+(he+1)+H*(Z+1),ae=d+(he+1)+H*Z;l.push($,me,ae),l.push(me,V,ae),F+=6}a.addGroup(p,F,I),p+=F,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bo=class n extends ln{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ds=class n extends ln{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,_=[],x=i/2,m=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(p,2));function v(){let y=new D,S=new D,b=0,g=(t-e)/i;for(let w=0;w<=r;w++){let I=[],R=w/r,U=R*(t-e)+e;for(let k=0;k<=s;k++){let P=k/s,B=P*l+a,H=Math.sin(B),Q=Math.cos(B);S.x=U*H,S.y=-R*i+x,S.z=U*Q,u.push(S.x,S.y,S.z),y.set(H,g,Q).normalize(),d.push(y.x,y.y,y.z),p.push(P,1-R),I.push(f++)}_.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=_[I][w],U=_[I+1][w],k=_[I+1][w+1],P=_[I][w+1];(e>0||I!==0)&&(h.push(R,U,P),b+=3),(t>0||I!==r-1)&&(h.push(U,k,P),b+=3)}c.addGroup(m,b,0),m+=b}function E(y){let S=f,b=new ve,g=new D,w=0,I=y===!0?e:t,R=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,x*R,0),d.push(0,R,0),p.push(.5,.5),f++;let U=f;for(let k=0;k<=s;k++){let B=k/s*l+a,H=Math.cos(B),Q=Math.sin(B);g.x=I*Q,g.y=x*R,g.z=I*H,u.push(g.x,g.y,g.z),d.push(0,R,0),b.x=H*.5+.5,b.y=Q*.5*R+.5,p.push(b.x,b.y),f++}for(let k=0;k<s;k++){let P=S+k,B=U+k;y===!0?h.push(B,B+1,P):h.push(B+1,B,P),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zo=class n extends ds{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rl=class n extends ln{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new D,y=new D,S=new D;for(let b=0;b<t.length;b+=3)p(t[b+0],E),p(t[b+1],y),p(t[b+2],S),l(E,y,S,v)}function l(v,E,y,S){let b=S+1,g=[];for(let w=0;w<=b;w++){g[w]=[];let I=v.clone().lerp(y,w/b),R=E.clone().lerp(y,w/b),U=b-w;for(let k=0;k<=U;k++)k===0&&w===b?g[w][k]=I:g[w][k]=I.clone().lerp(R,k/U)}for(let w=0;w<b;w++)for(let I=0;I<2*(b-w)-1;I++){let R=Math.floor(I/2);I%2===0?(d(g[w][R+1]),d(g[w+1][R]),d(g[w][R])):(d(g[w][R+1]),d(g[w+1][R+1]),d(g[w+1][R]))}}function c(v){let E=new D;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let v=new D;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let y=x(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;o.push(y,1-S)}f(),u()}function u(){for(let v=0;v<o.length;v+=6){let E=o[v+0],y=o[v+2],S=o[v+4],b=Math.max(E,y,S),g=Math.min(E,y,S);b>.9&&g<.1&&(E<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,E){let y=v*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function f(){let v=new D,E=new D,y=new D,S=new D,b=new ve,g=new ve,w=new ve;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),E.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),b.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),S.copy(v).add(E).add(y).divideScalar(3);let U=x(S);_(b,R+0,v,U),_(g,R+2,E,U),_(w,R+4,y,U)}}function _(v,E,y,S){S<0&&v.x===1&&(o[E]=v.x-1),y.x===0&&y.z===0&&(o[E]=S/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],o=[],a=new D,l=new wt;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(st(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(st(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Go=class extends Wn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cl=class extends Go{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ep=new D,tp=new D,ou=new Gu,au=new Gu,lu=new Gu,$i=class extends Wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(tp.subVectors(s[0],s[1]).add(s[0]),c=tp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ep),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),f<1e-4&&(f=_),x<1e-4&&(x=_),ou.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,_,x),au.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,_,x),lu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,_,x)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),au.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),lu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ou.calc(l),au.calc(l),lu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function np(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Yg(n,e){let t=1-n;return t*t*e}function Zg(n,e){return 2*(1-n)*n*e}function Jg(n,e){return n*n*e}function To(n,e,t,i){return Yg(n,e)+Zg(n,t)+Jg(n,i)}function Kg(n,e){let t=1-n;return t*t*t*e}function jg(n,e){let t=1-n;return 3*t*t*n*e}function Qg(n,e){return 3*(1-n)*n*n*e}function ex(n,e){return n*n*n*e}function Eo(n,e,t,i,s){return Kg(n,e)+jg(n,t)+Qg(n,i)+ex(n,s)}var Pl=class extends Wn{constructor(e=new ve,t=new ve,i=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(e,s.x,r.x,o.x,a.x),Eo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Il=class extends Wn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(e,s.x,r.x,o.x,a.x),Eo(e,s.y,r.y,o.y,a.y),Eo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends Wn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends Wn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends Wn{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(To(e,s.x,r.x,o.x),To(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends Wn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(To(e,s.x,r.x,o.x),To(e,s.y,r.y,o.y),To(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(np(a,l.x,c.x,h.x,u.x),np(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},pu=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:$i,CubicBezierCurve:Pl,CubicBezierCurve3:Il,EllipseCurve:Go,LineCurve:Ll,LineCurve3:Js,QuadraticBezierCurve:Dl,QuadraticBezierCurve3:Ks,SplineCurve:Nl}),Ho=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new pu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};var Vo=class n extends Rl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ti=class n extends ln{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],f=[],_=[],x=[];for(let m=0;m<h;m++){let v=m*d-o;for(let E=0;E<c;E++){let y=E*u-r;f.push(y,-v,0),_.push(0,0,1),x.push(E/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let E=v+c*m,y=v+c*(m+1),S=v+1+c*(m+1),b=v+1+c*m;p.push(E,y,b),p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hr=class n extends ln{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,p=[],f=[],_=[],x=[];for(let m=0;m<=i;m++){let v=[],E=m/i,y=o+E*a,S=e*Math.cos(y),b=Math.sqrt(e*e-S*S),g=0;m===0&&o===0?g=.5/t:m===i&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let I=w/t,R=s+I*r;u.x=-b*Math.cos(R),u.y=S,u.z=b*Math.sin(R),f.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),x.push(I+g,1-E),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let E=h[m][v+1],y=h[m][v],S=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&p.push(E,y,b),(m!==i-1||l<Math.PI)&&p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Nn=class n extends ln{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new D,p=new D,f=new D;for(let _=0;_<=i;_++){let x=o+_/i*a;for(let m=0;m<=s;m++){let v=m/s*r;p.x=(e+t*Math.cos(x))*Math.cos(v),p.y=(e+t*Math.cos(x))*Math.sin(v),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let x=1;x<=s;x++){let m=(s+1)*_+x-1,v=(s+1)*(_-1)+x-1,E=(s+1)*(_-1)+x,y=(s+1)*_+x;l.push(m,v,y),l.push(v,E,y)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var fs=class n extends ln{constructor(e=new Ks(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new ve,h=new D,u=[],d=[],p=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(p,2));function _(){for(let E=0;E<t;E++)x(E);x(r===!1?t:0),v(),m()}function x(E){h=e.getPointAt(E/t,h);let y=o.normals[E],S=o.binormals[E];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,w=Math.sin(g),I=-Math.cos(g);l.x=I*y.x+w*S.x,l.y=I*y.y+w*S.y,l.z=I*y.z+w*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){let S=(s+1)*(E-1)+(y-1),b=(s+1)*E+(y-1),g=(s+1)*E+y,w=(s+1)*(E-1)+y;f.push(S,b,w),f.push(b,g,w)}}function v(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new pu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ip(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ip(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function ip(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function tx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Zi={clone:ar,merge:Mn},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=tx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vr=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fn=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wo=class extends Vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ul=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=e,a=2*t-i;break;case fu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case du:o=e,l=2*i-t;break;case fu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(s-t),_=f*f,x=_*f,m=-d*x+2*d*_-d*f,v=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*f+1,E=(-1-p)*x+(1.5+p)*_+.5*f,y=p*x-p*_;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+v*o[c+S]+E*o[l+S]+y*o[u+S];return r}},kl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Bl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zl=class extends ps{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-t)/(s-t),_=1-f;for(let x=0;x!==a;++x)r[x]=o[c+x]*_+o[l+x]*f;return r}let d=a*2,p=e-1;for(let f=0;f!==a;++f){let _=o[c+f],x=o[l+f],m=p*d+f*2,v=u[m],E=u[m+1],y=e*d+f*2,S=h[y],b=h[y+1],g=rx(i,t,v,S,s);r[f]=jp(g,_,E,b,x)}return r}};function jp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function sx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function rx(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=jp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=sx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var $n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),cl(e.settings)&&(i.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Sl:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case hu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;cl(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;cl(this.settings)&&(rp(this.settings.inTangents,e),rp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&dg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let _=t[u+f];if(_!==t[d+f]||_!==t[p+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function rp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Sl;var ms=class extends $n{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Ao;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};Gl.prototype.ValueTypeName="color";var Hl=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};Hl.prototype.ValueTypeName="number";var Vl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},$o=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends $n{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ao;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};Wl.prototype.ValueTypeName="vector";var $l=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qp=new $l,Xl=class{constructor(e){this.manager=e!==void 0?e:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cu=new wt,op=new D,ap=new D,Wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;op.setFromMatrixPosition(e.matrixWorld),t.position.copy(op),ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ap),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(cu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hl=new D,ul=new Vn,_i=new D,Xo=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hl,ul,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(hl,ul,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new D,lp=new ve,cp=new ve,Kt=class extends Xo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,lp,cp),t.subVectors(cp,lp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mu=class extends Wr{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qo=class extends js{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},gu=class extends Wr{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},Si=class extends js{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},er=class extends Xo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xu=class extends Wr{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cr=-90,Pr=1,$r=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},ql=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Yo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ox.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ox(){this._document.hidden===!1&&this.reset()}var Vu="\\[\\]\\.:\\/",ax=new RegExp("["+Vu+"]","g"),Wu="[^"+Vu+"]",lx="[^"+Vu.replace("\\.","")+"]",cx=/((?:WC+[\/:])*)/.source.replace("WC",Wu),hx=/(WCOD+)?/.source.replace("WCOD",lx),ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),fx=new RegExp("^"+cx+hx+ux+dx+"$"),px=["material","materials","bones","map"],dl=["__proto__","constructor","prototype"],_u=class{constructor(e,t,i){let s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ax,"")}static parseTrackName(e){let t=fx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);px.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(dl.includes(i)||dl.includes(t.objectIndex)||dl.includes(s)||dl.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=_u;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MM=new Float32Array(1);var hp=new wt,Zo=class{constructor(e,t,i=0,s=1/0){this.ray=new Zs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hp),this}intersectObject(e,t=!0,i=[]){return yu(e,this,i,t),i.sort(up),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)yu(e[s],this,i,t);return i.sort(up),i}};function up(n,e){return n.distance-e.distance}function yu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)yu(r[o],e,t,!0)}}var Xr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var vu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var Jo=class extends ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function $u(n,e,t,i){let s=mx(i);switch(t){case Lu:return n*e;case Ql:return n*e/s.components*s.byteLength;case ec:return n*e/s.components*s.byteLength;case bs:return n*e*2/s.components*s.byteLength;case tc:return n*e*2/s.components*s.byteLength;case Du:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case nc:return n*e*4/s.components*s.byteLength;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:case oc:return Math.max(n,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(n,8)*Math.max(e,8)/2;case ac:case lc:case hc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case ha:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ua:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mx(n){switch(n){case Un:case Ru:return{byteLength:1,components:1};case Zr:case Cu:case jt:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case hi:case Jl:case Rn:return{byteLength:4,components:1};case Pu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Mx(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let _=d[p],x=d[f];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++p,d[p]=x)}d.length=p+1;for(let f=0,_=d.length;f<_;f++){let x=d[f];n.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wx=`#ifdef USE_ALPHAHASH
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
#endif`,Tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cx=`#ifdef USE_AOMAP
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
#endif`,Px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ix=`#ifdef USE_BATCHING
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
#endif`,Lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ox=`#ifdef USE_IRIDESCENCE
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
#endif`,Fx=`#ifdef USE_BUMPMAP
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xx=`#define PI 3.141592653589793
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
} // validated`,qx=`vec3 transformedNormal = objectNormal;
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
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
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
}`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p_=`#ifdef USE_ANISOTROPY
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
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y_=`PhysicalMaterial material;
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
#endif`,v_=`uniform sampler2D dfgLUT;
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
}`,b_=`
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
#endif`,M_=`#if defined( RE_IndirectDiffuse )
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L_=`#if defined( USE_POINTS_UV )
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
#endif`,D_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O_=`#if defined( USE_MORPHCOLORS )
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
#endif`,F_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`#ifdef USE_MORPHTARGETS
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
#endif`,B_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ay=`float getShadowMask() {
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
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,my=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,My=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sy=`uniform sampler2D t2D;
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform float backgroundBlurriness;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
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
}`,Cy=`#if DEPTH_PACKING == 3200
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
}`,Py=`#define DISTANCE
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
}`,Iy=`#define DISTANCE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`uniform float scale;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,Fy=`uniform vec3 diffuse;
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
}`,ky=`#define LAMBERT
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
}`,By=`#define LAMBERT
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
}`,zy=`#define MATCAP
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
}`,Gy=`#define MATCAP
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
}`,Hy=`#define NORMAL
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
}`,Vy=`#define NORMAL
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
}`,Wy=`#define PHONG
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
}`,$y=`#define PHONG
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define STANDARD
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
}`,Yy=`#define TOON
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
}`,Zy=`#define TOON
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
}`,Jy=`uniform float size;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Qy=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,tv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Sx,alphahash_pars_fragment:wx,alphamap_fragment:Tx,alphamap_pars_fragment:Ex,alphatest_fragment:Ax,alphatest_pars_fragment:Rx,aomap_fragment:Cx,aomap_pars_fragment:Px,batching_pars_vertex:Ix,batching_vertex:Lx,begin_vertex:Dx,beginnormal_vertex:Nx,bsdfs:Ux,iridescence_fragment:Ox,bumpmap_pars_fragment:Fx,clipping_planes_fragment:kx,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:zx,clipping_planes_vertex:Gx,color_fragment:Hx,color_pars_fragment:Vx,color_pars_vertex:Wx,color_vertex:$x,common:Xx,defaultnormal_vertex:qx,displacementmap_pars_vertex:Yx,displacementmap_vertex:Zx,emissivemap_fragment:Jx,emissivemap_pars_fragment:Kx,colorspace_fragment:jx,colorspace_pars_fragment:Qx,envmap_fragment:e_,envmap_common_pars_fragment:t_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:s_,fog_vertex:r_,fog_pars_vertex:o_,fog_fragment:a_,fog_pars_fragment:l_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:h_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:d_,lights_pars_begin:f_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:x_,lights_phong_pars_fragment:__,lights_physical_fragment:y_,lights_physical_pars_fragment:v_,lights_fragment_begin:b_,lights_fragment_maps:M_,lights_fragment_end:S_,lightprobes_pars_fragment:w_,logdepthbuf_fragment:T_,logdepthbuf_pars_fragment:E_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:R_,map_fragment:C_,map_pars_fragment:P_,map_particle_fragment:I_,map_particle_pars_fragment:L_,metalnessmap_fragment:D_,metalnessmap_pars_fragment:N_,morphinstance_vertex:U_,morphcolor_vertex:O_,morphnormal_vertex:F_,morphtarget_pars_vertex:k_,morphtarget_vertex:B_,normal_fragment_begin:z_,normal_fragment_maps:G_,normal_pars_fragment:H_,normal_pars_vertex:V_,normal_vertex:W_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:q_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:Z_,opaque_fragment:J_,packing:K_,premultiplied_alpha_fragment:j_,project_vertex:Q_,dithering_fragment:ey,dithering_pars_fragment:ty,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ry,shadowmap_vertex:oy,shadowmask_pars_fragment:ay,skinbase_vertex:ly,skinning_pars_vertex:cy,skinning_vertex:hy,skinnormal_vertex:uy,specularmap_fragment:dy,specularmap_pars_fragment:fy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:xy,uv_pars_fragment:_y,uv_pars_vertex:yy,uv_vertex:vy,worldpos_vertex:by,background_vert:My,background_frag:Sy,backgroundCube_vert:wy,backgroundCube_frag:Ty,cube_vert:Ey,cube_frag:Ay,depth_vert:Ry,depth_frag:Cy,distance_vert:Py,distance_frag:Iy,equirect_vert:Ly,equirect_frag:Dy,linedashed_vert:Ny,linedashed_frag:Uy,meshbasic_vert:Oy,meshbasic_frag:Fy,meshlambert_vert:ky,meshlambert_frag:By,meshmatcap_vert:zy,meshmatcap_frag:Gy,meshnormal_vert:Hy,meshnormal_frag:Vy,meshphong_vert:Wy,meshphong_frag:$y,meshphysical_vert:Xy,meshphysical_frag:qy,meshtoon_vert:Yy,meshtoon_frag:Zy,points_vert:Jy,points_frag:Ky,shadow_vert:jy,shadow_frag:Qy,sprite_vert:ev,sprite_frag:tv},ga=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Xi});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),a=t.minFilter;return t.minFilter===rr&&(t.minFilter=En),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Oc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Qe(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===qi||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=em(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fc(n,e,t){return new ga(n,{minFilter:rr,generateMipmaps:e,type:jt,colorSpace:Ro,depthBuffer:t})}function Qr(n,e,t){return new hn({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:pn,blending:Xi,depthTest:!1,depthWrite:!1})}function em(n){return Qr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tm(n){return Qr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nv=256,nm=256,iv=512,Yu=class{constructor(e){this._cubeMapGenerator=new Oc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(fa(6/r),16),nv),a=Math.min(2*o,nm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Fc(o,!1,!1),i.texture.minFilter=En);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qi||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fa(s),nm),iv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sv(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ai={basic:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Mn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Mn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Mn([Re.points,Re.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Mn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Mn([Re.common,Re.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Mn([Re.sprite,Re.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Mn([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Mn([Re.lights,Re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ai.physical={uniforms:Mn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Nc={r:0,b:0,g:0},rv=new wt,Mm=new je;Mm.set(-1,0,0,0,1,0,0,0,1);function ov(n,e,t,i,s,r){let o=new Ge(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function _(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let g=b.mapping;(g===qi||g===vs||g===sa||g===ra)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(S):b=e.get(b)}return b}function x(S){let b=S.background,g=p.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(S,g));let w=S.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;f===null&&(f=new Yu(n)),g.renderTarget=f.fromTexture(b,w,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function m(S){let b=!1,g=_(S);g===null?E(o,a):g&&g.isColor&&(E(g,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,b){let g=_(b);g&&g.isCubeTexture?(c===void 0&&(c=new Qe(new cn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:ar(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mm),c.material.toneMapped=ht.getTransfer(g.colorSpace)!==bt,(h!==g||u!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Qe(new ti(2,2),new hn({name:"BackgroundMaterial",uniforms:ar(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ht.getTransfer(g.colorSpace)!==bt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function E(S,b){S.getRGB(Nc,Hu(n)),t.buffers.color.setClear(Nc.r,Nc.g,Nc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,E(o,a)},render:m,addToRenderList:v,dispose:y}}function av(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(U,k,P,B,H){let Q=!1,W=u(U,B,P,k);r!==W&&(r=W,c(r.object)),Q=p(U,B,P,H),Q&&f(U,B,P,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(U,k,P,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function u(U,k,P,B){let H=B.wireframe===!0,Q=i[k.id];Q===void 0&&(Q={},i[k.id]=Q);let W=U.isInstancedMesh===!0?U.id:0,F=Q[W];F===void 0&&(F={},Q[W]=F);let z=F[P.id];z===void 0&&(z={},F[P.id]=z);let Z=z[H];return Z===void 0&&(Z=d(l()),z[H]=Z),Z}function d(U){let k=[],P=[],B=[];for(let H=0;H<t;H++)k[H]=0,P[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:P,attributeDivisors:B,object:U,attributes:{},index:null}}function p(U,k,P,B){let H=r.attributes,Q=k.attributes,W=0,F=P.getAttributes();for(let z in F)if(F[z].location>=0){let he=H[z],$=Q[z];if($===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),he===void 0||he.attribute!==$||$&&he.data!==$.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function f(U,k,P,B){let H={},Q=k.attributes,W=0,F=P.getAttributes();for(let z in F)if(F[z].location>=0){let he=Q[z];he===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(he=U.instanceColor));let $={};$.attribute=he,he&&he.data&&($.data=he.data),H[z]=$,W++}r.attributes=H,r.attributesNum=W,r.index=B}function _(){let U=r.newAttributes;for(let k=0,P=U.length;k<P;k++)U[k]=0}function x(U){m(U,0)}function m(U,k){let P=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;P[U]=1,B[U]===0&&(n.enableVertexAttribArray(U),B[U]=1),H[U]!==k&&(n.vertexAttribDivisor(U,k),H[U]=k)}function v(){let U=r.newAttributes,k=r.enabledAttributes;for(let P=0,B=k.length;P<B;P++)k[P]!==U[P]&&(n.disableVertexAttribArray(P),k[P]=0)}function E(U,k,P,B,H,Q,W){W===!0?n.vertexAttribIPointer(U,k,P,H,Q):n.vertexAttribPointer(U,k,P,B,H,Q)}function y(U,k,P,B){_();let H=B.attributes,Q=P.getAttributes(),W=k.defaultAttributeValues;for(let F in Q){let z=Q[F];if(z.location>=0){let Z=H[F];if(Z===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let he=Z.normalized,$=Z.itemSize,me=e.get(Z);if(me===void 0)continue;let V=me.buffer,ae=me.type,oe=me.bytesPerElement,xe=ae===n.INT||ae===n.UNSIGNED_INT||Z.gpuType===Jl;if(Z.isInterleavedBufferAttribute){let ce=Z.data,_e=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,ze=Z.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ae=0;Ae<z.locationSize;Ae++)m(z.location+Ae,ce.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ae=0;Ae<z.locationSize;Ae++)x(z.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Ae=0;Ae<z.locationSize;Ae++)E(z.location+Ae,$/z.locationSize,ae,he,_e*oe,(ze+$/z.locationSize*Ae)*oe,xe)}else{if(Z.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)m(z.location+ce,Z.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ce=0;ce<z.locationSize;ce++)x(z.location+ce);n.bindBuffer(n.ARRAY_BUFFER,V);for(let ce=0;ce<z.locationSize;ce++)E(z.location+ce,$/z.locationSize,ae,he,$*oe,$/z.locationSize*ce*oe,xe)}}else if(W!==void 0){let he=W[F];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(z.location,he);break;case 3:n.vertexAttrib3fv(z.location,he);break;case 4:n.vertexAttrib4fv(z.location,he);break;default:n.vertexAttrib1fv(z.location,he)}}}}v()}function S(){I();for(let U in i){let k=i[U];for(let P in k){let B=k[P];for(let H in B){let Q=B[H];for(let W in Q)h(Q[W].object),delete Q[W];delete B[H]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let k=i[U.id];for(let P in k){let B=k[P];for(let H in B){let Q=B[H];for(let W in Q)h(Q[W].object),delete Q[W];delete B[H]}}delete i[U.id]}function g(U){for(let k in i){let P=i[k];for(let B in P){let H=P[B];if(H[U.id]===void 0)continue;let Q=H[U.id];for(let W in Q)h(Q[W].object),delete Q[W];delete H[U.id]}}}function w(U){for(let k in i){let P=i[k],B=U.isInstancedMesh===!0?U.id:0,H=P[B];if(H!==void 0){for(let Q in H){let W=H[Q];for(let F in W)h(W[F].object),delete W[F];delete H[Q]}delete P[B],Object.keys(P).length===0&&delete i[k]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:v}}function lv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ui&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let w=g===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Un&&g!==Rn&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:S,samples:b}}function hv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Hn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!s||f===null||f.length===0||r&&!x)r?h(null):c();else{let v=r?0:i,E=v*4,y=m.clippingState||null;l.value=y,y=h(f,d,E,p);for(let S=0;S!==E;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,f){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,f!==!0||x===null){let m=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let E=0,y=p;E!==_;++E,y+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}var im=256,uv=3,dv=20,Sm=256,wm=16,fv=3,pv=new D,mv=new Ge,jr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=pv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(mv));let x=new $r(i,s,h);return x.position.copy(a),x.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(im,fa(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===vs?this._setSize(e.image.length===0?im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Fc(e,!1,!1),i=Math.log2(e)-uv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gv(),this._integrationMaterial=xv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-fv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Sm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_v());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function gv(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sm}u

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
	`)}function xv(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function _v(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dv}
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
	`)}function yv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===sa||p===ra)if(e.has(d)){let f=e.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new ga(f.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===sa||p===ra,_=p===qi||p===vs;if(f||_){let x=t.get(d),m=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new jr(n)),x=f?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let v=d.image;return f&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new jr(n)),x=f?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,p){return p===sa?d.mapping=qi:p===ra&&(d.mapping=vs),d}function l(d){let p=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function vv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vi("WebGLRenderer: "+i+" extension not supported."),s}}}function bv(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let _=r.get(f);_&&(e.remove(_),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(f){let _=f.attributes;for(let x in _)e.update(_[x],n.ARRAY_BUFFER)}function u(f){let _=f.index,x=f.attributes.position,m=0;if(x===void 0)return;let v=_!==null?_.count:x.count-1,E=x.count>=65535?zr:Br,y=new E(Math.ceil(v/3)*6,1),S=y.array;if(_!==null){let g=_.array;m=_.version;for(let w=0,I=0;w<v;w+=3){let R=g[w+0],U=g[w+1],k=g[w+2];S[I++]=R,S[I++]=U,S[I++]=U,S[I++]=k,S[I++]=k,S[I++]=R}}else{m=x.version;for(let g=0,w=0;g<v;g+=3){let I=g+0,R=g+1,U=g+2;S[w++]=I,S[w++]=R,S[w++]=R,S[w++]=U,S[w++]=U,S[w++]=I}}y.version=m;let b=r.get(f);b&&e.remove(b),r.set(f,y)}function d(f){let _=r.get(f);if(_){let x=f.index;x!==null&&_.version<x.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let _=s[f].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Mv(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let _=0;for(let x=0;x<p;x++)_+=d[x];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wv(n,e,t){let i=new WeakMap,s=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let I=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;p===!0&&(E=1),f===!0&&(E=2),_===!0&&(E=3);let y=a.attributes.position.count*E,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*S*4*u),g=new Io(b,y,S,u);g.type=Rn,g.needsUpdate=!0;let w=E*4;for(let R=0;R<u;R++){let U=x[R],k=m[R],P=v[R],B=y*S*4*R;for(let H=0;H<U.count;H++){let Q=H*w;p===!0&&(s.fromBufferAttribute(U,H),b[B+Q+0]=s.x,b[B+Q+1]=s.y,b[B+Q+2]=s.z,b[B+Q+3]=0),f===!0&&(s.fromBufferAttribute(k,H),b[B+Q+4]=s.x,b[B+Q+5]=s.y,b[B+Q+6]=s.z,b[B+Q+7]=0),_===!0&&(s.fromBufferAttribute(P,H),b[B+Q+8]=s.x,b[B+Q+9]=s.y,b[B+Q+10]=s.z,b[B+Q+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new ve(y,S)},i.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Tv(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ev={[jo]:"LINEAR_TONE_MAPPING",[Qo]:"REINHARD_TONE_MAPPING",[ea]:"CINEON_TONE_MAPPING",[sr]:"ACES_FILMIC_TONE_MAPPING",[na]:"AGX_TONE_MAPPING",[ia]:"NEUTRAL_TONE_MAPPING",[ta]:"CUSTOM_TONE_MAPPING"};function Av(n,e,t,i,s,r){let o=new qt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ln;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new Vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qe(h,u),p=new er(-1,1,1,-1,0,1),f=null,_=null,x=!1,m,v=null,E=[],y=!1,S=performance.now();this.setSize=function(b,g){o.setSize(b,g),a!==null&&a.setSize(b,g),l!==null&&l.setSize(b,g);for(let w=0;w<E.length;w++){let I=E[w];I.setSize&&I.setSize(b,g)}},this.setEffects=function(b){E=b,y=E.length>0&&E[0].isRenderPass===!0;let g=o.width,w=o.height;E.length>0&&a===null&&(a=new qt(g,w,{type:jt,depthBuffer:!1,stencilBuffer:!1}),l=new qt(g,w,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Wi(g,w),r===!0&&(c.format=Ti,c.type=or)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<E.length;R++){let U=E[R];U.setSize&&U.setSize(g,w),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,g){if(x||b.toneMapping===wi&&E.length===0)return!1;if(v=g,g!==null){let w=g.width,I=g.height;(o.width!==w||o.height!==I)&&this.setSize(w,I)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=wi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,x=!0;let g=performance.now(),w=(g-S)/1e3;S=g;let I=o,R=a;for(let U=0;U<E.length;U++){let k=E[U];k.enabled!==!1&&(k.render(b,R,I,w),k.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(f!==b.outputColorSpace||_!==b.toneMapping){f=b.outputColorSpace,_=b.toneMapping,u.defines={},ht.getTransfer(f)===bt&&(u.defines.SRGB_TRANSFER="");let U=Ev[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(d,p),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Tm=new An,Em=new Wi(1,1),Am=new Fo(1),Rm=new Io,Cm=new El,Pm=new Uo,sm=[],rm=[],om=new Float32Array(16),am=new Float32Array(9),lm=new Float32Array(4);function eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sm[s];if(r===void 0&&(r=new Float32Array(s),sm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bc(n,e){let t=rm[e];t===void 0&&(t=new Int32Array(e),rm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;lm.set(i),n.uniformMatrix2fv(this.addr,!1,lm),en(t,i)}}function Dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;am.set(i),n.uniformMatrix3fv(this.addr,!1,am),en(t,i)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;om.set(i),n.uniformMatrix4fv(this.addr,!1,om),en(t,i)}}function Uv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function zc(n){return n.version===0&&(n.compareFunction=Ou,n.needsUpdate=!0),n}function Vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zc(Em):r=Tm,t.setTexture2D(e||r,s)}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cm,s)}function $v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zc(Am):r=Pm,t.setTextureCube(e||r,s)}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rm,s)}function qv(n){switch(n){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Ov;case 35668:case 35672:return Fv;case 35669:case 35673:return kv;case 5125:return Bv;case 36294:return zv;case 36295:return Gv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Xv}}function Yv(n,e){n.uniform1fv(this.addr,e)}function Zv(n,e){let t=eo(e,this.size,2);n.uniform2fv(this.addr,t)}function Jv(n,e){let t=eo(e,this.size,3);n.uniform3fv(this.addr,t)}function Kv(n,e){let t=eo(e,this.size,4);n.uniform4fv(this.addr,t)}function jv(n,e){let t=eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qv(n,e){let t=eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function eb(n,e){let t=eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tb(n,e){n.uniform1iv(this.addr,e)}function nb(n,e){n.uniform2iv(this.addr,e)}function ib(n,e){n.uniform3iv(this.addr,e)}function sb(n,e){n.uniform4iv(this.addr,e)}function rb(n,e){n.uniform1uiv(this.addr,e)}function ob(n,e){n.uniform2uiv(this.addr,e)}function ab(n,e){n.uniform3uiv(this.addr,e)}function lb(n,e){n.uniform4uiv(this.addr,e)}function cb(n,e,t){let i=this.cache,s=e.length,r=Bc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=zc(Em):o=Tm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function hb(n,e,t){let i=this.cache,s=e.length,r=Bc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cm,r[o])}function ub(n,e,t){let i=this.cache,s=e.length,r=Bc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=zc(Am):o=Pm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function db(n,e,t){let i=this.cache,s=e.length,r=Bc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rm,r[o])}function fb(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return eb;case 5124:case 35670:return tb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return sb;case 5125:return rb;case 36294:return ob;case 36295:return ab;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return db}}var Zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qv(t.type)}},Ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fb(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function cm(n,e){n.seq.push(e),n.map[e.id]=e}function pb(n,e,t){let i=n.name,s=i.length;for(Xu.lastIndex=0;;){let r=Xu.exec(i),o=Xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cm(t,c===void 0?new Zu(a,n,e):new Ju(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ku(a),cm(t,u)),t=u}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);pb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function hm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var mb=37297,gb=0;function xb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var um=new je;function _b(n){ht._getMatrix(um,ht.workingColorSpace,n);let e=`mat3( ${um.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Co:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xb(n.getShaderSource(e),a)}else return r}function yb(n,e){let t=_b(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vb={[jo]:"Linear",[Qo]:"Reinhard",[ea]:"Cineon",[sr]:"ACESFilmic",[na]:"AgX",[ia]:"Neutral",[ta]:"Custom"};function bb(n,e){let t=vb[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new D;function Mb(){ht.getLuminanceCoefficients(Uc);let n=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function wb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ma(n){return n!==""}function fm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(n){return n.replace(Eb,Ab)}function Ab(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ju(t)}var Rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mm(n){return n.replace(Rb,Cb)}function Cb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Pb={[Ko]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function Ib(n){return Pb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lb={[vs]:"ENVMAP_MODE_REFRACTION"};function Db(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nb={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[Dp]:"ENVMAP_BLENDING_MIX",[Np]:"ENVMAP_BLENDING_ADD"};function Ub(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Nb[n.combine]||"ENVMAP_BLENDING_NONE"}function Ob(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ib(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Db(t),u=Ub(t),d=Sb(t),p=wb(r),f=s.createProgram(),_,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ma).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ma).join(`
`),x.length>0&&(x+=`
`)):(_=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),x=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?at.tonemapping_pars_fragment:"",t.toneMapping!==wi?bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,yb("linearToOutputTexel",t.outputColorSpace),Mb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),o=ju(o),o=fm(o,t),o=pm(o,t),a=ju(a),a=fm(a,t),a=pm(a,t),o=mm(o),a=mm(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=m+_+o,E=m+x+a,y=hm(s,s.VERTEX_SHADER,v),S=hm(s,s.FRAGMENT_SHADER,E);s.attachShader(f,y),s.attachShader(f,S),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function b(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(f)||"",k=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(S)||"",B=U.trim(),H=k.trim(),Q=P.trim(),W=!0,F=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,y,S);else{let z=dm(s,y,"vertex"),Z=dm(s,S,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+z+`
`+Z)}else B!==""?Ye("WebGLProgram: Program Info Log:",B):(H===""||Q==="")&&(F=!1);F&&(R.diagnostics={runnable:W,programLog:B,vertexShader:{log:H,prefix:_},fragmentShader:{log:Q,prefix:x}})}s.deleteShader(y),s.deleteShader(S),g=new Kr(s,f),w=Tb(s,f)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(f,mb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gb++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=S,this}var Fb=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ed(e),t.set(e,i)),i}},ed=class{constructor(e){this.id=Fb++,this.code=e,this.usedTimes=0}};function kb(n){return n===bs||n===ha||n===ua}function Bb(n,e,t,i,s,r){let o=new Fr,a=new Qu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,w,I,R,U,k){let P=R.fog,B=U.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=e.get(g.envMap||H,Q),F=d[g.type],z=i.precision;g.precision!==null&&(z=i.getMaxPrecision(g.precision),z!==g.precision&&Ye("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=Z!==void 0?Z.length:0,$=0;B.morphAttributes.position!==void 0&&($=1),B.morphAttributes.normal!==void 0&&($=2),B.morphAttributes.color!==void 0&&($=3);let me,V,ae,oe;if(F){let Ee=Ai[F];me=Ee.vertexShader,V=Ee.fragmentShader}else{me=g.vertexShader,V=g.fragmentShader;let Ee=a.getVertexShaderStage(g),it=a.getFragmentShaderStage(g);a.update(g,Ee,it),ae=Ee.id,oe=it.id}let xe=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),_e=U.isInstancedMesh===!0,ze=U.isBatchedMesh===!0,Ae=!!g.map,Ce=!!g.matcap,X=!!W,fe=X&&W.isPMREMTexture===!0,$e=!!g.aoMap,ke=!!g.lightMap,lt=!!g.bumpMap&&g.wireframe===!1,nt=!!g.normalMap,Lt=!!g.displacementMap,gt=!!g.emissiveMap,ot=!!g.metalnessMap,Rt=!!g.roughnessMap,Nt=g.anisotropy>0,O=g.clearcoat>0,zt=g.diffuseRoughness>0,ut=g.dispersion>0,Mt=g.retroreflectivity>0,ye=g.iridescence>0,Ut=g.sheen>0,We=g.transmission>0,Ze=Nt&&!!g.anisotropyMap,A=O&&!!g.clearcoatMap,M=O&&!!g.clearcoatNormalMap,Y=O&&!!g.clearcoatRoughnessMap,pe=zt&&!!g.diffuseRoughnessMap,ie=ye&&!!g.iridescenceMap,be=ye&&!!g.iridescenceThicknessMap,Se=Ut&&!!g.sheenColorMap,ne=Ut&&!!g.sheenRoughnessMap,re=!!g.specularMap,Me=!!g.specularColorMap,Le=!!g.specularIntensityMap,L=We&&!!g.transmissionMap,C=We&&!!g.thicknessMap,G=!!g.gradientMap,ee=!!g.alphaMap,ue=g.alphaTest>0,se=!!g.alphaHash,Ie=!!g.extensions,le=wi;g.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(le=n.toneMapping);let Xe=fe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,De={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:me,fragmentShader:V,defines:g.defines,customVertexShaderID:ae,customFragmentShaderID:oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:ze,batchingColor:ze&&U._colorsTexture!==null,instancing:_e,instancingColor:_e&&U.instanceColor!==null,instancingMorph:_e&&U.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ae,matcap:Ce,envMap:X,envMapMode:X&&W.mapping,envMapPMREM:fe,envMapMaxLod:fe?Xe.length-1:null,envMapSize:fe?Xe[0].width:null,aoMap:$e,lightMap:ke,bumpMap:lt,normalMap:nt,displacementMap:Lt,emissiveMap:gt,normalMapObjectSpace:nt&&g.normalMapType===Fp,normalMapTangentSpace:nt&&g.normalMapType===da,packedNormalMap:nt&&g.normalMapType===da&&kb(g.normalMap.format),metalnessMap:ot,roughnessMap:Rt,anisotropy:Nt,anisotropyMap:Ze,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:Y,diffuseRoughness:zt,diffuseRoughnessMap:pe,dispersion:ut,retroreflection:Mt,iridescence:ye,iridescenceMap:ie,iridescenceThicknessMap:be,sheen:Ut,sheenColorMap:Se,sheenRoughnessMap:ne,specularMap:re,specularColorMap:Me,specularIntensityMap:Le,transmission:We,transmissionMap:L,thicknessMap:C,gradientMap:G,opaque:g.transparent===!1&&g.blending===Yr&&g.alphaToCoverage===!1,alphaMap:ee,alphaTest:ue,alphaHash:se,combine:g.combine,mapUv:Ae&&p(g.map.channel),aoMapUv:$e&&p(g.aoMap.channel),lightMapUv:ke&&p(g.lightMap.channel),bumpMapUv:lt&&p(g.bumpMap.channel),normalMapUv:nt&&p(g.normalMap.channel),displacementMapUv:Lt&&p(g.displacementMap.channel),emissiveMapUv:gt&&p(g.emissiveMap.channel),metalnessMapUv:ot&&p(g.metalnessMap.channel),roughnessMapUv:Rt&&p(g.roughnessMap.channel),anisotropyMapUv:Ze&&p(g.anisotropyMap.channel),clearcoatMapUv:A&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(g.sheenRoughnessMap.channel),specularMapUv:re&&p(g.specularMap.channel),specularColorMapUv:Me&&p(g.specularColorMap.channel),specularIntensityMapUv:Le&&p(g.specularIntensityMap.channel),transmissionMapUv:L&&p(g.transmissionMap.channel),thicknessMapUv:C&&p(g.thicknessMap.channel),alphaMapUv:ee&&p(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(nt||Nt),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Ae||ee),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&nt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:$,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Ae&&g.map.isVideoTexture===!0&&ht.getTransfer(g.map.colorSpace)===bt,decodeVideoTextureEmissive:gt&&g.emissiveMap.isVideoTexture===!0&&ht.getTransfer(g.emissiveMap.colorSpace)===bt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xn,flipSided:g.side===pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ie&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&g.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)w.push(I),w.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(x(w,g),m(w,g)),w.push(g.customProgramCacheKey),w.join()}function x(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function m(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let w=d[g.type],I;if(w){let R=Ai[w];I=Zi.clone(R.uniforms)}else I=g.uniforms;return I}function E(g,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new Ob(n,w,g,s),c.push(I),h.set(w,I)),I}function y(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function b(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:b}}function zb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _m(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,_,x,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=f,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=x,v.group=m),e++,v}function l(d,p,f,_,x,m,v){v.reversedDepth===!0&&(x=-x);let E=a(d,p,f,_,x,m);f.transmission>0?i.push(E):f.transparent===!0?s.push(E):t.push(E)}function c(d,p,f,_,x,m){let v=a(d,p,f,_,x,m);f.transmission>0?i.unshift(v):f.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,p){t.length>1&&t.sort(d||Gb),i.length>1&&i.sort(p||xm),s.length>1&&s.sort(p||xm)}function u(){for(let d=e,p=n.length;d<p;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Hb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new _m,n.set(i,[o])):s>=r.length?(o=new _m,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ge};break;case"SpotLight":t={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Wb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $b=0;function Xb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qb(n){let e=new Vb,t=Wb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new wt,o=new wt;function a(c){let h=0,u=0,d=0,p=0,f=0,_=0,x=0,m=0,v=0,E=0,y=0,S=0,b=0,g=0,w=0,I=0;c.sort(Xb);for(let U=0,k=c.length;U<k;U++){let P=c[U],B=P.color,H=P.intensity,Q=P.distance,W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===bs?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*H,u+=B.g*H,d+=B.b*H;else if(P.isSunLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=t.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[f]=Z,i.sunShadowMap[f]=W;let he=z.getViewportCount();for(let $=0;$<he;$++)i.sunShadowMatrix[_+$]=z.getMatrix($),i.sunShadowCascade[_+$]=z._cascadeData[$];_+=he,f++}i.sun[p]=F,p++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=t.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.directionalShadow[x]=Z,i.directionalShadowMap[x]=W,i.directionalShadowMatrix[x]=P.shadow.matrix,S++}i.directional[x]=F,x++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(B).multiplyScalar(H),F.distance=Q,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[v]=F;let z=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,z.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[v]=z.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=W,g++}v++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(B).multiplyScalar(H),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=F,E++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let z=P.shadow,Z=t.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=P.shadow.matrix,b++}i.point[m]=F,m++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(H),F.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[y]=F,y++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==p||R.directionalLength!==x||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==E||R.hemiLength!==y||R.numSunShadows!==f||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==g||R.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=x,i.spot.length=v,i.rectArea.length=E,i.point.length=m,i.hemi.length=y,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,R.sunLength=p,R.directionalLength=x,R.pointLength=m,R.spotLength=v,R.rectAreaLength=E,R.hemiLength=y,R.numSunShadows=f,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=g,R.numSpotMaps=w,i.version=$b++)}function l(c,h){let u=0,d=0,p=0,f=0,_=0,x=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let y=c[v];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(y.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function ym(n){let e=new qb(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ym(n),e.set(s,[a])):r>=o.length?(a=new ym(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jb=`uniform sampler2D shadow_pass;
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
}`,Kb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],jb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],vm=new wt,pa=new D,qu=new D;function Qb(n,e,t){let i=new us,s=new ve,r=new ve,o=new Pt,a=new Ul,l=new Ol,c={},h=t.maxTextureSize,u={[ys]:pn,[pn]:ys,[Xn]:Xn},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Zb,fragmentShader:Jb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ln;f.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(f,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let m=this.type;this.render=function(b,g,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===pp&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ko);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Xi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let P=m!==this.type;P&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=b.length;B<H;B++){let Q=b[B],W=Q.shadow;if(W===void 0){Ye("WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let F=W.getFrameExtents();s.multiply(F),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,W.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=z,W.map===null||P===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===qr){if(Q.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new qt(s.x,s.y,{format:bs,type:jt,minFilter:En,magFilter:En,generateMipmaps:!1}),W.map.texture.name=Q.name+".shadowMap",W.map.depthTexture=new Wi(s.x,s.y,Rn),W.map.depthTexture.name=Q.name+".shadowMapDepth",W.map.depthTexture.format=bi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht}else Q.isPointLight?(W.map=new ga(s.x),W.map.depthTexture=new Fo(s.x,hi)):(W.map=new qt(s.x,s.y),W.map.depthTexture=new Wi(s.x,s.y,hi)),W.map.depthTexture.name=Q.name+".shadowMap",W.map.depthTexture.format=bi,this.type===Ko?(W.map.depthTexture.compareFunction=z?Uu:Nu,W.map.depthTexture.minFilter=En,W.map.depthTexture.magFilter=En):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Q.isPointLight!==!0&&W.updateMatrices(Q,w);let he=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let $=0;$<Z;$++){let me=W.getCamera($);if(Q.isPointLight){let V=W.camera,ae=W.matrix,oe=Q.distance||V.far;oe!==V.far&&(V.far=oe,V.updateProjectionMatrix()),pa.setFromMatrixPosition(Q.matrixWorld),V.position.copy(pa),qu.copy(V.position),qu.add(Kb[$]),V.up.copy(jb[$]),V.lookAt(qu),V.updateMatrixWorld(),ae.makeTranslation(-pa.x,-pa.y,-pa.z),vm.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W._frustum.setFromProjectionMatrix(vm,V.coordinateSystem,V.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,$),n.clear();else{$===0&&(n.setRenderTarget(W.map),n.clear());let V=W.getViewport($);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),k.viewport(o)}i=W.getFrustum($),y(g,w,me,Q,he,this.type)}W.isPointLightShadow!==!0&&this.type===qr&&v(W,w),W.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(I,R,U)};function v(b,g){let w=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new qt(s.x,s.y,{format:bs,type:jt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,w,d,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,w,p,_,null)}function E(b,g,w,I){let R=null,U=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=R.uuid,P=g.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let H=B[P];H===void 0&&(H=R.clone(),B[P]=H,g.addEventListener("dispose",S)),R=H}if(R.visible=g.visible,R.wireframe=g.wireframe,I===qr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=w}return R}function y(b,g,w,I,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===qr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let B=e.update(b),H=b.material;if(Array.isArray(H)){let Q=B.groups;for(let W=0,F=Q.length;W<F;W++){let z=Q[W],Z=H[z.materialIndex];if(Z&&Z.visible){let he=E(b,Z,I,U);b.onBeforeShadow(n,b,g,w,B,he,z),n.renderBufferDirect(w,null,B,he,b,z),b.onAfterShadow(n,b,g,w,B,he,z)}}}else if(H.visible){let Q=E(b,H,I,U);b.onBeforeShadow(n,b,g,w,B,Q,null),n.renderBufferDirect(w,null,B,Q,b,null),b.onAfterShadow(n,b,g,w,B,Q,null)}}let P=b.children;for(let B=0,H=P.length;B<H;B++)y(P[B],g,w,I,R,U)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let I=c[w],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function e1(n,e){function t(){let L=!1,C=new Pt,G=null,ee=new Pt(0,0,0,0);return{setMask:function(ue){G!==ue&&!L&&(n.colorMask(ue,ue,ue,ue),G=ue)},setLocked:function(ue){L=ue},setClear:function(ue,se,Ie,le,Xe){Xe===!0&&(ue*=le,se*=le,Ie*=le),C.set(ue,se,Ie,le),ee.equals(C)===!1&&(n.clearColor(ue,se,Ie,le),ee.copy(C))},reset:function(){L=!1,G=null,ee.set(-1,0,0,0)}}}function i(){let L=!1,C=!1,G=null,ee=null,ue=null;return{setReversed:function(se){if(C!==se){let Ie=e.get("EXT_clip_control");se?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),C=se;let le=ue;ue=null,this.setClear(le)}},getReversed:function(){return C},setTest:function(se){se?ce(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(se){G!==se&&!L&&(n.depthMask(se),G=se)},setFunc:function(se){if(C&&(se=Yp[se]),ee!==se){switch(se){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case yl:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=se}},setLocked:function(se){L=se},setClear:function(se){ue!==se&&(ue=se,C&&(se=1-se),n.clearDepth(se))},reset:function(){L=!1,G=null,ee=null,ue=null,C=!1}}}function s(){let L=!1,C=null,G=null,ee=null,ue=null,se=null,Ie=null,le=null,Xe=null;return{setTest:function(De){L||(De?ce(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(De){C!==De&&!L&&(n.stencilMask(De),C=De)},setFunc:function(De,Ee,it){(G!==De||ee!==Ee||ue!==it)&&(n.stencilFunc(De,Ee,it),G=De,ee=Ee,ue=it)},setOp:function(De,Ee,it){(se!==De||Ie!==Ee||le!==it)&&(n.stencilOp(De,Ee,it),se=De,Ie=Ee,le=it)},setLocked:function(De){L=De},setClear:function(De){Xe!==De&&(n.clearStencil(De),Xe=De)},reset:function(){L=!1,C=null,G=null,ee=null,ue=null,se=null,Ie=null,le=null,Xe=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],_=null,x=!1,m=null,v=null,E=null,y=null,S=null,b=null,g=null,w=new Ge(0,0,0),I=0,R=!1,U=null,k=null,P=null,B=null,H=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,F=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=F>=2);let Z=null,he={},$=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),V=new Pt().fromArray($),ae=new Pt().fromArray(me);function oe(L,C,G,ee){let ue=new Uint8Array(4),se=n.createTexture();n.bindTexture(L,se),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<G;Ie++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(C,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(C+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return se}let xe={};xe[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(Lr),nt(!1),Lt(bu),ce(n.CULL_FACE),ke(Xi);function ce(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function _e(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function ze(L,C){return L===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===C&&d[n.READ_FRAMEBUFFER]===C?!1:(n.bindFramebuffer(n.FRAMEBUFFER,C),d[n.DRAW_FRAMEBUFFER]=C,d[n.READ_FRAMEBUFFER]=C,!0):d[L]===C?!1:(n.bindFramebuffer(L,C),d[L]=C,!0)}function Ae(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),d[L]||null}function Ce(L,C){let G=f,ee=!1;if(L){G=p.get(C),G===void 0&&(G=[],p.set(C,G));let ue=L.textures;if(G.length!==ue.length||G[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ie=ue.length;se<Ie;se++)G[se]=n.COLOR_ATTACHMENT0+se;G.length=ue.length,ee=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,ee=!0);ee&&n.drawBuffers(G)}function X(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let fe={[ir]:n.FUNC_ADD,[gp]:n.FUNC_SUBTRACT,[xp]:n.FUNC_REVERSE_SUBTRACT};fe[_p]=n.MIN,fe[yp]=n.MAX;let $e={[vp]:n.ZERO,[bp]:n.ONE,[Mp]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[Rp]:n.SRC_ALPHA_SATURATE,[Ep]:n.DST_COLOR,[wp]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[Tu]:n.ONE_MINUS_SRC_ALPHA,[Ap]:n.ONE_MINUS_DST_COLOR,[Tp]:n.ONE_MINUS_DST_ALPHA,[Cp]:n.CONSTANT_COLOR,[Pp]:n.ONE_MINUS_CONSTANT_COLOR,[Ip]:n.CONSTANT_ALPHA,[Lp]:n.ONE_MINUS_CONSTANT_ALPHA};function ke(L,C,G,ee,ue,se,Ie,le,Xe,De){if(L===Xi){x===!0&&(_e(n.BLEND),x=!1);return}if(x===!1&&(ce(n.BLEND),x=!0),L!==mp){if(L!==m||De!==R){if((v!==ir||S!==ir)&&(n.blendEquation(n.FUNC_ADD),v=ir,S=ir),De)switch(L){case Yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nr:n.blendFunc(n.ONE,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",L);break}else switch(L){case Yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",L);break}E=null,y=null,b=null,g=null,w.set(0,0,0),I=0,m=L,R=De}return}ue=ue||C,se=se||G,Ie=Ie||ee,(C!==v||ue!==S)&&(n.blendEquationSeparate(fe[C],fe[ue]),v=C,S=ue),(G!==E||ee!==y||se!==b||Ie!==g)&&(n.blendFuncSeparate($e[G],$e[ee],$e[se],$e[Ie]),E=G,y=ee,b=se,g=Ie),(le.equals(w)===!1||Xe!==I)&&(n.blendColor(le.r,le.g,le.b,Xe),w.copy(le),I=Xe),m=L,R=!1}function lt(L,C){L.side===Xn?_e(n.CULL_FACE):ce(n.CULL_FACE);let G=L.side===pn;C&&(G=!G),nt(G),L.blending===Yr&&L.transparent===!1?ke(Xi):ke(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ee=L.stencilWrite;a.setTest(ee),ee&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(L){U!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),U=L)}function Lt(L){L!==dp?(ce(n.CULL_FACE),L!==k&&(L===bu?n.cullFace(n.BACK):L===fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),k=L}function gt(L){L!==P&&(W&&n.lineWidth(L),P=L)}function ot(L,C,G){L?(ce(n.POLYGON_OFFSET_FILL),(B!==C||H!==G)&&(B=C,H=G,o.getReversed()&&(C=-C,G=-G),n.polygonOffset(C,G))):_e(n.POLYGON_OFFSET_FILL)}function Rt(L){L?ce(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function Nt(L){L===void 0&&(L=n.TEXTURE0+Q-1),Z!==L&&(n.activeTexture(L),Z=L)}function O(L,C,G){G===void 0&&(Z===null?G=n.TEXTURE0+Q-1:G=Z);let ee=he[G];ee===void 0&&(ee={type:void 0,texture:void 0},he[G]=ee),(ee.type!==L||ee.texture!==C)&&(Z!==G&&(n.activeTexture(G),Z=G),n.bindTexture(L,C||xe[L]),ee.type=L,ee.texture=C)}function zt(){let L=he[Z];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function ye(){try{n.texSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Ut(){try{n.texSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Ze(){try{n.compressedTexSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function A(){try{n.texStorage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function M(){try{n.texStorage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function Y(){try{n.texImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function pe(){try{n.texImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function ie(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function be(L,C){u[L]!==C&&(n.pixelStorei(L,C),u[L]=C)}function Se(L){V.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),V.copy(L))}function ne(L){ae.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ae.copy(L))}function re(L,C){let G=c.get(C);G===void 0&&(G=new WeakMap,c.set(C,G));let ee=G.get(L);ee===void 0&&(ee=n.getUniformBlockIndex(C,L.name),n.uniformBlockBinding(C,ee,ee),G.set(L,ee))}function Me(L,C,G){let ue=c.get(C).get(L);l[ue]!==G&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,G),l[ue]=G)}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,he={},d={},l={},p=new WeakMap,f=[],_=null,x=!1,m=null,v=null,E=null,y=null,S=null,b=null,g=null,w=new Ge(0,0,0),I=0,R=!1,U=null,k=null,P=null,B=null,H=null,V.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:_e,bindFramebuffer:ze,getBoundFramebuffer:Ae,drawBuffers:Ce,useProgram:X,setBlending:ke,setMaterial:lt,setFlipSided:nt,setCullFace:Lt,setLineWidth:gt,setPolygonOffset:ot,setScissorTest:Rt,activeTexture:Nt,bindTexture:O,unbindTexture:zt,compressedTexImage2D:ut,compressedTexImage3D:Mt,texImage2D:Y,texImage3D:pe,pixelStorei:be,getParameter:ie,updateUBOMapping:re,uniformBlockBinding:Me,texStorage2D:A,texStorage3D:M,texSubImage2D:ye,texSubImage3D:Ut,compressedTexSubImage2D:We,compressedTexSubImage3D:Ze,scissor:Se,viewport:ne,reset:Le}}function t1(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,_=new FinalizationRegistry(A=>f.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return x?new OffscreenCanvas(A,M):Po("canvas")}function v(A,M,Y){let pe=1,ie=Ze(A);if((ie.width>Y||ie.height>Y)&&(pe=Y/Math.max(ie.width,ie.height)),pe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let be=Math.floor(pe*ie.width),Se=Math.floor(pe*ie.height);d===void 0&&(d=m(be,Se));let ne=M?m(be,Se):d;return ne.width=be,ne.height=Se,ne.getContext("2d").drawImage(A,0,0,be,Se),Ye("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+be+"x"+Se+")."),ne}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function E(A){return A.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){n.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,M,Y,pe,ie,be=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Se;pe&&(Se=e.get("EXT_texture_norm16"),Se||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=M;if(M===n.RED&&(Y===n.FLOAT&&(ne=n.R32F),Y===n.HALF_FLOAT&&(ne=n.R16F),Y===n.UNSIGNED_BYTE&&(ne=n.R8),Y===n.UNSIGNED_SHORT&&Se&&(ne=Se.R16_EXT),Y===n.SHORT&&Se&&(ne=Se.R16_SNORM_EXT)),M===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.R8UI),Y===n.UNSIGNED_SHORT&&(ne=n.R16UI),Y===n.UNSIGNED_INT&&(ne=n.R32UI),Y===n.BYTE&&(ne=n.R8I),Y===n.SHORT&&(ne=n.R16I),Y===n.INT&&(ne=n.R32I)),M===n.RG&&(Y===n.FLOAT&&(ne=n.RG32F),Y===n.HALF_FLOAT&&(ne=n.RG16F),Y===n.UNSIGNED_BYTE&&(ne=n.RG8),Y===n.UNSIGNED_SHORT&&Se&&(ne=Se.RG16_EXT),Y===n.SHORT&&Se&&(ne=Se.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RG16UI),Y===n.UNSIGNED_INT&&(ne=n.RG32UI),Y===n.BYTE&&(ne=n.RG8I),Y===n.SHORT&&(ne=n.RG16I),Y===n.INT&&(ne=n.RG32I)),M===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),Y===n.UNSIGNED_INT&&(ne=n.RGB32UI),Y===n.BYTE&&(ne=n.RGB8I),Y===n.SHORT&&(ne=n.RGB16I),Y===n.INT&&(ne=n.RGB32I)),M===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ne=n.RGBA32UI),Y===n.BYTE&&(ne=n.RGBA8I),Y===n.SHORT&&(ne=n.RGBA16I),Y===n.INT&&(ne=n.RGBA32I)),M===n.RGB&&(Y===n.UNSIGNED_SHORT&&Se&&(ne=Se.RGB16_EXT),Y===n.SHORT&&Se&&(ne=Se.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),M===n.RGBA){let re=be?Co:ht.getTransfer(ie);Y===n.FLOAT&&(ne=n.RGBA32F),Y===n.HALF_FLOAT&&(ne=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ne=re===bt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Se&&(ne=Se.RGBA16_EXT),Y===n.SHORT&&Se&&(ne=Se.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function g(A,M){let Y;return A?M===null||M===hi||M===or?Y=n.DEPTH24_STENCIL8:M===Rn?Y=n.DEPTH32F_STENCIL8:M===Zr&&(Y=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===hi||M===or?Y=n.DEPTH_COMPONENT24:M===Rn?Y=n.DEPTH_COMPONENT32F:M===Zr&&(Y=n.DEPTH_COMPONENT16),Y}function w(A,M){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ht&&A.minFilter!==En?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function I(A){let M=new WeakRef(A);i.get(A).__ref=M,f.add(M),_.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(f.delete(M),_.unregister(M))}function U(A){P(A.target)}function k(A){B(A.target)}function P(A){A.removeEventListener("dispose",U),R(A),Q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function B(A){A.removeEventListener("dispose",k),R(A),F(A)}function H(){for(let A of f){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):P(M))}f.clear(),u.clear()}function Q(A){let M=i.get(A);if(M.__webglInit===void 0)return;let Y=A.source,pe=p.get(Y);if(pe){let ie=pe[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&W(A),Object.keys(pe).length===0&&p.delete(Y)}i.remove(A)}function W(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let Y=A.source,pe=p.get(Y);delete pe[M.__cacheKey],o.memory.textures--}function F(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Y=A.depthTexture;if(Y&&Y.renderTarget===A&&P(Y),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let be=0;be<M.__webglFramebuffer[ie].length;be++)n.deleteFramebuffer(M.__webglFramebuffer[ie][be]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let pe=A.textures;for(let ie=0,be=pe.length;ie<be;ie++){let Se=i.get(pe[ie]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(pe[ie])}i.remove(A)}let z=0;function Z(){z=0}function he(){return z}function $(A){z=A}function me(){let A=z;return A>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,A}function V(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ae(A,M){let Y=i.get(A);if(A.isVideoTexture&&Ut(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Y.__version!==A.version){let pe=A.image;if(pe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(Y,A,M);return}}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+M)}function oe(A,M){let Y=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){ke(Y,A,M);return}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+M)}function xe(A,M){let Y=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){ke(Y,A,M);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+M)}function ce(A,M){let Y=i.get(A);if(A.version>0&&Y.__version!==A.version){lt(Y,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+M)}let _e={[Dr]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[Ml]:n.MIRRORED_REPEAT},ze={[Ht]:n.NEAREST,[Zl]:n.NEAREST_MIPMAP_NEAREST,[Au]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[Up]:n.LINEAR_MIPMAP_NEAREST,[rr]:n.LINEAR_MIPMAP_LINEAR},Ae={[Bp]:n.NEVER,[Ou]:n.ALWAYS,[zp]:n.LESS,[Nu]:n.LEQUAL,[Gp]:n.EQUAL,[Uu]:n.GEQUAL,[Hp]:n.GREATER,[Vp]:n.NOTEQUAL};function Ce(A,M){let Y=M.magFilter,pe=M.minFilter;if(M.type===Rn&&M.format!==bi&&M.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((Y!==Ht||pe!==Ht&&pe!==Zl)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ht,pe=pe!==Ht&&pe!==En&&M.mipmaps.length>0?Zl:Ht),n.texParameteri(A,n.TEXTURE_WRAP_S,_e[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,_e[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,_e[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ze[Y]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ze[pe]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ht||M.minFilter!==Au&&M.minFilter!==rr||M.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function X(A,M){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",U),I(M));let pe=M.source,ie=p.get(pe);ie===void 0&&(ie={},p.set(pe,ie));let be=V(M);if(be!==A.__cacheKey){ie[be]===void 0&&(ie[be]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ie[be].usedTimes++;let Se=ie[A.__cacheKey];Se!==void 0&&(ie[A.__cacheKey].usedTimes--,Se.usedTimes===0&&W(M)),A.__cacheKey=be,A.__webglTexture=ie[be].texture}return Y}function fe(A,M,Y){return Math.floor(Math.floor(A/Y)/M)}function $e(A,M,Y,pe){let be=A.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,Y,pe,M.data);else{be.sort((Le,L)=>Le.start-L.start);let Se=0;for(let Le=1;Le<be.length;Le++){let L=be[Se],C=be[Le],G=L.start+L.count,ee=fe(C.start,M.width,4),ue=fe(L.start,M.width,4);C.start<=G+1&&ee===ue&&fe(C.start+C.count-1,M.width,4)===ee?L.count=Math.max(L.count,C.start+C.count-L.start):(++Se,be[Se]=C)}be.length=Se+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Le=0,L=be.length;Le<L;Le++){let C=be[Le],G=Math.floor(C.start/4),ee=Math.ceil(C.count/4),ue=G%M.width,se=Math.floor(G/M.width),Ie=ee,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,se),t.texSubImage2D(n.TEXTURE_2D,0,ue,se,Ie,le,Y,pe,M.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function ke(A,M,Y){let pe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(pe=n.TEXTURE_3D);let ie=X(A,M),be=M.source;t.bindTexture(pe,A.__webglTexture,n.TEXTURE0+Y);let Se=i.get(be);if(be.version!==Se.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let le=ht.getPrimaries(ht.workingColorSpace),Xe=M.colorSpace===Yi?null:ht.getPrimaries(M.colorSpace),De=M.colorSpace===Yi||le===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let re=v(M.image,!1,s.maxTextureSize);re=We(M,re);let Me=r.convert(M.format,M.colorSpace),Le=r.convert(M.type),L=b(M.internalFormat,Me,Le,M.normalized,M.colorSpace,M.isVideoTexture);Ce(pe,M);let C,G=M.mipmaps,ee=M.isVideoTexture!==!0,ue=Se.__version===void 0||ie===!0,se=be.dataReady,Ie=w(M,re);if(M.isDepthTexture)L=g(M.format===Ti,M.type),ue&&(ee?t.texStorage2D(n.TEXTURE_2D,1,L,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,L,re.width,re.height,0,Me,Le,null));else if(M.isDataTexture)if(G.length>0){ee&&ue&&t.texStorage2D(n.TEXTURE_2D,Ie,L,G[0].width,G[0].height);for(let le=0,Xe=G.length;le<Xe;le++)C=G[le],ee?se&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,C.width,C.height,Me,Le,C.data):t.texImage2D(n.TEXTURE_2D,le,L,C.width,C.height,0,Me,Le,C.data);M.generateMipmaps=!1}else ee?(ue&&t.texStorage2D(n.TEXTURE_2D,Ie,L,re.width,re.height),se&&$e(M,re,Me,Le)):t.texImage2D(n.TEXTURE_2D,0,L,re.width,re.height,0,Me,Le,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ee&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,L,G[0].width,G[0].height,re.depth);for(let le=0,Xe=G.length;le<Xe;le++)if(C=G[le],M.format!==ui)if(Me!==null)if(ee){if(se)if(M.layerUpdates.size>0){let De=$u(C.width,C.height,M.format,M.type);for(let Ee of M.layerUpdates){let it=C.data.subarray(Ee*De/C.data.BYTES_PER_ELEMENT,(Ee+1)*De/C.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ee,C.width,C.height,1,Me,it)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,C.width,C.height,re.depth,Me,C.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,L,C.width,C.height,re.depth,0,C.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,C.width,C.height,re.depth,Me,Le,C.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,L,C.width,C.height,re.depth,0,Me,Le,C.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ee&&ue&&t.texStorage2D(n.TEXTURE_2D,Ie,L,G[0].width,G[0].height);for(let le=0,Xe=G.length;le<Xe;le++)C=G[le],M.format!==ui?Me!==null?ee?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,C.width,C.height,Me,C.data):t.compressedTexImage2D(n.TEXTURE_2D,le,L,C.width,C.height,0,C.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?se&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,C.width,C.height,Me,Le,C.data):t.texImage2D(n.TEXTURE_2D,le,L,C.width,C.height,0,Me,Le,C.data)}else if(M.isDataArrayTexture)if(ee){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,L,re.width,re.height,re.depth),se)if(M.layerUpdates.size>0){let le=$u(re.width,re.height,M.format,M.type);for(let Xe of M.layerUpdates){let De=re.data.subarray(Xe*le/re.data.BYTES_PER_ELEMENT,(Xe+1)*le/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,re.width,re.height,1,Me,Le,De)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,Le,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,re.width,re.height,re.depth,0,Me,Le,re.data);else if(M.isData3DTexture)ee?(ue&&t.texStorage3D(n.TEXTURE_3D,Ie,L,re.width,re.height,re.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,Le,re.data)):t.texImage3D(n.TEXTURE_3D,0,L,re.width,re.height,re.depth,0,Me,Le,re.data);else if(M.isFramebufferTexture){if(ue)if(ee)t.texStorage2D(n.TEXTURE_2D,Ie,L,re.width,re.height);else{let le=re.width,Xe=re.height;for(let De=0;De<Ie;De++)t.texImage2D(n.TEXTURE_2D,De,L,le,Xe,0,Me,Le,null),le>>=1,Xe>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==le){le.appendChild(re),u.add(M),le.onpaint=it=>{let Wt=it.changedElements;for(let kn of u)Wt.includes(kn.image)&&(kn.needsUpdate=!0)},le.requestPaint();return}let Xe;try{Xe=le.getElementImageDefaultSize(re)}catch(it){if(it.name!=="InvalidStateError")throw it;le.requestPaint();return}let De=Math.ceil(Xe.width),Ee=Math.ceil(Xe.height);if(De===0||Ee===0)return;(ue||A.__width!==De||A.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=De,A.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,re,{width:De,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(G.length>0){if(ee&&ue){let le=Ze(G[0]);t.texStorage2D(n.TEXTURE_2D,Ie,L,le.width,le.height)}for(let le=0,Xe=G.length;le<Xe;le++)C=G[le],ee?se&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me,Le,C):t.texImage2D(n.TEXTURE_2D,le,L,Me,Le,C);M.generateMipmaps=!1}else if(ee){if(ue){let le=Ze(re);t.texStorage2D(n.TEXTURE_2D,Ie,L,le.width,le.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Le,re)}else t.texImage2D(n.TEXTURE_2D,0,L,Me,Le,re);E(M)&&M.mipmapsAutoUpdate===!0&&y(pe),Se.__version=be.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function lt(A,M,Y){if(M.image.length!==6)return;let pe=X(A,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+Y);let be=i.get(ie);if(ie.version!==be.__version||pe===!0){t.activeTexture(n.TEXTURE0+Y);let Se=ht.getPrimaries(ht.workingColorSpace),ne=M.colorSpace===Yi?null:ht.getPrimaries(M.colorSpace),re=M.colorSpace===Yi||Se===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Me=M.isCompressedTexture||M.image[0].isCompressedTexture,Le=M.image[0]&&M.image[0].isDataTexture,L=[];for(let Ee=0;Ee<6;Ee++)!Me&&!Le?L[Ee]=v(M.image[Ee],!0,s.maxCubemapSize):L[Ee]=Le?M.image[Ee].image:M.image[Ee],L[Ee]=We(M,L[Ee]);let C=L[0],G=r.convert(M.format,M.colorSpace),ee=r.convert(M.type),ue=b(M.internalFormat,G,ee,M.normalized,M.colorSpace),se=M.isVideoTexture!==!0,Ie=be.__version===void 0||pe===!0,le=ie.dataReady,Xe=w(M,C);Ce(n.TEXTURE_CUBE_MAP,M);let De;if(M.isDepthTexture){if(ue=g(M.format===Ti,M.type),Ie)if(se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,C.width,C.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,C.width,C.height,0,G,ee,null)}else if(Me){se&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ue,C.width,C.height);for(let Ee=0;Ee<6;Ee++){De=L[Ee].mipmaps;for(let it=0;it<De.length;it++){let Wt=De[it];M.format!==ui?G!==null?se?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it,0,0,Wt.width,Wt.height,G,Wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it,ue,Wt.width,Wt.height,0,Wt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it,0,0,Wt.width,Wt.height,G,ee,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it,ue,Wt.width,Wt.height,0,G,ee,Wt.data)}}}else{if(De=M.mipmaps,se&&Ie){De.length>0&&Xe++;let Ee=Ze(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ue,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Le){se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,L[Ee].width,L[Ee].height,G,ee,L[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,L[Ee].width,L[Ee].height,0,G,ee,L[Ee].data);for(let it=0;it<De.length;it++){let kn=De[it].image[Ee].image;se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it+1,0,0,kn.width,kn.height,G,ee,kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it+1,ue,kn.width,kn.height,0,G,ee,kn.data)}}else{se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,G,ee,L[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,G,ee,L[Ee]);for(let it=0;it<De.length;it++){let Wt=De[it];se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it+1,0,0,G,ee,Wt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,it+1,ue,G,ee,Wt.image[Ee])}}}E(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),be.__version=ie.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function nt(A,M,Y,pe,ie,be){let Se=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),re=b(Y.internalFormat,Se,ne,Y.normalized,Y.colorSpace),Me=i.get(M),Le=i.get(Y);if(Le.__renderTarget=M,!Me.__hasExternalTextures){let L=Math.max(1,M.width>>be),C=Math.max(1,M.height>>be);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,be,re,L,C,M.depth,0,Se,ne,null):t.texImage2D(ie,be,re,L,C,0,Se,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ye(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ie,Le.__webglTexture,0,Mt(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,ie,Le.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(A,M,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let pe=M.depthTexture,ie=pe&&pe.isDepthTexture?pe.type:null,be=g(M.stencilBuffer,ie),Se=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(M),be,M.width,M.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(M),be,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,be,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,A)}else{let pe=M.textures;for(let ie=0;ie<pe.length;ie++){let be=pe[ie],Se=r.convert(be.format,be.colorSpace),ne=r.convert(be.type),re=b(be.internalFormat,Se,ne,be.normalized,be.colorSpace);ye(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(M),re,M.width,M.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(M),re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(A,M,Y){let pe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(M.depthTexture);ie.__renderTarget=M;let be=pe?M.depthTexture.image[0]:M.depthTexture.image;(!ie.__webglTexture||be.width!==M.width||be.height!==M.height)&&(be.width=M.width,be.height=M.height,M.depthTexture.needsUpdate=!0),pe?ce(M.depthTexture,0):ae(M.depthTexture,0);let Se=ie.__webglTexture,ne=Mt(M),re=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Me=M.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===bi)ye(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,re,Se,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,Me,re,Se,0);else if(M.depthTexture.format===Ti)ye(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,re,Se,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,Me,re,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(A){let M=i.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let pe=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),pe){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,pe.removeEventListener("dispose",ie)};pe.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=pe}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(Y)for(let pe=0;pe<6;pe++)gt(M.__webglFramebuffer[pe],A,pe);else A.texture.mipmaps.length>0?gt(M.__webglFramebuffer[0],A,0):gt(M.__webglFramebuffer,A,0);else if(Y){M.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[pe]),M.__webglDepthbuffer[pe]===void 0)M.__webglDepthbuffer[pe]=n.createRenderbuffer(),Lt(M.__webglDepthbuffer[pe],A,!1);else{let ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=M.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,be)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Lt(M.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(A,M,Y){let pe=i.get(A);M!==void 0&&nt(pe.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ot(A)}function Nt(A){let M=A.texture,Y=i.get(A),pe=i.get(M);A.addEventListener("dispose",k),I(A);let ie=A.textures,be=A.isWebGLCubeRenderTarget===!0,Se=ie.length>1;if(Se||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=M.version,o.memory.textures++),be){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(M.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let re=0;re<M.mipmaps.length;re++)Y.__webglFramebuffer[ne][re]=n.createFramebuffer()}else Y.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<M.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ne=0,re=ie.length;ne<re;ne++){let Me=i.get(ie[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&ye(A)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<ie.length;ne++){let re=ie[ne];Y.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let Me=r.convert(re.format,re.colorSpace),Le=r.convert(re.type),L=b(re.internalFormat,Me,Le,re.normalized,re.colorSpace,A.isXRRenderTarget===!0),C=Mt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,C,L,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(Y.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,M);for(let ne=0;ne<6;ne++)if(M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)nt(Y.__webglFramebuffer[ne][re],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else nt(Y.__webglFramebuffer[ne],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);E(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ne=0,re=ie.length;ne<re;ne++){let Me=ie[ne],Le=i.get(Me),L=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Le.__webglTexture),Ce(L,Me),nt(Y.__webglFramebuffer,A,Me,n.COLOR_ATTACHMENT0+ne,L,0),E(Me)&&y(L)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ne=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,pe.__webglTexture),Ce(ne,M),M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)nt(Y.__webglFramebuffer[re],A,M,n.COLOR_ATTACHMENT0,ne,re);else nt(Y.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,ne,0);E(M)?y(ne):M.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ot(A)}function O(A){let M=A.textures;for(let Y=0,pe=M.length;Y<pe;Y++){let ie=M[Y];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let be=S(A),Se=i.get(ie).__webglTexture;t.bindTexture(be,Se),y(be),t.unbindTexture()}}}let zt=[];function ut(A){if(A.samples>0){if(ye(A)===!1){let M=A.textures,Y=A.width,pe=A.height,ie=n.COLOR_BUFFER_BIT,be=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(A),ne=M.length>1;if(ne)for(let Me=0;Me<M.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<M.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Le=i.get(M[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,ie,n.NEAREST),l===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&zt.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<M.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Le=i.get(M[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Mt(A){return Math.min(s.maxSamples,A.samples)}function ye(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ut(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function We(A,M){let Y=A.colorSpace,pe=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==Ro&&Y!==Yi&&(ht.getTransfer(Y)===bt?(pe!==ui||ie!==Un)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",Y)),M}function Ze(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=Z,this.getTextureUnits=he,this.setTextureUnits=$,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=xe,this.setTextureCube=ce,this.rebindTextures=Rt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ye,this.dispose=H}function n1(n,e){function t(i,s=Yi){let r,o=ht.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===Kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Iu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ru)return n.BYTE;if(i===Cu)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===Jl)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===jt)return n.HALF_FLOAT;if(i===Lu)return n.ALPHA;if(i===Du)return n.RGB;if(i===ui)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===Ql)return n.RED;if(i===ec)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===nc)return n.RGBA_INTEGER;if(i===oa||i===aa||i===la||i===ca)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ic||i===sc||i===rc||i===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ac||i===lc||i===cc||i===hc||i===uc||i===ha||i===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ac||i===lc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hc)return r.COMPRESSED_R11_EAC;if(i===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ha)return r.COMPRESSED_RG11_EAC;if(i===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fc||i===pc||i===mc||i===gc||i===xc||i===_c||i===yc||i===vc||i===bc||i===Mc||i===Sc||i===wc||i===Tc||i===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_c)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ec)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Rc||i===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Ic||i===ua||i===Lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends ci{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,_=typeof XRWebGLBinding<"u",x=new td,m={},v=t.getContextAttributes(),E=null,y=null,S=[],b=[],g=new ve,w=null,I=null,R=new Kt;R.viewport=new Pt;let U=new Kt;U.viewport=new Pt;let k=[R,U],P=new ql,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ae=S[V];return ae===void 0&&(ae=new kr,S[V]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(V){let ae=S[V];return ae===void 0&&(ae=new kr,S[V]=ae),ae.getGripSpace()},this.getHand=function(V){let ae=S[V];return ae===void 0&&(ae=new kr,S[V]=ae),ae.getHandSpace()};function Q(V){let ae=b.indexOf(V.inputSource);if(ae===-1)return;let oe=S[ae];oe!==void 0&&(oe.update(V.inputSource,V.frame,c||o),oe.dispatchEvent({type:V.type,data:V.inputSource}))}function W(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",F);for(let V=0;V<S.length;V++){let ae=b[V];ae!==null&&(b[V]=null,S[V].disconnect(ae))}B=null,H=null,x.reset();for(let V in m)delete m[V];if(e.setRenderTarget(E),p=null,d=null,u=null,s=null,y=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),I!==null){let V=I.camera;V.fov=I.fov,V.zoom=I.zoom,V.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,xe=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Ti:bi,xe=v.stencil?or:hi);let _e={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new qt(d.textureWidth,d.textureHeight,{format:ui,type:Un,depthTexture:new Wi(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new qt(p.framebufferWidth,p.framebufferHeight,{format:ui,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(V){for(let ae=0;ae<V.removed.length;ae++){let oe=V.removed[ae],xe=b.indexOf(oe);xe>=0&&(b[xe]=null,S[xe].disconnect(oe))}for(let ae=0;ae<V.added.length;ae++){let oe=V.added[ae],xe=b.indexOf(oe);if(xe===-1){for(let _e=0;_e<S.length;_e++)if(_e>=b.length){b.push(oe),xe=_e;break}else if(b[_e]===null){b[_e]=oe,xe=_e;break}if(xe===-1)break}let ce=S[xe];ce&&ce.connect(oe)}}function z(V,ae){ae===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ae.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ae=V.near,oe=V.far;x.texture!==null&&(x.depthNear>0&&(ae=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),P.near=U.near=R.near=ae,P.far=U.far=R.far=oe,(B!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,H=P.far),P.layers.mask=V.layers.mask|6,R.layers.mask=P.layers.mask&-5,U.layers.mask=P.layers.mask&-3;let xe=V.parent,ce=P.cameras;z(P,xe);for(let _e=0;_e<ce.length;_e++)z(ce[_e],xe);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&V.isPerspectiveCamera&&(I={camera:V,fov:V.fov,zoom:V.zoom}),Z(V,P,xe)};function Z(V,ae,oe){oe===null?V.matrix.copy(ae.matrixWorld):(V.matrix.copy(oe.matrixWorld),V.matrix.invert(),V.matrix.multiply(ae.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ae.projectionMatrix),V.projectionMatrixInverse.copy(ae.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ys*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(V){return m[V]};let he=null;function $(V,ae){if(h=ae.getViewerPose(c||o),f=ae,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let xe=!1;oe.length!==P.cameras.length&&(P.cameras.length=0,xe=!0);for(let Ae=0;Ae<oe.length;Ae++){let Ce=oe[Ae],X=null;if(p!==null)X=p.getViewport(Ce);else{let $e=u.getViewSubImage(d,Ce);X=$e.viewport,Ae===0&&(e.setRenderTargetTextures(y,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(y))}let fe=k[Ae];fe===void 0&&(fe=new Kt,fe.layers.enable(Ae),fe.viewport=new Pt,k[Ae]=fe),fe.matrix.fromArray(Ce.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Ce.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(X.x,X.y,X.width,X.height),Ae===0&&(P.matrix.copy(fe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),xe===!0&&P.cameras.push(fe)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ae=u.getDepthInformation(oe[0]);Ae&&Ae.isValid&&Ae.texture&&x.init(Ae,s.renderState)}if(ce&&ce.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ae=0;Ae<oe.length;Ae++){let Ce=oe[Ae].camera;if(Ce){let X=m[Ce];X||(X=new ko,m[Ce]=X);let fe=u.getCameraImage(Ce);X.sourceTexture=fe}}}}for(let oe=0;oe<S.length;oe++){let xe=b[oe],ce=S[oe];xe!==null&&ce!==void 0&&ce.update(xe,ae,c||o)}he&&he(V,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),f=null}let me=new bm;me.setAnimationLoop($),this.setAnimationLoop=function(V){he=V},this.dispose=function(){}}},r1=new wt,Im=new je;Im.set(-1,0,0,0,1,0,0,0,1);function o1(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Hu(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,v,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&p(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),f(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,v,E):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===pn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===pn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,y=v.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Im),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,v,E){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*v,x.scale.value=E*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,v){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let v=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function a1(n,e,t,i){let s={},r={};function o(v,E){let y=E.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,E){let y=s[v.id];y===void 0&&(f(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",x));let S=E.program;i.updateUBOMapping(v,S);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let E=n.createBuffer(),y=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,g=y.length;b<g;b++){let w=y[b];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],b,I,S);else h(w,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,E,y,S){if(d(v,E,y,S)===!0){let b=v.__offset,g=v.value;if(Array.isArray(g)){let w=0;for(let I=0;I<g.length;I++){let R=g[I],U=_(R,!0);u(R,v.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function u(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function d(v,E,y,S){let b=v.value,g=E+"_"+y;if(Array.isArray(b)){S[g]===void 0&&(S[g]=[]);let w=S[g],I=!1;for(let R=0;R<b.length;R++)p(b[R],w,R)===!0&&(I=!0);return I}return p(b,S,g)}function p(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let S=E[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function f(v){let E=v.uniforms,y=0,S=16;for(let g=0,w=E.length;g<w;g++){let I=Array.isArray(E[g])?E[g]:[E[g]];for(let R=0,U=I.length;R<U;R++){let k=I[R],P=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(E[g])||Array.isArray(k.value),H=y;for(let W=0,F=P.length;W<F;W++){let z=P[W],Z=_(z,B),he=y%S,$=he%Z.boundary,me=he+$;y+=$,me!==0&&S-me<Z.storage&&(y+=S-me),W===0&&(H=y),y+=Z.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((y-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let b=y%S;return b>0&&(y+=S-b),v.__size=y,v.__cache={},this}function _(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(v){let E=v.target;E.removeEventListener("dispose",x),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function c1(){return Ei===null&&(Ei=new Do(l1,16,16,bs,jt),Ei.name="DFG_LUT",Ei.minFilter=En,Ei.magFilter=En,Ei.wrapS=yi,Ei.wrapT=yi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var kc=class{constructor(e={}){let{canvas:t=$p(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Un}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let _=p,x=new Set([nc,tc,ec]),m=new Set([Un,hi,Zr,or,Kl,jl]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,g=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,k=null,P=null,B=null,H=null;this._outputColorSpace=wn;let Q=0,W=0,F=null,z=-1,Z=null,he=new Pt,$=new Pt,me=null,V=new Ge(0),ae=0,oe=t.width,xe=t.height,ce=1,_e=null,ze=null,Ae=new Pt(0,0,oe,xe),Ce=new Pt(0,0,oe,xe),X=!1,fe=new us,$e=new Al,ke=!1,lt=!1,nt=new wt,Lt=new D,gt=new Pt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Nt(){return F===null?ce:1}let O=i;function zt(T,N){return t.getContext(T,N)}let ut,Mt,ye,Ut,We,Ze,A,M,Y,pe,ie,be,Se,ne,re,Me,Le,L,C,G,ee,ue,se;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),O===null){let N="webgl2";if(O=zt(N,T),O===null)throw zt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(T){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),qe("WebGLRenderer: "+T.message),T}function Ie(){ut=new vv(O),ut.init(),ee=new n1(O,ut),Mt=new cv(O,ut,e,ee),ye=new e1(O,ut),Mt.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),P=O.createFramebuffer(),B=O.createFramebuffer(),H=O.createFramebuffer(),Ut=new Sv(O),We=new zb,Ze=new t1(O,ut,ye,We,Mt,ee,Ut),A=new yv(R),M=new Mx(O),ue=new av(O,M),Y=new bv(O,M,Ut,ue),pe=new Tv(O,Y,M,ue,Ut),L=new wv(O,Mt,Ze),re=new hv(We),ie=new Bb(R,A,ut,Mt,ue,re),be=new o1(R,We),Se=new Hb,ne=new Yb(ut),Le=new ov(R,A,ye,pe,f,l),Me=new Qb(R,pe,Mt),se=new a1(O,Ut,Mt,ye),C=new lv(O,ut,Ut),G=new Mv(O,ut,Ut),Ut.programs=ie.programs,R.capabilities=Mt,R.extensions=ut,R.properties=We,R.renderLists=Se,R.shadowMap=Me,R.state=ye,R.info=Ut}_!==Un&&(I=new Av(_,t.width,t.height,a,s,r));let le=new nd(R,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(T){T===void 0||T===ce||(ce=T,this.setSize(oe,xe,!1))},this.getSize=function(T){return T.set(oe,xe)},this.setSize=function(T,N,te=!0){if(le.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=T,xe=N,t.width=Math.floor(T*ce),t.height=Math.floor(N*ce),te===!0&&(t.style.width=T+"px",t.style.height=N+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(oe*ce,xe*ce).floor()},this.setDrawingBufferSize=function(T,N,te){oe=T,xe=N,ce=te,t.width=Math.floor(T*te),t.height=Math.floor(N*te),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(_===Un){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(he)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,N,te,J){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,N,te,J),ye.viewport(he.copy(Ae).multiplyScalar(Nt()).round())},this.getScissor=function(T){return T.copy(Ce)},this.setScissor=function(T,N,te,J){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,N,te,J),ye.scissor($.copy(Ce).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(T){ye.setScissorTest(X=T)},this.setOpaqueSort=function(T){_e=T},this.setTransparentSort=function(T){ze=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,te=!0){let J=0;if(T){let K=!1;if(F!==null){let we=F.texture.format;K=x.has(we)}if(K){let we=F.texture.type,Ne=m.has(we),Te=Le.getClearColor(),Pe=Le.getClearAlpha(),Ve=Te.r,Je=Te.g,ft=Te.b;Ne?(v[0]=Ve,v[1]=Je,v[2]=ft,v[3]=Pe,O.clearBufferuiv(O.COLOR,0,v)):(E[0]=Ve,E[1]=Je,E[2]=ft,E[3]=Pe,O.clearBufferiv(O.COLOR,0,E))}else J|=O.COLOR_BUFFER_BIT}N&&(J|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),I!==null&&I.dispose(),Le.dispose(),Se.dispose(),ne.dispose(),Ze.dispose(),We.dispose(),A.dispose(),pe.dispose(),Y.dispose(),ue.dispose(),se.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ad),le.removeEventListener("sessionend",Rd),Cs.stop()};function Xe(T){T.preventDefault(),ku("WebGLRenderer: Context Lost."),U=!0}function De(){ku("WebGLRenderer: Context Restored."),U=!1;let T=Ut.autoReset,N=Me.enabled,te=Me.autoUpdate,J=Me.needsUpdate,K=Me.type;Ie(),Ut.autoReset=T,Me.enabled=N,Me.autoUpdate=te,Me.needsUpdate=J,Me.type=K}function Ee(T){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function it(T){let N=T.target;N.removeEventListener("dispose",it),Wt(N)}function Wt(T){kn(T),We.remove(T)}function kn(T){let N=We.get(T).programs;N!==void 0&&(N.forEach(function(te){ie.releaseProgram(te)}),(T.isShaderMaterial||T.isNodeMaterial)&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,te,J,K,we){N===null&&(N=ot);let Ne=K.isMesh&&K.matrixWorld.determinantAffine()<0,Te=B0(T,N,te,J,K);ye.setMaterial(J,Ne);let Pe=te.index,Ve=1;if(J.wireframe===!0){if(Pe=Y.getWireframeAttribute(te),Pe===void 0)return;Ve=2}let Je=te.drawRange,ft=te.attributes.position,Fe=Je.start*Ve,ct=(Je.start+Je.count)*Ve;we!==null&&(Fe=Math.max(Fe,we.start*Ve),ct=Math.min(ct,(we.start+we.count)*Ve)),Pe!==null?(Fe=Math.max(Fe,0),ct=Math.min(ct,Pe.count)):ft!=null&&(Fe=Math.max(Fe,0),ct=Math.min(ct,ft.count));let $t=ct-Fe;if($t<0||$t===1/0)return;ue.setup(K,J,Te,te,Pe);let Dt,Ct=C;if(Pe!==null&&(Dt=M.get(Pe),Ct=G,Ct.setIndex(Dt)),K.isMesh)J.wireframe===!0?(ye.setLineWidth(J.wireframeLinewidth*Nt()),Ct.setMode(O.LINES)):Ct.setMode(O.TRIANGLES);else if(K.isLine){let gn=J.linewidth;gn===void 0&&(gn=1),ye.setLineWidth(gn*Nt()),K.isLineSegments?Ct.setMode(O.LINES):K.isLineLoop?Ct.setMode(O.LINE_LOOP):Ct.setMode(O.LINE_STRIP)}else K.isPoints?Ct.setMode(O.POINTS):K.isSprite&&Ct.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Ct.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let gn=K._multiDrawStarts,Ue=K._multiDrawCounts,Sn=K._multiDrawCount,St=Pe?M.get(Pe).bytesPerElement:1,Ps=We.get(J).currentProgram.getUniforms();for(let xn=0;xn<Sn;xn++)Ps.setValue(O,"_gl_DrawID",xn),Ct.render(gn[xn]/St,Ue[xn])}else if(K.isInstancedMesh)Ct.renderInstances(Fe,$t,K.count);else if(te.isInstancedBufferGeometry){let gn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ue=Math.min(te.instanceCount,gn);Ct.renderInstances(Fe,$t,Ue)}else Ct.render(Fe,$t)};function Aa(T,N,te,J){k!==null&&T.isNodeMaterial&&k.setObject(J,T),ke===!0&&re.setState(T,te,!1),T.transparent===!0&&T.side===Xn&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,lo(T,N,J),T.side=ys,T.needsUpdate=!0,lo(T,N,J),T.side=Xn):lo(T,N,J)}this.compile=function(T,N,te=null){te===null&&(te=T),k!==null&&k.renderStart(T,N,te),b=ne.get(te),b.init(N),w.push(b),te.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),T!==te&&T.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),lt=this.localClippingEnabled,ke=re.init(this.clippingPlanes,lt),ke===!0&&re.setGlobalState(this.clippingPlanes,N),k!==null&&Me.render(b.state.shadowsArray,te,N);let J=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let we=K.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let Te=we[Ne];Aa(Te,te,N,K),J.add(Te)}else Aa(we,te,N,K),J.add(we)}),b=w.pop(),k!==null&&k.renderEnd(),J},this.compileAsync=function(T,N,te=null){let J=this.compile(T,N,te);return new Promise(K=>{function we(){if(J.forEach(function(Ne){let Pe=We.get(Ne).currentProgram;(Pe===void 0||Pe.isReady())&&J.delete(Ne)}),J.size===0){K(T);return}setTimeout(we,10)}ut.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let dh=null;function F0(T){dh&&dh(T)}function Ad(){Cs.stop()}function Rd(){Cs.start()}let Cs=new bm;Cs.setAnimationLoop(F0),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){dh=T,le.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},le.addEventListener("sessionstart",Ad),le.addEventListener("sessionend",Rd),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(T,N);let te=le.enabled===!0&&le.isPresenting===!0,J=I!==null&&(F===null||te)&&I.begin(R,F);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,N,F),b=ne.get(T,w.length),b.init(N),b.state.textureUnits=Ze.getTextureUnits(),w.push(b),nt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?$e.setFromArrayCamera(N):fe.setFromProjectionMatrix(nt,ei,N.reversedDepth),lt=this.localClippingEnabled,ke=re.init(this.clippingPlanes,lt),S=Se.get(T,g.length),S.init(),g.push(S),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&fh(Ne,N,-1/0,R.sortObjects)}fh(T,N,0,R.sortObjects),S.finish(),k!==null&&k.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(_e,ze),Rt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Rt&&Le.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),ke===!0&&re.beginShadows();let K=b.state.shadowsArray;if(Me.render(K,T,N),ke===!0&&re.endShadows(),(J&&I.hasRenderPass())===!1){let Ne=S.opaque,Te=S.transmissive;if(b.setupLights(),N.isArrayCamera){let Pe=N.cameras;if(Te.length>0)for(let Ve=0,Je=Pe.length;Ve<Je;Ve++){let ft=Pe[Ve];Pd(Ne,Te,T,ft)}Rt&&Le.render(T);for(let Ve=0,Je=Pe.length;Ve<Je;Ve++){let ft=Pe[Ve];Cd(S,T,ft,ft.viewport)}}else Te.length>0&&Pd(Ne,Te,T,N),Rt&&Le.render(T),Cd(S,T,N)}F!==null&&W===0&&(Ze.updateMultisampleRenderTarget(F),Ze.updateRenderTargetMipmap(F)),J&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,N),ue.resetDefaultState(),z=-1,Z=null,w.pop(),w.length>0?(b=w[w.length-1],Ze.setTextureUnits(b.state.textureUnits),ke===!0&&re.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,k!==null&&k.renderEnd()};function fh(T,N,te,J){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ne=N.isArrayCamera?$e:fe;if(!T.frustumCulled||T.intersectsFrustum(Ne)){J&&gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(nt);let Te=pe.update(T),Pe=T.material;Pe.visible&&S.push(T,Te,Pe,te,gt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Ne=N.isArrayCamera?$e:fe;if(!T.frustumCulled||T.intersectsFrustum(Ne)){let Te=pe.update(T),Pe=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),gt.copy(T.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),gt.copy(Te.boundingSphere.center)),gt.applyMatrix4(T.matrixWorld).applyMatrix4(nt)),Array.isArray(Pe)){let Ve=Te.groups;for(let Je=0,ft=Ve.length;Je<ft;Je++){let Fe=Ve[Je],ct=Pe[Fe.materialIndex];ct&&ct.visible&&S.push(T,Te,ct,te,gt.z,Fe,N)}}else Pe.visible&&S.push(T,Te,Pe,te,gt.z,null,N)}}}let we=T.children;for(let Ne=0,Te=we.length;Ne<Te;Ne++)fh(we[Ne],N,te,J)}function Cd(T,N,te,J){let{opaque:K,transmissive:we,transparent:Ne}=T;b.setupLightsView(te),ke===!0&&re.setGlobalState(R.clippingPlanes,te),J&&ye.viewport(he.copy(J)),K.length>0&&Ra(K,N,te),we.length>0&&Ra(we,N,te),Ne.length>0&&Ra(Ne,N,te),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Pd(T,N,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let Fe=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new qt(1,1,{generateMipmaps:!0,type:Fe?jt:Un,minFilter:rr,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let we=b.state.transmissionRenderTarget[J.id],Ne=J.viewport||he;we.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),Pe=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(V),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),Rt&&Le.render(te);let Je=R.toneMapping;R.toneMapping=wi;let ft=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),ke===!0&&re.setGlobalState(R.clippingPlanes,J),Ra(T,te,J),Ze.updateMultisampleRenderTarget(we),Ze.updateRenderTargetMipmap(we),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ct=0,$t=N.length;ct<$t;ct++){let Dt=N[ct],{object:Ct,geometry:gn,material:Ue,group:Sn}=Dt;if(Ue.side===Xn&&Ct.layers.test(J.layers)){let St=Ue.side;Ue.side=pn,Ue.needsUpdate=!0,Id(Ct,te,J,gn,Ue,Sn),Ue.side=St,Ue.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ze.updateMultisampleRenderTarget(we),Ze.updateRenderTargetMipmap(we))}R.setRenderTarget(Te,Pe,Ve),R.setClearColor(V,ae),ft!==void 0&&(J.viewport=ft),R.toneMapping=Je}function Ra(T,N,te){let J=N.isScene===!0?N.overrideMaterial:null;for(let K=0,we=T.length;K<we;K++){let Ne=T[K],{object:Te,geometry:Pe,group:Ve}=Ne,Je=Ne.material;Je.allowOverride===!0&&J!==null&&(Je=J),Te.layers.test(te.layers)&&Id(Te,N,te,Pe,Je,Ve)}}function Id(T,N,te,J,K,we){k!==null&&K.isNodeMaterial&&k.setObject(T,K),T.onBeforeRender(R,N,te,J,K,we),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(R,N,te,J,T,we),K.transparent===!0&&K.side===Xn&&K.forceSinglePass===!1?(K.side=pn,K.needsUpdate=!0,R.renderBufferDirect(te,N,J,K,T,we),K.side=ys,K.needsUpdate=!0,R.renderBufferDirect(te,N,J,K,T,we),K.side=Xn):R.renderBufferDirect(te,N,J,K,T,we),T.onAfterRender(R,N,te,J,K,we)}function Ld(T){let N=0;for(let te of T)te.texture!==null&&N++;return N}function lo(T,N,te){N.isScene!==!0&&(N=ot);let J=We.get(T),K=b.state.lights,we=b.state.shadowsArray,Ne=K.state.version,Te=ie.getParameters(T,K.state,we,N,te,b.state.lightProbeGridArray),Pe=ie.getProgramCacheKey(Te),Ve=J.programs;J.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,J.fog=N.fog;let Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;J.envMap=A.get(T.envMap||J.environment,Je),J.envMapRotation=J.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",it),Ve=new Map,J.programs=Ve,J.programVariants=new Map);let ft=Ve.get(Pe);if(ft!==void 0){if(J.currentProgram===ft&&J.lightsStateVersion===Ne)return Nd(T,Te),ft}else Te.uniforms=ie.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,te,Te),T.onBeforeCompile(Te,R),ft=ie.acquireProgram(Te,Pe),Ve.set(Pe,ft),J.uniforms=Te.uniforms;let Fe=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=re.uniform),Nd(T,Te),J.needsLights=G0(T),J.lightsStateVersion=Ne,J.needsLights&&(Fe.ambientLightColor.value=K.state.ambient,Fe.sunLights.value=K.state.sun,Fe.sunLightShadows.value=K.state.sunShadow,Fe.directionalLights.value=K.state.directional,Fe.directionalLightShadows.value=K.state.directionalShadow,Fe.spotLights.value=K.state.spot,Fe.spotLightShadows.value=K.state.spotShadow,Fe.rectAreaLights.value=K.state.rectArea,Fe.ltc_1.value=K.state.rectAreaLTC1,Fe.ltc_2.value=K.state.rectAreaLTC2,Fe.pointLights.value=K.state.point,Fe.pointLightShadows.value=K.state.pointShadow,Fe.hemisphereLights.value=K.state.hemi,Fe.sunShadowMatrix.value=K.state.sunShadowMatrix,Fe.sunShadowCascade.value=K.state.sunShadowCascade,Fe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Fe.spotLightMatrix.value=K.state.spotLightMatrix,Fe.spotLightMap.value=K.state.spotLightMap,Fe.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Ld(b.state.lightProbeGridArray),J.currentProgram=ft,J.uniformsList=null,ft}function k0(T,N,te,J,K){let we=We.get(T),Ne=we.currentProgram.id+","+J+","+K,Te=we.programVariants.get(Ne);return Te===void 0?(Te=lo(T,N,te),we.programVariants.set(Ne,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=J,we.toneMapping=K),Te}function Dd(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Kr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Nd(T,N){let te=We.get(T);te.outputColorSpace=N.outputColorSpace,te.batching=N.batching,te.batchingColor=N.batchingColor,te.instancing=N.instancing,te.instancingColor=N.instancingColor,te.instancingMorph=N.instancingMorph,te.skinning=N.skinning,te.morphTargets=N.morphTargets,te.morphNormals=N.morphNormals,te.morphColors=N.morphColors,te.morphTargetsCount=N.morphTargetsCount,te.numClippingPlanes=N.numClippingPlanes,te.numIntersection=N.numClipIntersection,te.vertexAlphas=N.vertexAlphas,te.vertexTangents=N.vertexTangents,te.toneMapping=N.toneMapping}function B0(T,N,te,J,K){N.isScene!==!0&&(N=ot),Ze.resetTextureUnits();let we=N.fog,Ne=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?N.environment:null,Te=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ht.workingColorSpace,Pe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ve=A.get(J.envMap||Ne,Pe),Je=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ft=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Fe=!!te.morphAttributes.position,ct=!!te.morphAttributes.normal,$t=!!te.morphAttributes.color,Dt=wi;J.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Dt=R.toneMapping);let Ct=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,gn=Ct!==void 0?Ct.length:0,Ue=We.get(J),Sn=b.state.lights;if(ke===!0&&(lt===!0||T!==Z)){let Ot=T===Z&&J.id===z;re.setState(J,T,Ot)}let St=!1,Ps=!1;J.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Sn.state.version||K.isBatchedMesh&&Ue.batching===!1||!K.isBatchedMesh&&Ue.batching===!0||K.isBatchedMesh&&Ue.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ue.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ue.instancing===!1||!K.isInstancedMesh&&Ue.instancing===!0||K.isSkinnedMesh&&Ue.skinning===!1||!K.isSkinnedMesh&&Ue.skinning===!0||K.isInstancedMesh&&Ue.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ue.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ue.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ue.instancingMorph===!1&&K.morphTexture!==null||Ue.envMap!==Ve||J.fog===!0&&Ue.fog!==we||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==re.numPlanes||Ue.numIntersection!==re.numIntersection)||Ue.vertexAlphas!==Je||Ue.vertexTangents!==ft||Ue.morphTargets!==Fe||Ue.morphNormals!==ct||Ue.morphColors!==$t||Ue.morphTargetsCount!==gn||Ue.numLightProbeGrids!==Ld(b.state.lightProbeGridArray)?St=!0:(Ue.outputColorSpace!==Te||Ue.toneMapping!==Dt)&&(Ps=!0):(St=!0,Ue.__version=J.version);let xn=Ue.currentProgram;(St===!0||Ps===!0)&&(xn=Ps===!0?k0(J,N,K,Te,Dt):lo(J,N,K),k&&J.isNodeMaterial&&k.onUpdateProgram(J,xn,Ue));let Ca=!1,Qi=!1,Is=!1,vt=xn.getUniforms(),rn=Ue.uniforms;if(ye.useProgram(xn.program)&&(Ca=!0,Qi=!0,Is=!0),J.id!==z&&(z=J.id,Qi=!0),Ca||Z!==T){ye.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",T.projectionMatrix),vt.setValue(O,"viewMatrix",T.matrixWorldInverse);let Zt=vt.map.cameraPosition;Zt!==void 0&&Zt.setValue(O,Lt.setFromMatrixPosition(T.matrixWorld)),Mt.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&vt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Qi=!0,Is=!0)}if(Ue.needsLights&&(Sn.state.sunShadowMap.length>0&&vt.setValue(O,"sunShadowMap",Sn.state.sunShadowMap,Ze),Sn.state.directionalShadowMap.length>0&&vt.setValue(O,"directionalShadowMap",Sn.state.directionalShadowMap,Ze),Sn.state.spotShadowMap.length>0&&vt.setValue(O,"spotShadowMap",Sn.state.spotShadowMap,Ze),Sn.state.pointShadowMap.length>0&&vt.setValue(O,"pointShadowMap",Sn.state.pointShadowMap,Ze)),K.isSkinnedMesh){vt.setOptional(O,K,"bindMatrix"),vt.setOptional(O,K,"bindMatrixInverse");let Ot=K.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),vt.setValue(O,"boneTexture",Ot.boneTexture,Ze))}K.isBatchedMesh&&(vt.setOptional(O,K,"batchingTexture"),vt.setValue(O,"batchingTexture",K._matricesTexture,Ze),vt.setOptional(O,K,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",K._indirectTexture,Ze),vt.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",K._colorsTexture,Ze));let si=te.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&L.update(K,te,xn),(Qi||Ue.receiveShadow!==K.receiveShadow)&&(Ue.receiveShadow=K.receiveShadow,vt.setValue(O,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&N.environment!==null&&(rn.envMapIntensity.value=N.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=c1()),Qi){if(vt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&z0(rn,Is),we&&J.fog===!0&&be.refreshFogUniforms(rn,we),be.refreshMaterialUniforms(rn,J,ce,xe,b.state.transmissionRenderTarget[T.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Ot=y,Zt=0;for(let pi of b.state.lightProbeGridArray)pi.texture!==null&&(Ot.textures[Zt]=pi.texture,Ot.min[Zt]=pi.boundingBox.min,Ot.max[Zt]=pi.boundingBox.max,Ot.resolution[Zt]=pi.resolution,Ot.intensity[Zt]=pi.intensity,Zt++);for(let pi in Ot)Ot[pi].length=Zt;rn.probesSH.value=Ot.textures,rn.probesMin.value=Ot.min,rn.probesMax.value=Ot.max,rn.probesResolution.value=Ot.resolution,rn.probesIntensity.value=Ot.intensity}Kr.upload(O,Dd(Ue),rn,Ze)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Kr.upload(O,Dd(Ue),rn,Ze),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&vt.setValue(O,"center",K.center),vt.setValue(O,"modelViewMatrix",K.modelViewMatrix),vt.setValue(O,"normalMatrix",K.normalMatrix),vt.setValue(O,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Ot=J.uniformsGroups;for(let Zt=0,pi=Ot.length;Zt<pi;Zt++){let Od=Ot[Zt];se.update(Od,xn),se.bind(Od,xn)}}return xn}function z0(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function G0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,N,te){let J=We.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),We.get(T.texture).__webglTexture=N,We.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let te=We.get(T);te.__webglFramebuffer=N,te.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,te=0){F=T,Q=N,W=te;let J=null,K=!1,we=!1;if(T){let Te=We.get(T);if(Te.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(O.FRAMEBUFFER,Te.__webglFramebuffer),he.copy(T.viewport),$.copy(T.scissor),me=T.scissorTest,ye.viewport(he),ye.scissor($),ye.setScissorTest(me),z=-1;return}else if(Te.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(Te.__hasExternalTextures)Ze.rebindTextures(T,We.get(T.texture).__webglTexture,We.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Je=T.depthTexture;if(Te.__boundDepthTexture!==Je){if(Je!==null&&We.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}let Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);let Ve=We.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?J=Ve[N][te]:J=Ve[N],K=!0):T.samples>0&&Ze.useMultisampledRTT(T)===!1?J=We.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?J=Ve[te]:J=Ve,he.copy(T.viewport),$.copy(T.scissor),me=T.scissorTest}else he.copy(Ae).multiplyScalar(ce).round(),$.copy(Ce).multiplyScalar(ce).round(),me=X;if(te!==0&&(J=P),ye.bindFramebuffer(O.FRAMEBUFFER,J)&&ye.drawBuffers(T,J),ye.viewport(he),ye.scissor($),ye.setScissorTest(me),K){let Te=We.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,te)}else if(we){let Te=N;for(let Pe=0;Pe<T.textures.length;Pe++){let Ve=We.get(T.textures[Pe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pe,Ve.__webglTexture,te,Te)}}else if(T!==null&&te!==0){let Te=We.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Te.__webglTexture,te)}z=-1};function Ud(T){let N=We.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Mt.textureFormatReadable(T.format),N.__typeReadable=Mt.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,te,J,K,we,Ne,Te=0){if(!(T&&T.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ve=ye.getBoundFramebuffer(O.READ_FRAMEBUFFER);ye.bindFramebuffer(O.READ_FRAMEBUFFER,Pe);try{let Je=T.textures[Te],ft=Je.format,Fe=Je.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Te);let ct=Ud(Je);if(ct.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-J&&te>=0&&te<=T.height-K&&O.readPixels(N,te,J,K,ee.convert(ft),ee.convert(Fe),we)}finally{ye.bindFramebuffer(O.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,N,te,J,K,we,Ne,Te=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(N>=0&&N<=T.width-J&&te>=0&&te<=T.height-K){let Ve=ye.getBoundFramebuffer(O.READ_FRAMEBUFFER);ye.bindFramebuffer(O.READ_FRAMEBUFFER,Pe);let Je=T.textures[Te],ft=Je.format,Fe=Je.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Te);let ct=Ud(Je);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,$t),O.bufferData(O.PIXEL_PACK_BUFFER,we.byteLength,O.STREAM_READ),O.readPixels(N,te,J,K,ee.convert(ft),ee.convert(Fe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(O.READ_FRAMEBUFFER,Ve);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await qp(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,$t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,we),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer($t),O.deleteSync(Dt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,te=0){let J=Math.pow(2,-te),K=Math.floor(T.image.width*J),we=Math.floor(T.image.height*J),Ne=N!==null?N.x:0,Te=N!==null?N.y:0;Ze.setTexture2D(T,0),ye.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,Ne,Te,K,we),ye.unbindTexture()},this.copyTextureToTexture=function(T,N,te=null,J=null,K=0,we=0){let Ne,Te,Pe,Ve,Je,ft,Fe,ct,$t,Dt=T.isCompressedTexture?T.mipmaps[we]:T.image;if(te!==null)Ne=te.max.x-te.min.x,Te=te.max.y-te.min.y,Pe=te.isBox3?te.max.z-te.min.z:1,Ve=te.min.x,Je=te.min.y,ft=te.isBox3?te.min.z:0;else{let vt=Math.pow(2,-K);Ne=Math.floor(T.width*vt),Te=Math.floor(T.height*vt),T.isDataArrayTexture?Pe=Dt.depth:T.isData3DTexture?Pe=Math.floor(Dt.depth*vt):Pe=1,Ve=0,Je=0,ft=0}J!==null?(Fe=J.x,ct=J.y,$t=J.z):(Fe=0,ct=0,$t=0);let Ct=ee.convert(N.format),gn=ee.convert(N.type),Ue;N.isData3DTexture?(Ze.setTexture3D(N,0),Ue=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ze.setTexture2DArray(N,0),Ue=O.TEXTURE_2D_ARRAY):(Ze.setTexture2D(N,0),Ue=O.TEXTURE_2D),ye.activeTexture(O.TEXTURE0),ye.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ye.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ye.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Sn=ye.getParameter(O.UNPACK_ROW_LENGTH),St=ye.getParameter(O.UNPACK_IMAGE_HEIGHT),Ps=ye.getParameter(O.UNPACK_SKIP_PIXELS),xn=ye.getParameter(O.UNPACK_SKIP_ROWS),Ca=ye.getParameter(O.UNPACK_SKIP_IMAGES);ye.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,Ve),ye.pixelStorei(O.UNPACK_SKIP_ROWS,Je),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,ft);let Qi=T.isDataArrayTexture||T.isData3DTexture,Is=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let vt=We.get(T),rn=We.get(N),si=We.get(vt.__renderTarget),Ot=We.get(rn.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,si.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Zt=0;Zt<Pe;Zt++)Qi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(T).__webglTexture,K,ft+Zt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(N).__webglTexture,we,$t+Zt)),O.blitFramebuffer(Ve,Je,Ve+Ne,Je+Te,Fe,ct,Fe+Ne,ct+Te,O.DEPTH_BUFFER_BIT,O.NEAREST);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||We.has(T)){let vt=We.get(T),rn=We.get(N);ye.bindFramebuffer(O.READ_FRAMEBUFFER,B),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let si=0;si<Pe;si++)Qi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,K,ft+si):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,K),Is?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,we,$t+si):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,we),K!==0?O.blitFramebuffer(Ve,Je,Ve+Ne,Je+Te,Fe,ct,Fe+Ne,ct+Te,O.COLOR_BUFFER_BIT,O.NEAREST):Is?O.copyTexSubImage3D(Ue,we,Fe,ct,$t+si,Ve,Je,Ne,Te):O.copyTexSubImage2D(Ue,we,Fe,ct,Ve,Je,Ne,Te);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Is?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ue,we,Fe,ct,$t,Ne,Te,Pe,Ct,gn,Dt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ue,we,Fe,ct,$t,Dt.width,Dt.height,Pe,Ct,Dt.data):O.texSubImage3D(Ue,we,Fe,ct,$t,Ne,Te,Pe,Ct,gn,Dt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,we,Fe,ct,Ne,Te,Ct,gn,Dt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,we,Fe,ct,Dt.width,Dt.height,Ct,Dt.data):O.texSubImage2D(O.TEXTURE_2D,we,Fe,ct,Ne,Te,Ct,gn,Dt);ye.pixelStorei(O.UNPACK_ROW_LENGTH,Sn),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,Ps),ye.pixelStorei(O.UNPACK_SKIP_ROWS,xn),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,Ca),we===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Ue),ye.unbindTexture()},this.initRenderTarget=function(T){We.get(T).__webglFramebuffer===void 0&&Ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ze.setTextureCube(T,0):T.isData3DTexture?Ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ze.setTexture2DArray(T,0):Ze.setTexture2D(T,0),ye.unbindTexture()},this.resetState=function(){Q=0,W=0,F=null,ye.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Lm={type:"change"},sd={type:"start"},Nm={type:"end"},Gc=new Zs,Dm=new Hn,h1=Math.cos(70*Dc.DEG2RAD),tn=new D,On=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},id=1e-6,Hc=class extends Jo{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Vn,this._lastTargetPosition=new D,this._quat=new Vn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xr,this._sphericalDelta=new Xr,this._scale=1,this._panOffset=new D,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new D,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d1.bind(this),this._onPointerDown=u1.bind(this),this._onPointerUp=f1.bind(this),this._onContextMenu=v1.bind(this),this._onMouseWheel=g1.bind(this),this._onKeyDown=x1.bind(this),this._onTouchStart=_1.bind(this),this._onTouchMove=y1.bind(this),this._onMouseDown=p1.bind(this),this._onMouseMove=m1.bind(this),this._interceptControlDown=b1.bind(this),this._interceptControlUp=M1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Lm),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=On:i>Math.PI&&(i-=On),s<-Math.PI?s+=On:s>Math.PI&&(s-=On),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=tn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Gc.origin.copy(this.object.position),Gc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gc.direction))<h1?this.object.lookAt(this.target):(Dm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gc.intersectPlane(Dm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>id||8*(1-this._lastQuaternion.dot(this.object.quaternion))>id||this._lastTargetPosition.distanceToSquared(this.target)>id?(this.dispatchEvent(Lm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function u1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function d1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function f1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nm),this.state=Tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function p1(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Tt.DOLLY;break;case xs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}break;case xs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(sd)}function m1(n){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function g1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(n.preventDefault(),this.dispatchEvent(sd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Nm))}function x1(n){this.enabled!==!1&&this._handleKeyDown(n)}function _1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1){this.state=Tt.NONE;break}this._handleTouchStartRotate(n),this.state=Tt.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1){this.state=Tt.NONE;break}this._handleTouchStartPan(n),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Tt.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(sd)}function y1(n){switch(this._trackPointer(n),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Tt.NONE}}function v1(n){this.enabled!==!1&&n.preventDefault()}function b1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function M1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Vc=class extends Hi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new cn;e.deleteAttribute("uv");let t=new fn({side:pn}),i=new fn,s=new Si(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new No(e,i,6),a=new an;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Qe(e,no(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qe(e,no(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Qe(e,no(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Qe(e,no(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Qe(e,no(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Qe(e,no(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function no(n){return new Wo({color:0,emissive:16777215,emissiveIntensity:n})}var io={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},S1=new er(-1,1,1,-1,0,1),rd=class extends ln{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},w1=new rd,Ms=class{constructor(e){this._mesh=new Qe(w1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,S1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Wc=class extends qn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof hn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zi.clone(e.uniforms),this.material=new hn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ms(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xa=class extends qn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$c=class extends qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Xc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ve);this._width=i.width,this._height=i.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wc(io),this.copyPass.material.blending=Xi,this.timer=new Yo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(o instanceof xa?i=!0:o instanceof $c&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _a=class extends qn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Um={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var so=class n extends qn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,o,{type:jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new qt(r,o,{type:jt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new qt(r,o,{type:jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Um;this.highPassUniforms=Zi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zi.clone(io.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,premultipliedAlpha:!0,blending:nr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new bn,this._fsQuad=new Ms(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new hn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new hn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};so.BlurDirectionX=new ve(1,0);so.BlurDirectionY=new ve(0,1);var ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var qc=class extends qn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zi.clone(ya.uniforms),this.material=new Vr({name:ya.name,uniforms:this.uniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader}),this._fsQuad=new Ms(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===na?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ta&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var va=new D;function ni(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;va.copy(e),va[i]=0,va.normalize();let c=.5*o/(o+a),h=1-va.angleTo(n)/l;return Math.sign(va[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Yc=class n extends cn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,_=new D,x=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/f)){case 0:_.set(1,0,0),p[v+0]=ni(_,c,"z","y",r,i),p[v+1]=1-ni(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[v+0]=1-ni(_,c,"z","y",r,i),p[v+1]=1-ni(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[v+0]=1-ni(_,c,"x","z",r,e),p[v+1]=ni(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[v+0]=1-ni(_,c,"x","z",r,e),p[v+1]=1-ni(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[v+0]=1-ni(_,c,"x","y",r,e),p[v+1]=1-ni(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[v+0]=ni(_,c,"x","y",r,e),p[v+1]=1-ni(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Fm(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ln;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Om(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][d]);let f=Om(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Om(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Tn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let _=h.getComponent(d,f);a.setComponent(d+u,f,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var T1=new Float64Array(1),sE=new Int32Array(T1.buffer);var E1={},Zc=1,Et=()=>(Zc=Zc*16807%2147483647,Zc/2147483647),dt=(n,e)=>n+Et()*(e-n),ii=(n,e=1)=>`rgba(${n>>16},${n>>8&255},${n&255},${e})`,Ji=(n,e)=>[16,8,0].reduce((t,i)=>t|Math.max(0,Math.min(255,(n>>i&255)*e))<<i,0);function Bt(n,e,t,{color:i=!0}={}){let s=document.createElement("canvas");s.width=n,s.height=e,Zc=7,t(s.getContext("2d"),n,e);let r=new Oo(s);return r.wrapS=r.wrapT=Dr,r.anisotropy=8,i&&(r.colorSpace=wn),r}var Ss=(n,e,t,i,s,r=2)=>{for(let o=0;o<i;o++)n.fillStyle=Et()<.5?`rgba(0,0,0,${s*Et()})`:`rgba(255,255,255,${s*Et()})`,n.fillRect(Et()*e,Et()*t,dt(1,r),dt(1,r))};function od(n,e,t,i,s,r){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip(),n.fillStyle=ii(r),n.fillRect(e,t,i,s);for(let o=0;o<s*.9;o++){let a=t+Et()*s,l=dt(-5,5);n.strokeStyle=ii(Ji(r,dt(.62,1.22)),dt(.06,.3)),n.lineWidth=dt(.5,2.4),n.beginPath(),n.moveTo(e,a),n.bezierCurveTo(e+i*.3,a+l,e+i*.7,a-l,e+i,a+dt(-3,3)),n.stroke()}if(Et()<.55){let o=e+dt(.15,.85)*i,a=t+dt(.3,.7)*s;for(let l=Math.min(s*.24,17);l>1;l-=2.2)n.strokeStyle=ii(Ji(r,.5),.35),n.beginPath(),n.ellipse(o,a,l*1.8,l,.1,0,7),n.stroke()}n.restore()}var A1={floor:()=>Bt(1024,1024,(n,e,t)=>{let s=t/6;for(let r=0;r<6;r++){let o=dt(.25,.75)*e;for(let[a,l]of[[0,o],[o,e-o]])od(n,a,r*s,l,s,Ji(8806463,dt(.78,1.12)));n.fillStyle="rgba(20,10,4,.75)",n.fillRect(0,r*s,e,3),n.fillRect(o,r*s,3,s),n.fillStyle="rgba(255,230,190,.12)",n.fillRect(0,r*s+3,e,2);for(let a of[o-12,o+14])for(let l of[.2,.8])n.fillStyle="rgba(25,15,8,.8)",n.beginPath(),n.arc(a,(r+l)*s,3,0,7),n.fill()}Ss(n,e,t,5e3,.08)}),lino:()=>Bt(1024,1024,(n,e,t)=>{let s=e/4;for(let r=0;r<4;r++)for(let o=0;o<4;o++){let a=Ji((r+o)%2?3095103:14275264,dt(.95,1.05));n.fillStyle=ii(a),n.fillRect(o*s,r*s,s,s);for(let l=0;l<26;l++){n.strokeStyle=ii(Ji(a,dt(.8,1.25)),.22),n.lineWidth=dt(1,5);let c=o*s+Et()*s,h=r*s+Et()*s;n.beginPath(),n.moveTo(c,h),n.lineTo(Math.min((o+1)*s,c+dt(8,46)),Math.min((r+1)*s,h+dt(2,16))),n.stroke()}n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=2,n.strokeRect(o*s,r*s,s,s)}Ss(n,e,t,5e3,.07)}),concrete:()=>Bt(1024,1024,(n,e,t)=>{n.fillStyle="#85888a",n.fillRect(0,0,e,t);for(let i=0;i<420;i++){let s=Et()*e,r=Et()*t,o=dt(20,150),a=Ji(8751242,dt(.78,1.2)),l=n.createRadialGradient(s,r,0,s,r,o);l.addColorStop(0,ii(a,.13)),l.addColorStop(1,ii(a,0));for(let c of[-e,0,e])for(let h of[-t,0,t])n.setTransform(1,0,0,1,c,h),n.fillStyle=l,n.fillRect(s-o,r-o,o*2,o*2)}n.setTransform(1,0,0,1,0,0),Ss(n,e,t,22e3,.12,2),n.fillStyle="rgba(30,32,34,.55)",n.fillRect(0,0,e,4),n.fillRect(0,0,4,t)}),herringbone:()=>Bt(1024,1024,(n,e)=>{for(let s=-8;s<16;s++)for(let r=-2;r<3;r++)for(let o of[!0,!1]){let a=s*128+r*512*2+(o?0:512),l=s*128+(o?0:-384);if(a>e||l>e||a+512<0||l+512<0)continue;let c=Math.abs(Math.sin((s%8+8)%8*12.9+(o?5:0))*43758.5)%1,h=Ji(11566412,.8+c*.34);n.save(),n.translate(a,l),o||(n.translate(128,0),n.rotate(Math.PI/2)),od(n,0,0,512,128,h),n.strokeStyle="rgba(35,18,6,.65)",n.lineWidth=3,n.strokeRect(0,0,512,128),n.restore()}}),rain:()=>Bt(256,512,(n,e,t)=>{for(let i=0;i<130;i++){let s=Et()*e,r=Et()*t,o=dt(26,90);n.strokeStyle=`rgba(215,230,240,${dt(.1,.5)})`,n.lineWidth=dt(.6,1.5);for(let a of[0,-t])n.beginPath(),n.moveTo(s,r+a),n.lineTo(s-o*.06,r+o+a),n.stroke()}}),wood:n=>Bt(1024,512,(e,t,i)=>{for(let r=0;r<3;r++)od(e,0,r*i/3,t,i/3,Ji(n,dt(.9,1.08))),e.fillStyle="rgba(30,15,5,.35)",e.fillRect(0,r*i/3,t,1.5)}),plaster:n=>Bt(512,512,(e,t,i)=>{e.fillStyle=ii(n),e.fillRect(0,0,t,i);for(let s=0;s<240;s++){let r=Et()*t,o=Et()*i,a=dt(16,80),l=e.createRadialGradient(r,o,0,r,o,a),c=Ji(n,dt(.84,1.14));l.addColorStop(0,ii(c,.16)),l.addColorStop(1,ii(c,0));for(let h of[-t,0,t])for(let u of[-i,0,i])e.setTransform(1,0,0,1,h,u),e.fillStyle=l,e.fillRect(r-a,o-a,a*2,a*2)}e.setTransform(1,0,0,1,0,0),Ss(e,t,i,14e3,.1,2.5)}),metal:()=>Bt(512,512,(n,e,t)=>{n.fillStyle="#e8e8e8",n.fillRect(0,0,e,t);for(let i=0;i<2600;i++)n.fillStyle=`rgba(${Et()<.5?"0,0,0":"255,255,255"},${dt(.02,.1)})`,n.fillRect(dt(-100,e),Et()*t,dt(60,420),1)}),rubber:n=>Bt(512,512,(e,t,i)=>{e.fillStyle=ii(n),e.fillRect(0,0,t,i),Ss(e,t,i,16e3,.16),e.strokeStyle="rgba(235,245,250,.3)",e.lineWidth=1.6;for(let s=0;s<=4;s++)e.beginPath(),e.moveTo(s*t/4,0),e.lineTo(s*t/4,i),e.moveTo(0,s*i/4),e.lineTo(t,s*i/4),e.stroke()}),card:()=>Bt(256,256,(n,e,t)=>{n.fillStyle="#b98e5b",n.fillRect(0,0,e,t);for(let i=0;i<t;i+=5)n.fillStyle=`rgba(80,50,20,${dt(.04,.14)})`,n.fillRect(0,i,e,2);Ss(n,e,t,3e3,.12)}),board:n=>{let e=n==="moss"||n==="slate"?244:305,t=4,i={moss:2059061,slate:1513498,slatepro:2829355,flint:1316377,basalt:14672612,basaltpro:855569,veil:15724782,anvil:1184016}[n],s=i>8421504;return Bt(244*t,e*t,r=>{r.scale(t,t),r.fillStyle=ii(i),r.fillRect(0,0,244,e);let o=(a,l,c)=>{r.strokeStyle=a,r.lineWidth=l,r.beginPath(),c.forEach(([h,u],d)=>d?r.lineTo(h,u):r.moveTo(h,u)),r.stroke()};if(n==="slate")for(let a=0;a<15;a++){r.strokeStyle=`rgba(190,198,204,${.16+a%3*.09})`,r.lineWidth=.7,r.beginPath();for(let l=0;l<=244;l+=6)r.lineTo(l,130+a*9+Math.sin(l/26+a*.32)*(8+a)+Math.sin(l/11+a)*2);r.stroke()}if(n==="slatepro"){r.fillStyle="#a58d63";for(let a of[[[0,170],[70,170],[110,215],[40,244],[0,230]],[[150,250],[244,215],[244,270],[190,290]],[[60,270],[120,252],[150,305],[70,305]]])r.beginPath(),a.forEach(([l,c],h)=>h?r.lineTo(l,c):r.moveTo(l,c)),r.fill();r.fillStyle="rgba(0,0,0,.35)";for(let a=0;a<9;a++)r.fillRect(176+a*7,258,3,18)}if(n==="flint"&&(r.fillStyle="#4a5157",r.beginPath(),r.moveTo(120,305),r.lineTo(190,160),r.lineTo(214,160),r.lineTo(144,305),r.fill(),o("#27b7ac",2,[[150,305],[220,160]])),n==="basaltpro")for(let a=0;a<13;a++)o(`rgba(150,165,190,${.1+a%4*.05})`,1.1,[[212,208],[212+Math.cos(2+a*.17)*330,208+Math.sin(2+a*.17)*330]]);if(n==="basalt")for(let a=0;a<6;a++)o("rgba(120,130,138,.4)",.6,[[20+a*5,305],[20+a*5,240-a*5],[80+a*5,180-a*5]]);if(n!=="veil"){let a={moss:"rgba(120,190,110,.7)",anvil:"rgba(190,120,60,.75)"}[n]||(s?"rgba(170,178,184,.7)":"rgba(95,104,112,.5)");for(let l=0;l<(n==="moss"||n==="anvil"?150:90);l++){let c=Math.round(Et()*48)*5,h=Math.round(Et()*(e/5))*5,u=[[c,h]];for(let d=0;d<4;d++){let p=Math.floor(Et()*8)*(Math.PI/4),f=dt(4,24);c+=Math.cos(p)*f,h+=Math.sin(p)*f,u.push([c,h])}o(a,dt(.35,.9),u),r.fillStyle="#c8b26a",r.beginPath(),r.arc(c,h,.8,0,7),r.fill()}for(let l=0;l<170;l++){let c=Et()*240,h=Et()*e,u=dt(1.4,3.6),d=Et()<.5;r.fillStyle=Et()<.5?"#1b1f22":"#b59b6c",r.fillRect(c,h,d?1.4:u,d?u:1.4),r.fillStyle="#d9dddf",r.fillRect(c,h,d?1.4:.6,d?.6:1.4)}}r.strokeStyle=r.fillStyle=s?"rgba(40,48,54,.75)":"rgba(240,245,245,.8)",r.lineWidth=.5,r.font="600 4.4px monospace";for(let[a,l,c,h]of[[84,124,20,9],[168,262,30,8],[20,232,26,14]])r.strokeRect(a,l,c,h);for(let[a,l,c]of[["CPU_FAN",160,11],["DIMM",184,166],["PCIE_1",100,178],["M2_1",26,149],["CMOS",44,229]])r.fillText(a,l,c);n==="moss"&&(r.font="700 5px monospace",r.fillText("MADE FOR WORK  REV A02",120,236)),n==="flint"&&(r.fillStyle="#27b7ac",r.font="700 9px sans-serif",r.fillText("flint",60,262))})},fins:()=>Bt(256,256,(n,e)=>{n.fillStyle="#14171a",n.fillRect(0,0,e,e);for(let t=0;t<8;t++){n.fillStyle="#3d444a",n.fillRect(0,t*32,e,5),n.strokeStyle="#6d777f",n.lineWidth=2,n.beginPath();for(let i=0;i<=e;i+=8)n.lineTo(i,t*32+(i/8%2?30:7));n.stroke()}}),rainbow:()=>Bt(256,4,(n,e,t)=>{for(let i=0;i<e;i++)n.fillStyle=`hsl(${i/e*360},100%,55%)`,n.fillRect(i,0,1,t)}),comet:()=>Bt(256,4,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"#060606"),i.addColorStop(.55,"#0c0c0c"),i.addColorStop(.95,"#fff"),i.addColorStop(1,"#060606"),n.fillStyle=i,n.fillRect(0,0,e,t)}),stars:()=>Bt(256,4,(n,e,t)=>{for(let i=0;i<e;i+=8){let s=Math.round(Et()**2*255);n.fillStyle=`rgb(${s},${s},${s})`,n.fillRect(i,0,8,t)}}),half:()=>Bt(256,4,(n,e,t)=>{for(let i=0;i<e;i++)n.fillStyle=i<e/2?`hsl(${i/e*720},100%,55%)`:"#050505",n.fillRect(i,0,1,t)}),poster1:()=>Bt(512,700,(n,e,t)=>{n.fillStyle="#e2683c",n.fillRect(0,0,e,t),n.fillStyle="#ffd98a",n.beginPath(),n.arc(e/2,300,170,0,7),n.fill(),n.fillStyle="#22303a",n.fillRect(150,210,212,250),n.fillStyle="#3f9bd8",n.beginPath(),n.arc(256,290,52,0,7),n.fill(),n.fillStyle="#22303a",n.beginPath(),n.arc(256,290,16,0,7),n.fill(),n.strokeStyle="#fff",n.lineWidth=9,n.beginPath(),n.moveTo(362,420),n.bezierCurveTo(480,400,400,560,512,540),n.stroke(),n.fillStyle="#fff6e2",n.textAlign="center",n.font="800 58px sans-serif",n.fillText("DUST NEVER",e/2,575),n.fillText("SLEEPS",e/2,640),n.font="700 26px sans-serif",n.fillText("CLEAN PC WEEK 1998",e/2,80),Ss(n,e,t,5e3,.1)}),poster2:()=>Bt(512,700,(n,e,t)=>{n.fillStyle="#1e4258",n.fillRect(0,0,e,t),n.strokeStyle="rgba(220,240,250,.8)",n.lineWidth=3,n.strokeRect(90,120,332,420);for(let[i,s,r,o]of[[150,170,100,100],[310,160,20,160],[345,160,20,160],[120,400,240,24],[130,320,110,24]])n.strokeRect(i,s,r,o);n.beginPath(),n.arc(200,220,36,0,7),n.stroke(),n.fillStyle="rgba(220,240,250,.92)",n.textAlign="center",n.font="700 38px monospace",n.fillText("KNOW YOUR BOARD",e/2,80),n.font="22px monospace",n.fillText("FIG. 1: THE PATIENT",e/2,590),Ss(n,e,t,5e3,.08)}),screen:()=>Bt(512,300,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#1d6f9b"),i.addColorStop(1,"#2d3f7c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#f4f7f9",n.fillRect(140,46,300,190),n.fillStyle="#d3dee4",n.fillRect(140,46,300,24);for(let s=0;s<5;s++)n.fillStyle=s?"#8fa3ae":"#ffc83d",n.fillRect(158,88+s*28,14,14),n.fillStyle="#60727c",n.fillRect(184,90+s*28,dt(110,230),9);for(let s=0;s<4;s++)n.fillStyle=["#ffc83d","#e2683c","#7ff0d0","#fff"][s],n.fillRect(28,34+s*54,34,30);n.fillStyle="rgba(10,20,30,.7)",n.fillRect(0,t-26,e,26)}),clock:()=>Bt(512,512,(n,e)=>{n.fillStyle="#f7f3e8",n.fillRect(0,0,e,e),n.translate(e/2,e/2),n.fillStyle="#20282d",n.textAlign="center",n.textBaseline="middle",n.font="700 54px sans-serif";for(let t=0;t<60;t++){let i=t*Math.PI/30;n.save(),n.rotate(i),n.fillRect(-(t%5?1.5:5),-232,t%5?3:10,t%5?12:26),n.restore(),t%5===0&&n.fillText(String(t/5||12),Math.sin(i)*172,-Math.cos(i)*172)}}),note:()=>Bt(256,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#f5dc6a"),i.addColorStop(1,"#ffeb8c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#3a4660",n.lineWidth=5,n.lineCap="round";for(let s=60;s<220;s+=36){n.beginPath(),n.moveTo(26,s);for(let r=26;r<dt(150,228);r+=9)n.lineTo(r,s+dt(-6,6));n.stroke()}}),shadow:()=>Bt(256,256,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,8,e/2,e/2,e/2);t.addColorStop(0,"rgba(0,0,0,.62)"),t.addColorStop(.6,"rgba(0,0,0,.3)"),t.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),town:()=>Bt(1024,512,(n,e,t)=>{for(let[i,s,r,o]of[["rgba(70,92,112,.85)",90,210,16],["rgba(38,52,66,1)",50,140,13]])for(let a=0;a<o;a++){let l=e/o+8,c=dt(s,r),h=a*e/o;n.fillStyle=i,n.fillRect(h,t-c,l,c),Et()<.5&&(n.beginPath(),n.moveTo(h,t-c),n.lineTo(h+l/2,t-c-34),n.lineTo(h+l,t-c),n.fill())}}),townlights:()=>Bt(1024,512,(n,e,t)=>{for(let i=0;i<150;i++)n.fillStyle=`rgba(255,${Math.round(dt(190,225))},130,${dt(.5,1)})`,n.fillRect(Math.round(Et()*85)*12,t-12-Math.round(Et()*9)*13,5,7)})};function mn(n,e){let t=`${n}:${e??""}`;return E1[t]??=A1[n](e)}function km(n,e,t,i,s){let r=n.attributes.uv,o=[[i,t],[i,t],[e,i],[e,i],[e,t],[e,t]],a=r.count/6;for(let l=0;l<r.count;l++){let[c,h]=o[Math.floor(l/a)];r.setXY(l,r.getX(l)*c/s,r.getY(l)*h/s)}}var pt=n=>n/90,di=-.95,R1=-2.44,C1=1.96,Ri=(n,e)=>[R1+pt(n),C1-pt(e)];function Zn(n,{tex:e,tone:t,rough:i=.62,metal:s=0,bump:r=.6,tile:o,fit:a,round:l,keep:c,...h}={}){let u=e?mn(e,t):null;return new fn({color:t===void 0?n:16777215,map:u,bumpMap:u,bumpScale:r,roughness:i,metalness:s,...h})}function ro(n,e,t){let{tex:i,tone:s,rough:r=.62,metal:o=0,bump:a=.6,tile:l,fit:c,round:h,keep:u,...d}=t;return!u&&!Object.keys(d).length&&Object.assign(n.userData,{finish:JSON.stringify([i,s,r,o,a]),color:s===void 0?e:16777215}),n.castShadow=n.receiveShadow=!0,n}function q(n,e,t,i,s,r=0,o=0,a=0,l={}){let c=Math.min(e,t,i),h=l.round??(c>.09?Math.min(c*.16,.06):0),u=h>.006?new Yc(e,t,i,1,h):new cn(e,t,i);l.tex&&!l.fit&&km(u,e,t,i,l.tile||4);let d=ro(new Qe(u,Zn(s,l)),s,l);return d.position.set(r,o,a),n.add(d),d}function tt(n,e,t,i,s,r,o,a=24,l={}){let c=ro(new Qe(new ds(e,e,t,a),Zn(i,l)),i,l);return c.rotation.x=Math.PI/2,c.position.set(s,r,o),n.add(c),c}function Qc(n,e,t,i,s,r,o,a={}){let l=ro(new Qe(new Nn(e,t,6,28),Zn(i,a)),i,a);return l.position.set(s,r,o),n.add(l),l}function Cn(n,e,t,i,s,r=!1){let o=new Qe(e,new bn({color:2106923}));return o.position.set(t,i,s),o.name="lamp",o.userData.dots=r,n.add(o),o}var Ki=(n,e,t)=>new cn(n,e,t),et={round:0},ad={};function P1(n){if(ad[n])return ad[n];let[e,t,i,s,r]=JSON.parse(n),o=Zn(16777215,{tex:e??void 0,tone:t??void 0,rough:i,metal:s,bump:r});return o.color.set(16777215),o.vertexColors=!0,o.userData.shared=!0,ad[n]=o}function Ma(n){n.updateMatrixWorld(!0);let e=n.matrixWorld.clone().invert(),t=new Map,i=[],s=o=>{for(let a of o.children)a.name==="rotor"?Ma(a):a.userData.go===void 0&&a.name!=="keep"&&(a.isMesh&&a.userData.finish&&(t.has(a.userData.finish)||t.set(a.userData.finish,[]),t.get(a.userData.finish).push(a),i.push(a)),s(a))};s(n);let r=new Ge;for(let[o,a]of t){let l=a.map(h=>{let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();u.applyMatrix4(e.clone().multiply(h.matrixWorld)),r.set(h.userData.color);let d=u.attributes.position.count,p=new Float32Array(d*3);for(let f=0;f<d;f++)r.toArray(p,f*3);return u.setAttribute("color",new Tn(p,3)),u}),c=new Qe(Fm(l),P1(o));c.castShadow=a.some(h=>h.castShadow),c.receiveShadow=!0,n.add(c);for(let h of l)h.dispose()}for(let o of i)o.removeFromParent(),o.geometry.dispose(),o.material.dispose();return n.name==="rotor"&&n.traverse(o=>{o.castShadow=!1}),n}var ld=new Map;function Jc(n,e){if(!ld.has(n)){let t=new rt;e(t),Ma(t),t.traverse(i=>{i.isMesh&&(i.geometry.userData.shared=!0,i.material.userData.shared=!0)}),ld.set(n,t)}return ld.get(n).clone()}var Yn={metal:.85,rough:.36,tex:"metal",tile:1.6,bump:.15},_t={metal:.6,rough:.42},Vt={metal:.9,rough:.28},nn={rough:.45},Ci={metal:.9,rough:.34};function ws(n,e,t,i,s,{color:r=5858155,frame:o=2303787,blades:a=7,joined:l=!1,leds:c=0,square:h=!0,deep:u=.26}={}){let d=new rt;d.position.set(t,i,s);let p=e*1.075;if(h){for(let _ of[-1,1])q(d,p*2,p*.09,u,o,0,_*p*.955,0,{...nn,round:0}),q(d,p*.09,p*2,u,o,_*p*.955,0,0,{...nn,round:0});for(let _ of[0,1,2,3]){let x=q(d,p*.5,p*.16,u*.9,o,Math.cos(_*1.571+.785)*p*1.13,Math.sin(_*1.571+.785)*p*1.13,0,et);x.rotation.z=_*1.571+2.356}}Qc(d,e*.985,e*.05,o,0,0,u*.36,nn),Qc(d,e*.985,e*.05,o,0,0,-u*.36,nn);for(let _ of[.5,2.6,4.7]){let x=q(d,e,.05,.03,o,Math.cos(_)*e*.5,Math.sin(_)*e*.5,-u*.4,et);x.rotation.z=_}c&&(Cn(d,new Nn(e*.93,e*.045,6,48),0,0,u*.42),c>30&&Cn(d,new Nn(e*.3,e*.03,6,32),0,0,u*.4));let f=new rt;f.name="rotor";for(let _=0;_<a;_++){let x=new cn(e*.66,e*(a>7?.32:.44),.02,3,1,1),m=x.attributes.position;for(let E=0;E<m.count;E++)m.setY(E,m.getY(E)-(m.getX(E)/e)**2*e*.3*Math.sign(m.getX(E)));x.computeVertexNormals(),x.translate(e*.56,0,0),x.applyMatrix4(new wt().makeRotationX(.55));let v=ro(new Qe(x,Zn(r,{rough:.5})),r,{rough:.5});v.rotation.z=_*Math.PI*2/a,f.add(v)}return l&&Qc(f,e*.88,e*.035,r,0,0,0,{rough:.5}),tt(f,e*.28,u*.55,r,0,0,.02,20,{rough:.5}),tt(f,e*.17,.01,14278627,0,0,u*.3+.022,16,{rough:.8}),d.add(f),n.add(d),d}var Fn={psu:{at:[-1.6,-2.1,0],size:[1.78,.96,1.67],screws:[[-.8,.39,.86],[.8,-.39,.86]]},board:{at:[-1.085,.265,di],size:[2.71,3.39,.06],screws:[[.475,1.625,.07],[1.285,1.625,.07],[-1.245,-.125,.07],[1.285,-.125,.07]]},cpu:{at:[-1.03,1,di+.09],size:[.5,.5,.1],screws:[]},cooler:{at:[-1.03,1,di+.15],size:[1.1,1.3,1],mid:[0,0,.5],screws:[[-.52,-.5,.06],[.52,.5,.06]]},ram1:{at:[-.29,1.01,di+.09],size:[.1,1.5,.46],mid:[0,0,.23],screws:[]},ram2:{at:[-.07,1.01,di+.09],size:[.1,1.5,.46],mid:[0,0,.23],screws:[]},ssd:{at:[-1.41,.14,di+.08],size:[.92,.27,.09],screws:[[.55,0,.04]]},gpu:{at:[-2.47,-.06,di+.13],size:[3,.55,1.45],mid:[1.5,-.22,.72],screws:[[.05,.15,.95]]},fan1:{at:[2.32,1.62,.05],size:[.28,1.33,1.33],screws:[[0,.6,.73]]},fan2:{at:[2.32,.2,.05],size:[.28,1.33,1.33],screws:[[0,-.6,.73]]},fan3:{at:[-1,2.44,.05],size:[1.33,.28,1.33],screws:[[.6,0,.73]]},sleeves:{at:[-.6,-2.05,.5],size:[.16,.5,.46],screws:[]},hub:{at:[1.35,-1.45,-1.02],size:[.75,.42,.16],screws:[]},strip1:{at:[0,2.5,.97],size:[4.5,.18,.18],screws:[]},strip2:{at:[2.44,-.05,.97],size:[.18,4.5,.18],screws:[]},strip3:{at:[.75,-2.5,.97],size:[3.4,.18,.18],screws:[]},panel:{at:[0,0,1.16],size:[5.1,5.3,.06],screws:[[2.42,2.4,.07],[2.42,-2.4,.07]]}},Xm=[[-1,1.9,.35],[.95,-.75,-.75],[-1.6,-1.5,.55],[1.2,1.4,-.85],[-.5,.12,.35],[1.5,-2.45,.35]],th={240:3.08,280:3.5,360:4.41};function nh(n,e){return e==="top"?{x:n===360?0:-.35,y:2.42,z:.06,turn:0}:{x:2.34,y:(n===360?.05:.85)*(e==="low"?-1:1),z:.06,turn:-Math.PI/2}}function qm(n,e){let t=nh(n,e),i=th[n],s=n===280?1.55:1.33;return{x:t.x-(t.turn?.15:0),y:t.y-(t.turn?0:.15),z:t.z,size:t.turn?[.6,i,s]:[i,.6,s]}}function hd(n,e){let t=nh(n,e),i=th[n]/2-.14;return[.28,-.28].map(s=>t.turn?new D(t.x-.18,t.y-i,s+.06):new D(t.x+i,t.y-.18,s+.06))}function Ym(n,e){let{at:t,screws:i}=Fn[n],s=ge[e?.id],r=i.map(o=>o.map((a,l)=>a+t[l]));if(n==="cooler"&&s?.rad){let o=nh(s.rad,e.at),a=th[s.rad]/2-.32;for(let l of[-1,1])r.push(o.turn?[o.x,o.y+l*a,.8]:[o.x+l*a,o.y,.8]);if(s.loop)for(let l of[ba.blockIn,ba.blockOut,ba.tank])r.push([l.x,l.y,l.z+.16])}return r}var Oe=(n,e,t)=>new D(n,e,t);function I1(n,e,t){let{at:i}=Fn.board,s=new rt;s.position.set(-i[0],-i[1],-i[2]),n.add(s);let r=e.short?244:304.8,o=di+.03,a=(f,_,x,m,v,E,y,S=0)=>{let[b,g]=Ri((f+x)/2,(_+m)/2);return q(s,pt(x-f),pt(m-_),pt(v),E,b,g,o+pt(S+v/2),y)},l=(f,_,x,m,v,E)=>{let[y,S]=Ri(f,_);return tt(s,pt(x),pt(m),v,y,S,o+pt(m/2),14,E)};{let[f,_]=Ri(122,r/2);q(s,pt(244),pt(r),.05,16777215,f,_,di,{tex:"board",tone:t,fit:!0,rough:.5,metal:.08,bump:.7,round:0})}let c={moss:{slot:2843332,slot2:1842978,choke:13148211},slate:{slot:1382685,choke:7041656},slatepro:{slot:3815991,choke:7041656,sink:5066314},flint:{slot:1382685,choke:7041656,sink:5989226},basalt:{slot:15330542,choke:12107716,sink:13225939},basaltpro:{slot:1382685,choke:3817542,sink:1776930},veil:{slot:15330542,choke:12107716,sink:15132903},anvil:{slot:1382685,choke:9067056,sink:2367517}}[t],h=["basalt","veil"].includes(t)?{rough:.5,metal:.35}:_t;for(let[f,_,x]of[[8,34,11976645],[40,66,11976645],[72,96,11976645],[104,126,11976645],[132,152,11976645]])a(-4,f,24,_,26,x,Yn);for(let[f,_]of[[44,11740702],[52,2053576],[60,1382685]])a(-5,f,25,f+5,20,_,et,6);a(96,50,157,123,4,11450559,Vt),a(103,60,150,113,5,t==="basalt"||t==="veil"?15790575:1777442,nn),a(108,66,145,107,5.6,11112270,{metal:.8,rough:.45}),a(159,56,161,118,6,14015970,Vt);for(let f=0;f<9;f++)a(80,46+f*8.6,87,53+f*8.6,7,c.choke,{rough:.55,metal:t==="moss"?.6:.2}),l(92,49.5+f*8.6,3,8,13620954,Vt);for(let f=0;f<7;f++)a(92+f*9.4,37,100+f*9.4,44,7,c.choke,{rough:.55,metal:t==="moss"?.6:.2});for(let f=0;f<4;f++){let _=184+f*10,x=f%2?c.slot:c.slot2||c.slot;a(_-3.4,13,_+3.4,158,7,x,nn),a(_-.8,20,_+.8,151,7.4,724238,et);for(let m of[12,154])a(_-3.2,m,_+3.2,m+6,12,t==="moss"?15328472:12963024,nn);if(["basaltpro","anvil","slatepro"].includes(t))for(let m of[-3.6,3.3])a(_+m,16,_+m+.4,155,7.6,13226454,Vt)}a(232,45,243,96,13,t==="moss"?15328472:c.slot,nn);for(let f=0;f<12;f++)for(let _ of[234.6,239])a(_,47+f*4.1,_+2.6,49.6+f*4.1,13.2,329223,et);for(let f of t==="moss"?[56]:[42,62])a(f,3,f+18,13,13,t==="moss"?15328472:c.slot,nn);let u=[[182,89]];if(e.short?u.push([222,25]):u.push([243,89],[284,25]),u.forEach(([f,_],x)=>{!x&&!["moss","slate"].includes(t)&&a(41,f-5,43+_,f+5,9,13226454,Vt),a(42,f-3.7,42+_,f+3.7,11,c.slot,nn),a(44,f-.8,40+_,f+.8,11.3,329223,et),a(42+_,f-3,48+_,f+3,9,c.slot,nn)}),l(53,208,10,5,14278627,Vt),!e.short)for(let f=0;f<4;f++)l(20+f*5.4,285-f%2*5,2.6,9,t==="moss"?1777442:13212206,nn);for(let f=0;f<9;f++){let _=40+f*21;a(_,r-9,_+14,r-4,8,f%4===3?2843332:1382685,et);for(let x=0;x<5;x++)a(_+1.2+x*2.6,r-7.4,_+2+x*2.6,r-6.6,11,14268506,et)}for(let f=0;f<3;f++)a(228,185+f*16,243,197+f*16,9,f?1382685:c.slot,nn);for(let f=0;f<e.argb+e.rgb;f++)a(168+f*9,3,174+f*9,8,7,f<e.argb?15790575:1382685,et);let d=(f,_,x,m,v,E,y,S=h)=>{a(f,_,x,m,v,E,S);let b=m-_>x-f;for(let g=1;g<y;g++){let w=g/y;b?a(f-.2,_+(m-_)*w-.9,x+.2,_+(m-_)*w+.9,v+.4,724238,et):a(f+(x-f)*w-.9,_-.2,f+(x-f)*w+.9,m+.2,v+.4,724238,et)}},p=(f,_,x,m,v,E,y=h)=>a(f,_,x,m,v,E,y);if(t==="moss"&&d(188,196,216,224,14,10134699,6,Yn),t==="slate"&&(d(50,46,74,130,22,4870487,9),d(186,192,220,226,10,2896182,5)),t==="slatepro"){d(46,40,77,136,28,c.sink,7),d(76,3,156,33,28,c.sink,7),a(47,14,78,42,27,10849635,{rough:.7}),p(180,170,226,244,9,c.sink),a(184,176,222,190,10,10849635,{rough:.7}),a(28,150,150,172,8,3815991,_t);for(let[f,_]of[[50,20],[150,8],[184,238],[222,238],[32,154],[146,154]]){let x=l(f,_,2.6,_>100?11:30,13219983,Vt);x.geometry.dispose(),x.geometry=new ds(pt(2.8),pt(2.8),pt(_>100?11:30),6)}}if(t==="flint"){a(-3,2,46,154,30,2369580,_t),d(48,18,76,142,26,c.sink,5),d(78,3,156,32,26,c.sink,4),p(182,170,226,244,8,c.sink),a(186,230,210,233,8.6,2602924,et),a(26,150,152,172,8,c.sink,_t);{let f=a(8,60,34,63,31,2602924,et);f.rotation.z=.8}}if(t==="basalt"){a(-3,2,46,154,30,14672869,h),d(48,16,77,144,26,c.sink,3),d(78,2,158,33,26,c.sink,3),p(180,168,226,250,8,c.sink),a(24,149,162,173,8,c.sink,h),a(24,194,172,216,7,c.sink,h),a(4,20,14,138,31,16777215,{tex:"wood",tone:13215612,tile:1.5,rough:.7}),a(180,232,226,244,9,16777215,{tex:"wood",tone:13215612,tile:1.5,rough:.7});{let[f,_]=Ri(30,30);Cn(s,Ki(pt(2),pt(40),.02),f,_-.2,o+pt(31))}}if(t==="basaltpro"){let f={metal:.75,rough:.16};a(-3,1,46,156,34,1316378,f),d(47,12,78,146,32,2764341,9),d(77,1,159,35,32,2764341,7),a(20,148,168,174,10,1316378,f),a(20,193,172,234,9,1316378,f),a(20,252,172,276,8,1316378,f),a(172,166,226,292,10,1316378,f);for(let[m,v]of[[70,.12],[90,.12]]){let[E]=Ri(62,0),[,y]=Ri(0,m),S=tt(s,pt(3),pt(60),12089928,E,y,o+pt(33),12,Ci);S.rotation.set(0,0,0),S.scale.y=v*8}let[_,x]=Ri(199,210);for(let m of[-.5,0,.5]){let v=Cn(s,Ki(.02,.42,.012),_+Math.sin(m)*.24,x+Math.cos(m)*.24,o+pt(10.6));v.rotation.z=-m}Cn(s,new ds(.05,.05,.012,20).rotateX(Math.PI/2),_,x,o+pt(10.6));{let[m,v]=Ri(20,80);Cn(s,Ki(.025,1.1,.012),m,v,o+pt(34.6))}a(226,104,240,114,7,329223,nn);for(let m of[229,234])a(m,105.6,m+3,112.4,7.4,14168618,et)}if(t==="veil"){a(-3,0,95,48,26,c.sink,h),a(-3,48,77,146,26,c.sink,h),a(95,0,160,35,26,c.sink,h),a(14,126,178,176,9,c.sink,h),a(14,189,226,236,9,c.sink,h),a(14,250,226,291,9,c.sink,h),a(178,163,226,190,9,c.sink,h);for(let f of[40,110])a(f,212,f+46,213,9.4,12173507,et)}if(t==="anvil"){d(46,14,78,146,36,c.sink,14),d(78,1,158,35,36,c.sink,10),p(182,176,226,236,10,c.sink),a(24,149,152,173,9,c.sink,_t);for(let f of[40,52]){let[_,x]=Ri(120,f-30);tt(s,pt(3.2),pt(84),12089928,_,x,o+pt(37),12,Ci).rotation.set(0,0,Math.PI/2)}a(206,2,230,11,8,329223,nn);for(let f=0;f<4;f++)a(208+f*5.4,3.6,211+f*5.4,9.4,8.4,14837820,et);for(let f=0;f<4;f++)l(226,112+f*11,3.6,7,[11740702,10134699,10134699,13212206][f],nn);{let[f,_]=Ri(204,206);Cn(s,new Nn(.17,.015,6,32),f,_,o+pt(10.6))}}}function Bm(n,e,{white:t=!1,leds:i=0,color:s,at:r}){let o=nh(e,r),a=Fn.cooler.at,l=th[e],c=e===280?1.55:1.33,h=t?15527661:1909029,u=new rt;u.position.set(o.x-a[0],o.y-a[1],o.z-a[2]),u.rotation.z=o.turn,n.add(u),q(u,l-.42,.26,c-.1,16777215,0,0,0,{tex:"fins",tone:0,tile:.7,rough:.6,metal:.4,round:0});for(let p of[-1,1])q(u,.21,.3,c,h,p*(l/2-.105),0,0,_t),q(u,l,.3,.05,h,0,0,p*(c/2-.025),{..._t,round:0});let d=e===280?2:e/120;for(let p=0;p<d;p++){let f=ws(u,c*.465,(p-(d-1)/2)*c*1.005,-.29,0,{color:s??(t?14673126:3818057),frame:t?15922420:1909029,leds:i,blades:9});f.rotation.x=Math.PI/2}}var zm=(n,e,t)=>{let i=Fn.cooler.at;return tt(n,.1,.14,t,e.x-i[0],e.y-i[1],e.z-i[2],16,Vt)},Gm=(n,e,t,i,s,r,o,a=.05,l={metal:.85,rough:.4})=>{for(let c=i;c<=s;c+=a)q(n,e,t,.012,o,r,0,c,{...l,round:0})},cd=(n,e,t,i,s=12089928,r=Ci)=>{for(let o of e)for(let a of t)tt(n,.036,i,s,o,a,i/2,10,r)},Kc=(n,e,t,i,s)=>{let r=ws(n,i,e,0,t,s);return r.rotation.y=Math.PI/2,r},L1={round(n,e){tt(n,.2,e*.7,12089928,0,0,e*.35,24,Ci);for(let t=0;t<40;t++){let i=t*.157,s=q(n,.34,.012,e*.62,13818333,Math.cos(i)*.36,Math.sin(i)*.36,e*.36,{..._t,round:0});s.rotation.z=i+.35}ws(n,.44,0,0,e*.86,{square:!1,color:2303787,deep:.18});for(let t of[.785,2.356,3.927,5.498]){let i=q(n,.32,.09,.06,1777443,Math.cos(t)*.6,Math.sin(t)*.6,.16,nn);i.rotation.z=t,tt(n,.06,.22,15330542,Math.cos(t)*.72,Math.sin(t)*.72,.12,12,nn)}},flat(n,e){q(n,.48,.48,.1,12089928,0,0,.05,Ci);for(let t of[-.2,0,.2])q(n,1.1,.07,.07,12089928,0,t,.15,Ci);for(let t=-.55;t<=.55;t+=.05)q(n,.012,1.02,e*.42,13818333,t,0,.2+e*.21,{..._t,round:0});ws(n,.48,0,0,e-.1,{color:3818057,deep:.18})},flower(n,e){tt(n,.24,.12,12089928,0,0,.06,24,Ci);for(let t=0;t<44;t++){let i=t*Math.PI*2/44;q(n,.42,.012,e*.78,t%2?15043240:15906504,Math.cos(i)*.4,Math.sin(i)*.4,e*.5,{metal:.6,rough:.35,round:0}).rotation.set(0,0,i)}Qc(n,.44,.025,14278627,0,0,e*.92,Vt),ws(n,.36,0,0,e*.72,{square:!1,color:15527661,frame:14278627,deep:.16})},tower(n,e,t){let i=t.pair,s=i?15330540:13818333;q(n,.5,.5,.11,13226454,0,0,.055,Vt),cd(n,[-.2,.02],[-.42,-.15,.15,.42],e-.02,i?15330540:12089928,i?_t:Ci),Gm(n,.6,1.36,.5,e-.07,-.1,s),q(n,.62,1.38,.03,i?16053748:2303787,-.1,0,e-.045,_t);let r={color:i?10334372:5858155,frame:i?15922420:2303787,joined:i};Kc(n,.34,(e+.5)/2,.61,r),i&&Kc(n,-.55,(e+.5)/2,.61,r)},dual(n,e,t){let[i,s,r]=t.leds?[3159611,1316634,3818057]:t.level>4?[13818333,3104670,4161476]:[2896182,1777443,4870487];q(n,.52,.52,.11,13226454,0,0,.055,Vt),cd(n,[-.88,-.62,-.06,.12],[-.5,-.18,.18,.5],e-.02,13226454,Vt),q(n,1.1,.06,.05,13226454,-.38,.18,.14,Vt),q(n,1.1,.06,.05,13226454,-.38,-.18,.14,Vt);for(let o of[-.75,.03])Gm(n,.48,1.44,.5,e-.07,o,i,.05,{metal:.8,rough:.42}),q(n,.5,1.46,.035,s,o,0,e-.045,_t);if(Kc(n,-.36,(e+.5)/2,.62,{color:r}),Kc(n,.42,(e+.5)/2,.62,{color:r}),t.leds)for(let o of[-.75,.03])Cn(n,Ki(.03,1.1,.014),o,0,e-.02)},arch(n,e){q(n,.5,.5,.11,13226454,0,0,.055,Vt);for(let t=0;t<6;t++){let i=-.45+t*.18,s=new $i([Oe(.2,i*.5,.12),Oe(-.45,i*.8,.14),Oe(-.8,i,.4),Oe(-.78,i,e-.55),Oe(-.4,i,e-.33),Oe(.5,i,e-.33)]),r=ro(new Qe(new fs(s,24,.036,8),Zn(2896182,_t)),2896182,_t);n.add(r)}for(let t=-.62;t<=.55;t+=.05)q(n,.012,1.5,.3,3817542,t,0,e-.4,{..._t,round:0});ws(n,.62,-.03,0,e-.13,{color:4870487})},fanless(n,e){q(n,.56,.56,.12,2896182,0,0,.06,_t),cd(n,[-.4,-.1,.2],[-.4,.4],e,1909029,_t);for(let t=0;t<9;t++)q(n,1.36,1.62,.035,2303787,-.12,0,.42+t*((e-.46)/8),{metal:.5,rough:.55,round:.012})},aio(n,e,t,i){let s=t.white?15790833:1909029,r=Fn.cooler.at,o=new rt;o.name="body",n.add(o),tt(o,.46,.2,2896182,0,0,.1,24,_t),tt(o,.44,e-.2,s,0,0,.2+(e-.2)/2,6,{rough:.35,metal:.3}),tt(o,.33,.03,t.white?14278627:790032,0,0,e+.01,6,{rough:.1,metal:.7}),Cn(o,new Nn(.375,.022,6,6),0,0,e+.012),Bm(n,t.rad,{white:t.white,at:i}),hd(t.rad,i).forEach((l,c)=>{zm(n,l,s);let h=Oe(.42,.13-c*.26,.3),u=Oe(l.x-r[0],l.y-r[1],l.z-r[2]),d=i==="top"?[Oe(.95,.12-c*.3,.75),Oe(u.x-.1+c*.12,.55,1)]:[Oe(.95,-.1-c*.28,.85),Oe((u.x+.9)/2,(u.y-.6)/2-c*.12,1.25)],p=ro(new Qe(new fs(new $i([h,...d,u]),40,.062,10),Zn(t.white?14935781:1382427,{rough:.9})),t.white?14935781:1382427,{rough:.9});n.add(p)})},loop(n,e,t,i){let s=Fn.cooler.at,r=new rt;r.name="body",n.add(r),q(r,.78,.78,.12,2303787,0,0,.06,_t),q(r,.72,.72,.06,14278627,0,0,.15,Vt),q(r,.3,.42,.03,12089928,0,0,.19,Ci),q(r,.74,.74,.2,15398650,0,0,.29,{transparent:!0,opacity:.22,rough:.05}).castShadow=!1,Cn(r,Ki(.7,.02,.02),0,-.36,.2),Bm(n,t.rad,{at:i});let o=new rt;o.position.set(eh.x-s[0],eh.y-s[1],eh.z-s[2]),n.add(o),q(o,.86,.5,.86,2303787,0,-.85,0,_t);{let a=tt(o,.38,.06,14278627,0,-.57,0,28,Vt);a.rotation.x=0;let l=tt(o,.36,.12,2303787,0,.62,0,28,_t);l.rotation.x=0}{let a=tt(o,.32,1.12,15398650,0,.02,0,28,{transparent:!0,opacity:.2,rough:.05});a.rotation.x=0,a.castShadow=!1}{let a=Cn(o,new Nn(.34,.018,6,32),0,-.53,0);a.rotation.x=Math.PI/2}for(let a of[...hd(t.rad,i),ba.pump])zm(n,a,13226454)}},eh={x:1.05,y:-1.72,z:.15},ba={blockIn:Oe(-1.2,1,-.35),blockOut:Oe(-.86,1,-.35),pump:Oe(.75,-2.55,.62),tank:Oe(1.05,-1,.15)};function D1(n,e){let t=pt(e.length),i=pt(e.high),s=pt(e.thick),r=e.shell??2369580,o=e.color,a=!!e.shell,l={rough:.42,metal:.25};for(let u=0;u<Math.max(2,Math.round(s/.225));u++)q(n,.04,.2,i+.12,12831696,0,.02-u*.225,i/2-.02,Yn);q(n,t-.05,.02,i-.14,1316891,t/2,0,i/2-.02,et),q(n,.95,.02,.12,13215050,1,0,-.04,{...Vt,round:0});let c=(u,d,p,f=i+.012)=>Cn(n,Ki(u,.05,.016),d,p,f),h=(u,d,p)=>{let f=ws(n,u,d,-s+.02,i/2,{square:!1,deep:.16,color:3818057,frame:r,...p});f.rotation.x=Math.PI/2};if(e.shape==="single"){q(n,t*.86,s*.62,i*.86,r,t*.48,-s*.52,i*.5,l),q(n,t*.3,.06,.012,o,t*.5,-s*.5,i*.935,et);for(let u=0;u<12;u++)q(n,.02,s*.3,i*.84,11450559,.25+u*(t*.062),-s*.16,i*.5,{..._t,round:0});h(Math.min(.5,i*.38),t*.48)}if(e.shape==="dual"||e.shape==="triple"){let u=e.shape==="dual"?2:3;q(n,t,.03,i,a?14672868:3817542,t/2,.045,i/2,Yn);for(let d=.2;d<t-.06;d+=.05)q(n,.012,s*.45,i*.95,11976645,d,-s*.28,i/2,{..._t,round:0});q(n,t-.04,s*.5,i,r,t/2,-s*.68,i/2,l),q(n,t*.62,s*.2,.05,r,t*.42,-s*.32,i-.02,l),q(n,t*.5,.05,.02,o,t*.42,-s*.62,i+.005,et);for(let d=0;d<7;d++)q(n,.05,.034,i*.5,724238,t-.62+d*.075,.05,i/2,et);for(let d=0;d<u;d++)h(Math.min(.55,t/u*.46),t*(d+.5)/u,a?{color:9413526}:{});e.leds&&c(t*.3,t*.3,-s*.3)}if(e.shape==="blower"){q(n,t,s,i,1909029,t/2,-s/2+.03,i/2,l),q(n,t,.03,i,3817542,t/2,.045,i/2,Yn);for(let u=0;u<6;u++)q(n,.02,s*.7,.02,o,.4+u*.12,-s*.45,i+.004,et);q(n,t*.38,s*.32,.02,12831696,t*.56,-s*.45,i+.005,Yn),h(.38,t-.55)}if(e.shape==="slim"){q(n,t,.05,i,5989226,t/2,.03,i/2,Yn);for(let u of[.06,i-.06])q(n,t,s,.1,11450559,t/2,-s/2+.03,u,Yn);for(let u of[.1,t/2,t-.06])q(n,.1,s,i,11450559,u,-s/2+.03,i/2,Yn);for(let u=.2;u<t-.1;u+=.045)q(n,.01,s*.72,i*.84,2896182,u,-s*.45,i/2,{..._t,round:0});for(let u of[.27,.74])h(.55,t*u);c(t*.26,t*.5,-s*.4)}if(e.shape==="flagship"){q(n,t,.05,i,2896182,t/2,.055,i/2,_t),q(n,t*.3,.054,i*.5,o,t*.62,.058,i*.5,{rough:.5});for(let u=.2;u<t-.05;u+=.05)q(n,.012,s*.55,i*.97,10134699,u,-s*.32,i/2,{..._t,round:0});for(let u of[-.2,-.34])tt(n,.04,t*.7,12089928,t*.55,u,i+0,10,Ci).rotation.set(0,0,Math.PI/2);q(n,t,s*.42,i+.04,1909029,t/2,-s*.78,i/2,l);for(let u of[.2,.75]){let d=q(n,.5,s*.32,.05,o,t*u,-s*.66,i+.02,l);d.rotation.z=.3}for(let u=0;u<3;u++)h(.55,t*(u+.5)/3);c(t*.82,t*.5,.02,i+.02),c(t*.5,t*.36,-s*.72,i+.045),q(n,.09,1.5-s,.09,3817542,t-.35,-s-(1.5-s)/2,i-.2,_t),q(n,.3,.05,.3,3817542,t-.35,-s,i-.2,_t)}e.shape==="water"&&(q(n,t,.04,i,2303787,t/2,.045,i/2,_t),q(n,t-.1,.1,i-.1,14278627,t/2,-.08,i/2,Vt),q(n,t-.14,.16,i-.14,15398650,t/2,-.21,i/2,{transparent:!0,opacity:.24,rough:.05}).castShadow=!1,q(n,.75,.3,.22,2303787,t*.52,-.12,i+.02,_t)),e.watts>75&&q(n,.42,.14,.14,987668,t*.62+(e.water?.5:0),-.09,i-.02,nn)}var Hm=[14201132,11740702,1777443,14250027,1777443,14201132],Vm={psu(n,e){let t={bare:10134699,black:2303787,white:15330540,best:1777443}[e.grade],i=e.grade==="bare"?Yn:{rough:.55,metal:.4};q(n,1.78,.96,1.67,t,0,0,0,{...i,round:.03}),q(n,1.1,.52,.01,e.grade==="bare"?16052712:e.grade==="white"?9413526:3817542,-.05,0,.838,et),q(n,.62,.1,.01,e.grade==="best"?13212206:16054007,-.24,.12,.845,et);for(let s=0;s<3;s++)q(n,.5-s*.1,.035,.01,e.grade==="bare"?5727339:11976645,-.3,-.02-s*.08,.845,et);for(let[s,r]of[[-.8,-.4],[.8,.4]])tt(n,.05,.02,13226454,s,r,.84,6,Vt);if(e.grade==="best"||e.grade==="white")for(let s=0;s<3;s++)for(let r=0;r<3;r++)q(n,.02,.2,.38,724238,.89,.28-s*.28,.5-r*.48,et);else(e.grade==="bare"?Hm:Hm.map(()=>1382427)).forEach((s,r)=>{tt(n,.028,.34,s,1.04,-.05+r%3*.06,.2+Math.floor(r/3)*.07,8).rotation.set(0,0,Math.PI/2)})},board:I1,cpu(n,e){q(n,.5,.5,.04,3107401,0,0,0,et),q(n,.42,.42,.06,14278626,0,0,.035,{...Yn,round:.03});for(let t of[-1,1])q(n,.12,.05,.06,14278626,t*.17,0,.034,Yn);q(n,.2,.05,.003,e.socket==="V2"?3104670:12079919,0,.09,.067,et);for(let t=0;t<3;t++)q(n,.24-t*.05,.016,.003,8029580,-.02,.02-t*.045,.067,et)},cooler(n,e,t,i){let s=new rt;n.add(s),L1[e.shape](s,pt(e.height)-(e.rad?0:.06),e,i||"top")},ram(n,e){let t=pt(e.tall);if(q(n,.02,1.48,Math.min(t,.34),e.bare?e.color:1382427,0,0,Math.min(t,.34)/2,et),q(n,.024,1.4,.03,13215050,0,0,.015,{...Vt,round:0}),e.bare){for(let s=0;s<8;s++)for(let r of[-1,1])q(n,.02,.13,.17,987668,r*.018,-.62+s*.177,.19,et);return}let i=e.leds?t-.1:t;q(n,.08,1.46,i-.06,e.color,0,0,.06+(i-.06)/2,{metal:.5,rough:.38,round:.012});for(let s of[-1,1])q(n,.086,.3,.1,e.tones[0]==="white"?13226454:5989226,0,s*.45,i*.55,{..._t,round:0});if(e.leds){let s=Cn(n,Ki(1.4,.07,.1),0,0,t-.05);s.rotation.z=Math.PI/2}else if(e.tall<40)for(let s=0;s<5;s++)q(n,.082,.18,.03,e.color,0,-.56+s*.28,t+.01,{metal:.5,rough:.38,round:0})},ssd(n,e){if(q(n,.89,.245,.02,1316891,0,0,0,et),q(n,.04,.22,.024,13215050,-.43,0,0,{...Vt,round:0}),e.sink){q(n,.85,.27,.05,3817542,0,0,.035,_t);for(let t=0;t<5;t++)q(n,.83,.022,.05,5858155,0,-.1+t*.05,.075,{..._t,round:0});return}for(let t of[-.25,.04])q(n,.22,.19,.02,987925,t,0,.02,et);q(n,.5,.16,.004,e.gb>=1e3?3108784:15328472,-.1,0,.032,et)},gpu:D1,fan(n,e,t,i){let s=ws(n,.62,0,0,0,{color:e.color,frame:e.frame,blades:e.blades,joined:e.ring,leds:e.leds});i==="fan3"?s.rotation.x=Math.PI/2:i&&(s.rotation.y=-Math.PI/2)},strip(n,e,t,i){let s=new rt;n.add(s),i==="strip2"&&(s.rotation.z=Math.PI/2);let r=Math.min(pt(e.length),i==="strip3"?3.3:4.5);if(q(s,r,.05,.12,e.id==="dots"?15328472:1382427,0,0,-.03,et),e.leds>12)Cn(s,Ki(r-.05,.075,.05),0,0,.05);else for(let o=0;o<e.leds;o++)Cn(s,Ki(.07,.07,.03),-r/2+r*(o+.5)/e.leds,0,.045,!0);q(s,.14,.09,.1,1382427,-r/2-.05,0,0,et)},hub(n){q(n,.75,.42,.14,1909029,0,0,0,_t);for(let e=0;e<6;e++)q(n,.08,.09,.03,15790575,-.27+e*.108,.1,.075,et);q(n,.4,.04,.01,8384720,-.1,-.09,.072,et)},sleeve(n,e){q(n,.04,.12,.44,14278627,0,0,0,et);for(let t=0;t<7;t++)for(let i of[-.03,.03])tt(n,.026,.16,e.color,0,i,-.18+t*.06,8,{rough:.9}).rotation.set(0,0,Math.PI/2)}},Zm=n=>({rough:.45,metal:n.look>1?.3:.05});function Wm(n,e,t){let i=e.color,s=Zm(e),r=e.look===1?Yn:{rough:.6,metal:.4},o=e.look===1?10134699:new Ge(i).multiplyScalar(.62).getHex();q(n,5.1,5.3,.06,o,0,0,-1.12,r);for(let[l,c]of[[.62,1.2],[.62,-.9]])q(n,.3,.75,.02,724238,l,c,-1.085,{rough:1,round:.01});for(let l of[-1,1])q(n,5.16,.1,2.3,i,0,l*2.67,0,s);q(n,.08,5.3,2.26,o,-2.55,0,0,r);for(let l=0;l<6;l++)q(n,.02,.06,.9,724238,-2.5,-.5-l*.16,.1,et);for(let l=0;l<9;l++)q(n,.02,.05,.9,724238,-2.5,1.9-l*.14,.35,et);for(let l=0;l<12;l++)q(n,.1,.02,1.1,724238,-2+l*.32,2.71,0,et);let a=(l,c,h,u,d,p,f,_=2.6)=>q(n,l,c,h,u,_,d,p,f);if(a(.1,5.3,2.3,e.front==="wood"?2367775:i,0,0,s),e.front==="office"){a(.06,.62,1.9,13221798,2.1,0,s,2.66),a(.02,.05,1.5,5722175,2.1,0,et,2.7),a(.06,.62,1.9,13221798,1.4,0,s,2.66);for(let l=0;l<7;l++)a(.03,.08,1.3,5722175,-.7-l*.18,0,et,2.66)}if(e.front==="panel"){a(.08,5,1.5,i,0,.1,s,2.69);for(let l of[-.85,1])for(let c=0;c<16;c++)a(.03,.16,.16,724238,-2.2+c*.29,l,et,2.655)}if(e.front==="mesh"){a(.05,5,2,new Ge(i).multiplyScalar(.55).getHex(),0,0,{rough:.7},2.66);for(let l=-2.35;l<=2.4;l+=.19)for(let c=-.85;c<=.9;c+=.19)a(.02,.11,.11,724238,l,c,et,2.685)}if(e.front==="padded")for(let l of[-1.7,0,1.7])a(.14,1.62,2.1,new Ge(i).multiplyScalar(.8).getHex(),l,0,{rough:1,round:.07},2.68);if(e.front==="wood"){a(.1,3.7,2.2,16777215,.7,0,{tex:"wood",tone:9067064,tile:3,rough:.5},2.68),a(.04,.05,2.2,13212206,-1.2,0,Vt,2.68);for(let l=0;l<6;l++)a(.03,.06,1.8,724238,-1.45-l*.18,0,et,2.66)}if(e.front==="smoked"){q(n,.05,5,2.1,2765112,2.69,0,0,{transparent:!0,opacity:.82,rough:.06,metal:.4});for(let l of[-1.1,1.1])a(.12,5.2,.08,i,0,l,s,2.68)}for(let l of[-2,2])q(n,.6,.16,1.9,1843493,l,-2.79,0,{rough:.9});tt(n,.09,.05,16054007,2.2,2.73,.6,18).rotation.x=0,t&&q(n,5.1,5.3,.06,i,0,0,1.13,s)}function N1(n,e){q(n,4.72,4.95,.04,12575722,0,0,0,{transparent:!0,opacity:.1,rough:.05,depthWrite:!1}).castShadow=!1;let t=new Qe(new ti(4.72,4.95),new fn({color:0,roughness:.04,metalness:0,envMapIntensity:1.1,transparent:!0,blending:nr,depthWrite:!1}));t.position.z=.025,n.add(t);let i=Zm(e);for(let s of[2.56,-2.56])q(n,5.1,.18,.08,e.color,0,s,0,i);for(let s of[2.45,-2.45])q(n,.2,5.3,.08,e.color,s,0,0,i)}function Ts(n,e,t){let i=ge[e];return n==="case"?Jc(`case ${e}`,s=>Wm(s,i)):n==="shelf"?Jc(`shelf ${e}`,s=>Wm(s,i,!0)):n==="panel"?Jc(`panel ${e}`,s=>N1(s,i)):Jc(`${e} ${t||""} ${i.type==="fan"||i.type==="strip"?n:""}`,s=>i.type==="cooler"?Vm.cooler(s,i,e,t):Vm[i.type](s,{...i,id:e},e,n))}function Jm(n,e){n.add(e==="panel"?Ts("panel","crate"):ge[e].type==="case"?Ts("shelf",e):Ts(null,e,ge[e].rad?"top":void 0))}var ud=n=>{let e=ge[n.parts.gpu?.id],[t,i,s]=Fn.gpu.at;return e?Oe(t+pt(e.length)*.62+(e.water?.5:0),i-.09,s+pt(e.high)):Oe(0,0,0)},U1=n=>ge[n.parts.cooler?.id];function Km(n,e){let t=ud(n),i=n.tidy;return e==="main"?i?[Oe(.62,1.2,-1.05),Oe(.52,1.2,-.75),Oe(.2,1.18,-.72)]:[Oe(-.55,-2,.3),Oe(.95,-1.5,.45),Oe(.95,.5,-.1),Oe(.2,1.18,-.72)]:e==="cpu"?i?[Oe(-1.75,2.4,-1.05),Oe(-1.77,2.15,-.75),Oe(-1.78,1.9,-.72)]:[Oe(-.9,-1.6,.3),Oe(-2.2,-1.2,-.3),Oe(-2.38,1.4,-.35),Oe(-1.78,1.9,-.7)]:e==="gpu"?i?[Oe(.62,-.9,-1.05),Oe(t.x+.35,-1.05,.2),Oe(t.x+.05,-.65,t.z+.35),t]:[Oe(-.55,-2.1,.55),Oe(t.x+.6,-1.7,1),Oe(t.x+.35,-.6,t.z+.5),t]:[n.parts.cooler?.at?Oe(-.7,1.35,-.45):Oe(-.6,1.5,0),Oe(-.55,1.75,-.4),Oe(-.66,1.86,-.72)]}var $m=(n,e,t,i)=>Oe(n.x+e,n.y+t,n.z+i);function jc(n,e=.2){let t=new Ho,i=n[0];for(let s=1;s<n.length;s++){if(s===n.length-1){t.add(new Js(i,n[s]));break}let r=n[s].clone().sub(n[s-1]).normalize(),o=n[s+1].clone().sub(n[s]).normalize(),a=Math.min(e,n[s].distanceTo(n[s-1])*.45,n[s].distanceTo(n[s+1])*.45),l=n[s].clone().addScaledVector(r,-a),c=n[s].clone().addScaledVector(o,a);t.add(new Js(i,l)),t.add(new Ks(l,n[s],c)),i=c}return t}function jm(n,e){let{blockIn:t,blockOut:i,pump:s,tank:r}=ba,[o,a]=hd(U1(n).rad,n.parts.cooler.at),c=ge[n.parts.gpu?.id]?.water&&[$m(ud(n),-.85,0,.14),$m(ud(n),-.45,0,.14)],h=.92,u=n.parts.cooler.at!=="top",d=p=>u?[p,Oe(p.x,p.y,h),Oe(1.75,p.y,h),Oe(1.75,o.y,h),Oe(1.75,o.y,o.z),o]:[p,Oe(p.x,p.y,h),Oe(o.x,p.y,h),Oe(o.x,o.y-.4,o.z),o];return jc(e==="tube1"?[s,Oe(s.x,s.y,h),Oe(-1.95,s.y,h),Oe(-1.95,1,h),Oe(t.x,1,h),t]:e==="tube2"?c?[i,Oe(i.x,1,h+.1),Oe(c[0].x,1,h+.1),Oe(c[0].x,c[0].y,h+.1),c[0]]:d(i):e==="tube4"?d(c[1]):u?[a,Oe(1.5,a.y,a.z),Oe(1.5,r.y+.35,r.z),Oe(r.x,r.y+.35,r.z),r]:[a,Oe(a.x,r.y+.35,a.z),Oe(r.x,r.y+.35,r.z),r])}var Pi=eh,Qm={clear:12902376,cyan:428212,red:11539476,violet:5183408,white:15330538,pink:14641816,murky:5592607};var Sa=16762941,e0={screw:0,cable:0,dust:0,paste:1,fill:1,drain:1,tie:1,slot:2,part:3},Es=n=>n.traverse(e=>{e.geometry?.userData.shared||e.geometry?.dispose(),e.material?.userData.shared||e.material?.dispose()}),dd=(n,e)=>n&&e&&n.kind===e.kind&&n.slot===e.slot&&n.i===e.i;function fd(n,{still:e=!1,lit:t=!1}={}){let i=new rt;n.add(i);let s=[],r=[],o=[],a={},l=[];function c(y,S,b,g,w,I,R){let U=new Qe(new cn(w,I,R));U.position.set(S,b,g),U.visible=!1,U.userData.target=y,i.add(U),s.push(U)}let h=new Si(16777215,0,5,1.6);h.position.set(.9,.7,.5),t&&n.add(h);function u(y,S=[],b="",g=null){if(Es(i),i.clear(),s=[],r=[],o=[],a={},l=[],h.intensity=0,!y)return;let w=($,me,V)=>S.find(ae=>ae.kind===$&&ae.slot===me&&(V===void 0||ae.i===V)),I=($,me)=>{$.material.userData.shared&&($.material=$.material.clone(),$.material.userData={}),$.material.emissive.set(Sa),$.userData.strong=dd(me,g),r.push($)},R=($,me)=>$.traverse(V=>{V.material?.emissive&&I(V,me)}),U=($,me)=>(Fn[$]&&me.position.set(...Fn[$].at),me.userData.slot=$,a[$]=me,i.add(me),me),k=($,me,V,ae,oe,xe,ce)=>{let _e=q(i,me,V,ae,Sa,oe,xe,ce,{transparent:!0,opacity:.35,depthWrite:!1});_e.castShadow=!1,I(_e,$),c($,oe,xe,ce,Math.max(me,.4),Math.max(V,.4),ae+.1)},P=($,me,V)=>Ym($,V).forEach(([ae,oe,xe],ce)=>{let _e=me[ce],ze=$==="cooler"&&ce>=4,Ae=new rt;if(Ae.position.set(ae,oe,xe+(_e?0:ze?.07:.13)),ze){tt(Ae,.13,.17,13226454,0,0,0,12,{metal:.9,rough:.25});for(let X=0;X<6;X++){let fe=q(Ae,.02,.28,.1,5858155,0,0,0,{round:0});fe.rotation.z=X*Math.PI/6}}else{tt(Ae,.09,.06,14673384,0,0,0,14,{metal:.9,rough:.25});let X=q(Ae,.12,.026,.02,2106923,0,0,.03);X.rotation.z=_e?.7:0,tt(Ae,.035,.16,11450559,0,0,-.08,8,{metal:.9,rough:.3})}Ae.userData.screw=`${$}${ce}`,i.add(Ae);let Ce=w("screw",$,ce);if(Ce){let X=new Qe(new Nn(.19,.03,8,28),new fn({color:2759680,toneMapped:!1}));X.userData.bright=3.2,X.position.z=.06,Ae.add(X),I(X,Ce),c(Ce,ae,oe,xe+.1,.42,.42,.42)}ze&&!_e&&y.coolant.level&&B(ae,oe-.1,xe)}),B=($,me,V)=>{for(let oe=0;oe<4;oe++){let xe=tt(i,.035+oe*.006,.05,H(),$+oe%2*.02,me-oe*.2-oe*oe*.03,V,10,{rough:.1});xe.rotation.x=0}let ae=tt(i,.34,.015,H(),$,-2.6,.5,20,{rough:.08});ae.rotation.x=0,ae.scale.x=1.5},H=()=>Qm[y.coolant.murky?"murky":y.coolant.color];for(let $ of["case",...Object.keys(Fn)]){let me=y.parts[$],V=ge[me?.id],ae=Fn[$]||{at:[0,0,0],size:[5.1,5.3,2.26]},{at:oe,size:xe,mid:ce=[0,0,0]}=ae;if($==="panel"?y.panel.on:me){let _e=U($,$==="panel"?Ts("panel",y.parts.case.id):Ts($,me.id,me.at));$==="panel"?P("panel",y.panel.screws):$!=="case"&&P($,me.screws,me);let ze=w("part",$);if(ze)if(R(_e,ze),V?.rad&&V.type==="cooler")c(ze,oe[0],oe[1],oe[2]+.35,1,1,.8);else{let Ae=new Dn().setFromObject(_e),Ce=Ae.getCenter(new D).sub(i.position),X=Ae.getSize(new D);c(ze,Ce.x,Ce.y,Ce.z,Math.max(X.x,.3),Math.max(X.y,.3),X.z)}}for(let _e of S){if(_e.kind!=="slot"||_e.slot!==$)continue;if($==="cooler"&&/radiator (at the top|at the front)$/.exec(_e.label)){let Ae=qm(_e.rad,["top","front"][_e.i]);k(_e,...Ae.size,Ae.x,Ae.y,Ae.z)}else k(_e,...xe,oe[0]+ce[0],oe[1]+ce[1],oe[2]+ce[2])}}let[Q,W,F]=Fn.cpu.at;y.paste&&!y.parts.cooler&&tt(i,.13,.03,14014678,Q,W,F+.08,12,{rough:.4});let z=w("paste","cpu");z&&(I(q(i,.42,.42,.04,Sa,Q,W,F+.09),z),c(z,Q,W,F+.15,.8,.8,.4));let Z=ge[y.parts.sleeves?.id],he=ge[y.parts.psu?.id]?.grade==="bare";for(let $ of gi(y)){let me=w("cable",$);if(!y.cables[$]&&!me)continue;let V=Bn[$].tube,ae=V?jm(y,$):new $i(Km(y,$)),oe=(_e,ze,Ae={},Ce=0,X=0)=>{let fe=new Qe(new fs(ae,V?90:40,_e,10),Zn(ze,Ae));return fe.position.set(Ce,X,-Ce),fe.castShadow=fe.receiveShadow=!Ae.transparent,i.add(fe),fe};if(me)oe(.06,Sa,{transparent:!0,opacity:.25});else if(V)y.coolant.level&&oe(["white","pink"].includes(y.coolant.color)?.085:.066,H(),{rough:.15,emissive:H(),emissiveIntensity:.08}),oe(.09,15398650,{transparent:!0,opacity:.22,rough:.04,depthWrite:!1});else if($==="fan")oe(.025,1777700,{rough:.8});else if(Z)for(let _e=0;_e<6;_e++){let ze=oe(.024,Z.color,{rough:.9},_e%3*.05-.05,Math.floor(_e/3)*.052-.026);Z.lit&&(ze.material.dispose(),ze.material=new bn,ze.name="lamp",ze.userData.slot="sleeves")}else he?[14201132,11740702,1777443,14250027].forEach((_e,ze)=>oe(.026,_e,{rough:.7},ze%2*.05-.025,Math.floor(ze/2)*.05-.025)):oe(.065,1382427,{rough:.8});let xe=ae.getPointAt(1);if(V&&!me)continue;let ce=q(i,$==="main"?.14:.2,$==="main"?.55:.14,.18,Z?Z.color:he?15328472:1382427,xe.x,xe.y,xe.z);me&&(I(ce,me),c(me,xe.x,xe.y,xe.z+.1,.6,.6,.6))}for(let $ of S){let me=(V,ae,oe,xe,ce,_e,ze=.6)=>{I(q(i,xe,ce,_e,Sa,V,ae,oe),$),c($,V,ae,oe,Math.max(xe,ze),Math.max(ce,ze),Math.max(_e,ze))};if($.kind==="cable"&&$.slot.startsWith("led-")){let V=$.slot.slice(4),[ae,oe,xe]=Fn[V].at;V==="strip2"?me(ae-.14,oe-2.2,xe,.2,.2,.2):V.startsWith("strip")?me(ae-(V==="strip3"?1.6:2.15),oe+(V==="strip3"?.14:-.14),xe,.2,.2,.2):me(ae-.2,oe+(V==="fan3"?-.2:0),xe+.6,.18,.18,.18)}$.kind==="tie"&&me(.95,-.55,.25,.3,.1,.3,.8),$.kind==="fill"&&me(Pi.x,Pi.y+.72,Pi.z,.3,.1,.3,.9),$.kind==="drain"&&me(Pi.x,Pi.y-.75,Pi.z+.5,.2,.2,.12,.9)}if(y.tidy)for(let $ of[.6])q(i,.2,.06,.2,724238,.54,$+.6,-.8,{round:.02});if(ge[y.parts.cooler?.id]?.loop&&y.coolant.level){let $=1.06*y.coolant.level/Ni,me=tt(i,.29,$,H(),Pi.x,Pi.y-.5+$/2,Pi.z,24,{rough:.1,emissive:H(),emissiveIntensity:.07,transparent:y.coolant.color==="clear",opacity:.6});me.rotation.x=0}y.dust.forEach(($,me)=>{if(!$||!y.parts.case)return;let[V,ae,oe]=Xm[me],xe=new rt;xe.position.set(V,ae,oe);let ce=w("dust",null,me);for(let[_e,ze,Ae]of[[0,0,.17],[.18,.05,.12],[-.16,.04,.13],[.04,.14,.1]]){let Ce=new Qe(new Vo(Ae,1),Zn(10129796,{rough:1,flatShading:!0}));Ce.scale.y=.75,Ce.castShadow=!0,Ce.position.set(_e,ze,0),xe.add(Ce),ce&&(I(Ce,ce),Ce.userData.dim=.35)}i.add(xe),ce&&c(ce,V,ae,oe,.75,.6,.6)}),y.parts.board&&["cpu","dram","vga","boot"].forEach(($,me)=>{let V=b===$||b==="all",ae=["ok","heat","trip","leak"].includes(b)||["cpu","dram","vga","boot"].indexOf(b)>me,oe=V?16730942:ae?4444540:3752778;q(i,.09,.09,.06,oe,.19,.42-me*.14,di+.1,V||ae?{emissive:oe,emissiveIntensity:1.6}:{})});for(let $ of S)console.assert(s.some(me=>dd(me.userData.target,$)),`Nothing to click for: ${$.label}`);y.on&&i.traverse($=>{$.name==="rotor"&&o.push($)}),p(y)}let d=["rainbow","comet","starry"];function p(y){let{lit:S,over:b}=mi(y),{color:g,effect:w,fault:I}=y.glow,R=y.on&&g!=="Off",U=P=>{for(;P&&P.userData.slot===void 0;)P=P.parent;return P?.userData.slot},k=0;i.traverse(P=>{if(P.name!=="lamp")return;let B=U(P);if(P.material=P.material.userData.shared?P.material.clone():P.material,P.material.userData={},!R||!S.includes(B)){P.material.color.set(1053461);return}let H=ge[y.parts[B].id],Q=I==="odd"&&B==="strip2"?"odd":I==="half"&&B.startsWith("strip")?"half":w;H.plug===12&&d.includes(Q)&&(Q=Q==="rainbow"?"cycle":"static"),P.userData.dots&&Q==="rainbow"&&(Q="dots");let W={rainbow:"rainbow",comet:"comet",starry:"stars",half:"half"}[Q];W&&(P.material.map=mn(W)),l.push({m:P.material,mode:Q,nth:k++,weak:b&&B===S.filter(F=>y.cables[Kn(F)]).at(-1)})}),f.set(es[g]),_=y.on?m(y):0,l.length&&(h.color.copy(f),h.intensity=2.8)}let f=new Ge,_=0,x=new Ge,m=y=>Math.min(1,Math.max(0,(y.heat-40)/45)),v=y=>Math.min(4,Math.max(1.5,1.2/(.2126*y.r+.7152*y.g+.0722*y.b+.001)));function E(y){if(!l.length)return;let S=e?0:y/1e3;mn("rainbow").offset.x=-S/5,mn("half").offset.x=0,mn("comet").offset.x=-S/1.5,mn("stars").offset.x=Math.floor(S*1.2)*.13;for(let{m:b,mode:g,nth:w,weak:I}of l){let R=1;g==="rainbow"||g==="half"?x.set(16777215):g==="cycle"?x.setHSL(S/12%1,1,.55):g==="odd"?x.setHSL((S/2.3+.4)%1,1,.55):g==="dots"?x.setHSL((S/5+w/10)%1,1,.55):g==="heat"?x.setHSL(.36*(1-_),1,.5):(x.copy(f),g==="breathing"&&(R=e?1:.2+.8*(.5-.5*Math.cos(S*Math.PI/2)))),I&&(R*=e?.3:.15+.25*Math.abs(Math.sin(S*9)*Math.sin(S*2.3))),b.color.copy(x).multiplyScalar(v(x)*R),w===0&&(h.color.copy(g==="rainbow"?x.setHSL(S/5%1,.8,.6):x),h.intensity=2.8*R)}}return{group:i,set:u,shine:E,part:y=>a[y],screw:y=>i.children.find(S=>S.userData.screw===`${y.slot}${y.i}`),spot:y=>s.find(S=>dd(S.userData.target,y)),pick:y=>y.intersectObjects(s,!1).sort((S,b)=>e0[S.object.userData.target.kind]-e0[b.object.userData.target.kind]||S.distance-b.distance)[0]?.object.userData.target,pulse(y){for(let S of r)S.material.emissiveIntensity=S.userData.strong?.6:y*(S.userData.dim??S.userData.bright??1)},spin(y){for(let S of o)S.rotation.z+=y}}}var sn=-6.2,wa={tex:"wood",tone:12158546,tile:5,rough:.6},As={tex:"wood",tone:7031347,tile:5,rough:.7},O1={tex:"plaster",tile:7,rough:.95,bump:.8,round:0},oo={rough:.55},pd=[[5,791588,3359846,0,.12],[6.5,6969976,16751206,.5,.35],[8,15976864,16765088,3,.75],[10,11130606,16773336,5,1],[14.5,9685996,16774370,5,1],[16.5,14274478,16766874,4.2,.92],[18,15764044,16748362,2.4,.7],[19,9063010,16738874,.5,.35],[20.5,1055280,3359846,0,.12],[24,659488,3359846,0,.1]];function t0(n){let e=new rt;n.add(e);let t={y0:-1.6,y1:6.2,z0:1.8,z1:10.2};q(e,36,.2,21,16777215,0,9.5,5,{tex:"plaster",tone:14999248,tile:8,rough:1,round:0});let i=new rt;n.add(i);function s({paint:X,floor:fe,lamps:$e}){Es(i),i.clear();let ke=(ot,Rt,Nt,O,zt,ut)=>q(i,ot,Rt,Nt,16777215,O,zt,ut,{...O1,tone:on[X].tone}),{tex:lt,tile:nt,rough:Lt}=on[fe];q(i,36,.2,21,16777215,0,sn-.1,5,{tex:lt,tile:nt,rough:Lt,bump:fe==="boards"?1.4:.5,round:0}),ke(36,16,.3,0,1.6,-5.15),ke(.3,16,21,17.15,1.6,5),ke(36,16,.3,0,1.6,15.15),ke(.3,t.y0-sn+.2,21,-17.15,(t.y0+sn)/2,5),ke(.3,9.6-t.y1,21,-17.15,(9.6+t.y1)/2,5),ke(.3,t.y1-t.y0,t.z0+5.5,-17.15,(t.y0+t.y1)/2,(t.z0-5.5)/2),ke(.3,t.y1-t.y0,15.5-t.z1,-17.15,(t.y0+t.y1)/2,(t.z1+15.5)/2),r=[];let gt=(ot,Rt,Nt)=>{let O=new Qe(ot,new fn({color:16777215,emissive:on[$e].tone}));O.position.set(Rt,Nt,5),i.add(O),r.push(O)};for(let ot of[-9.5,9.5])if($e==="panels"){q(i,7,.22,2.2,2764852,ot,8.5,5,{metal:.6,rough:.4}),gt(new cn(6.7,.06,1.9),ot,8.37);for(let Rt of[-3,3])tt(i,.02,1,2106923,ot+Rt,9,5,6).rotation.x=0}else if(tt(i,.03,1.4,2106923,ot,8.8,5,8).rotation.x=0,$e==="globes")tt(i,.3,.3,12159546,ot,8.15,5,20,{metal:.9,rough:.3}).rotation.x=0,gt(new Hr(.75,28,18),ot,7.4);else{let Rt=new Qe(new zo(1.3,.9,32,1,!0),Zn(3103317,{rough:.4,metal:.3,side:Xn}));Rt.position.set(ot,7.9,5),i.add(Rt),gt(new Hr(.3,18,12),ot,7.6)}Ma(i),o=on[$e].bright;for(let ot of a)ot.color.set(on[$e].tone)}let r=[],o=1,a=[],l=(t.y0+t.y1)/2,c=(t.z0+t.z1)/2;for(let X of[t.y0,t.y1])q(e,.55,.32,t.z1-t.z0+.6,15854816,-17,X,c,oo);for(let X of[t.z0,c,t.z1])q(e,X===c?.2:.5,t.y1-t.y0,X===c?.18:.32,15854816,-17,l,X,oo);q(e,.18,.16,t.z1-t.z0,15854816,-17,l+1,c,oo),q(e,1.1,.14,t.z1-t.z0+1,15854816,-16.5,t.y0-.1,c,oo),tt(e,.42,.7,11884604,-16.4,t.y0+.32,3.1,20,{rough:.9}).rotation.x=0;for(let X=0;X<16;X++){let fe=X*2.4;q(e,.12,1+X%4*.22,.03,X%3?5012803:7051855,-16.4+Math.cos(fe)*.32,t.y0+1.1,3.1+Math.sin(fe)*.32,{rough:.8}).rotation.set(Math.sin(fe)*.55,fe,-Math.cos(fe)*.55)}let h=(X,fe,$e,ke,lt,nt,Lt)=>{let gt=new Qe(new ti(X,fe),$e);return gt.position.set(ke,lt,nt),gt.rotation.y=Lt,e.add(gt),gt},u=h(80,50,new bn({toneMapped:!1}),-40,6,c,Math.PI/2),d=h(70,22,new bn({map:mn("town"),transparent:!0,toneMapped:!1}),-36,4,c,Math.PI/2),p=h(70,22,new bn({map:mn("townlights"),transparent:!0,opacity:0,toneMapped:!1}),-35.8,4,c,Math.PI/2),f=h(30,26,new bn({map:mn("rain").clone(),transparent:!0,toneMapped:!1,depthWrite:!1}),-21,3,c,Math.PI/2);f.material.map.repeat.set(3,1.4),f.visible=!1;for(let[X,fe,$e,ke]of[[36,.12,0,-4.94],[36,.12,0,14.94],[.12,21,16.94,5],[.12,21,-16.94,5]])q(e,X,.6,fe,15722971,$e,sn+.3,ke,oo);let _=(X,fe,$e,ke,lt=0,nt=e)=>{let Lt=new Qe(new ti(X,fe),new bn({map:mn("shadow"),transparent:!0,depthWrite:!1,opacity:.75}));Lt.rotation.set(-Math.PI/2,0,lt),Lt.position.set($e,sn+.02,ke),nt.add(Lt)};_(13,8,0,.2),_(9,6,-11,-.5,.45),_(9,5,11,-2.4,-.35);let x=(X,fe,$e,ke,lt=0)=>{let nt=new rt;return nt.position.set(fe,$e,ke),nt.rotation.y=lt,nt.userData.go=X,e.add(nt),nt},m=x("bench",0,0,0);q(m,9.6,.35,4.8,16777215,0,-2.53,.2,wa),q(m,7,.06,3.6,16777215,0,-2.33,.3,{tex:"rubber",tone:2841202,tile:2,rough:.9,round:.02});for(let X of[-4.3,4.3])for(let fe of[-1.7,2.1])q(m,.45,3.5,.45,16777215,X,-4.45,fe,As);q(m,8.4,.25,.2,16777215,0,-5.2,-1.7,As);for(let X of[-4.3,4.3])q(m,.2,.25,3.6,16777215,X,-5.2,.2,As);tt(m,.28,.6,14837820,-4.1,-2.05,-1.1,22,{rough:.3}).rotation.x=0,q(m,1.3,.12,.8,9148319,4,-2.28,1.7,{metal:.7,rough:.4});for(let X=0;X<9;X++)tt(m,.05,.06,15265264,3.6+X%4*.25,-2.19,1.5+X%3*.2,8,{metal:.9,rough:.3}).rotation.x=.3*X;q(e,7,3.4,.14,16777215,0,5.2,-4.9,{tex:"wood",tone:11041100,tile:5});for(let X=-3.2;X<=3.2;X+=.4)for(let fe=3.8;fe<=6.7;fe+=.4){let $e=tt(e,.035,.02,3811352,X,fe,-4.825,6);$e.castShadow=!1}[[-2.6,14837820],[-1.9,16762941],[-1.2,4168664],[-.5,5012803]].forEach(([X,fe])=>{q(e,.26,.95,.26,fe,X,5.7,-4.65,{rough:.4}),tt(e,.05,1.2,13620954,X,4.7,-4.65,10,{metal:.9,rough:.3}).rotation.x=0});for(let X of[-1,1]){let fe=q(e,.16,1.7,.14,X<0?12724269:11018792,.55+X*.17,5.1,-4.68,{rough:.5});fe.rotation.z=X*.16}let v=new Qe(new Nn(.55,.09,10,30),Zn(2106923,{rough:.6}));v.position.set(1.9,5,-4.65),v.castShadow=!0,e.add(v);let E=x("computer",-11,0,-.5,.45);q(E,6.4,.3,3.4,16777215,0,-2.9,0,wa);for(let X of[-2.9,2.9])q(E,.35,3.2,3,16777215,X,-4.6,0,As);q(E,3.8,2.35,.2,1843493,0,-.9,-.6,{rough:.35});let y=new Qe(new ti(3.5,2.05),new fn({color:0,emissive:16777215,emissiveMap:mn("screen"),emissiveIntensity:.9,roughness:.25}));y.position.set(0,-.9,-.485),E.add(y),q(E,.4,.9,.3,1843493,0,-2.3,-.7,{rough:.4}),q(E,1.5,.08,.9,1843493,0,-2.71,-.7,{rough:.4}),q(E,2.6,.1,.8,14209990,0,-2.7,.8,{rough:.6});for(let X=0;X<4;X++)for(let fe=0;fe<13;fe++)q(E,.15,.05,.13,16052714,-1.14+fe*.19,-2.63,.53+X*.18,{rough:.5,round:.015});q(E,.36,.14,.55,16052714,1.8,-2.68,.8,{rough:.4,round:.06});let S=new rt;S.position.set(-6.9,sn,-2.6),S.rotation.y=-.6,e.add(S),q(S,2,.35,2,3493980,0,2.6,0,{rough:.95,round:.15}),q(S,1.8,2,.3,3493980,0,4,-.95,{rough:.95,round:.13}),tt(S,.12,2,9148319,0,1.5,0,14,{metal:.8,rough:.3}).rotation.x=0;for(let X=0;X<5;X++){let fe=q(S,1.2,.14,.2,2106923,Math.cos(X*1.257)*.6,.45,Math.sin(X*1.257)*.6);fe.rotation.y=-X*1.257}let b=x("shelf",11,0,-2.4,-.35);for(let X of[-5.6,-2.2,1.2])q(b,6.4,.25,2.6,16777215,0,X,0,wa);for(let X of[-3.2,3.2])for(let fe of[-1.15,1.15])q(b,.28,8.4,.28,16777215,X,-2,fe,As);q(b,6.4,.2,.1,16777215,0,2,-1.2,As);let g=x("door",16.95,sn,7.5);q(g,.24,11,5.6,15722971,0,5.5,0,oo),q(g,.34,10.4,4.6,16777215,0,5.2,0,{tex:"wood",tone:9060140,tile:6,rough:.5});for(let X of[2.1,4.1])q(g,.4,1.5,3.4,16777215,0,X,0,{tex:"wood",tone:7943460,tile:6,rough:.5});let w=q(g,.4,3,3,10470604,0,7.8,0,{rough:.25,emissive:10470604,emissiveIntensity:.4});tt(g,.18,.3,14263600,-.35,4.9,1.8,18,{metal:.9,rough:.25}).rotation.set(0,0,Math.PI/2),q(e,3.4,.08,4.6,4604474,14.6,sn+.04,7.5,{rough:1});let I=(X,fe,$e=3.4,ke=4.65)=>{q(e,$e+.24,ke+.24,.1,2106923,fe,3,14.94);let lt=h($e,ke,new fn({map:mn(X),roughness:.9}),fe,3,14.87,Math.PI);lt.receiveShadow=!0};I("poster1",-6.5),I("poster2",-1.4);for(let X=0;X<12;X++)q(e,.28,2.6,.5,15657178,4+X*.36,sn+1.7,14.6,{rough:.4,round:.1});for(let[X,fe,$e,ke]of[[-14.6,.9,13.2,1.8],[-14.4,2.45,13.3,1.3],[-12.4,.7,13.5,1.4]])q(e,ke*1.1,ke,ke,16777215,X,sn+fe,$e,{tex:"card",tile:2,rough:.95,round:.03}),q(e,.3,ke+.01,ke+.01,14203274,X,sn+fe,$e,{round:.03});let R=new rt;R.position.set(6.2,5.9,-4.9),e.add(R),tt(R,1.25,.24,2106923,0,0,0,48,{rough:.35});let U=new Qe(new Bo(1.1,48),new fn({map:mn("clock"),roughness:.6}));U.position.z=.125,R.add(U);let k=(X,fe,$e,ke)=>{let lt=new rt;return lt.name="keep",lt.position.z=ke,q(lt,fe,X,.02,$e,0,X/2-.1,0),R.add(lt),lt},P=k(.68,.09,2106923,.15),B=k(.98,.06,2106923,.18);tt(R,.07,.05,14837820,0,0,.2,14);let H=(X,fe,$e,ke,lt,nt=0,Lt=0,gt=.06)=>{let ot=new Qe(new ti(.8,.8),new fn({map:mn("note"),roughness:.9,side:Xn}));return ot.position.set($e,ke,lt),ot.rotation.set(nt,Lt,gt),ot.userData.go=`note:${X}`,ot.receiveShadow=!0,fe.add(ot),ot},Q=[H("toolwall",e,2.85,6.2,-4.8),H("window",e,-16.9,.5,11.2,0,Math.PI/2),H("poster",e,-8.55,1.3,14.85,0,Math.PI,-.1),H("door",e,16.96,sn+6.5,4.1,0,-Math.PI/2)];H("monitor",E,1.62,.1,-.47),H("desk",E,3.1,-4.3,.6,0,Math.PI/2,-.08),H("bench",m,-4.2,-2.33,1.4,-Math.PI/2,0,.3),H("shelf",b,-2.3,.72,1.32);let W=x("bench2",-1.2,0,12.8,Math.PI);q(W,6.4,.3,3.2,16777215,0,-2.6,0,wa);for(let X of[-2.9,2.9])for(let fe of[-1.3,1.3])q(W,.35,3.45,.35,16777215,X,-4.47,fe,As);q(W,5.6,.2,2.6,16777215,0,-5.1,0,As),q(W,4.6,.05,2.5,16777215,0,-2.43,0,{tex:"rubber",tone:5917242,tile:2,rough:.9,round:.02}),_(8.6,5,0,0,0,W);let F=x("window",-15.3,0,6);q(F,3,2.9,9.4,16777215,0,sn+1.45,0,{tex:"wood",tone:3093559,tile:5,rough:.6}),q(F,3.3,.16,9.7,16777215,0,sn+2.98,0,wa);for(let X of[-2.4,2.4])tt(F,1.45,.12,1843493,0,sn+3.1,X,40,{rough:.35,metal:.4}).rotation.x=0;_(5.4,11,.3,0,0,F),W.visible=F.visible=!1;for(let X of[m,E,b,g,W,F,e])Ma(X);let z=new Qs(16774886,8020552,.9);n.add(z);let Z=new tr(16777215,4);Z.castShadow=!0,Object.assign(Z.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:90}),Z.shadow.normalBias=.05,Z.shadow.bias=-4e-4,n.add(Z,Z.target),Z.target.position.set(-5,-3,5);let he=new qo(16769716,1,40,.72,.55,1.6);he.position.set(2.2,8,8.5),he.target.position.set(0,-.8,0),he.castShadow=!0,he.shadow.normalBias=.03,he.shadow.bias=-5e-4,Object.assign(he.shadow.camera,{near:2,far:24}),n.add(he,he.target);for(let X of[-9.5,9.5]){let fe=new Si(16769200,1,34,1.7);fe.position.set(X,6.4,5),n.add(fe),a.push(fe)}let $=new Si(7321318,5,11,1.6);$.position.set(-10,-.6,1.6),n.add($);let me=.4,V=9,ae=1,oe=1,xe=!1,ce=new Ge,_e=new Ge;function ze(){let X=Math.max(1,pd.findIndex(([ye])=>ye>=V)),[fe,$e,ke,lt,nt]=pd[X-1],[Lt,gt,ot,Rt,Nt]=pd[X],O=Math.min(1,Math.max(0,(V-fe)/(Lt-fe))),zt=(ye,Ut)=>ye+(Ut-ye)*O,ut=zt(nt,Nt)*(xe?.72:1);u.material.color.copy(ce.set($e)).lerp(_e.set(gt),O),xe&&u.material.color.lerp(_e.set(7898252).multiplyScalar(ut),.85),u.material.color.multiplyScalar(oe),f.material.color.setScalar((.25+ut*.75)*oe),d.material.color.setScalar((.25+ut*.75)*oe),p.material.opacity=Math.max(0,1-ut*2.2),Z.color.copy(ce.set(ke)).lerp(_e.set(ot),O),Z.intensity=zt(lt,Rt)*me*(xe?.06:1);let Mt=(V-13.5)/6;Z.position.copy(Z.target.position).add(new D(-34,Math.max(6,25-Math.abs(Mt)*17),-Mt*16)),z.intensity=(.12+ut*.75+ae*.3*o)*me,n.environmentIntensity=(.05+ut*.2+ae*.12)*me,he.intensity=175*ae*me,w.material.emissiveIntensity=.45*ut*me,y.material.emissiveIntensity=.36;for(let ye of a)ye.intensity=48*ae*o*me;for(let ye of r)ye.material.emissiveIntensity=.05+1.5*ae;$.intensity=(7+9*(1-ae))*me}let Ae="";function Ce(X){let fe=[X.paint,X.floor,X.lamps,...X.owned].join();return fe===Ae?!1:(Ae=fe,s(X),W.visible=X.owned.includes("bench2"),F.visible=X.owned.includes("window"),ze(),!0)}return Ce({paint:"teal",floor:"boards",lamps:"shades",owned:[]}),{bench:m,desk:E,shelf:b,door:g,bench2:W,plinth:F,dress:Ce,get targets(){return[E,m,b,g,...Q,...[W,F].filter(X=>X.visible)]},setRain(X){xe=f.visible=X,ze()},fall(X){xe&&(f.material.map.offset.y+=X)},setClock(X,fe=X){V=X,P.rotation.z=-(fe/12)*Math.PI*2,B.rotation.z=-fe*Math.PI*2,ze()},setOutside(X){oe=X,ze()},setLamps(X){ae=X,ze()},setShadows(X){for(let fe of[Z,he])fe.shadow.mapSize.set(X,X),fe.shadow.map?.dispose(),fe.shadow.map=null}}}var ih=13208931,F1=12079919,i0=50,n0=Math.tan(i0*Math.PI/360),Ii={x:1.12,y:-1.12,z:-3};function s0({box:n,disc:e,drawItem:t,still:i,reflections:s}){let r=new Hi;r.environment=s,r.environmentIntensity=.1;let o=new Kt(i0,1,.1,20);r.add(new Qs(16774109,9075304,.6));let a=new tr(16773332,.88);a.position.set(2,5,3),r.add(a);function l(S,b){let g=new rt;n(g,.46,.4,1.7,F1,0,0,1.3,{rough:.95,round:.14}),n(g,.52,.46,.14,15328472,0,0,.45,{rough:.9,round:.06}),n(g,.28,.22,.34,ih,0,0,.28,{round:.1}),n(g,.45,.2,.52,ih,0,0,-.06,{round:.085});let w=(I,R,U,k,P,B,H,Q=b)=>{let W=new rt;W.position.set(I,R,U),W.rotation.set(-Q,k,0),n(W,P,P*1.1,B+.04,ih,0,0,-B/2,{round:P*.45});let F=new rt;F.position.z=-B+.02,F.rotation.x=-Q,n(F,P*.92,P,H+.04,ih,0,0,-H/2,{round:P*.42}),n(F,P*.6,.02,H*.42,14725270,0,P*.48,-H*.72,{rough:.35,round:.008}),W.add(F),g.add(W)};return[.24,.28,.27,.21].forEach((I,R)=>w(S*(-.174+R*.116),.02,-.29,S*(.07-R*.05),.098,I,I*.8)),w(S*-.2,.02,.06,S*.75,.12,.24,.17,.08),g.rotation.set(.5,S*.2,S*.42),g}let c={driver(S){return e(S,.09,.55,16762941,0,-.16,-.4,8),e(S,.03,.85,14015970,0,-.16,-1.05,6),[0,-.16,-1.48]},can(S){let b=e(S,.17,.75,4168664,0,.1,-.5,12);b.rotation.x=0;let g=e(S,.11,.14,15328472,0,.53,-.5,10);return g.rotation.x=0,e(S,.02,.45,14837820,0,.55,-.8,6),[0,.55,-1.05]},plug(S){return n(S,.26,.2,.3,15328472,0,-.04,-.62),e(S,.05,.9,1777700,0,-.14,-.1,6),[0,-.04,-.8]},paste(S){return e(S,.08,.6,16053488,0,-.1,-.55,8),e(S,.03,.2,9148319,0,-.1,-.94,6),[0,-.1,-1.05]},bottle(S){let b=e(S,.17,.5,16054007,0,.05,-.55,14);b.rotation.x=0;let g=e(S,.05,.4,14837820,0,.42,-.72,8);return g.rotation.x=.7,[0,.6,-.95]},item(S,b){let g=new rt;t(g,b);let w=new Dn().setFromObject(g),I=w.getSize(new D),R=1.05/Math.max(I.x,I.y,I.z);g.scale.setScalar(R),g.position.copy(w.getCenter(new D).multiplyScalar(-R));let U=new rt;return U.position.set(-.1,.3,-.6),U.rotation.set(-.35,.3,0),U.add(g),S.add(U),[-.1,.3,-.6]}},h,u,d,p=new D,f=null,_=S=>{S&&(r.remove(S),S.traverse(b=>{b.geometry?.userData.shared||b.geometry?.dispose(),b.material?.userData.shared||b.material?.dispose()}))};function x(S,b){let g=`${S}:${b||""}`;if(g===f)return;f=g;let w=h?.position.clone();_(h),h=l(1,S==="none"?.28:S==="item"?.5:1.15),h.position.copy(w||new D(Ii.x,-2.4,Ii.z)),d=new rt,h.add(d),p=new D(...S==="none"?[0,0,-.75]:c[S](d,b)),r.add(h)}u=l(-1,.28),u.position.set(-Ii.x,-2.4,Ii.z),r.add(u),x("none");let m=null,v=0,E={x:0,y:0},y=new D;return{scene:r,camera:o,setTool:x,follow(S){E=S},reach(S,b){m=S,v=b},update(S,{walking:b,stride:g,turning:w,low:I}){let{aspect:R}=o,U=Math.min(I?1.3:Ii.x,R*.95),k=I?-1.42:Ii.y,P=i?0:b,B=1-Math.exp(-S*(m?18:9));if(m){let H=p.clone().applyEuler(h.rotation),Q=-(Ii.z+H.z);y.set(m.x*n0*R*Q-H.x,m.y*n0*Q-H.y,Ii.z),v-=S,v<=0&&(m=null)}else y.set(U+E.x*.12+Math.sin(g)*.04*P,k+E.y*.08+Math.abs(Math.sin(g))*.07*P,Ii.z+Math.sin(g)*.16*P);h.position.lerp(y,B),y.set(-U+E.x*.12+Math.sin(g)*.04*P,k+E.y*.08+Math.abs(Math.cos(g))*.07*P,Ii.z-Math.sin(g)*.16*P),u.position.lerp(y,1-Math.exp(-S*9));for(let H of d.children)w&&!i&&H.rotation.x>1&&(H.rotation.y+=S*14)}}}var Li=matchMedia("(prefers-reduced-motion: reduce)").matches;function r0(n,{onAct:e,onMiss:t,onHover:i,onGo:s,onLook:r,onPause:o,onFrame:a,onSound:l}){let c=new kc({canvas:n,antialias:!0,powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1,c.toneMapping=sr,c.toneMappingExposure=1.95,c.autoClear=!1;let h=new Hi,u=new Kt(62,1,.1,160),d=new Hc(u,n);Object.assign(d,{enablePan:!1,minDistance:4.5,maxDistance:13.5,minAzimuthAngle:-1.1,maxAzimuthAngle:1.1,minPolarAngle:.7,maxPolarAngle:1.9,enableDamping:!0});let p=new jr(c).fromScene(new Vc).texture;h.environment=p;let f=t0(h),_=2,x=new rt;f.shelf.add(x);let m=new rt;h.add(m);let v=new rt;f.bench2.add(v);let E=[-2.4,2.4].map((C,G)=>{let ee=fd(f.plinth,{still:Li});return ee.group.position.set(0,sn+5.36,C),ee.group.rotation.y=Math.PI/2-Math.sign(C)*.3,ee.group.scale.setScalar(.78),ee.group.userData.go=`show:${G}`,{v:ee,pc:null}}),y=fd(h,{still:Li,lit:!0}),S=y.group;S.userData.go="bench",S.position.y=.52;let b=[];function g(...C){y.set(...C),_=2}function w(C,G){let ee=y.part(C);!ee||Li||(G&&(S.remove(ee),ee.position.add(S.position),h.add(ee),ee.traverse(ue=>{ue.material?.userData.shared||ue.material?.emissive?.set(0)})),b.push({g:ee,out:G,from:ee.position.clone(),t:0}))}function I(C){let G=new rt;return C?G.add(Ts("shelf",C)):q(G,4.4,4.6,2.6,16777215,0,-.45,0,{tex:"card",tile:2,rough:.95,round:.05}),G}function R({pcs:C,boxes:G,spare:ee=null,shown:ue=[]}){_=2,Es(v),v.clear(),v.userData.go=ee?`job:${ee.id}`:void 0,ee&&(v.add(I(ee.box)),v.scale.setScalar(.72),v.position.y=-.66),E.forEach((se,Ie)=>{let le=ue[Ie]||null;se.pc!==le&&(se.pc=le,se.v.set(le&&{...le,on:!0}))}),Es(x),x.clear(),he=G>0,C.forEach(({id:se,box:Ie},le)=>{let Xe=I(Ie);Xe.userData.go=`job:${se}`,Xe.scale.setScalar(.5),Xe.position.set(le%2?1.6:-1.6,[-.64,-4.04,2.76][Math.floor(le/2)],0),x.add(Xe)}),Es(m),m.clear();for(let se=0;se<Math.min(G,6);se++){let Ie=5.9+se%2*1.5,le=sn+.6+Math.floor(se/2)*1.15;q(m,1.4,1.1,1.3,16777215,Ie,le,4,{tex:"card",tile:1.6,rough:.95,round:.03}),q(m,.25,1.12,1.32,14203274,Ie,le,4,{round:.03})}}let U=sn+8.3,k=9,P={x:0,z:11,yaw:0,pitch:-.16},B={bench:{x:0,z:7.4,yaw:0,pitch:-.26},desk:{x:-8.4,z:4.9,yaw:.45,pitch:-.22}},H=[[-4.8,4.8,-2.2,2.6],[-14.6,-7.6,-3.6,2.4],[7.6,14.6,-5,.2]],Q=[5.2,8.2,3.3,4.7],W=[-4.4,2,11.2,14.6],F=[-17,-13.6,1.1,10.9],z=1.1,Z=11,he=!1,$=new Set,me={x:0,y:0},V=0,ae=0,oe=(C,G)=>C<-15.8||C>15.6||G<-3.6||G>13.6||[...H,...he?[Q]:[],...f.bench2.visible?[W]:[],...f.plinth.visible?[F]:[]].some(([ee,ue,se,Ie])=>C>ee-z&&C<ue+z&&G>se-z&&G<Ie+z),xe=()=>new D(-Math.sin(P.yaw)*Math.cos(P.pitch),Math.sin(P.pitch),-Math.cos(P.yaw)*Math.cos(P.pitch)),ce=()=>new D(P.x,U+(Li?0:Math.abs(Math.sin(V))*.14*ae),P.z);function _e(C,G){P.yaw-=C,P.pitch=Math.max(-1.2,Math.min(1.1,P.pitch-G))}function ze(C){let G=(...kn)=>kn.some(Aa=>$.has(Aa))?1:0;_e((G("ArrowRight")-G("ArrowLeft"))*C*2,0);let ee=G("KeyW","ArrowUp")-G("KeyS","ArrowDown")-me.y,ue=G("KeyD")-G("KeyA")+me.x,se=Math.hypot(ee,ue);se>1&&(ee/=se,ue/=se);let Ie=(-Math.sin(P.yaw)*ee+Math.cos(P.yaw)*ue)*k*C,le=(-Math.cos(P.yaw)*ee-Math.sin(P.yaw)*ue)*k*C,{x:Xe,z:De}=P,Ee=oe(Xe,De);(Ee||!oe(Xe+Ie,De))&&(P.x+=Ie),(Ee||!oe(P.x,De+le))&&(P.z+=le);let it=Math.hypot(P.x-Xe,P.z-De)/(k*C||1);ae+=(Math.min(it,1)-ae)*Math.min(C*10,1);let Wt=Math.floor(V/Math.PI);V+=C*9*ae,Math.floor(V/Math.PI)!==Wt&&l("step")}let Ae={bench:[[1.9,1.9,11.2],[0,.42,0]],desk:[[-8.6,.2,5],[-11,-.9,-.8]],door:[[13.4,2.1,9.6],[-5,-.6,.6]],title:[[7.8,2,11.2],[-2.2,.7,0]]},Ce="room",X=null;function fe(C,G){if(Ce===C&&!G)return;Ce=C;let ee,ue;C==="room"?(V=0,ae=0,ee=ce(),ue=ee.clone().add(xe().multiplyScalar(8))):(Object.assign(P,B[C]||{x:12.6,z:7.5,yaw:1.15,pitch:-.1}),[ee,ue]=Ae[C].map(se=>new D(...se)),ee.sub(ue).multiplyScalar(Math.min(Math.max(1,1.05/u.aspect),1.8)).add(ue)),$.clear(),d.enabled=!1,r(null),Nt=null,X={p0:u.position.clone(),t0:d.target.clone(),f0:u.fov,p:ee,t:ue,f:C==="room"?u.aspect<.8?76:62:C==="door"||C==="title"?55:42,k:G||Li?1:0}}function $e(){let{clientWidth:C,clientHeight:G}=n.parentElement;c.setSize(C,G,!1),Se.setPixelRatio(c.getPixelRatio()),Se.setSize(C,G),u.aspect=C/G,ie.camera.aspect=C/G,ie.camera.updateProjectionMatrix(),fe(Ce,!0)}new ResizeObserver($e).observe(n.parentElement);let ke=new Zo;function lt(C,G){let ee=n.getBoundingClientRect();return{x:(C-ee.left)/ee.width*2-1,y:1-(G-ee.top)/ee.height*2}}let nt=C=>ke.setFromCamera(new ve(...Object.values(lt(C.clientX,C.clientY))),u),Lt=(C,G)=>{for(;C&&C.userData[G]===void 0;)C=C.parent;return C?.userData[G]};function gt(C){return nt(C),y.pick(ke)}function ot(C){return nt(C),Lt(ke.intersectObject(S,!0).find(G=>G.object.visible)?.object,"slot")}function Rt(C,G=Z){ke.setFromCamera(new ve(C.x,C.y),u);let ee=ke.intersectObjects([...f.targets,S],!0).find(ue=>ue.object.visible);return ee&&ee.distance<G?Lt(ee.object,"go"):null}let Nt=null;function O(){Ce==="room"&&!X&&Nt&&s(Nt)}let zt=()=>document.pointerLockElement===n;function ut(C){Promise.resolve(n.requestPointerLock?.()).catch(C||(()=>{}))}let Mt=!1;function ye(){zt()&&(Mt=!0,document.exitPointerLock())}document.addEventListener("pointerlockchange",()=>{zt()||(!Mt&&!We()&&o(),Mt=!1)});let Ut=1,We=()=>Ce!=="room"||document.querySelector("dialog[open]");addEventListener("keydown",C=>{We()||C.ctrlKey||C.metaKey||C.altKey||!/^(Key[WASD]|Arrow\w+)$/.test(C.code)||(C.preventDefault(),$.add(C.code))}),addEventListener("keyup",C=>$.delete(C.code)),addEventListener("blur",()=>$.clear());let Ze=["screw","fill"],A=null,M=null;function Y(C,G,ee){A={target:C,x:G,y:ee,k:0}}function pe(){A=null,i(null)}n.addEventListener("pointerdown",C=>{if(M={x:C.clientX,y:C.clientY,lastX:C.clientX,lastY:C.clientY},Ce==="room"&&!zt()&&n.setPointerCapture(C.pointerId),Ce!=="bench")return;let G=gt(C);Ze.includes(G?.kind)&&(d.enabled=!1,M=null,Y(G,C.clientX,C.clientY))}),addEventListener("pointerup",C=>{if(A&&pe(),X||(d.enabled=Ce==="bench"),!M||C.target!==n){M=null;return}let G=Math.hypot(C.clientX-M.x,C.clientY-M.y);if(M=null,G>7)return;if(Ce==="room"){if(C.pointerType==="touch"){let ue=lt(C.clientX,C.clientY),se=Rt(ue)||Rt(ue,1/0)&&"far";se&&s(se)}else zt()?O():ut(O);return}if(Ce!=="bench")return;let ee=gt(C);if(ee&&!Ze.includes(ee.kind))e(ee);else if(!ee){let ue=ot(C);ue&&t(ue)}}),addEventListener("pointercancel",()=>{M=null,A&&pe(),X||(d.enabled=Ce==="bench")}),n.addEventListener("pointermove",C=>{if(Ce==="room"){zt()?_e(C.movementX*.0024*Ut,C.movementY*.0024*Ut):M&&(_e((M.lastX-C.clientX)*.005,(M.lastY-C.clientY)*.005),M.lastX=C.clientX,M.lastY=C.clientY),n.style.cursor="";return}if(Ce!=="bench"||(ie.follow(lt(C.clientX,C.clientY)),A||C.buttons||C.pointerType==="touch"))return;let G=gt(C),ee=G?null:ot(C);n.style.cursor=G?"pointer":"grab",i(G||ee?{target:G,slot:ee,x:C.clientX,y:C.clientY}:null)}),n.addEventListener("pointerleave",()=>{A||i(null)});let ie=s0({box:q,disc:tt,still:Li,drawItem:Jm,reflections:p}),be=!1,Se=new Xc(c,new qt(1,1,{type:jt,samples:4})),ne=new _a(ie.scene,ie.camera);ne.clear=!1,ne.clearDepth=!0;let re=new so(new ve(256,256),.4,.5,1.05);for(let C of[new _a(h,u),ne,re,new qc])Se.addPass(C);let Me=0,Le=.6,L=performance.now();return c.setAnimationLoop(C=>{let G=Math.min((C-L)/1e3,.1);if(L=C,a(G),A){A.k+=G/Le,A.click=(A.click||0)+G,A.click>.055&&A.target.kind==="screw"&&(A.click=0,l("ratchet")),i({target:A.target,x:A.x,y:A.y,progress:Math.min(A.k,1)});let se=y.screw(A.target);if(se&&!Li&&(se.rotation.z+=G*14),ie.reach(lt(A.x,A.y),.12),A.k>=1){let Ie=A.target;A=null,i(null),e(Ie)}}let ee=Li?.2:.15+.1*Math.sin(C/220);if(y.pulse(ee),!Li){y.spin(G*16),f.fall(G*2.4);for(let se of E)se.pc&&(se.v.spin(G*12),se.v.shine(C))}b.length&&(_=2);for(let se of[...b]){se.t=Math.min(se.t+G/.28,1);let Ie=se.out?se.t**2:(1-se.t)**2;se.g.position.set(se.from.x,se.from.y+Ie*.6,se.from.z+Ie*4),se.t===1&&(b.splice(b.indexOf(se),1),se.out&&(h.remove(se.g),Es(se.g)))}if(X){X.k=Math.min(X.k+G/.7,1);let se=X.k*X.k*(3-2*X.k);u.position.lerpVectors(X.p0,X.p,se),d.target.lerpVectors(X.t0,X.t,se),u.fov=X.f0+(X.f-X.f0)*se,u.updateProjectionMatrix(),u.lookAt(d.target),X.k===1&&(X=null,d.enabled=Ce==="bench")}else if(Ce==="bench")d.update();else if(Ce==="title"&&!Li){let[se]=Ae.title;u.position.set(se[0]+Math.sin(C/9e3)*3.2,se[1]+Math.sin(C/13e3)*.5,se[2]),u.lookAt(d.target)}else if(Ce==="room"&&(We()&&$.clear(),ze(G),u.position.copy(ce()),d.target.copy(u.position).add(xe().multiplyScalar(8)),u.lookAt(d.target),Me-=G,Me<=0)){Me=.08;let se=[0,-.3,-.6,-.9].reduce((Ie,le)=>Ie||Rt({x:0,y:le}),null);se!==Nt&&(Nt=se,r(Nt))}y.shine(C),v.visible=Ce!=="bench",_>0&&(c.shadowMap.needsUpdate=!0,_--);let ue=Ce==="room"||Ce==="bench";if(ue&&ie.update(G,{walking:Ce==="room"?ae:0,stride:V,turning:!!A,low:Ce==="bench"}),be){ne.enabled=ue,Se.render();return}c.clear(),c.render(h,u),ue&&(c.clearDepth(),c.render(ie.scene,ie.camera))}),$e(),{setPc:g,setRoom:R,setView:fe,slide:w,startHold:Y,stopHold:pe,use:O,lock:ut,unlock:ye,setClock(C,G){f.setClock(C,G),_=1},setLamps(C){f.setLamps(C)},setRain(C){f.setRain(C)},dress(C){f.dress(C)&&(_=2)},nearness:()=>Ce==="bench"?1:Math.min(1,4/Math.max(4,u.position.length()-4)),setMouseSpeed(C){Ut=C},setQuality(C){be=C,f.setOutside(C?.42:1),c.setPixelRatio(C?Math.min(devicePixelRatio,2):.8),f.setShadows(C?4096:1024),_=2,$e()},setTool:ie.setTool,setStick(C,G){me={x:C,y:G}},reach(C){ie.reach(lt(C.x,C.y),.22)},setHoldTime(C){Le=C},where(C){let G=y.spot(C);if(!G)return null;let ee=G.getWorldPosition(new D).project(u),ue=n.getBoundingClientRect();return{x:ue.left+(ee.x+1)/2*ue.width,y:ue.top+(1-ee.y)/2*ue.height}}}}function o0(n){let e=null,t,i,s,r,o,a,l,c,h,u=()=>e.currentTime,d=(F,z,Z=.4)=>F.setTargetAtTime(z,u(),Z),p=(F,z=0)=>{let Z=e.createGain();return Z.gain.value=z,Z.connect(F),Z},f=(F,z,Z,he=.7)=>{let $=e.createBiquadFilter();return $.type=z,$.frequency.value=Z,$.Q.value=he,$.connect(F),$};function _(F,z){let Z=e.createBufferSource();return Z.buffer=o,Z.loop=z,Z.connect(F),Z}function x(){if(e){e.state==="suspended"&&!document.hidden&&e.resume();return}try{e=new AudioContext}catch{return}o=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let F=o.getChannelData(0);for(let he=0;he<F.length;he++)F[he]=Math.random()*2-1;let z=e.createDynamicsCompressor();z.threshold.value=-10,z.ratio.value=12,z.attack.value=.002,z.connect(e.destination),t=p(z),i=p(t,1),s=p(t,1),r=p(t),l=p(s),a=f(l,"bandpass",500,.6),_(a,!0).start();let Z=f(p(l,.22),"lowpass",420);c=[1,2.01].map(he=>{let $=e.createOscillator();return $.type="sawtooth",$.frequency.value=80*he,$.connect(Z),$.start(),[$,he]}),h=p(s),_(f(f(h,"highpass",700),"lowpass",4200),!0).start(0,1),m(),setInterval(W,400)}function m(){e&&(d(t.gain,n.sound?n.volume**1.5:0,.05),d(r.gain,n.music?.5:0,.3))}document.addEventListener("visibilitychange",()=>{document.hidden?e?.suspend():e?.resume()});let v=()=>e&&n.sound;function E(F,z,{type:Z="sine",at:he=0,loud:$=.1,to:me=F,rise:V=.003,out:ae=i}={}){if(!v())return;let oe=u()+he,xe=oe+z/1e3,ce=e.createOscillator(),_e=p(ae);ce.type=Z,ce.frequency.setValueAtTime(F,oe),ce.frequency.exponentialRampToValueAtTime(me,xe),_e.gain.setValueAtTime(1e-4,oe),_e.gain.exponentialRampToValueAtTime($,oe+V),_e.gain.exponentialRampToValueAtTime(1e-4,xe),ce.connect(_e),ce.start(oe),ce.stop(xe),ce.onended=()=>_e.disconnect()}function y(F,z,{type:Z="bandpass",at:he=0,loud:$=.2,to:me=F,q:V=1,rise:ae=.002}={}){if(!v())return;let oe=u()+he,xe=oe+z/1e3,ce=p(i),_e=f(ce,Z,F,V);_e.frequency.setValueAtTime(F,oe),_e.frequency.exponentialRampToValueAtTime(me,xe),ce.gain.setValueAtTime(1e-4,oe),ce.gain.exponentialRampToValueAtTime($*3,oe+ae),ce.gain.exponentialRampToValueAtTime(1e-4,xe);let ze=_(_e,!1);ze.start(oe,Math.random()*1),ze.stop(xe),ze.onended=()=>ce.disconnect()}let S=(F,z,Z)=>[[1,1100,1],[2.76,620,.5],[5.4,260,.3]].forEach(([he,$,me])=>E(F*he,$,{at:z,loud:Z*me})),b=(F,z,Z)=>{for(let he=0;he<F;he++){let $=z+Math.random()*(Z-z);E($,70+Math.random()*60,{at:he*.09+Math.random()*.05,loud:.09,to:$*1.7,rise:.012})}},g={boards:[170,900],lino:[240,1500],concrete:[260,2400],oak:[210,1300]},w={ratchet(){y(3400+Math.random()*500,24,{loud:.16,q:2})},screw(){y(1700,45,{loud:.24,q:2}),E(190,70,{loud:.14,to:110})},part(){y(2600,70,{loud:.09,to:1500}),y(340,130,{type:"lowpass",at:.05,loud:.5})},slot(){y(420,110,{type:"lowpass",loud:.55}),y(2300,28,{at:.09,loud:.3,q:3}),E(240,60,{at:.09,loud:.1,to:150})},cable(){y(1500,22,{loud:.22,q:3}),y(2700,20,{at:.07,loud:.26,q:4})},dust(){y(3600,420,{type:"highpass",loud:.07,rise:.05})},tie(){for(let F=0;F<8;F++)y(1900+F*190,13,{at:F*.026,loud:.15,q:5})},fill(){b(6,170,330)},drain(){b(9,110,240),y(700,700,{loud:.05,rise:.1,to:350})},gurgle(){b(14,90,210)},paste(){y(650,220,{type:"lowpass",loud:.28,rise:.06,to:260})},page(){y(1500,190,{loud:.13,to:4200,rise:.05})},good(){[523,659,784].forEach((F,z)=>E(F,420,{at:z*.1,loud:.075,type:"triangle"}))},bad(){E(196,300,{loud:.12,type:"triangle"}),E(147,520,{at:.17,loud:.12,type:"triangle"})},cash(){y(2200,40,{loud:.25,q:2}),y(500,90,{type:"lowpass",at:.05,loud:.4}),S(1870,.13,.07),S(2350,.2,.05)},bell(){S(1240,0,.09),S(1240,.17,.055),S(1310,.33,.03)},knock(){for(let F of[0,.17,.34])y(260,90,{type:"lowpass",at:F,loud:.9}),E(150,80,{at:F,loud:.16,to:90})},click(){y(1300,24,{loud:.4,q:2}),E(140,50,{loud:.12,to:90})},beep(F=0){E(880+F*70,70,{type:"square",loud:.05})},step(F){let[z,Z]=g[F]||g.boards,he=.85+Math.random()*.3;y(z*he,95,{type:"lowpass",loud:.42}),y(Z*he,22,{loud:.05,q:1.5})},hammer(){for(let F of[0,.22,.44])y(900,45,{at:F,loud:.35,q:1.5}),E(260,90,{at:F,loud:.12,to:180})}};function I(F,z=1){if(!e)return;let Z=F?Math.min(1,Math.max(0,(F-24)/20)):0;d(l.gain,F?(.012+.2*Z*Z)*z:0,F?.7:.35),d(a.frequency,380+900*Z,.7);for(let[he,$]of c)d(he.frequency,(F?62+95*Z:30)*$,.8)}function R(F){e&&d(h.gain,F?.045:0,1.2)}let U=[[50,57,60,64,65],[43,55,59,62,64],[48,55,59,62,64],[45,55,60,64,67]],k=[72,74,76,79,81,84],P=4.2,B=0,H=0,Q=F=>440*2**((F-69)/12);function W(){if(!v()||!n.music||e.state!=="running"){B=0;return}if(B<u()&&(B=u()+.2),B>u()+1)return;let F=B-u();if(U[H%4].forEach((z,Z)=>{for(let he of[.998,1.002])E(Q(z)*he,P*1150,{type:Z?"triangle":"sine",at:F+Z*.05,loud:Z?.017:.05,rise:.5,out:r})}),H%8>1)for(let z=0;z<8;z++)Math.random()<.3&&E(Q(k[Math.floor(Math.random()*k.length)]),1300,{at:F+z*P/8,loud:.028,rise:.012,out:r});B+=P,H++}return{start:x,apply:m,play:w,fans:I,rain:R,get on(){return!!e}}}var Be=n=>document.getElementById(n),rh="pc-workshop",yd="pc-workshop-settings",yt=n=>`${n<0?"\u2212":""}$${Math.abs(n).toLocaleString("en-US")}`,ao=n=>new Promise(e=>setTimeout(e,n)),k1=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n),Di=(n,e)=>`${n} ${e}${n===1?"":"s"}`,d0={remove:"Remove",install:"Install",cable:"Cables",clean:"Clean"},vd=matchMedia("(pointer: fine)").matches,f0=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},hh=(n,e)=>{try{return localStorage.setItem(n,typeof e=="string"?e:JSON.stringify(e)),!0}catch{return!1}},Pn={sound:!0,music:!0,volume:.7,mouse:1,high:!0,...f0(yd)},oh=f0(rh),j=null;try{j=xf(oh)}catch{}var p0=!1;try{let n=localStorage.getItem(rh);p0=!!n&&!j&&hh(`${rh}-damaged`,n)}catch{}var m0=()=>({view:"title",tab:"mail",mode:"remove",held:null,light:"",screen:"",busy:"",type:"gpu",fitsOnly:!0,basket:[],focus:null,warned:new Set,jobShut:innerWidth<900}),de=m0(),g0="This browser is not letting the game save. Your shop will be gone when you close it.",a0=!1;function lr(){if(!j)return!0;let n=hh(rh,j);return!n&&!a0&&(a0=!0,un(g0)),n}var ji=()=>["room","bench","computer"].includes(de.view),At=()=>(j&&de.view!=="title"?j.jobs.find(n=>n.id===j.bench):null)||null,ah=()=>At()&&!de.busy?lf(At().pc,de.mode,de.held):[],x0=Ln(mo(1,Math.random,!1),{case:"gust",psu:"brick1000",board:"basaltpro",cpu:"volt7",cooler:"drift360",ram1:"flux32",ram2:"flux32",ssd:"dash4000",gpu:"tiger90",fan1:"aurora",fan2:"aurora",fan3:null,sleeves:"sleeveb",strip1:"silk",strip2:null,strip3:"silk"});Object.assign(x0,{on:!0,tidy:!0,dust:[],panel:{on:!0,screws:[!0,!0]},glow:{color:"Cyan",effect:"breathing",fault:""}});var cr=o0(Pn),It=cr.play;for(let n of["pointerdown","keydown"])addEventListener(n,()=>{let e=!cr.on;cr.start(),e&&lh()},!0);function lh(){let n=ji()&&At()?.pc;cr.fans(n?.on?Fs(n)-(de.busy==="mark"?0:3):0,Ke.nearness()),cr.rain(ji()&&Oh(j.day))}var Ke=r0(Be("view"),{onAct:v0,onMiss(n){let e=At()&&cf(At().pc,de.mode,n);e&&un(e)},onHover:bd,onLook(n){Be("prompt").innerHTML=n&&j?`<kbd>E</kbd> ${B1(n)}`:"",Be("cross").classList.toggle("on",!!n)},onGo(n){let e=y0(n);e==="far"?un("Too far away."):e==="computer"?Rs("computer"):e==="door"?P0():e.startsWith("note:")?z1(e.slice(5)):e.startsWith("job:")?(Ea(Number(e.slice(4))),It.part(),un(`${ch(At())} is on the bench.`),mt()):e.startsWith("show:")?eM(Number(e.slice(5))):e==="window"?un(j.display.length?"There is room for one more here.":"A PC of your own would look good here."):e==="bench"&&At()?Rs("bench"):un("Nothing here yet.")},onPause:uh,onFrame:sM,onSound:n=>It[n](j?.fit.floor)}),ch=n=>n.type==="flip"?`The ${n.subject}`:`${n.name}'s PC`;function _0(){let n=j.jobs.filter(e=>e.id!==j.bench);return{spare:Ui(j,"bench2")?n.shift():null,rest:n}}function y0(n){let{spare:e,rest:t}=_0(),i=n==="shelf"?t[0]:n==="bench2"&&e;return i?`job:${i.id}`:n}function B1(n){let e=y0(n);if(e.startsWith("note:"))return"Read the note";if(e.startsWith("job:")){let t=j.jobs.find(i=>i.id===Number(e.slice(4)));return t?`Put ${ch(t).replace("The ","the ")} on the bench`:""}return e.startsWith("show:")?`Look at the ${j.display[e.slice(5)]?.subject}`:{bench2:"Second bench",window:"Display window",computer:"Use the computer",door:"Close up and go home",shelf:"Empty shelf",bench:At()?`Work on ${ch(At()).replace("The ","the ")}`:"Workbench"}[e]}function v0(n){let{pc:e}=At(),{held:t}=de,i=Ke.where(n);i&&Ke.reach(i),n.kind==="part"&&Ke.slide(n.slot,!0);let s=hf(j,e,n,t);It[n.kind](),de.light="",de.screen="",n.kind==="slot"&&(de.held=null,t.id&&!ge[t.id].rad&&(de.held=j.items.find(r=>r.id===t.id&&r.used===t.used&&_n.some(o=>!rs(e,r.id,o)))||null)),(n.kind==="paste"||n.kind==="fill"&&!Fa(e))&&(de.held=null),s&&xd(`${ge[s.id].name} is in your stock.`),mt(),n.kind==="slot"&&Ke.slide(n.slot,!1),de.focus=null}function l0(n){if(n==="panel")return"Side panel";let e=At().pc.parts[n],t=Gt(j,"tester")&&n!=="case"?e.broken?". Tester: faulty":". Tester: works":"";return`${ge[e.id].name}${n==="case"?"":`, ${ho(ge[e.id])}`}${t}`}function bd(n){let e=Be("tip");e.hidden=!n,n&&(Be("tiptext").textContent=n.target?.kind==="part"&&n.target.slot!=="panel"?`${n.target.label}. ${l0(n.target.slot)}`:n.target?n.target.label:l0(n.slot),Be("ring").style.setProperty("--k",n.progress??0),Be("ring").hidden=n.progress===void 0,e.style.left=`${Math.min(n.x+16,innerWidth-240)}px`,e.style.top=`${Math.min(n.y+16,innerHeight-90)}px`)}Be("view").addEventListener("keydown",n=>{if(de.view!=="bench")return;let e=ah();if(["ArrowRight","ArrowDown","ArrowLeft","ArrowUp"].includes(n.key)){if(n.preventDefault(),!e.length)return xd("Nothing to do in this mode.");let t=e.findIndex(i=>i.label===de.focus?.label&&i.i===de.focus?.i&&i.slot===de.focus?.slot);de.focus=e[(t+(n.key==="ArrowRight"||n.key==="ArrowDown"?1:-1)+e.length+(t<0&&n.key.match(/Left|Up/)?1:0))%e.length],b0(),xd(de.focus.label)}else if((n.key==="Enter"||n.key===" ")&&!n.repeat&&de.focus){n.preventDefault();let t=Ke.where(de.focus);if(!t)return;["screw","fill"].includes(de.focus.kind)?Ke.startHold(de.focus,t.x,t.y):v0(de.focus)}});Be("view").addEventListener("keyup",n=>{(n.key==="Enter"||n.key===" ")&&Ke.stopHold()});function b0(){if(de.view==="title"||!j){j&&Ke.dress(j.fit),Ke.setPc(x0,[],"ok"),Ke.setRoom({pcs:[],boxes:0}),lh();return}let n=At();n?.pc.on&&(n.pc.heat=ns(n.pc)),Ke.setPc(n?.pc,de.view==="bench"?ah():[],de.light,de.focus),Ke.setHoldTime(Gt(j,"quick")?.2:.55);let{spare:e,rest:t}=_0(),i=r=>({id:r.id,box:r.pc.parts.case?.id});Ke.dress(j.fit),Ke.setRoom({pcs:t.map(i),spare:e&&i(e),boxes:j.orders.length,shown:j.display.map(r=>(r.pc.heat=50,r.pc))}),lh();let{held:s}=de;de.view!=="bench"?Ke.setTool("none"):s==="paste"?Ke.setTool("paste"):s?.coolant?Ke.setTool("bottle"):s?Ke.setTool("item",s.id||"panel"):Ke.setTool({cable:"plug",clean:"can"}[de.mode]||"driver")}var c0;function un(n){Be("toast").textContent=n,Be("toast").hidden=!1,clearTimeout(c0),c0=setTimeout(()=>{Be("toast").hidden=!0},4200)}var xd=n=>{Be("live").textContent=n};function fi(n,e=[["ok","OK"]],t=""){Ke.unlock();let i=Be("dialog");return i.open&&i.close(""),i.className=t,i.innerHTML=`${n}<form method="dialog">${e.map(([s,r],o)=>`<button value="${s}" class="${o?"":"main"}" ${o?"":"autofocus"}>${r}</button>`).join("")}</form>`,i.returnValue="",i.showModal(),new Promise(s=>{i.addEventListener("close",()=>{de.view==="room"&&vd&&Ke.lock(),s(i.returnValue)},{once:!0})})}function z1(n){let e=!j.notes.includes(n);e&&(j.notes.push(n),lr()),It.page(),fi(`<p>${Ds[n].text}</p>${e?`<small>Copied into your notebook. ${Object.keys(Ds).filter(t=>j.notes.includes(t)).length} of ${Object.keys(Ds).length} found.</small>`:""}`,[["ok","Put it back"]],"sticky")}function Md(){let n=i=>`<article><h3>${i.title}</h3><p>${i.text}</p></article>`,e=Object.keys(Ds).filter(i=>j.notes.includes(i)).map(i=>n(Ds[i])),t=Object.keys(mh).filter(i=>j.notes.includes(`fault:${i}`)).map(i=>n(mh[i]));return It.page(),fi(`<h2>Notebook</h2>${t.length?`<h3 class="soft">Faults you have met</h3>${t.join("")}`:""}<h3 class="soft">The old owner's notes (${e.length} of ${Object.keys(Ds).length})</h3>${e.join("")||"<p>Empty. He used to stick them everywhere.</p>"}`,[["ok","Close"]],"book")}function G1(){if(Be("top").hidden=!ji(),Be("away").hidden=!["bench","computer"].includes(de.view),Be("walk").hidden=de.view!=="room",Be("top").hidden)return;let n=dn(j),e=Rh(j),t=j.ratings.length?(j.ratings.reduce((i,s)=>i+s,0)/j.ratings.length).toFixed(1):"\u2013";Be("top").innerHTML=`<span id="time"></span><span>Day <b>${j.day}</b></span><span class="${j.cash<0?"low":""}">Cash <b>${yt(j.cash)}</b></span>
    <span>Level <b>${n}</b> ${e?`<progress max="${e}" value="${j.xp}" aria-label="${j.xp} of ${e} experience"></progress>`:""}</span><span>Rating <b>${t}${t==="\u2013"?"":" \u2605"}</b></span>
    <span class="end">Email <b>${j.inbox.length}</b></span><button data-act="book" data-key="book">Notebook (N)</button><button data-act="pause" data-key="pause">Menu</button>`,M0()}function M0(){let n=!j.relaxed&&j.time>=zs-60;Be("time")&&(Be("time").innerHTML=j.relaxed?"Relaxed":`<b class="${n?"late":""}">${Hs(j.time)}</b>`)}function S0(n){if(n.type==="flip")return"No deadline.";if(n.rush)return pr(j,n)?`Rush missed (${Hs(n.rush.by)}).`:`Rush: today by ${Hs(n.rush.by)}, for ${yt(n.rush.extra)} extra.`;let e=fr(j,n),t=yh+e;return e>1?`Due in ${e} days.`:e===1?"Due tomorrow.":e===0?"Due today.":`${Di(-e,"day")} late. ${t>1?`They will take it back in ${t} days.`:"They will take it back in the morning."}`}var w0=n=>n.type==="flip"?`You paid ${yt(n.paid)}. Working, it would sell for ${yt(gr(j,n.pc))}.`:n.vague?`Pays ${yt(n.pay)} plus the cost of any faulty part.`:`Pays ${yt(n.pay)}${n.deposit?`, ${yt(n.deposit)} of it up front for parts`:""}.`;function H1(){let n=At();if(Be("job").hidden=de.view!=="bench"||!n,Be("job").hidden)return;let e=ka(n),t=n.type==="flip";Be("job").innerHTML=`${j.jobs.length>1?`<div class="chips">${j.jobs.map(i=>`<button data-act="bench" data-id="${i.id}" data-key="bench-${i.id}" aria-pressed="${i===n}">${i.name}</button>`).join("")}</div>`:""}
    <details ${de.jobShut?"":"open"}><summary>${n.subject}</summary>
    <p class="soft">${t?"":`From ${n.name}. `}<span class="${!t&&fr(j,n)<0||pr(j,n)?"bad":""}">${S0(n)}</span> ${w0(n)}</p><p>${n.text}</p>
    ${n.goals.style?V1(n):""}<ul class="check">${e.map(i=>`<li class="${i.ok?"ok":""}">${i.ok?"\u2713":"\u25CB"} ${i.text}<span class="sr">${i.ok?" (done)":" (not done)"}</span></li>`).join("")}</ul>
    <div class="row"><button class="main" data-act="finish" data-key="finish" ${e.some(i=>i.must&&!i.ok)?"disabled":""}>${t?"Sell it":"Send it back"}</button><button data-act="giveup" data-key="giveup">${t?"Break for parts":"Give up"}</button>${t&&Uh(j)?`<button data-act="show" data-key="show" ${e.some(i=>i.must&&!i.ok)?"disabled":""}>Put it in the window</button>`:""}</div></details>`}function V1(n){let e=Gs(n.pc,n.goals.style),t=Jn[n.goals.style.theme],i=(s,r,o)=>`<div><span>${s}</span><meter min="0" max="${o}" value="${r}">${r} of ${o}</meter><b>${r}</b></div>`;return`<div class="style"><b>${t.name}: ${e.total} of 100</b>${i("Colours",e.colours,40)}${i("Lights",e.lights,25)}${i("Tidiness",e.tidy,20)}${i("Finish",e.finish,15)}</div>`}var T0=n=>n?`You notice ${Di(n,"thing")} wrong.`:"Nothing seems broken or unplugged.",E0=n=>n.used?Gt(j,"tester")?n.broken?"Used, faulty":"Used, works":"Used, untested":"New";function W1(n){if(n.panel.on)return'<p class="soft">The side panel is on.</p>';let e=(r,o,a,l,c)=>`<button class="item" data-act="hold" data-id="${r}" data-key="hold-${r}" aria-pressed="${l}" ${c?'aria-disabled="true"':""}><b>${o}</b><small>${c||a}</small></button>`,t="";if(n.parts.case&&(t+=e("panel","Side panel","Leaning on the bench",de.held==="panel","")),n.parts.cpu&&!n.parts.cooler&&!n.paste&&(t+=e("paste","Grey tube","Thermal paste",de.held==="paste","")),Fa(n))for(let[r,o]of Object.entries(jd))t+=e(`coolant-${r}`,`${o} coolant`,`Squeeze ${n.coolant.level} of ${Ni}`,de.held?.coolant===r,"");let i=r=>_n.filter(o=>Xt[o].type===ge[r.id].type).map(o=>rs(n,r.id,o)),s=j.items.map((r,o)=>({i:r,n:o,why:i(r).every(Boolean)?i(r).at(-1):""})).sort((r,o)=>!!r.why-!!o.why);return t+=s.map(({i:r,n:o,why:a})=>e(o,ge[r.id].name,`${E0(r)}. ${ho(ge[r.id])}`,de.held===r,a)).join(""),t+(j.items.length?"":'<p class="soft">No parts in stock.</p>')}function $1(){let n=At();if(Be("panel").hidden=de.view!=="bench"||!n,Be("panel").hidden)return;let{pc:e}=n,t=ah().length,i=e.panel.on&&de.mode!=="remove"?"The side panel is on.":{remove:t?"Hold to turn a screw. Click to lift a part.":"Nothing will come off.",cable:t?ah()[0].kind==="tie"?"All plugged in, and all over the place.":"Something is unplugged.":"Every cable is plugged in and tied back.",clean:t?"Click the dust.":"No dust left. Lovely."}[de.mode];Be("panel").innerHTML=`<div class="modes" role="group" aria-label="What to do with the PC">${Object.entries(d0).map(([s,r],o)=>`<button data-act="mode" data-id="${s}" data-key="mode-${s}" aria-pressed="${de.mode===s}">${r} <kbd>${o+1}</kbd></button>`).join("")}</div>
    <div class="tray">${de.mode==="install"?W1(e):`<p class="soft">${i}</p>`}</div>
    <div class="test"><div class="screen ${e.on?"lit":""}" role="status">${q1(e)}</div>
    <div class="row"><button class="power" data-act="power" data-key="power" ${de.busy||!e.parts.board?"disabled":""}>${e.on?"Turn off":"Power"}</button>
    ${e.on?`<button data-act="scan" data-key="scan" ${de.busy?"disabled":""}>Virus scan</button><button data-act="mark" data-key="mark" ${de.busy?"disabled":""}>FrameMark</button>`:""}</div>${e.on?X1(e):""}</div>`}function X1(n){let e=mi(n);if(!e.lit.length&&!Ns(n).length)return"";let{color:t,effect:i,fault:s}=n.glow;return`<fieldset class="lights"><legend>Lights</legend><div class="swatches">${Object.entries(es).map(([r,o])=>`<button data-act="colour" data-id="${r}" data-key="colour-${r}" aria-pressed="${t===r}" title="${r}" aria-label="${r}" style="--c:${o}">${r==="Off"?"\u2715":""}</button>`).join("")}</div>
    <p>${t}</p><label>Effect <select data-act="effect" data-key="effect">${Object.entries(Vd).map(([r,o])=>`<option value="${r}" ${i===r?"selected":""}>${o}</option>`).join("")}</select></label>
    <small>${e.leds} of ${e.budget} lights on the 5 V plugs${e.over?". That is too many: the last one flickers":""}${e.dark?`. ${Di(e.dark,"light")} not plugged in`:""}</small>
    <div class="row"><button data-act="sync" data-key="sync">Sync all</button><button data-act="count" data-key="count">Count lights</button></div></fieldset>`}function q1(n){return de.busy==="boot"?"<p>\u2026</p>":de.busy?`<p>${de.busy==="scan"?"Scanning files\u2026":"Running FrameMark\u2026"}</p><div class="load" style="--t:${D0()}s"></div>`:de.screen?`<p>${de.screen}</p>`:n.on?`<p>${ss(n)} GB memory, ${ge[n.parts.ssd.id].name.replace("Dash ","")} of storage.<br>Under load: ${ns(n)} \xB0C, ${Fs(n)} dB.</p>`:'<p class="off">Test screen</p>'}function Y1(){let n=j.jobs.length>=dr(j);return`<h2>Email</h2><p class="soft">${j.jobs.length} of ${dr(j)} places in the shop are taken.</p>${j.inbox.map(e=>`<article><h3>${e.subject}${e.rush?' <span class="tag">Rush</span>':""}</h3><p class="soft">From ${e.name}</p><p>${e.text}</p>
    <p><b>${w0(e)}</b> ${e.rush?`${yt(e.rush.extra)} more if it is ready by ${Hs(e.rush.by)} today.`:`You would have ${Di(Ch(j,e),"day")}.`}</p><button class="main" data-act="accept" data-id="${e.id}" data-key="accept-${e.id}" ${n?"disabled":""}>Take the job</button></article>`).join("")||"<p>No new email today.</p>"}`}function Z1(){let n=j.jobs.length>=dr(j);return dn(j)<2?"<h2>Used PCs</h2><p>Sellers want to see a shop with some reputation first. Come back at level 2.</p>":`<h2>Used PCs</h2><p class="soft">No returns, no promises. Whatever you buy takes a place in the shop.</p>${j.market.map(e=>`<article><h3>${[e.pc.parts.cpu,e.pc.parts.gpu].map(t=>ge[t.id].name).join(" and ")}, ${ss(e.pc)} GB</h3><p class="soft">Sold by ${e.seller}</p><p>\u201C${e.note}\u201D</p>
    <p>If it worked, it would sell for about <b>${yt(gr(j,e.pc))}</b>.${Gt(j,"eye")?` ${T0(Sh(e.pc))}`:""}</p><button class="main" data-act="used" data-id="${e.id}" data-key="used-${e.id}" ${n||j.cash<e.price?"disabled":""}>Buy for ${yt(e.price)}</button></article>`).join("")||"<p>Nothing for sale today.</p>"}`}function J1(){let n=dn(j),e=At()?.pc,t=de.fitsOnly&&e,i=Object.entries(ge).filter(([r,o])=>o.type===de.type&&(!t||sf(e,r))).sort((r,o)=>r[1].price-o[1].price),s=de.basket.reduce((r,o)=>r+mr(j,o),0);return`<h2>Parts shop</h2><div class="chips">${Object.entries(Fd).map(([r,o])=>`<button data-act="type" data-id="${r}" data-key="type-${r}" aria-pressed="${de.type===r}">${o}</button>`).join("")}</div>
    ${e?`<label class="tick"><input type="checkbox" data-act="fits" data-key="fits" ${de.fitsOnly?"checked":""}> Only show what fits the PC on the bench</label>`:""}
    <div class="cols"><div>${i.map(([r,o])=>`<div class="line"><div><b>${o.name}</b><small>${ho(o)}</small></div>
      ${o.level>n?`<span class="soft">Level ${o.level}</span>`:`<button data-act="add" data-id="${r}" data-key="add-${r}" aria-label="Add ${o.name} to basket, ${yt(mr(j,r))}">${yt(mr(j,r))}</button>`}</div>`).join("")||`<p>Nothing in this group fits that PC.${de.type==="strip"?" There is nowhere on the board to plug a light in.":""}</p>`}</div>
    <aside><h3>Basket</h3>${de.basket.map((r,o)=>`<div class="line"><span>${ge[r].name}</span><button data-act="drop" data-id="${o}" data-key="drop-${o}" aria-label="Remove ${ge[r].name} from basket">${yt(mr(j,r))} \u2715</button></div>`).join("")||'<p class="soft">Empty. Each order has one delivery fee.</p>'}
      ${Object.entries(La).map(([r,o])=>`<button class="${r==="slow"?"main":""} wide" data-act="buy" data-id="${r}" data-key="buy-${r}" ${de.basket.length?"":"disabled"}>${o.name}: ${yt(s+Ih(j,r))}</button>`).join("")}
      ${j.orders.length?`<p class="soft">Arriving tomorrow: ${j.orders.map(r=>ge[r].name).join(", ")}</p>`:""}</aside></div>`}var K1=()=>`<h2>Stock</h2>${j.items.map((n,e)=>`<div class="line"><div><b>${ge[n.id].name}</b><small>${E0(n)}. ${ho(ge[n.id])}</small></div><button data-act="sell" data-id="${e}" data-key="sell-${e}">Sell for ${yt(Ph(j,n))}</button></div>`).join("")||"<p>Nothing in stock.</p>"}`;function A0(n){let e=In[n],t=Gt(j,n),i=t?"":Dh(j,n),s=e.price?yt(e.price):"1 point",r=Object.keys(In).filter(o=>In[o].needs===n);return`<li><div class="node ${t?"has":i?"shut":"open"}"><b>${e.name}</b><small>${e.text}</small>
    ${t?`<span class="good">\u2713 ${e.price?"Owned":"Learned"}</span>`:`<button data-act="upgrade" data-id="${n}" data-key="upgrade-${n}" aria-label="${e.price?"Buy":"Learn"} ${e.name}, ${s}" class="${i?"":"main"}" ${i?"disabled":""}>${e.price?"Buy":"Learn"}: ${s}</button>${i?`<small>${i}</small>`:""}`}</div>
    ${r.length?`<ul>${r.map(A0).join("")}</ul>`:""}</li>`}function j1(){let n=go(j),e=Rh(j);return`<h2>Upgrades</h2><p>You have <b>${Di(n,"skill point")}</b>. <span class="soft">${e?"Each new level brings one.":"Every 1,000 experience brings another."} Tools cost money instead.</span></p>
    <div class="tree">${Object.entries(kd).map(([t,i])=>`<section><h3>${i}</h3><ul>${Object.keys(In).filter(s=>In[s].branch===t&&!In[s].needs).map(A0).join("")}</ul></section>`).join("")}</div>`}function Q1(){let n=za(j),e=i=>{let s=on[i],r=Ui(j,i),o=Nh(j,i),a=j.fit[s.kind]===i||r&&s.kind==="extra",l=[s.text,s.appeal?`Appeal ${s.appeal}`:""].filter(Boolean).join(" ");return`<div class="line"><div class="fit">${s.kind==="paint"?`<i style="background:#${s.tone.toString(16).padStart(6,"0")}"></i>`:""}<div><b>${s.name}</b><small>${l||"Came with the shop"}</small></div></div>
      ${a?`<span class="good">\u2713 ${s.kind==="extra"?"Yours":"In use"}</span>`:`<span>${o?`<small>${o}</small>`:""}<button data-act="fit" data-id="${i}" data-key="fit-${i}" class="${r||o?"":"main"}" ${o?"disabled":""} aria-label="${r?"Use":"Buy"} ${s.name}${r?"":`, ${yt(s.price)}`}">${r?"Use this":`Buy: ${yt(s.price)}`}</button></span>`}</div>`},t=(i,s)=>`<section><h3>${s}</h3>${Object.keys(on).filter(r=>on[r].kind===i).map(e).join("")}</section>`;return`<h2>Your shop</h2><p>Appeal <b>${n}</b>. <span class="soft">${n?`New customers pay ${Sf(j)}% more for your work.`:"A smarter shop brings customers who pay more for your work."}</span></p>
    <div class="tree">${t("extra","Furniture")}${Object.entries(uo).map(([i,s])=>t(i,s)).join("")}</div>
    ${Ui(j,"window")?`<h3>In the window (${j.display.length} of ${Pa})</h3>${j.display.map((i,s)=>`<div class="line"><div><b>${i.subject}</b><small>${Sd(i)}</small></div><button data-act="unshow" data-id="${s}" data-key="unshow-${s}">Sell for ${yt(gr(j,i.pc))}</button></div>`).join("")||'<p class="soft">Empty. Finish a used PC, then choose \u201CPut it in the window\u201D.</p>'}`:""}`}var Sd=n=>["People walk straight past it.","People slow down to look.","People stop and point.","There are nose prints on the glass."][Ba(n.pc)];async function eM(n){let e=j.display[n];if(!e)return;let t=s=>ge[e.pc.parts[s].id].name;await fi(`<h2>${e.subject}</h2><p>${t("cpu")}, ${t("gpu")}, ${ss(e.pc)} GB.</p><p>${Sd(e)} <span class="soft">Appeal ${Ba(e.pc)}.</span></p>`,[["","Leave it there"],["yes",`Sell for ${yt(gr(j,e.pc))}`]])&&R0(n)}function R0(n){let e=Ef(j,n);mt(),N0(e)}function tM(){if(Be("computer").hidden=de.view!=="computer",Be("computer").hidden)return;let n=go(j),e={mail:`Email (${j.inbox.length})`,shop:`Parts shop${de.basket.length?` (${de.basket.length})`:""}`,used:"Used PCs",stock:"Stock",tree:`Upgrades${n>0?` (${n})`:""}`,fit:"Your shop"},t=Be("page")?.scrollTop||0,i=Be("page")?.dataset.tab;Be("computer").innerHTML=`<nav aria-label="Computer">${Object.entries(e).map(([s,r])=>`<button data-act="tab" data-id="${s}" data-key="tab-${s}" aria-pressed="${de.tab===s}">${r}</button>`).join("")}</nav>
    <div id="page" data-tab="${de.tab}">${{mail:Y1,shop:J1,used:Z1,stock:K1,tree:j1,fit:Q1}[de.tab]()}</div>`,i===de.tab&&(Be("page").scrollTop=t)}function nM(){Be("title").hidden=de.view!=="title",Be("go-on").hidden=!j,j&&(Be("go-on").textContent=`Continue: day ${j.day}, ${yt(j.cash)}`)}function mt(){let n=document.activeElement?.dataset?.key;nM(),G1(),H1(),$1(),tM(),n&&document.querySelector(`[data-key="${n}"]`)?.focus({preventScroll:!0}),b0(),ji()&&lr()}var md=0,h0=0,Ta=-1,iM=()=>ji()&&!j.relaxed&&!Be("dialog").open&&!document.hidden;function sM(n){if(!j||!ji())return;if((h0+=n)>.25&&(h0=0,lh()),j.relaxed){let i=new Date,s=i.getHours()*60+i.getMinutes();s!==Ta&&(Ta=s,Ke.setClock(11.5,s/60));return}if(!iM())return;j.time+=n*ef,md+=n,md>5&&(md=0,lr());let e=Math.floor(j.time);if(e===Ta)return;Ta=e,Ke.setClock(j.time/60),M0();let t=(i,s)=>{de.warned.has(i)||(de.warned.add(i),It.bell(),un(s))};j.time>=zs-60&&t("hour","One hour until closing."),j.time>=zs-15&&t("soon","Fifteen minutes until closing.");for(let i of j.jobs)i.rush&&!pr(j,i)&&i.rush.by-j.time<=30&&t(`rush${i.id}`,`${i.name} needs that PC by ${Hs(i.rush.by)}.`);j.time>=zs&&!de.busy&&P0()}var wd=!1,C0=n=>{de.view==="night"&&(n.preventDefault(),wd=!0)};addEventListener("keydown",C0);addEventListener("pointerdown",C0);async function sh(n,e=()=>{}){let t=performance.now();for(let i=0;i<1;)i=wd?1:Math.min((performance.now()-t)/1e3/n,1),e(i),i<1&&await ao(16)}async function P0(){let n=j.relaxed?16.5:j.time/60,e=j.day,t=!j.relaxed&&j.time>=zs,i=If(j);lr(),wd=!1,Object.assign(de,{view:"night",held:null,light:"",screen:"",focus:null,warned:new Set}),Ke.unlock(),bd(null),Be("toast").hidden=!0,Ke.setView("door"),mt(),await sh(1.1),It.click(),Ke.setLamps(0),await sh(.5),await sh(3,r=>Ke.setClock(n+(21.5-n)*r)),await sh(.6);let s=j.jobs.filter(r=>r.type!=="flip"&&fr(j,r)<=0);Be("night").innerHTML=`<div><p class="soft">${t?"Closing time":"You lock up"}</p><h2>Day ${e}</h2><p class="big ${i.earned<0?"low":""}">${i.earned<0?"":"+"}${yt(i.earned)} <small>in the till</small></p>
    <ul><li>${Di(i.done,"PC")} finished</li>${i.puddles?'<li class="low">There is a puddle on the shelf. A loop has run dry.</li>':""}${i.collected.map(r=>`<li class="low">${r.name} got tired of waiting and took the PC back${r.cost>0?`: ${yt(-r.cost)}`:""}</li>`).join("")}${i.bill?`<li>Rent and power: ${yt(-i.bill)}</li>`:""}<li>${Di(i.mail,"new email")} for the morning</li>${i.delivered?`<li>${Di(i.delivered,"part")} on the doorstep</li>`:""}${s.map(r=>`<li class="low">${ch(r)}: ${S0(r).replace(/^./,o=>o.toLowerCase())}</li>`).join("")}</ul>
    <button class="main" id="morning">Open up on day ${j.day}</button></div>`,Be("night").classList.add("on"),Be("morning").focus({preventScroll:!0}),Be("morning").onclick=async()=>{Be("morning").onclick=null,Be("fade").classList.add("on"),await ao(450),Be("night").classList.remove("on"),Td(),await ao(80),Be("fade").classList.remove("on"),It.bell()}}function Td(){Ta=-1,Ke.setLamps(1),Ke.setClock(j.relaxed?11.5:j.time/60),Ke.setRain(Oh(j.day)),de.view="room",Ke.setView("room",!0),mt(),vd&&Ke.lock()}function I0(){de=m0(),Ke.unlock(),Ke.setLamps(.1),Ke.setRain(!1),Ke.setClock(20.2),Ke.setView("title",!0),mt()}async function rM(){let n=await fi(`<h2>New shop</h2>${j?`<p class="bad">This replaces your shop on day ${j.day}.</p>`:""}<p><b>Normal:</b> the shop is open from 9:00 to 18:00, about eight minutes. Rush jobs pay extra.</p><p><b>Relaxed:</b> no clock. You go home when you feel like it.</p>`,[["normal","Normal"],["relaxed","Relaxed"],["","Back"]]);n&&(j=Lh(Math.random,n==="relaxed"),oh=j,Ke.setView("door",!0),Td(),fi(`<p>The shop is yours now. The kettle works. The rest you will have to find out.</p><p>I left notes. I never was much good at explaining.</p><p class="sign">R.</p>
    <table class="controls"><tr><td><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></td><td>Walk</td></tr><tr><td>Mouse</td><td>Look</td></tr><tr><td><kbd>E</kbd> or click</td><td>Use, and step away again</td></tr><tr><td><kbd>N</kbd></td><td>Notebook</td></tr><tr><td><kbd>Esc</kbd></td><td>Pause</td></tr></table>`,[["ok","Go in"]],"letter"))}function oM(){let n=oh?.v===1;oh=j,Ke.setView("door",!0),Td(),n&&fi("<h2>The shop has been refitted</h2><p>Your cash, level, tools and stock came with you. The PCs you were working on went back to their owners.</p>")}function L0(){return fi(`<h2>Settings</h2><label class="tick"><input type="checkbox" data-act="sound" ${Pn.sound?"checked":""}> Sound</label>
    <label class="tick"><input type="checkbox" data-act="music" ${Pn.music?"checked":""}> Music</label>
    <label class="tick">Volume <input type="range" data-act="volume" min="0" max="1" step="0.05" value="${Pn.volume}"></label>
    <label class="tick"><input type="checkbox" data-act="high" ${Pn.high?"checked":""}> High quality graphics</label>
    <label class="tick"><input type="checkbox" data-act="full" ${document.fullscreenElement?"checked":""}> Full screen</label>
    <label class="tick">Mouse speed <input type="range" data-act="mouse" min="0.3" max="2.5" step="0.1" value="${Pn.mouse}"></label>`,[["ok","Done"]])}async function uh(){if(!ji()||Be("dialog").open)return;let n=await fi(`<h2>Paused</h2><p class="soft">${j.relaxed?"":"The clock has stopped. "}${lr()?"Your shop is saved.</p>":`</p><p class="bad">${g0}</p>`}`,[["","Carry on"],["book","Notebook"],["set","Settings"],["quit","Quit to title"]],"stack");n==="book"&&await Md(),n==="set"&&await L0(),n==="quit"?(lr(),I0()):n&&uh()}function gd(){cr.apply(),hh(yd,Pn)}function _d(){Ke.setQuality(Pn.high),Ke.setMouseSpeed(Pn.mouse),cr.apply(),hh(yd,Pn)}function Rs(n){de.view=n,Ke.setView(n==="computer"?"desk":n),n!=="room"?Ke.unlock():vd&&Ke.lock(),bd(null),mt()}function Ea(n){j.bench=n,Object.assign(de,{mode:"remove",held:null,light:"",screen:"",focus:null})}async function aM(){let{pc:n}=At();if(n.on){It.click(),n.on=!1,de.light="",de.screen="",mt();return}let e=Bs(n);if(Object.assign(de,{busy:"boot",screen:"",held:null}),It.click(),e.light!=="none"){let t=["cpu","dram","vga","boot"];for(let i of t){if(de.light=i,mt(),await ao(330),e.light===i||e.light==="all")break;It.beep(t.indexOf(i))}}else mt(),await ao(700);uf(n),Object.assign(de,{busy:"",light:e.light,screen:e.text+(!e.ok&&Gt(j,"ear")?`<br>${T0(Sh(n))}`:"")}),It[e.ok?"good":/gurgl/.test(e.text)?"gurgle":"bad"](),!e.ok&&!j.notes.includes(`fault:${e.light}`)&&(j.notes.push(`fault:${e.light}`),un("A new page in your notebook.")),mt()}var D0=()=>Gt(j,"prep")?1:2;async function u0(n){let{pc:e}=At();de.busy=n,mt(),await ao(D0()*1e3),de.busy="",n==="scan"?(de.screen=e.virus?"Found and removed 14 nasty files.":"No viruses found.",e.virus=!1):(e.score=ts(e),de.screen=`FrameMark score: <b>${e.score.toLocaleString("en-US")}</b>`),It.good(),mt()}function lM(){let n=Pf(j,At());n&&(Ea(j.bench),j.jobs.length?mt():Rs("room"),N0(n))}function N0(n){It.cash();let e=n.level?[...Object.values(ge),...Object.values(In),...Object.values(on)].filter(i=>i.level===n.level).map(i=>i.name):[],t=[`Paid ${yt(n.pay)}`,n.refund&&`${yt(n.refund)} for the faulty parts`,n.extra&&`${yt(n.extra)} for the rush`,n.praise&&`${yt(n.praise)} because it looks ${n.style>=90?"incredible":"great"}`,n.tip&&`a ${yt(n.tip)} tip`].filter(Boolean).join(", plus ");fi(`${n.type==="flip"?`<h2>Sold for ${yt(n.pay)}</h2><p>That is ${n.profit<0?`${yt(-n.profit)} less`:`${yt(n.profit)} more`} than you paid, before parts.</p>`:`<h2>${n.stars===5?`${n.name} is delighted`:n.stars===4?`${n.name} says thanks`:`${n.name} is not impressed`}</h2><p class="stars" aria-label="${n.stars} out of 5 stars">${k1(n.stars)}</p><p>${t}.${n.missed?" The rush was missed.":""}${n.late?` It was ${Di(n.late,"day")} late.`:""}</p>`}
    <p>You earned ${n.xp} experience.</p>${n.level?`<h3>Level ${n.level}</h3><p>${e.length?`Now available: ${e.join(", ")}.`:"Harder jobs are on their way."}</p><p>You have ${Di(go(j),"skill point")} to spend at the computer.</p>`:""}`,[["ok","Next"]])}var U0={book:Md,pause:uh,away:()=>Rs("room"),"go-on":oM,"new-shop":rM,settings:L0,tab:n=>{de.tab=n,mt(),Be("page").scrollTop=0},mode(n){de.mode=n,de.held=null,de.focus=null,At().pc.on&&(At().pc.on=!1,de.screen="",de.light=""),mt()},hold(n){if(n.startsWith("coolant-")){let i=n.slice(8);return de.held=de.held?.coolant===i?null:{coolant:i},de.focus=null,mt()}let e=n==="panel"||n==="paste"?n:j.items[n],{pc:t}=At();if(e.id){let i=_n.filter(s=>Xt[s].type===ge[e.id].type).map(s=>rs(t,e.id,s));if(i.every(Boolean))return un(i.at(-1))}de.held=de.held===e?null:e,de.focus=null,mt()},bench:n=>{Ea(Number(n)),mt()},colour(n){At().pc.glow.color=n,It.cable(),mt()},sync(){let{glow:n}=At().pc;n.fault==="odd"?(n.fault="",It.good()):It.cable(),mt()},count(){let{glow:n}=At().pc;n.fault==="half"?(n.fault="",It.good()):It.cable(),mt()},power:aM,scan:()=>u0("scan"),mark:()=>u0("mark"),finish:lM,async giveup(){let n=At(),e=n.type==="flip",t=Fh(n);await fi(e?"<h2>Break it for parts?</h2><p>Every part goes into your stock, working or not.</p>":`<h2>Send it back unfinished?</h2><p>${n.name} gives you one star${n.deposit?` and gets the ${yt(n.deposit)} deposit back`:""}.</p>${t?`<p class="bad">Parts are missing from the PC. You will be charged ${yt(t)} for them.</p>`:""}`,[["yes",e?"Break it up":"Give up"],["","Keep working"]])&&(kh(j,n),Ea(j.bench),j.jobs.length?mt():Rs("room"))},accept(n){let e=_f(j,Number(n));if(e)return un(e);It.knock(),un("Someone knocks, and leaves a PC."),mt()},used(n){let e=Rf(j,Number(n));if(e)return un(e);It.knock(),un("It is yours now. For better or worse."),mt()},type:n=>{de.type=n,mt()},add:n=>{de.basket.push(n),It.cable(),mt()},drop:n=>{de.basket.splice(n,1),mt()},buy(n){let e=yf(j,de.basket,n);if(e)return un(e);de.basket=[],It[n==="fast"?"bell":"cable"](),un(n==="fast"?"A courier drops the parts in your stock.":"Ordered for tomorrow."),mt()},sell(n){let e=j.items[n];de.held===e&&(de.held=null),vf(j,e),It.cable(),mt()},fit(n){let e=!Ui(j,n),t=wf(j,n);if(t)return un(t);It[e?"hammer":"click"](),mt()},show(){let n=At();Tf(j,n)&&(It.good(),Ea(j.bench),un(Sd(j.display.at(-1))),j.jobs.length?mt():Rs("room"))},unshow:n=>R0(Number(n)),upgrade(n){let e=bf(j,n);if(e)return un(e);It.good(),mt()}};document.addEventListener("click",n=>{let e=n.target.closest("button[data-act]");e&&!(de.busy&&e.dataset.act!=="tab")&&U0[e.dataset.act](e.dataset.id)});var Ed=!1;addEventListener("pointerdown",()=>{Ed=!0},!0);addEventListener("keydown",()=>{Ed=!1},!0);document.addEventListener("input",n=>{let{act:e}=n.target.dataset,t=n.target.checked;e==="effect"&&(At().pc.glow.effect=n.target.value,Ed&&n.target.blur(),mt()),e==="fits"&&(de.fitsOnly=t,mt()),e==="sound"&&(Pn.sound=t,gd()),e==="music"&&(Pn.music=t,gd()),e==="volume"&&(Pn.volume=Number(n.target.value),gd()),e==="high"&&(Pn.high=t,_d()),e==="mouse"&&(Pn.mouse=Number(n.target.value),_d()),e==="full"&&(t?document.documentElement.requestFullscreen():document.exitFullscreen()).catch(()=>{n.target.checked=!t})});addEventListener("keydown",n=>{n.repeat||de.busy||!ji()||Be("dialog").open||n.ctrlKey||n.metaKey||n.altKey||n.target.closest?.("select")||(n.code==="KeyE"&&(de.view==="room"?Ke.use():Rs("room")),n.code==="KeyN"&&Md(),n.key==="Escape"&&(de.view==="room"?uh():Rs("room")),de.view==="bench"&&/^Digit[1-4]$/.test(n.code)&&At()&&U0.mode(Object.keys(d0)[n.code.at(-1)-1]))});function O0(n){let e=Be("stick").getBoundingClientRect(),t=(n.clientX-e.left)/e.width*2-1,i=(n.clientY-e.top)/e.height*2-1,s=Math.max(1,Math.hypot(t,i));t/=s,i/=s,Be("stick").style.setProperty("--x",t),Be("stick").style.setProperty("--y",i),Ke.setStick(t,i)}function cM(){Be("stick").style.setProperty("--x",0),Be("stick").style.setProperty("--y",0),Ke.setStick(0,0)}Be("stick").addEventListener("pointerdown",n=>{Be("stick").setPointerCapture(n.pointerId),O0(n)});Be("stick").addEventListener("pointermove",n=>{n.buttons&&O0(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Be("stick").addEventListener(n,cM);Be("job").addEventListener("toggle",n=>{de.jobShut=!n.target.open},!0);addEventListener("pagehide",()=>{ji()&&lr()});_d();I0();p0&&fi("<h2>Your shop could not be opened</h2><p>The save is damaged. A copy has been kept in this browser, and you can start a new shop.</p>");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
