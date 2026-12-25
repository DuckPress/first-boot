(()=>{var ee={ember2:{type:"cpu",name:"Ember 2",price:80,level:1,socket:"E1",speed:75,watts:55},ember3:{type:"cpu",name:"Ember 3",price:110,level:1,socket:"E1",speed:95,watts:65},ember5:{type:"cpu",name:"Ember 5",price:190,level:2,socket:"E1",speed:150,watts:105},ember5x:{type:"cpu",name:"Ember 5X",price:235,level:3,socket:"E1",speed:165,watts:110},ember7:{type:"cpu",name:"Ember 7",price:290,level:4,socket:"E1",speed:185,watts:125},volt3:{type:"cpu",name:"Volt 3",price:175,level:3,socket:"V2",speed:140,watts:65},volt5:{type:"cpu",name:"Volt 5",price:240,level:3,socket:"V2",speed:170,watts:95},volt7:{type:"cpu",name:"Volt 7",price:380,level:5,socket:"V2",speed:210,watts:120},volt7c:{type:"cpu",name:"Volt 7 Cool",price:410,level:6,socket:"V2",speed:200,watts:75},volt9:{type:"cpu",name:"Volt 9",price:560,level:7,socket:"V2",speed:250,watts:170},volt9x:{type:"cpu",name:"Volt 9X",price:760,level:9,socket:"V2",speed:290,watts:190},moss:{type:"board",name:"Moss E1",price:70,level:1,socket:"E1",ram:"DDR4",fans:1,rgb:0,argb:0,short:!0,tones:["green","blue"],about:"office board"},slate:{type:"board",name:"Slate E1",price:90,level:1,socket:"E1",ram:"DDR4",fans:2,rgb:1,argb:0,short:!0,tones:["black","grey"],about:"budget board"},slatepro:{type:"board",name:"Slate Pro E1",price:140,level:3,socket:"E1",ram:"DDR4",fans:3,rgb:1,argb:1,tones:["grey","brown","black"],about:"tough board"},flint:{type:"board",name:"Flint V2",price:125,level:3,socket:"V2",ram:"DDR5",fans:1,rgb:1,argb:1,tones:["black","grey","cyan"],about:"everyday board"},basalt:{type:"board",name:"Basalt V2",price:160,level:3,socket:"V2",ram:"DDR5",fans:2,rgb:0,argb:2,leds:12,tones:["white","silver","wood"],about:"studio board"},basaltpro:{type:"board",name:"Basalt Pro V2",price:245,level:6,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:3,leds:20,tones:["black","silver"],about:"flagship board"},veil:{type:"board",name:"Veil V2",price:220,level:7,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:2,tones:["white","silver"],about:"clean-front board"},anvil:{type:"board",name:"Anvil V2",price:330,level:9,socket:"V2",ram:"DDR5",fans:3,rgb:0,argb:2,leds:8,tones:["black","brass"],about:"overclocking board"},swift8:{type:"ram",name:"Swift 8 GB",price:30,level:1,ram:"DDR4",gb:8,tall:31,bare:!0,color:2779973,tones:["green"]},swift16:{type:"ram",name:"Swift 16 GB",price:55,level:1,ram:"DDR4",gb:16,tall:35,color:2303787,tones:["black"]},swift16w:{type:"ram",name:"Swift Glow 16 GB",price:72,level:3,ram:"DDR4",gb:16,tall:44,leds:10,color:15659248,tones:["white"]},swift32:{type:"ram",name:"Swift 32 GB",price:105,level:3,ram:"DDR4",gb:32,tall:35,color:11740702,tones:["red","black"]},flux16:{type:"ram",name:"Flux 16 GB",price:85,level:3,ram:"DDR5",gb:16,tall:35,color:2303787,tones:["black"]},flux32:{type:"ram",name:"Flux 32 GB",price:150,level:5,ram:"DDR5",gb:32,tall:44,leds:12,color:2896182,tones:["black","grey"]},flux32w:{type:"ram",name:"Flux Glow 32 GB",price:168,level:5,ram:"DDR5",gb:32,tall:44,leds:12,color:15922420,tones:["white"]},flux64:{type:"ram",name:"Flux 64 GB",price:290,level:8,ram:"DDR5",gb:64,tall:56,leds:12,color:10134699,tones:["silver","black"]},pika40:{type:"gpu",name:"Pika 40",price:110,level:1,speed:45,watts:60,length:168,high:115,thick:40,noise:27,shape:"single",color:10135472,tones:["black","silver"]},pika50:{type:"gpu",name:"Pika 50",price:160,level:1,speed:60,watts:75,length:200,high:115,thick:40,noise:29,shape:"single",color:15328472,tones:["black"]},pika60:{type:"gpu",name:"Pika 60",price:250,level:1,speed:90,watts:150,length:230,high:123,thick:50,noise:31,shape:"dual",color:15774761,tones:["black","yellow"]},lynx65:{type:"gpu",name:"Lynx 65",price:340,level:2,speed:115,watts:180,length:260,high:111,thick:40,noise:33,shape:"blower",color:7323616,tones:["black","blue"]},lynx70:{type:"gpu",name:"Lynx 70",price:450,level:3,speed:140,watts:220,length:290,high:134,thick:51,noise:33,shape:"dual",color:4168664,tones:["black","blue"]},lynx70q:{type:"gpu",name:"Lynx 70 Quiet",price:510,level:4,speed:140,watts:200,length:305,high:138,thick:65,noise:25,shape:"triple",shell:15264746,color:9413526,tones:["white","silver"]},lynx80:{type:"gpu",name:"Lynx 80",price:620,level:4,speed:170,watts:270,length:315,high:138,thick:65,noise:34,shape:"triple",leds:14,color:3108784,tones:["black","grey"]},lynx80w:{type:"gpu",name:"Lynx 80 Hydro",price:780,level:8,speed:178,watts:270,length:260,high:153,thick:29,noise:0,shape:"water",water:!0,color:14015970,tones:["silver","black"]},tiger85:{type:"gpu",name:"Tiger 85",price:750,level:5,speed:190,watts:300,length:304,high:137,thick:40,noise:35,shape:"slim",leds:10,color:15764043,tones:["black","silver"]},tiger90:{type:"gpu",name:"Tiger 90",price:900,level:6,speed:215,watts:340,length:340,high:142,thick:68,noise:36,shape:"flagship",leds:20,color:14837820,tones:["black","red"]},tiger95:{type:"gpu",name:"Tiger 95",price:1400,level:9,speed:260,watts:420,length:355,high:149,thick:75,noise:37,shape:"flagship",leds:24,color:12724269,tones:["black","red"]},brick450:{type:"psu",name:"Brick 450",price:45,level:1,watts:450,noise:28,grade:"bare"},brick550:{type:"psu",name:"Brick 550",price:60,level:1,watts:550,noise:28,grade:"bare"},brick650:{type:"psu",name:"Brick 650",price:80,level:2,watts:650,noise:27,grade:"black"},hush650:{type:"psu",name:"Hush 650",price:125,level:3,watts:650,noise:15,grade:"white"},brick750:{type:"psu",name:"Brick 750",price:100,level:3,watts:750,noise:27,grade:"black"},hush850:{type:"psu",name:"Hush 850",price:175,level:5,watts:850,noise:15,grade:"white"},brick1000:{type:"psu",name:"Brick 1000",price:170,level:5,watts:1e3,noise:28,grade:"best"},brick1200:{type:"psu",name:"Brick 1200",price:240,level:8,watts:1200,noise:29,grade:"best"},puck:{type:"cooler",name:"Puck",price:20,level:1,resist:.42,height:47,noise:38,shape:"round",tones:["silver","black"]},disc:{type:"cooler",name:"Saucer",price:35,level:1,resist:.36,height:75,noise:35,shape:"flat",tones:["silver","black"]},petal:{type:"cooler",name:"Petal",price:45,level:2,resist:.34,height:62,noise:33,shape:"flower",tones:["pink","silver"]},tower:{type:"cooler",name:"Tower",price:60,level:2,resist:.28,height:150,noise:28,shape:"tower",tones:["silver","black"]},arch:{type:"cooler",name:"Archway",price:75,level:3,resist:.29,height:134,noise:26,shape:"arch",tones:["black","silver"]},whisper:{type:"cooler",name:"Whisper Tower",price:95,level:4,resist:.3,height:152,noise:20,shape:"tower",pair:!0,tones:["white","silver"]},twin:{type:"cooler",name:"Twin Peak",price:85,level:4,resist:.25,height:155,noise:30,shape:"dual",tones:["black","silver"]},drift240:{type:"cooler",name:"Drift 240",price:110,level:4,resist:.2,height:55,noise:27,shape:"aio",rad:240,leds:12,tones:["black"]},glacier:{type:"cooler",name:"Glacier",price:110,level:5,resist:.22,height:165,noise:27,shape:"dual",tones:["silver","blue"]},monolith:{type:"cooler",name:"Monolith",price:110,level:5,resist:.44,height:158,noise:0,shape:"fanless",tones:["black"]},drift280:{type:"cooler",name:"Drift 280",price:130,level:5,resist:.19,height:55,noise:26,shape:"aio",rad:280,leds:12,white:!0,tones:["white"]},drift360:{type:"cooler",name:"Drift 360",price:160,level:6,resist:.18,height:55,noise:25,shape:"aio",rad:360,leds:16,tones:["black"]},frost:{type:"cooler",name:"Frostbite",price:135,level:8,resist:.21,height:168,noise:25,shape:"dual",leds:10,tones:["black","grey"]},tidepool:{type:"cooler",name:"Tidepool loop kit",price:750,level:8,resist:.18,height:40,noise:22,shape:"loop",rad:360,loop:!0,leds:14,tones:["silver","black"]},dash250:{type:"ssd",name:"Dash 250 GB",price:30,level:1,gb:250},dash500:{type:"ssd",name:"Dash 500 GB",price:45,level:1,gb:500},dash1000:{type:"ssd",name:"Dash 1 TB",price:75,level:1,gb:1e3},dash2000:{type:"ssd",name:"Dash 2 TB",price:130,level:2,gb:2e3,sink:!0},dash4000:{type:"ssd",name:"Dash 4 TB",price:280,level:5,gb:4e3,sink:!0},dash8000:{type:"ssd",name:"Dash 8 TB",price:620,level:8,gb:8e3,sink:!0},crate:{type:"case",name:"Crate",price:65,level:1,maxGpu:300,maxCooler:160,maxRad:0,look:1,air:.06,hush:0,front:"office",color:14274746,tones:["beige"]},harbor:{type:"case",name:"Harbor",price:95,level:2,maxGpu:360,maxCooler:170,maxRad:280,look:2,air:.055,hush:0,front:"panel",color:3498106,tones:["blue"]},ember:{type:"case",name:"Coral",price:95,level:3,maxGpu:360,maxCooler:170,maxRad:280,look:2,air:.055,hush:0,front:"mesh",color:12731706,tones:["red"]},gust:{type:"case",name:"Gust",price:120,level:3,maxGpu:365,maxCooler:170,maxRad:360,look:2,air:.04,hush:0,front:"mesh",color:2303787,tones:["black"]},cocoon:{type:"case",name:"Cocoon",price:145,level:4,maxGpu:350,maxCooler:168,maxRad:280,look:2,air:.07,hush:5,front:"padded",color:4541520,tones:["grey","black"]},walnut:{type:"case",name:"Walnut",price:190,level:5,maxGpu:355,maxCooler:168,maxRad:280,look:3,air:.055,hush:2,front:"wood",color:2367775,tones:["wood","black","brass"]},peony:{type:"case",name:"Peony",price:160,level:5,maxGpu:360,maxCooler:170,maxRad:360,look:3,air:.05,hush:0,front:"mesh",color:15770559,tones:["pink"]},arctic:{type:"case",name:"Arctic",price:175,level:5,maxGpu:365,maxCooler:170,maxRad:360,look:3,air:.045,hush:0,front:"smoked",color:15856886,tones:["white"]},whiff:{type:"fan",name:"Whiff fan",price:10,level:1,air:1,noise:27,blades:7,color:3818057,tones:["black"]},breeze:{type:"fan",name:"Breeze fan",price:18,level:2,air:1.2,noise:22,blades:9,color:14673126,frame:15659248,tones:["white"]},gale:{type:"fan",name:"Gale fan",price:26,level:3,air:1.9,noise:32,blades:9,color:11740702,tones:["red","black"]},moth:{type:"fan",name:"Moth fan",price:32,level:4,air:1.1,noise:14,blades:7,ring:!0,color:9413526,frame:5660506,tones:["grey","green"]},aurora:{type:"fan",name:"Halo fan",price:40,level:4,air:1.4,noise:20,blades:7,leds:16,plug:5,color:3818057,tones:["black"]},auroraw:{type:"fan",name:"Halo fan, white",price:42,level:5,air:1.4,noise:20,blades:7,leds:16,plug:5,color:15133420,frame:15922420,tones:["white"]},prism:{type:"fan",name:"Prism fan",price:58,level:7,air:1.5,noise:21,blades:9,ring:!0,leds:40,plug:5,color:3818057,tones:["black","silver"]},dots:{type:"strip",name:"Dot strip",price:8,level:2,leds:10,plug:12,length:300},glowline:{type:"strip",name:"Glowline strip",price:18,level:3,leds:28,plug:5,length:400},silk:{type:"strip",name:"Silk strip",price:30,level:5,leds:44,plug:5,length:430},hub:{type:"hub",name:"Light hub",price:28,level:3},sleeveb:{type:"sleeve",name:"Black cable set",price:25,level:2,color:1777443,tones:["black"]},sleevew:{type:"sleeve",name:"White cable set",price:28,level:3,color:15790574,tones:["white"]},sleever:{type:"sleeve",name:"Red cable set",price:28,level:3,color:11740702,tones:["red"]},sleevep:{type:"sleeve",name:"Pink cable set",price:30,level:4,color:15765428,tones:["pink"]},sleevec:{type:"sleeve",name:"Copper cable set",price:32,level:4,color:11038780,tones:["brown","brass"]},sleeveg:{type:"sleeve",name:"Lit cable set",price:65,level:6,leds:108,lit:!0,color:15133420,tones:["white"]}},os={case:"Cases",psu:"Power supplies",board:"Motherboards",cpu:"Processors",cooler:"Coolers",fan:"Case fans",ram:"Memory",ssd:"Storage",gpu:"Graphics cards",strip:"Light strips",hub:"Light hubs",sleeve:"Cable sets"},Zy=n=>n>=1e3?`${n/1e3} TB`:`${n} GB`,Lr=n=>n.tones?`, ${n.tones.join(" and ")}`:"",ma=n=>n.leds?", lit":"";function Oi(n){switch(n.type){case"cpu":return`Socket ${n.socket}, speed ${n.speed}, ${n.watts} W`;case"board":return`Socket ${n.socket}, ${n.ram}, ${n.fans} fan plug${n.fans>1?"s":""}, light plugs: ${[n.rgb&&`${n.rgb} \xD7 12 V`,n.argb&&`${n.argb} \xD7 5 V`].filter(Boolean).join(", ")||"none"}. ${n.about[0].toUpperCase()}${n.about.slice(1)}${Lr(n)}${ma(n)}`;case"ram":return`${n.ram}, one stick, ${n.tall} mm tall${Lr(n)}${ma(n)}`;case"gpu":return`Speed ${n.speed}, ${n.watts} W, ${n.length} mm, ${n.noise} dB${Lr(n)}${ma(n)}${n.water?". Needs a water loop":""}`;case"psu":return`${n.watts} W, ${n.noise} dB, ${{bare:"loose coloured wires",black:"black cables",white:"white",best:"socket panel"}[n.grade]}`;case"cooler":return`${n.rad?`${n.rad} mm radiator`:`${n.height} mm tall`}, ${n.resist<.24?"best":n.resist<.32?"strong":"basic"} cooling, ${n.noise?`${n.noise} dB`:"silent"}${Lr(n)}${ma(n)}`;case"ssd":return`${Zy(n.gb)}${n.sink?", with heatsink":""}`;case"case":return`Looks ${"\u2605".repeat(n.look)}, cards to ${n.maxGpu} mm, coolers to ${n.maxCooler} mm, ${n.maxRad?`radiators to ${n.maxRad} mm`:"no radiators"}${Lr(n)}${n.air<.05?", airy":""}${n.hush?", padded walls":""}`;case"fan":return`${n.air>=1.6?"Strong":n.air>=1.2?"Good":"Gentle"} airflow, ${n.noise} dB${Lr(n)}${n.leds?`, ${n.leds} lights (5 V)`:""}`;case"strip":return`${n.length} mm, ${n.leds} lights, ${n.plug} V plug${n.plug===12?". One colour at a time, dots show":n.leds>40?". Perfectly smooth":". Smooth"}`;case"hub":return"Runs 200 lights from the power supply, 5 V plugs";case"sleeve":return`Dresses the power cables${Lr(n)}${ma(n)}`}}var hd={bench:"At the bench",nose:"A nose for faults",shop:"Front of house"},rn={quick:{branch:"bench",name:"Power screwdriver",price:200,level:2,text:"Screws turn three times faster."},auto:{branch:"bench",needs:"quick",name:"Auto screwdriver",price:700,level:5,text:"One click does every screw on a part."},cables:{branch:"bench",needs:"quick",name:"Cable kit",price:350,level:3,text:"One click plugs in every cable."},neat:{branch:"bench",needs:"cables",name:"Neat by nature",text:"Cables are tied back as soon as the last one is in."},stylist:{branch:"bench",needs:"neat",name:"Eye for colour",text:"Customers pay half as much again for a PC that looks great."},prep:{branch:"bench",name:"Second screen",text:"Virus scans and FrameMark take half as long."},blower:{branch:"bench",needs:"prep",name:"Air blower",price:250,level:4,text:"One click clears all the dust."},ear:{branch:"nose",name:"Good ear",text:"When a PC will not run, you can tell how many things are wrong."},tester:{branch:"nose",needs:"ear",name:"Part tester",price:300,level:3,text:"Shows which parts are faulty when you point at them, and in your stock."},salvage:{branch:"nose",needs:"tester",name:"Salvage",text:"Used parts sell for 40% of their price, not 25%."},eye:{branch:"nose",needs:"ear",name:"Trained eye",text:"You can tell how many things are wrong with a used PC before you buy it."},restorer:{branch:"nose",needs:"eye",name:"Restorer",text:"Used PCs you repair sell for 10% more."},charm:{branch:"shop",name:"Warm welcome",text:"Tips are half as big again."},shelf:{branch:"shop",needs:"charm",name:"Bigger shelf",price:400,level:4,text:"Take five jobs at once, not three."},word:{branch:"shop",needs:"charm",name:"Word gets round",text:"One more email every morning."},patience:{branch:"shop",needs:"word",name:"Patient customers",text:"Every new job gets one more day, except rush jobs."},trade:{branch:"shop",name:"Trade account",text:"Next-day delivery is free, and right now costs half."},bulk:{branch:"shop",needs:"trade",name:"Bulk prices",text:"New parts cost 5% less."}};var ud=`Aisha Abel Adaeze Agnes Ahmad Aiko Alejandro Amara Amir Ana Anders Anika Arjun Astrid Ayo Beatriz Ben Bilal Bjorn Bronwyn
Carlos Chidi Chloe Ciara Dalia Daniel Dewi Diego Dmitri Ebele Elif Emeka Enzo Esi Eun-ji Farah Fatima Felix Freya Gabriela
Goran Greta Hana Haruto Hassan Helga Hugo Ibrahim Ines Ingrid Isabel Ivan Jamal Jasper Javier Jia Jin Joao Kai Kamala
Kateryna Keira Khadija Kofi Lars Layla Leila Lena Liam Linh Lucia Maja Malik Marek Mateo Mei Mila Minh Mohini Nadia
Naveen Ngozi Nikolai Noor Nora Obinna Olga Omar Oscar Paolo Pedro Petra Pia Priya Quinn Rafael Rania Ravi Rosa Ruth
Sam Sanjay Sanna Selam Siti Sofia Stefan Tala Tara Tariq Tomas Tuan Uma Valentina Victor Wei Yara Yusuf Zanele Zoe`.split(/\s+/),Os={"Mrs Okafor":{likes:["virus","dust","tuneup"],hello:"Dear young person,",warm:"You did such a lovely job last time. I have told my whole choir.",cold:"I am giving you one more chance. My nephew says I should not.",bye:"Kind regards, Mrs Okafor",joy:"Oh, you clever thing. I shall sing about this on Sunday.",cross:"I see. I shall have to ring my nephew."},"Big Dave":{likes:["score","loud","hot"],hello:"ALRIGHT MATE",warm:"LAST ONE WAS SPOT ON. TOP WORK",cold:"NOT BEING FUNNY BUT LAST TIME WAS ROUGH",bye:"CHEERS, DAVE",joy:"GET IN! LOOK AT THAT! COME HERE, YOU!",cross:"NAH MATE. NAH."},"Professor Lindqvist":{likes:["cpu","ram","storage"],hello:"To the technician.",warm:"Your previous work was, statistically, excellent.",cold:"I have documented the shortcomings of your previous work. Please improve upon them.",bye:"Prof. E. Lindqvist",joy:"Remarkable. I have no corrections.",cross:"I shall be writing this down."},Pixelpanda:{likes:["score","case","style","lights"],hello:"hiii",warm:"chat still talks about how good my pc runs now",cold:"so last time was kind of not it?",bye:"ok thx, pixelpanda",joy:"omg. OMG. clip that",cross:"oh. ok. that is a choice"},"Mr Tan":{likes:["replace","diagnose","storage"],hello:"Hello.",warm:"Last time was good. No complaints.",cold:"Last time was not good.",bye:"Tan.",joy:"Good.",cross:"Not good."},"Aunt Marisol":{likes:["dust","case","virus"],hello:"Hola, my dear!",warm:"Everyone at dinner asked who fixed it. I said, a genius.",cold:"I am not angry. I am only disappointed.",bye:"Kisses, Marisol",joy:"Ay, precious! You are too thin. I will bring food.",cross:"It is fine. No, no. It is fine."},Vesper:{likes:["double","diagnose","hot"],hello:"It is happening again.",warm:"You silenced it last time. I was grateful.",cold:"Last time, you did not listen to it.",bye:"V.",joy:"It is quiet now. Do you hear that? No. Exactly.",cross:"It is still in there. I can tell."},"Coach Bruno":{likes:["ram","cpu","build"],hello:"Let's go, champ!",warm:"You brought the A game last time!",cold:"We lost that last one. Shake it off. Do better.",bye:"Hustle, Coach Bruno",joy:"THAT is what I am talking about! Bring it in!",cross:"Walk it off. Both of us. Walk it off."}},qp={virus:[["Pop-ups everywhere","Every time I open anything, I win another free cruise. Please get rid of whatever this is."],["My mouse has opinions","The pointer moves by itself and opens adverts for hats. I do not even like hats."],["I clicked the thing","It said my PC was slow and offered to fix it for free. It is much slower now."],["Homepage changed itself","My browser speaks a language I do not, and it wants my card number."]],dust:[["Sounds like a hairdryer","It has lived under my bed for three years. Could you give the inside a proper clean?"],["Three cats, one PC","I looked through the vent and something looked back. Please clean it out."],["Workshop PC","It sits next to my table saw. I think it is mostly sawdust by now."]],tuneup:[["Make it like new","It is slow, filthy and full of things I never installed. Give it the full treatment, please."],["Selling it to my brother","He will complain about everything, so I want it clean inside and out. Software too."]],ram:[["Too many tabs","It crawls with a few programs open. I have {now} GB of memory. Please take it to at least {goal} GB."],["Photo editor keeps freezing","The help page says I need {goal} GB of memory. I have {now}. Can you sort it out?"],["Slideshow mode","Switching windows takes so long I make tea. I was told {goal} GB of memory would cure it."]],storage:[["Out of space again","I deleted every photo I could live without. Please fit at least {goal} of storage. I have a backup, so nothing needs copying."],["One game ate my drive","It wants another update and there is nothing left to delete. I would like {goal} or more."],["Wedding videos","I film weddings and I have run out of room for the crying. At least {goal}, please. Everything is backed up."]],replace:[["Dead {part}","A friend tested it and says the {part} has died. It was a {name}. The same or something better, please."],["There was a smell","It was the {part}, a {name}. It is not coming back. Please fit another, no weaker than the old one."]],hot:[["I can fry an egg on it","My legs are sweating from the thing under my desk. Can you get the processor to {goal} \xB0C or lower when it is working hard?"],["Slows down after ten minutes","It starts fast and then wades through glue. A forum told me to ask for {goal} \xB0C or less."],["Attic office","It is warm up here before I even switch it on. I need the processor at {goal} \xB0C or below."]],loud:[["Neighbours have noticed","It sounds like a drone landing. I would like it at {goal} dB or quieter."],["Recording a podcast","Listeners asked who is vacuuming. It must be {goal} dB or less."],["Sleeping baby","The baby sleeps in the same room as my PC. For now. {goal} dB at most, please."]],cpu:[["The program says no","My work software wants a processor with a speed of {goal} or more. Mine is a {name}. Do whatever you have to do."],["Spreadsheet of doom","It has forty thousand rows and it takes an hour. I need a processor rated {goal} or better."]],case:[["It is ugly","The insides are fine. The outside looks like a filing cabinet. Please move everything into a case with at least {goal} for looks."],["It is on camera now","People can see my PC behind me in calls. It needs a new home. {goal} for looks or better, same insides."]],score:[["I need more frames","It scores about {now} in FrameMark. My rival has {goal}. Get me there and I will never mention it again. (I will.)"],["Tournament next week","The organisers want {goal} in FrameMark. I get {now} on a good day."]],build:[["Build me a PC","I want a brand new PC, built by you. Pick whatever you like, as long as it does what I need."],["First ever PC","I have saved since spring. I do not know what any of the parts are called. I trust you."],["Starting a studio","I need a machine that will not embarrass me in front of clients."]],double:[["It got worse","I tried to fix it myself with a video. Now it is broken in a new way as well. Please do not laugh."],["Fell down the stairs","Only the last few steps. It has not been right since."],["Lightning","There was a storm. There was a bang. I would like my PC back."]],style:[["Make it {theme}","The PC is fine. It is just so ugly. I want {words}. And {wish}, please. Change what you need to, but keep it as fast as it is."],["It is for my new room","I painted the whole room to match. The PC has to be {words}. I would love {wish} too."],["My stream needs a backdrop","Picture {words}. That is what I want behind me. Oh, and {wish}."]],showpiece:[["A PC that stops people talking","Build me something from nothing: {words}. With {wish}. I want visitors to walk past the television to look at it."],["The {theme} build","I drew it on a napkin and lost the napkin. It was {words}. It had {wish}. It also needs to be a good PC."]],"lights-odd":[["One of them will not listen","All my lights do one thing and one strip does another. It is like a choir with one drunk."]],"lights-half":[["Half a rainbow","The rainbow runs along and stops in the middle, as if it hit a wall."]],"lights-plug":[["A strip went dark","I moved my desk, and one light strip has not come back on."]],liquid:[["No more fans on fans","I want one of those coolers with the tubes. My {name} looks like a filing cabinet."],["Water. In a computer. On purpose.","My flatmate has liquid cooling and will not shut up about it. Give me the same, but better."]],loop:[["The real thing","Not a box with two hoses. A proper water loop, with a tank, and tubes, and coolant I can see. I know what it costs."],["An aquarium without fish","I want to watch it move. Build me a water loop, and please make sure it does not leak on my carpet."]],"loop-murky":[["Pond water","My loop used to be clear pink. Now something is living in it, and the PC runs hot."]],"loop-leak":[["There is a stain on my desk","It is pink and it was not there on Monday. The PC keeps switching itself off."]],none:[["Completely dead","I press the button and nothing happens at all."],["It has gone quiet","Yesterday it worked. Today it is furniture."]],all:[["Blinks and dies","The lights blink once and then it gives up. My cousin says it is haunted."]],cpuLight:[["Fans but no picture","The fans spin and nothing else happens. I need it for work."],["Pretending to work","It makes all the right noises. The screen disagrees."]],dram:[["Black screen","The fans spin but the screen stays black. It was fine yesterday."],["Moved house","It survived the van. It has not shown a picture since."]],vga:[["No signal","I can hear it start up, but the screen says no signal."],["Monitor is asleep","The PC hums away and the monitor floats a little box around."]],boot:[["White text","It turns on, then shows white text about a missing device."],["It forgot everything","It starts and then asks me where its brain went."]],heat:[["Switches itself off","It runs for a minute and then stops. The side is too hot to touch."],["One minute wonder","I get exactly long enough to type my password."]]},Ql={5:["It works! It actually works!","You are a magician. I am telling everybody.","Is this really the same PC?","I nearly bought a new one. I nearly bought a new one!","My weekend is saved."],4:["That will do nicely. Thank you.","Good as it was. Cheers.","Lovely. I will be back when I break it again."],3:["Well, it is done, I suppose.","I did expect it a bit sooner.","Right. Thanks. I think."],1:["I have been typing on my phone for days.","You know there is another shop, don't you?","I will be honest with you. I am not happy."],style:["I am going to put this in the middle of the room.","Can I take a photo of it? I am going to take a photo of it.","That is the prettiest thing I own now."]},Yp=["Worked last time I tried it. That was a while ago.","My ex left it. Take it away.","House clearance. No idea.","Probably just needs a clean.","Selling because I bought a console.","Bit temperamental. Lovely when it feels like it.","Sold as seen. Please do not call me.","It only did the smoke thing once.","Son says it is broken. Son says a lot of things.","Found in the office when we moved in."],xi={monitor:{title:"On the monitor",text:"They'll tell you what it does. They'll never tell you what's wrong. That's the job."},toolwall:{title:"By the tools",text:"Everything in there is held by something. Nothing worth taking comes out in one go."},bench:{title:"Under the lamp",text:"If it won't come out, something is sitting on it. If it won't go in, read the label again."},shelf:{title:"On the shelf",text:"Dust is a blanket. Computers do not want a blanket."},door:{title:"By the door",text:"Parts come in the night. Patience is cheaper than a courier."},window:{title:"On the window frame",text:"Metal on metal never quite touches. There is a grey paste for that. I once forgot it. Once."},poster:{title:"Behind the poster",text:"Two sticks beat one. But when one goes bad, they look like twins. Send them in alone and see who lies."},desk:{title:"Under the desk",text:"Quiet, cool, cheap. I could always find them two of the three."}},ir={none:{title:"No life at all",text:"Power is a river. Follow it from the wall. It has to arrive somewhere before anything wakes."},all:{title:"One flash, then nothing",text:"The river ran and the town did not wake. Do not blame the river."},cpu:{title:"First light stays on",text:"The thinker is silent. Perhaps it is dead. Perhaps nobody fed it: it has a cable of its own, up in the corner."},dram:{title:"Second light stays on",text:"It woke up and could not remember. There may be two of them. Only one may be guilty."},vga:{title:"Third light stays on",text:"It thinks, it remembers, it cannot draw. Big artists need their own supply."},boot:{title:"Fourth light stays on",text:"All of it works, and it has nowhere to go. Look for the smallest thing on the board."},heat:{title:"Runs, then stops",text:"It is protecting itself. Heat has to climb: chip, paste, metal, fan, out. Find the missing rung."},leak:{title:"Drops where there should be none",text:"Water always tells you where it has been. It never tells you before. Look for the ring that turns under your finger."},trip:{title:"Dies when it works hard",text:"It idles happily and faints when asked to run. Add up what it eats. Then look at who is cooking."}},jp=[["free_cruise_winner.exe","Downloads","today, 03:12"],["holiday_photos.jpg.exe","Downloads","today, 03:14"],["hats4less_toolbar.exe","Browser add-ons","runs all the time"],["pc_speed_booster_FREE.exe","Starts with the PC","runs all the time"],["invoice_unpaid.pdf.exe","Email attachments","yesterday, 23:58"],["definitely_not_a_virus.exe","Downloads","today, 04:01"],["screensaver_kittens.scr","Downloads","runs all the time"],["your_parcel_is_waiting.js","Email attachments","yesterday, 22:40"],["winner_winner.bat","Temporary files","today, 03:13"],["mouse_helper.exe","Starts with the PC","runs all the time"],["homepage_fixer.exe","Browser add-ons","runs all the time"],["read_me_urgent.txt.vbs","Desktop","yesterday, 23:59"]],Zp=[["virus_essay_final_v3.docx","Documents","last week"],["DO_NOT_OPEN.docx","Desktop","on Sunday, after the birthday"],["weird_noise.mp3","Music","last month"],["wedding_speech.docx","Documents","on Friday"],["crack_in_the_wall.jpg","Pictures","on Tuesday"],["bomb_recipe_chilli.txt","Documents","last week"],["secret_santa.xlsx","Documents","in December"],["grandad_1974.jpg","Pictures","yesterday"],["tax_nightmare.pdf","Documents","in April"],["killer_bassline.wav","Music","on Saturday"],["trojan_horse_school_play.jpg","Pictures","in spring"],["passwords_i_forgot.txt","Desktop","on Monday"]],Kp=["New folder","New folder (2)","cat.jpg","cat again.jpg","Taxes","sort this out","CV 2019","Recipes","Game saves","Untitled 7","holiday","Old PC stuff","budget","shopping list","Novel (chapter 1)","Band demos","garden plan","Mum","do later","Do later (old)","Fonts","screenshot 418"],dd={"Mrs Okafor":{wall:["#7a3f7a","#e0a84f"],files:["Choir rota","Hymns","HOW TO PRINT","My nephew","Funeral cakes"]},"Big Dave":{wall:["#a82f2f","#1f1f1f"],files:["LADS","FANTASY LEAGUE","BBQ","VAN","PASSWORD IS DAVE"]},"Professor Lindqvist":{wall:["#33473a","#c9c4b6"],files:["Corrections","Corrections to corrections","Lecture 114","Complaints (sent)","Moss"]},Pixelpanda:{wall:["#ff7ac2","#5b4bd6"],files:["clips","CLIPS real","overlay v9","emotes","taxes lol"]},"Mr Tan":{wall:["#dcdcd6","#b9bdbb"],files:["Files"]},"Aunt Marisol":{wall:["#e2683c","#ffc83d"],files:["Nietos","Recetas","Sobrina wedding","Sobrina wedding 2","Fotos fotos fotos"]},Vesper:{wall:["#0c0b10","#2a2140"],files:["it","recordings","recordings (listening)","3:33"]},"Coach Bruno":{wall:["#2f7a4a","#f4f1ea"],files:["PLAYBOOK","Whistle sounds","Halftime speech","Knees","Champions 2011"]},"R.":{wall:["#8a7a5c","#d8cbb0"],files:["First one","Notes","Notes (lost)","For whoever is next"]}},Ui=[["YOU WON!","A free cruise. Again. Click before midnight.","CLAIM CRUISE"],["HATS. HATS. HATS.","90% off every hat. You looked at a hat once.","MORE HATS"],["Your PC is SLOW","We made it slow. We can make it fast.","FIX MY PC"],["Hot spanners in your area","They want to meet your bolts.","SHOW ME"],["WARNING","Your mouse has expired. Renew it today.","RENEW MOUSE"]],Jp=[["Royal Office of Funds","YOUR INHERITANCE OF 40 MILLION","Dear Beloved, I am a prince and also a lawyer. Kindly send one graphics card so I can release your money."],["Hats 4 Less","We miss you","You have never bought a hat from us. It is not too late. It is nearly too late."],["Synergy Dave","Quick question","Have you ever thought about scaling your repair journey? I have a course. The course is about selling courses."],["Cable Appreciation Society","Newsletter no. 214","This month: braided or plain? The debate that split the committee. Also, we need a new committee."],["Definitely Your Bank","Verify you're account","We noticed you have a account. Please reply with all your numbers, any order is fine."],["Thermal Paste Monthly","Pea, line, or cross?","Our readers have written in. Please stop writing in."],["Lost Property","Is this your screw?","Found one small screw. If you built a PC and had one left over, it is probably yours. You may want to check."],["The Kettle Museum","Half-price Tuesdays","See over eleven kettles. Some are hot."]],Qp=[["Thank you!","Still working. I check every morning, just to enjoy it."],["Quick note","My brother asked who fixed my PC. I said I would only tell him for ten dollars."],["You did it","I have not called it a rude name once this week."],["It is so quiet","I can hear my fridge now. Do you fix fridges?"]];var as=[{name:"New in town",at:0},{name:"Known on the street",at:12},{name:"Trusted",at:40},{name:"Talk of the town",at:85},{name:"Best in the city",at:140}],fd=[0,-4,-2,0,1,2],e0=3,Fi={first:{name:"First of many",text:"Send back your first PC.",cash:50,of:1,now:n=>n.tally.served},streak:{name:"Five in a row",text:"Five customers running give you five stars.",cash:150,of:5,now:n=>n.tally.best},counter:{name:"Face to face",text:"Serve ten people at the counter.",cash:200,of:10,now:n=>n.tally.counter},notes:{name:"His handwriting",text:"Find every note the old owner left.",cash:150,of:Object.keys(xi).length,now:n=>Object.keys(xi).filter(e=>n.notes.includes(e)).length},rush:{name:"Against the clock",text:"Finish five rush jobs in time.",cash:200,of:5,now:n=>n.tally.rush},flip:{name:"Second life",text:"Repair and sell three used PCs.",cash:200,of:3,now:n=>n.tally.flips},friends:{name:"The usual crowd",text:"Leave four regulars delighted on their latest visit.",cash:300,of:4,now:n=>Object.keys(Os).filter(e=>n.regulars[e]?.last===5).length},show:{name:"Show-off",text:"Send back a PC with a style score of 90.",cash:250,of:90,now:n=>n.tally.style},faults:{name:"Seen it all",text:"Fill the fault pages of your notebook.",cash:300,of:Object.keys(ir).length,now:n=>Object.keys(ir).filter(e=>n.notes.includes(`fault:${e}`)).length},loop:{name:"Plumber",text:"Finish a water loop job.",cash:300,of:1,now:n=>n.tally.loops},proper:{name:"A proper shop",text:"Own the second bench and the display window.",cash:300,of:2,now:n=>["bench2","window"].filter(e=>n.fit.owned.includes(e)).length},fifty:{name:"Fifty PCs",text:"Send back fifty PCs.",cash:500,of:50,now:n=>n.tally.served}},ec=8,yi=[{type:"build",wants:"noise",bonus:400,xp:250,days:6,subject:"R.: a quiet one",text:"So it is true. They say the best shop in the city is mine. Was mine. I need three PCs, for a room where children will learn to do what you do. The first must be quiet, so they can hear the teacher.",thanks:"Listen to that. Exactly. Nothing at all. I will be back tomorrow for the second one."},{type:"build",wants:"style",bonus:700,xp:300,days:6,subject:"R.: one to stare at",text:"The second goes by the door. It has to make a ten-year-old let go of a parent's hand and walk in. I never could do pretty. You can.",thanks:"Well, look at that. I would have walked in. Tomorrow I will bring you the last one. It is not a new one."},{type:"double",wants:"",bonus:0,xp:500,days:8,subject:"R.: my first one",text:"This is the first PC I ever built. It has not started for years, and I could never bring myself to find out why. Everything that can be wrong with it probably is. Make it start. Just once is fine.",thanks:""}],pd=["He presses the button himself. The lights run down the board, one, two, three, four, and the screen comes on. He does not say anything for a while.","You heard it, didn't you? What was wrong. Nobody ever tells you. That's the job.","Keep it. Put it where people can see it. The shop was always going to be yours, I was only looking after it."];var ga={paint:"Paint",floor:"Floor",lamps:"Lamps",sleeves:"Work clothes"},Dt={teal:{kind:"paint",name:"Old teal",tone:6261900,appeal:0},cream:{kind:"paint",name:"Fresh cream",tone:14207920,price:150,level:1,appeal:1},brick:{kind:"paint",name:"Warm terracotta",tone:11100234,price:150,level:1,appeal:1},forest:{kind:"paint",name:"Forest green",tone:4219211,price:200,level:2,appeal:1},navy:{kind:"paint",name:"Midnight blue",tone:3426923,price:200,level:2,appeal:1},slate:{kind:"paint",name:"Charcoal",tone:4672336,price:300,level:4,appeal:2},boards:{kind:"floor",name:"Old floorboards",tex:"floor",tile:9,rough:.55,appeal:0},lino:{kind:"floor",name:"Checked lino",tex:"lino",tile:6,rough:.35,price:350,level:2,appeal:1},concrete:{kind:"floor",name:"Polished concrete",tex:"concrete",tile:11,rough:.3,price:900,level:3,appeal:2},oak:{kind:"floor",name:"Oak herringbone",tex:"herringbone",tile:7,rough:.45,price:2600,level:6,appeal:3},shades:{kind:"lamps",name:"Old tin shades",tone:16769200,bright:1,appeal:0},globes:{kind:"lamps",name:"Glass globes",tone:16767392,bright:1.25,price:300,level:2,appeal:1},panels:{kind:"lamps",name:"Studio panels",tone:15922431,bright:1.6,price:1800,level:5,appeal:2},rolled:{kind:"sleeves",name:"Rolled-up shirt",tone:12079919,short:!0,appeal:0},denim:{kind:"sleeves",name:"Denim shirt",tone:4679564,price:40,level:1,appeal:0},hoodie:{kind:"sleeves",name:"Grey hoodie",tone:7173240,price:40,level:1,appeal:0},coat:{kind:"sleeves",name:"White lab coat",tone:15330282,price:80,level:2,appeal:0},black:{kind:"sleeves",name:"Smart black shirt",tone:2435116,price:80,level:3,appeal:0},bench2:{kind:"extra",name:"Second bench",text:"Room for one more PC, by the back wall.",price:1200,level:3,appeal:0},window:{kind:"extra",name:"Display window",text:"Show off two PCs of your own. The better they look, the more people notice.",price:1800,level:4,appeal:1},annex:{kind:"extra",name:"The shop next door",text:"It has stood empty for years. Knock through the back wall for a showroom with four more of your own PCs, and room for two more jobs. It adds $400 a week to the rent.",price:12e3,level:7,appeal:2,needs:"window"}},md={window:2,annex:4};var jn={heat:{name:"Heatwave",from:4,level:3,types:["hot","dust"],extra:.2,say:"It is the hottest day of the year. PCs all over town are cooking.",title:"Phew! City melts",text:"Shops have sold out of ice, fans and patience. Computers are switching themselves off in protest, and people will pay a little more to have theirs cooled down."},storm:{name:"After the storm",from:4,level:2,types:["diagnose","replace","double"],extra:0,say:"There was a storm last night. A lot of PCs did not survive it.",title:"Lightning strikes twice, then again",text:"Last night's storm has left half the street without a working computer. The other half had theirs unplugged, and will not stop saying so."},cut:{name:"Power cut",from:5,level:2,types:[],extra:0,say:"The power company is digging up the road. The electricity will go off for a while later today.",title:"Street to go dark while road is dug up",text:"The power will be off for an hour or two around the middle of the day. Anything with a plug will have to wait. Anything with a screwdriver will not."},sale:{name:"Sale at Parts & Parcel",from:4,level:2,types:[],extra:0,off:.15,say:"Parts & Parcel has 15% off everything, today only.",title:"Parts & Parcel slashes prices",text:"Fifteen per cent off everything until closing time. \u201CWe ordered too much,\u201D says owner. \u201CPlease. There is no room to sit down.\u201D"},market:{name:"Market day",from:6,level:3,types:[],extra:0,visitors:3,tips:2,say:"It is market day. The street is full, and everybody is in a good mood.",title:"Biggest market of the year",text:"Stalls stretch from the church to the red door. Visitors are cheerful, generous, and in some cases carrying a computer."},school:{name:"The school needs you",from:7,level:3,types:[],extra:0,say:"Hillside School has written. Five of their PCs need seeing to.",title:"School computers \u201Colder than the pupils\u201D",text:"Hillside School is looking for somebody who can fix five PCs before the exams. There is a bonus in it, paid for by a very large cake sale."}},_i={name:"Hillside School",pcs:5,days:4,types:["virus","dust","tuneup","ram","storage"]};var sr={"Ice white":"#eaf4ff","Warm white":"#ffb46b",Red:"#ff1a1a",Orange:"#ff6a00",Green:"#19ff5a",Cyan:"#00e5ff",Blue:"#1f55ff",Violet:"#6a2bff",Magenta:"#ff2bd6",Pink:"#ff6fb5",Off:"#000000"},i0={static:"Steady",breathing:"Breathing",cycle:"Colour cycle",rainbow:"Rainbow wave",comet:"Comet",starry:"Starry",heat:"Temperature"},Ky=["static","breathing","comet","starry"],zn={snow:{name:"Snow",words:"all white, like the first morning of the holidays",body:["white","silver"],accent:[],light:["Ice white"],effects:["static"]},coalfire:{name:"Coalfire",words:"black and red, like something is burning inside",body:["black","grey"],accent:["red"],light:["Red"],effects:["static","breathing"]},blossom:{name:"Blossom",words:"white and pink, soft as a spring tree",body:["white","silver"],accent:["pink"],light:["Pink"],effects:["static","breathing"]},neon:{name:"Neon night",words:"dark, with pink or cyan light, like a city in the rain",body:["black","grey"],accent:[],light:["Magenta","Cyan"],effects:Ky},midnight:{name:"Midnight",words:"black, with just a low violet glow",body:["black","grey"],accent:[],light:["Violet"],effects:["static"]},cabin:{name:"Cabin",words:"wood and warm light, like a cabin with the fire lit",body:["wood","brown","black"],accent:["wood","brass"],light:["Warm white","Off"],effects:["static"]},ghost:{name:"Ghost",words:"black, and not one single light",body:["black"],accent:[],light:["Off"],effects:["static"]},carnival:{name:"Carnival",words:"every colour there is, all moving together",body:null,accent:[],light:null,effects:["rainbow"]}},xa={strips:{text:"two light strips",ok:n=>["strip1","strip2","strip3"].filter(e=>n.parts[e]).length>=2},memory:{text:"memory that lights up",ok:n=>!!ee[n.parts.ram1?.id]?.leds},sleeves:{text:"a cable set",ok:n=>!!n.parts.sleeves},liquid:{text:"liquid cooling",ok:n=>!!ee[n.parts.cooler?.id]?.rad}},s0=["fan1","fan2","fan3"],Dr=["strip1","strip2","strip3"],Jy=100,Qy=200,vi=n=>`led-${n}`,wn=(n,e)=>ee[n.parts[e]?.id],kr=n=>[...Dr,...s0].filter(e=>wn(n,e)?.plug);function t0(n){return n.parts.hub?Qy:(wn(n,"board")?.argb||0)*Jy}function ya(n,e){let t=wn(n,e),i=wn(n,"board");return i?t.plug===12?Dr.filter(r=>r!==e&&wn(n,r)?.plug===12&&n.cables[vi(r)]).length<i.rgb?"":`${i.name} has no free 12 V light plug.`:n.parts.hub||i.argb?"":`${i.name} has no 5 V light plug. The pins do not match.`:"There is no motherboard to plug it into."}function ls(n){let e=kr(n).filter(s=>n.cables[vi(s)]),t=["board","gpu","cooler","ram1","ram2","sleeves"].filter(s=>wn(n,s)?.leds),i=e.filter(s=>wn(n,s).plug===5).reduce((s,r)=>s+wn(n,r).leds,0);return{lit:[...e,...t],leds:i,budget:t0(n),over:i>t0(n),dark:kr(n).length-e.length}}function n0(n){let[e,t,i]=[1,3,5].map(a=>parseInt(n.slice(a,a+2),16)/255),s=Math.max(e,t,i),r=s-Math.min(e,t,i);return{h:((r?s===e?(t-i)/r%6:s===t?(i-e)/r+2:(e-t)/r+4:0)*60+360)%360,s:s?r/s:0,v:s}}function e_(n,e){let t=n0(sr[n]);return Math.max(...e.map(i=>{if(i==="Off"||n==="Off")return i===n?1:0;let s=n0(sr[i]);if(s.s<.2||t.s<.2)return t.s<.2&&s.s<.2?1:0;let r=Math.abs((t.h-s.h+540)%360-180);return Math.max(0,Math.min(1,(60-r)/40))}))}var t_={case:5,gpu:4,board:3,cooler:3,fans:3,ram:2,sleeves:2};function r0(n,{theme:e,wish:t},i){let s=zn[e],r=s0.filter(M=>n.parts[M]),o=["ram1","ram2"].filter(M=>n.parts[M]),a={tones:wn(n,"psu")?.grade==="bare"?["yellow","red","black"]:["black"]},l={case:[wn(n,"case")],gpu:[wn(n,"gpu")],board:[wn(n,"board")],cooler:[wn(n,"cooler")],fans:r.map(M=>wn(n,M)),ram:o.map(M=>wn(n,M)),sleeves:[wn(n,"sleeves")||a]};!r.length&&wn(n,"cooler")?.rad&&(l.fans=l.cooler);let c=[...s.body||[],...s.accent],h=0;for(let[M,x]of Object.entries(t_)){let S=l[M].filter(Boolean);S.length&&(h+=x*S.filter(C=>!s.body||c.includes(C.tones[0])).length/S.length)}let u=Object.values(l).flat().filter(Boolean).flatMap(M=>M.tones),d=s.body?Math.max(0,40*h/22-(s.accent.length&&!s.accent.some(M=>u.includes(M))?10:0)):40*Math.min(1,new Set(u).size/9),p=ls(n),{color:f,effect:y,fault:m}=n.glow,g=p.lit.length>0&&f!=="Off",_;s.light?g?["cycle","rainbow","heat"].includes(y)?_=6:_=25*e_(f,s.light)*(s.effects.includes(y)?1:.6):_=s.light.includes("Off")?25:0:_=g?(y==="rainbow"?25:10)*Math.min(1,p.lit.length/6):0;let w=(n.tidy?5:0)+(i?5:0)+(Dr.some(M=>wn(n,M)?.id==="dots"||wn(n,M)?.plug===12)?0:5)+(p.dark||p.over||m?0:5),b=(new Set(r.map(M=>n.parts[M].id)).size<=1?5:0)+(new Set(o.map(M=>n.parts[M].id)).size===1?5:0)+(!t||xa[t].ok(n)?5:0),v=Math.round;return{colours:v(d),lights:v(_),tidy:w,finish:b,total:v(d)+v(_)+w+b}}var qt={case:{type:"case",screws:0,needs:null,name:"case"},psu:{type:"psu",screws:2,needs:"case",name:"power supply"},board:{type:"board",screws:4,needs:"case",name:"motherboard"},cpu:{type:"cpu",screws:0,needs:"board",name:"processor"},cooler:{type:"cooler",screws:2,needs:"cpu",name:"cooler"},ram1:{type:"ram",screws:0,needs:"board",name:"memory, left slot"},ram2:{type:"ram",screws:0,needs:"board",name:"memory, right slot"},ssd:{type:"ssd",screws:1,needs:"board",name:"storage"},gpu:{type:"gpu",screws:1,needs:"board",name:"graphics card"},fan1:{type:"fan",screws:1,needs:"case",name:"upper front fan"},fan2:{type:"fan",screws:1,needs:"case",name:"lower front fan"},fan3:{type:"fan",screws:1,needs:"case",name:"top fan"},sleeves:{type:"sleeve",screws:0,needs:"psu",name:"cable set"},hub:{type:"hub",screws:0,needs:"case",name:"light hub"},strip1:{type:"strip",screws:0,needs:"case",name:"top light strip"},strip2:{type:"strip",screws:0,needs:"case",name:"front light strip"},strip3:{type:"strip",screws:0,needs:"case",name:"floor light strip"}},fn=Object.keys(qt),Or=["fan1","fan2","fan3"],ai={main:{from:"psu",to:"board",name:"main power cable"},cpu:{from:"psu",to:"board",name:"processor power cable"},gpu:{from:"psu",to:"gpu",name:"graphics power cable"},fan:{from:"cooler",to:"board",name:"cooler cable"},tube1:{from:"cooler",to:"cooler",name:"tube from the pump to the processor",tube:!0},tube2:{from:"cooler",to:"cooler",name:"tube to the radiator",tube:!0},tube3:{from:"cooler",to:"cooler",name:"tube back to the tank",tube:!0},tube4:{from:"gpu",to:"cooler",name:"tube from the graphics card",tube:!0}},u0={clear:"Clear",cyan:"Cyan",red:"Red",violet:"Violet",white:"Pastel white",pink:"Pastel pink"},Us=3,d0=6,mo=[0,80,260,560,1e3,1600,2400,3500,5e3,7e3],xd=5,n_=[100,100,150,220,320,450,600,750,900,1100],ba=7,nc=-500,rr=540,Ur=1080,f0=(Ur-rr)/480,ic={slow:{name:"Next day",price:10},fast:{name:"Right now",price:40}},$t=(n,e)=>n.tools.includes(e),Ft=(n,e)=>n[Math.floor(e()*n.length)],Je=(n,e)=>n.parts[e]?ee[n.parts[e].id]:null,i_=n=>fn.filter(e=>qt[e].needs===n);function oc(){return{parts:{},panel:{on:!1,screws:[!1,!1]},cables:{},paste:!1,dust:Array(d0).fill(!1),virus:!1,on:!1,verified:!1,score:0,tidy:!1,glow:{color:"Ice white",effect:"rainbow",fault:""},coolant:{color:"clear",level:0,murky:!1,tested:!1}}}function us(n){let e=Je(n,"cooler")?.loop,t=Je(n,"gpu")?.water;return Object.keys(ai).filter(i=>n.parts[ai[i].from]&&n.parts[ai[i].to]&&(i!=="gpu"||Je(n,"gpu").watts>75)&&(!ai[i].tube||e&&(i!=="tube4"||t)))}var ac=n=>kr(n).filter(e=>!n.cables[vi(e)]&&!ya(n,e)),lc=n=>us(n).every(e=>n.cables[e])&&!ac(n).length,s_=["tower","dual","arch"],o0=(n,e)=>n.height+(s_.includes(n.shape)?Math.max(0,e-45):0),p0=n=>Math.max(0,...["ram1","ram2"].map(e=>Je(n,e)?.tall||0)),r_={top:"at the top",front:"at the front",low:"down low"},yd=55;function cc(n,e){let t=Je(n,"case"),i=t.maxRad?e.rad>t.maxRad?`${t.name} only holds radiators to ${t.maxRad} mm.`:"":`${t.name} has no room for a radiator.`;return{top:i||(n.parts.fan3?"A fan is in the way at the top.":p0(n)>50?"The memory is too tall for a radiator above it.":""),front:i||(n.parts.fan1||n.parts.fan2?"Fans are in the way at the front.":Je(n,"gpu")?.length>t.maxGpu-yd?"The graphics card leaves no room at the front.":"")}}function wi(n,e,t){let i=ee[e];if(i.type!==qt[t].type)return`That is not a ${qt[t].name}.`;if(n.parts[t])return`There is already a ${qt[t].name} fitted.`;if(qt[t].needs&&!n.parts[qt[t].needs])return`There is no ${qt[qt[t].needs].name} to hold it.`;let s=Je(n,"board"),r=Je(n,"case");if(t==="cpu"&&i.socket!==s.socket)return`${i.name} needs socket ${i.socket}. ${s.name} has ${s.socket}.`;if(i.type==="ram"&&i.ram!==s.ram)return`${s.name} takes ${s.ram}, not ${i.ram}.`;let o=n.parts.cooler?.at,a=r?.maxGpu-(o==="front"||o==="low"?yd:0);if(t==="gpu"&&i.length>a)return`${i.name} is ${i.length-a} mm too long for ${r.name}${a<r.maxGpu?" with that radiator":""}.`;if(t==="gpu"&&i.water&&!Je(n,"cooler")?.loop)return`${i.name} has no fans. It needs a water loop.`;if(t==="cooler"&&i.rad){let h=cc(n,i);if(h.top&&h.front)return h.top}let l=t==="cooler"?i:Je(n,"cooler"),c=Math.max(p0(n),i.tall||0);if((t==="cooler"||i.type==="ram")&&l&&!l.rad){let h=o0(l,c)-r.maxCooler;if(h>0)return`${l.name} would be ${h} mm too tall for ${r.name}${o0(l,c)>l.height?" over that memory":""}.`}return i.type==="ram"&&o==="top"&&i.tall>50?`${i.name} would hit the radiator.`:t==="fan3"&&o==="top"||(t==="fan1"||t==="fan2")&&(o==="front"||o==="low")?"The radiator is in the way.":i.type==="fan"&&s&&Or.filter(h=>n.parts[h]).length>=s.fans?`${s.name} can only run ${s.fans} case fan${s.fans>1?"s":""}.`:""}function _d(n,e){let t={ram:"ram1",fan:"fan1",strip:"strip1",sleeve:"sleeves"}[ee[e].type]||ee[e].type;if(t==="strip1")return!n.parts.board||!ya({...n,parts:{...n.parts,strip1:{id:e}}},"strip1");if(t==="fan1"||qt[t].needs&&!n.parts[qt[t].needs])return!0;let{[t]:i,...s}=n.parts;return!wi({...n,parts:s},e,t)}var zi=n=>["ram1","ram2"].reduce((e,t)=>e+(Je(n,t)?.gb||0),0),o_=n=>(Je(n,"cpu")?.watts||0)+(Je(n,"gpu")?.watts||0)+100,m0=n=>Or.filter(e=>n.parts[e]&&!n.parts[e].broken).slice(0,Je(n,"board").fans).map(e=>Je(n,e)),g0=n=>n.dust.filter(Boolean).length;function Mi(n){let e=Je(n,"cpu").watts,t=m0(n).reduce((s,r)=>s+r.air,0)+(Je(n,"cooler").rad||0)/200,i=(e+Je(n,"gpu").watts)*(Je(n,"case").air/(1+.7*t));return Math.round(24+i+e*Je(n,"cooler").resist+g0(n)*2)}function Bi(n){let e=[Je(n,"gpu"),Je(n,"cooler"),Je(n,"psu"),...m0(n)];return Math.round(10*Math.log10(e.reduce((t,i)=>t+10**(i.noise/10),0))-Je(n,"case").hush+g0(n)*.4)}function cs(n){let e=(Je(n,"cpu").speed**-4+Je(n,"gpu").speed**-4)**-.25,t=(n.parts.ram1&&n.parts.ram2?1:.92)*(zi(n)<16?.9:1);return Math.round(e*t*40)}function Hi(n){let e=r=>!n.parts[r]||n.parts[r].broken,t=(r,o)=>({ok:!1,light:r,text:o});if(e("psu")||!n.parts.board||!n.cables.main)return t("none","Nothing. No fans, no lights.");if(n.parts.board.broken)return t("all","Every light flashes once. Then silence.");if(e("cpu")||!n.cables.cpu)return t("cpu","The fans spin. The CPU light stays on.");let i=["ram1","ram2"].filter(r=>n.parts[r]);if(!i.length||i.some(r=>n.parts[r].broken))return t("dram","The fans spin. The CPU light goes out, and the DRAM light stays on.");if(e("gpu")||Je(n,"gpu").watts>75&&!n.cables.gpu)return t("vga","It sounds alive, but the screen is black. The VGA light stays on.");if(e("ssd"))return t("boot","White text on a black screen: \u201CNo boot device found.\u201D The BOOT light stays on.");let s=Je(n,"cooler");return s?.loop&&n.coolant.level&&n.parts.cooler.screws.includes(!1)?t("leak","A coloured drop falls on the graphics card. Everything switches off."):s?.rad&&!s.loop&&n.parts.cooler.broken?t("heat","The pump reads 0 RPM. Seconds later the processor passes 105 \xB0C and everything switches off."):s?.rad&&n.parts.cooler.at==="low"?t("heat","You hear gurgling, like a drain. The processor climbs past 105 \xB0C and everything switches off."):s?.loop&&n.coolant.murky?t("heat","It warms up slowly, minute by minute, until the processor passes 105 \xB0C. The coolant looks like pond water."):s?.loop&&(n.coolant.level<Us||us(n).some(r=>ai[r].tube&&!n.cables[r]))?t("heat","The pump whines, dry. The processor passes 105 \xB0C and everything switches off."):e("cooler")||!n.paste||!n.cables.fan||Mi(n)>100?t("heat","A picture appears. A minute later the processor passes 105 \xB0C and everything switches off."):o_(n)>Je(n,"psu").watts?t("trip","It starts, a game begins to load, and the whole PC cuts out."):{ok:!0,light:"ok",text:""}}function hc(n){let{parts:e,coolant:t}=n,i=Je(n,"cooler")?.loop;return[...["psu","board","cpu","cooler","ssd","gpu"].map(r=>!e[r]||e[r].broken),!e.ram1&&!e.ram2,...["ram1","ram2"].map(r=>e[r]?.broken),...us(n).map(r=>!n.cables[r]),e.cpu&&e.cooler&&!n.paste,e.cooler?.at==="low",i&&t.murky,i&&!t.murky&&(t.level<Us||e.cooler.screws.includes(!1))].filter(Boolean).length}var vd=n=>fn.filter(e=>n.parts[e]?.screws.includes(!1)).length>0||n.panel.on&&n.panel.screws.includes(!1);function x0(n,e){return i_(e).filter(i=>n.parts[i]).length?"Something is still attached to it.":""}function y0(n,e,t){let i=[],s=(a,l,c,h)=>i.push({kind:a,slot:l,i:c,label:h}),r=Je(n,"cooler"),o=(a,l,c)=>l.forEach((h,u)=>h!==c&&s("screw",a,u,`${c?"Tighten":"Loosen"} ${a==="panel"?"side panel":qt[a].name} screw`));if(n.panel.on)return e==="remove"&&(o("panel",n.panel.screws,!1),n.panel.screws.includes(!0)||s("part","panel",0,"Take off the side panel")),e==="install"&&o("panel",n.panel.screws,!0),i;if(e==="remove")for(let a of fn){let l=n.parts[a];!l||x0(n,a)||(l.screws.includes(!0)?o(a,l.screws,!1):s("part",a,0,`Take out ${ee[l.id].name}`))}if(e==="install"){for(let a of fn)n.parts[a]&&o(a,n.parts[a].screws,!0);if(t==="paste")n.parts.cpu&&!n.parts.cooler&&!n.paste&&s("paste","cpu",0,"Spread thermal paste");else if(t==="panel")n.parts.case&&s("slot","panel",0,"Fit the side panel");else if(t?.coolant)uc(n)&&s("fill","cooler",0,"Squeeze in coolant");else if(t)for(let a of fn){if(wi(n,t.id,a))continue;let l=ee[t.id];if(a==="cooler"&&l.rad){let c=cc(n,l);["top","front"].forEach((h,u)=>c[h]||i.push({kind:"slot",slot:a,i:u,rad:l.rad,label:`Fit ${l.name} with the radiator ${r_[h]}`}))}else s("slot",a,0,l.type==="strip"||l.type==="fan"?`Fit ${l.name}, ${qt[a].name}`:`Fit ${l.name}`)}}if(e==="cable"){for(let a of us(n))n.cables[a]||s("cable",a,0,`${ai[a].tube?"Push in":"Plug in"} the ${ai[a].name}`);for(let a of ac(n))s("cable",vi(a),0,`Plug in the ${qt[a].name}`);!i.length&&!n.tidy&&us(n).length&&s("tie",null,0,"Tie the cables back")}return e==="clean"&&r?.loop&&n.coolant.murky&&s("drain","cooler",0,"Drain the loop"),e==="clean"&&n.dust.forEach((a,l)=>a&&s("dust",null,l,"Blow away dust")),i}var uc=n=>!!Je(n,"cooler")?.loop&&n.coolant.level<Us&&!n.coolant.murky&&us(n).every(e=>!ai[e].tube||n.cables[e]);function _0(n,e,t){return e!=="remove"?"":n.panel.on?"The side panel is in the way.":x0(n,t)||(n.parts[t]?.screws.includes(!0)?"It wobbles, but something is holding it.":"")}var a_=n=>n==="sleeves"||n==="hub"||!!n?.startsWith("strip")||!!n?.startsWith("led-"),tc=n=>Object.assign(n.coolant,{level:0,murky:!1,tested:!1});function v0(n,e,t,i){let{kind:s,slot:r,i:o}=t;if(e.on=!1,r!=="panel"&&["part","slot","paste","cable","fill","drain"].includes(s)&&!a_(r)&&Object.assign(e,{verified:!1,score:0}),s==="screw"){let a=r==="panel"?e.panel.screws:e.parts[r].screws,l=!a[o];$t(n,"auto")?a.fill(l):a[o]=l}if(s==="part"&&r==="panel")e.panel.on=!1;else if(s==="part"){let{id:a,broken:l,used:c}=e.parts[r];delete e.parts[r];for(let u of Object.keys(ai))(ai[u].from===r||ai[u].to===r)&&delete e.cables[u];for(let u of Object.keys(e.cables))(u===vi(r)||u.startsWith("led-")&&(r==="board"||r==="hub"))&&delete e.cables[u];(ee[a].loop||ee[a].water)&&tc(e),e.tidy=!1,(r==="cooler"||r==="cpu")&&(e.paste=!1);let h={id:a,broken:l,used:c};return n.items.push(h),h}if(s==="slot"&&r==="panel"?e.panel={on:!0,screws:[!1,!1]}:s==="slot"&&(n.items.splice(n.items.indexOf(i),1),e.parts[r]={...i,screws:Array(M0(i.id,r)).fill(!1)},ee[i.id].rad&&(e.parts[r].at=["top","front"][o]),ee[i.id].water&&tc(e),e.tidy=!1),s==="paste"&&(e.paste=!0),s==="cable"){for(let a of $t(n,"cables")?[...us(e),...ac(e).map(vi)]:[r])e.cables[a]=!0;e.tidy=$t(n,"neat")&&lc(e)}return s==="tie"&&(e.tidy=!0),s==="fill"&&Object.assign(e.coolant,{color:i.coolant,level:e.coolant.level+1,tested:!1}),s==="drain"&&tc(e),s==="dust"&&($t(n,"blower")?e.dust.fill(!1):e.dust[o]=!1),null}function b0(n){let e=Hi(n);return n.on=e.ok,n.verified=e.ok,e}var bi=(n,e)=>Object.keys(ee).filter(t=>ee[t].type===n&&ee[t].level<=e),M0=(n,e)=>qt[e].screws+(ee[n].loop?5:ee[n].rad?2:0),bd=(n,e,t,i)=>({id:n,broken:!1,used:t,screws:Array(M0(n,e)).fill(!0),...i?{at:i}:{}}),po=n=>!ee[n].loop&&!ee[n].water,Md=n=>{for(let e of[...us(n),...ac(n).map(vi)])n.cables[e]=!0};function go(n,e,t=!0){for(;;){let i=oc(),s=(c,h)=>{if(wi(i,h,c))return!1;let u=ee[h].rad?cc(i,ee[h]):null;return i.parts[c]=bd(h,c,t,u&&Ft(["top","front"].filter(d=>!u[d]),e)),!0},r=c=>Ft(bi(c,n).filter(po),e),o=r("ram");if(!["case","psu","board","cpu","cooler","ram1","ssd","gpu"].every(c=>s(c,c==="ram1"?o:r(qt[c].type))))continue;e()<.6&&s("ram2",o);let l=r("fan");if(s("fan1",l),e()<.6&&s("fan2",l),e()<.3&&s("fan3",l),n>=3&&e()<.25&&(s("strip1",r("strip")),ya(i,"strip1")&&delete i.parts.strip1),i.tidy=e()<.5,i.glow={color:Ft(Object.keys(sr).filter(c=>c!=="Off"),e),effect:Ft(["static","static","rainbow","cycle"],e),fault:""},i.panel={on:!0,screws:[!0,!0]},i.paste=!0,Md(i),t&&(i.dust=i.dust.map(()=>e()<.3)),Hi({...i,dust:Array(d0).fill(!0)}).ok)return i}}function ii(n,e){let t={...n,parts:{},cables:{},paste:!0},i=s=>s in e?e[s]:n.parts[s]?.id;for(let s of fn){let r=i(s);if(!r)continue;if(wi(t,r,s))return null;let o=n.parts[s];if(o?.id===r)t.parts[s]={...o};else{let a;if(ee[r].rad){let l=cc(t,ee[r]),c=ee[i("gpu")]?.length>ee[t.parts.case.id].maxGpu-yd,h=["ram1","ram2"].some(u=>ee[i(u)]?.tall>50);if(a=!l.top&&!i("fan3")&&!h?"top":!l.front&&!i("fan1")&&!i("fan2")&&!c?"front":null,!a)return null}t.parts[s]=bd(r,s,!1,a)}}return Je(t,"cooler")?.loop&&(t.coolant={color:"clear",level:Us,murky:!1,tested:!0}),Md(t),Hi(t).ok?t:null}var Fs=(n,e)=>r0(n,e,lc(n)),l_=["case","cooler","fans","ram","sleeves"];function Sd(n,e,t,i,s=l_){let r=zn[e],o=r.body&&[...r.body,...r.accent],a={},l=d=>ii(n,{...a,...d}),c=d=>ee[a[d]||n.parts[d]?.id];for(let d of s){let p={fans:"fan",sleeves:"sleeve"}[d]||d,f=d==="fans"?Or.filter(_=>n.parts[_]):d==="ram"?["ram1","ram2"].filter(_=>n.parts[_]):[d];if(!o||!f.length||f.every(_=>c(_)&&o.includes(c(_).tones[0])))continue;let y=_=>["sleeves","fans"].includes(d)&&r.accent.includes(ee[_].tones[0])?0:1,g=bi(p,t).filter(po).filter(_=>o.includes(ee[_].tones[0])&&(p!=="ram"||ee[_].gb>=c(f[0]).gb)&&(e!=="ghost"||!ee[_].leds)&&(p!=="cooler"||ee[_].resist<=c("cooler").resist+.02)).sort((_,w)=>y(_)-y(w)||ee[_].price-ee[w].price).find(_=>l(Object.fromEntries(f.map(w=>[w,_]))));if(g)for(let _ of f)a[_]=g}if(e!=="ghost"){let d=bi("strip",t).filter(p=>ee[p].plug===5&&ee[p].leds<40)[0];if(d){for(let p of Dr)n.parts[p]&&ee[n.parts[p].id].plug===12&&(a[p]=d);for(let p of r.body?["strip2"]:Dr)n.parts[p]||(a[p]=d);!c("board").argb&&!n.parts.hub&&(a.hub="hub")}}else for(let d of Dr)n.parts[d]&&(a[d]=null);let h=l({});if(!h)return null;Object.assign(h,{tidy:!0,glow:{color:r.light?Ft(r.light,i):"Ice white",effect:r.effects[0],fault:""}});let u=Ft(Object.keys(xa).filter(d=>xa[d].ok(h)),i);return{plan:a,glow:h.glow,wish:u,score:Fs(h,{theme:e,wish:u}).total,next:h}}var c_=[...["psu","cpu","ram1","gpu","ssd","cooler","board"].map(n=>({slot:n})),...["main","cpu","gpu","fan"].map(n=>({cable:n})),{paste:!0}],a0=[{low:!0},{slot:"cooler"}];function sc(n,e,t,i){let r=[...Je(n,"cooler").rad&&!Je(n,"cooler").loop?[...a0,...a0]:[],...c_].filter(a=>(a.cable?n.cables[a.cable]:a.slot!=="board"||t>=5)&&(!a.low||Je(n,"cooler").rad!==360&&!n.parts.fan1&&!n.parts.fan2)),o=0;for(let a=0;a<e;a++){let[l]=r.splice(Math.floor(i()*r.length),1);if(!l)break;l.low&&(n.parts.cooler.at="low"),l.slot&&!n.parts[l.slot].broken&&(n.parts[l.slot].broken=!0,o+=Je(n,l.slot).price),l.cable&&delete n.cables[l.cable],l.paste&&(n.paste=!1)}return o}var xo=n=>fn.reduce((e,t)=>e+(Je(n,t)?.price||0),0),Nr=n=>Object.values(n).reduce((e,t)=>e+(ee[t]?.price||0),0),_a=n=>Math.ceil(n/5)*5,S0=n=>n>=1e3?`${n/1e3} TB`:`${n} GB`,hs={virus:{level:1,xp:40,days:2,make(n){return n.virus=!0,{pay:70,goals:{virus:!0}}}},dust:{level:1,xp:45,days:2,make(n){return n.dust.fill(!0),{pay:80,goals:{clean:!0}}}},ram:{level:1,xp:55,days:3,make(n){delete n.parts.ram2;let e=Je(n,"ram1");return{words:{now:e.gb,goal:e.gb*2},pay:60+e.price*1.2,plan:{ram2:n.parts.ram1.id},goals:{ram:e.gb*2}}}},storage:{level:2,xp:60,days:3,make(n,e,t){let i=bi("ssd",e).filter(r=>ee[r].gb>Je(n,"ssd").gb);if(!i.length)return null;let s=Ft(i,t);return{words:{goal:S0(ee[s].gb)},pay:65+ee[s].price*1.1,plan:{ssd:s},goals:{storage:ee[s].gb}}}},tuneup:{level:2,xp:75,days:2,make(n){return n.virus=!0,n.dust.fill(!0),{pay:135,goals:{virus:!0,clean:!0}}}},replace:{level:2,xp:70,days:3,make(n,e,t){let i=Ft(["gpu","psu","ssd","cooler"],t);n.parts[i].broken=!0;let s=Je(n,i);return{words:{part:qt[i].name,name:s.name},pay:75+s.price*1.1,plan:{[i]:n.parts[i].id}}}},diagnose:{level:2,xp:100,days:3,make(n,e,t){let i=sc(n,1,e,t),{light:s}=Hi(n);return{mail:s==="cpu"?"cpuLight":s,pay:120,refund:i,vague:!0}}},hot:{level:3,xp:90,days:3,make(n,e){let t=ii(n,{cooler:"puck"});if(!t)return null;Object.assign(n,{parts:t.parts,cables:t.cables});for(let r of["fan2","fan3"])delete n.parts[r],delete n.cables[vi(r)];if(!Hi(n).ok)return null;let i=null;for(let r of bi("cooler",e).filter(po)){let o=Je(n,"board").fans>1?{cooler:r,fan2:"breeze"}:{cooler:r},a=ii(n,o);a&&(!i||Mi(a)<i.temp)&&(i={plan:o,temp:Mi(a)})}let s=i&&i.temp+3;return!i||Mi(n)-s<6?null:{words:{goal:s},pay:95+Nr(i.plan)*1.15,plan:i.plan,goals:{temp:s}}}},loud:{level:3,xp:95,days:3,make(n,e){let t=ii(n,{cooler:"puck"});if(!t)return null;Object.assign(n,{parts:t.parts,cables:t.cables});let i=(a,l=bi(a,e))=>l.sort((c,h)=>ee[c].noise-ee[h].noise),s={};for(let a of Or)n.parts[a]&&([s[a]]=i("fan"));s.cooler=i("cooler").filter(a=>po(a)&&ee[a].noise).find(a=>ii(n,{...s,cooler:a}));let r=s.cooler&&ii(n,s),o=r&&Bi(r)+1;return!r||Bi(n)-o<3?null:{words:{goal:o},pay:100+Nr(s)*1.15,plan:s,goals:{noise:o}}}},cpu:{level:3,xp:130,days:4,make(n,e,t){let i=Je(n,"cpu"),s=[];for(let o of bi("cpu",e)){let a=ee[o];if(a.speed<i.speed*1.2)continue;let l={cpu:o};if(a.socket!==i.socket){let c=bi("board",e).filter(u=>ee[u].socket===a.socket&&ee[u].fans>=Or.filter(d=>n.parts[d]).length)[0],h=c&&bi("ram",e).find(u=>ee[u].ram===ee[c].ram&&ee[u].gb>=Je(n,"ram1").gb);if(!h)continue;l={cpu:o,board:c,ram1:h,...n.parts.ram2?{ram2:h}:{}}}ii(n,l)&&s.push(l)}if(!s.length)return null;let r=Ft(s,t);return{words:{goal:ee[r.cpu].speed,name:i.name},pay:120+(r.board?70:0)+Nr(r)*1.06,plan:r,goals:{cpu:ee[r.cpu].speed}}}},case:{level:3,xp:150,days:4,make(n,e,t){let i=bi("case",e).filter(r=>ee[r].look>Je(n,"case").look&&ii(n,{case:r}));if(!i.length)return null;let s=Ft(i,t);return{words:{goal:"\u2605".repeat(ee[s].look)},pay:190+ee[s].price*1.1,plan:{case:s},goals:{look:ee[s].look}}}},build:{level:3,xp:160,days:5,make(n,e,t){let i=go(e,t,!1),s={score:Math.floor(cs(i)*.95/50)*50,ram:zi(i),storage:Je(i,"ssd").gb},r=Object.fromEntries(fn.filter(o=>i.parts[o]).map(o=>[o,i.parts[o].id]));if(e>=5&&t()<.4)s.noise=Bi(i)+1;else if(e>=5&&t()<.6){let o=Ft(Object.keys(zn),t),a=Sd(i,o,e,t);if(a?.score>=65){Object.assign(r,a.plan);for(let l of Object.keys(r))r[l]||delete r[l];return Object.assign(s,{style:{theme:o,wish:a.wish},score:Math.floor(cs(a.next)*.95/50)*50,ram:zi(a.next)}),{mail:"showpiece",words:w0(o,a.wish),pay:Nr(r)*1.03+260,plan:r,glow:a.glow,goals:s,fresh:!0}}}return{pay:xo(i)*1.03+180,plan:r,goals:s,fresh:!0}}},double:{level:4,xp:150,days:4,make(n,e,t){return{refund:sc(n,2,e,t),pay:190,vague:!0}}},score:{level:4,xp:130,days:4,make(n,e,t){let i=bi("gpu",e).filter(po).map(a=>[a,ii(n,{gpu:a})]).filter(([,a])=>a&&cs(a)>cs(n)*1.1);if(!i.length)return null;let[s,r]=Ft(i,t),o=Math.floor(cs(r)*.98/50)*50;return{words:{now:cs(n).toLocaleString("en-US"),goal:o.toLocaleString("en-US")},pay:110+ee[s].price*1.08,plan:{gpu:s},goals:{score:o}}}}},w0=(n,e)=>({theme:zn[n].name,words:zn[n].words,wish:xa[e]?.text||"something nice inside"});function h_(n){let e=ii(n,{cooler:"tidepool",fan3:null});return e?(Object.assign(n,{parts:e.parts,cables:e.cables,coolant:{...e.coolant,color:"pink"}}),n.parts.cooler.used=!0,!0):!1}Object.assign(hs,{style:{level:4,xp:140,days:4,make(n,e,t){let i=Ft(Object.keys(zn),t),s=Sd(n,i,e,t);return!s||s.score<65||!Object.keys(s.plan).length||Fs(n,{theme:i,wish:s.wish}).total>=60?null:{words:w0(i,s.wish),pay:170+Nr(s.plan)*1.1,plan:s.plan,glow:s.glow,goals:{style:{theme:i,wish:s.wish}}}}},lights:{level:4,xp:80,days:3,make(n,e,t){let i=Ft(["glowline","glowline","silk"].filter(r=>ee[r].level<=e),t);if(!i)return null;for(let r of["strip1","strip2"])n.parts[r]=bd(i,r,!0);if(kr(n).some(r=>ee[n.parts[r].id].plug===5&&ya(n,r))||(Md(n),ls(n).over))return null;let s=Ft(["odd","half","plug"],t);return s==="plug"?delete n.cables[vi("strip2")]:n.glow.fault=s,{mail:`lights-${s}`,pay:95,goals:{lights:!0}}}},liquid:{level:5,xp:120,days:4,make(n,e,t){if(Je(n,"cooler").rad)return null;let i=bi("cooler",e).filter(r=>ee[r].rad&&po(r)).flatMap(r=>[{cooler:r},{cooler:r,fan3:null}]).filter(r=>ii(n,r));if(!i.length)return null;let s=Ft(i,t);return{words:{name:Je(n,"cooler").name},pay:130+Nr(s)*1.12,plan:s,goals:{liquid:!0}}}},loop:{level:8,xp:260,days:6,make(n){let e=[{cooler:"tidepool"},{cooler:"tidepool",fan3:null}].find(t=>ii(n,t));return e?{pay:1300,plan:e,goals:{loop:!0}}:null}},loopfix:{level:8,xp:150,days:5,make(n,e,t){if(!h_(n))return null;let i=t()<.5;return i?n.coolant.murky=!0:(n.parts.cooler.screws[4+Math.floor(t()*3)]=!1,n.coolant.level=2),n.coolant.tested=!1,{mail:i?"loop-murky":"loop-leak",pay:240,goals:{loop:!0}}}}});var T0=Object.keys(hs),u_=["virus","dust","tuneup","diagnose","replace"];function d_(n,e,t){let i=[...n.inbox,...n.jobs,...n.pickups,...n.callers.map(r=>r.job)].map(r=>r.name),s=Object.keys(Os).filter(r=>Os[r].likes.includes(e)&&!i.includes(r)&&(n.regulars[r]?.bad||0)<2);return s.length&&t()<.4?Ft(s,t):Ft(ud.filter(r=>!i.includes(r)),t)}var wd=n=>fn.filter(e=>n.parts[e]?.broken);function yo(n,e,t=Math.random,i=!1,s=!1,r=""){let o=zt(n);for(;;){let a=go(o,t),l=hs[e].make(a,o,t);if(!l){t()<.03&&(e="virus");continue}let{fresh:c,words:h={},mail:u=e,...d}=l,p=c?oc():a,f=Object.fromEntries(fn.filter(M=>p.parts[M]).map(M=>[M,p.parts[M].id])),y=r||d_(n,e,t),m=M=>M.replace(/\{(\w+)\}/g,(x,S)=>h[S]),[g,_]=Ft(qp[u],t).map(m),w={id:n.nextId++,type:e,name:y,subject:g,goals:{},refund:0,plan:{},...d,days:hs[e].days,xp:hs[e].xp,arrived:n.day,pc:p,before:f,brokenBefore:wd(p)};w.deposit=Nr(w.plan),w.pay=_a(w.pay+Math.max(0,w.pay-w.deposit)*gc(n)*G0);let b=jn[n.event?.id];b?.types.includes(e)&&(w.pay=_a(w.pay+(w.pay-w.deposit)*b.extra)),i&&o>=2&&u_.includes(e)&&t()<.35&&(w.rush={by:Ft([12,13,14,15,16],t)*60,extra:_a((w.pay-w.deposit)*.4)},w.days=0,_+=` I need it back today by ${Gi(w.rush.by)}. I will pay extra.`);let v=Os[y];if(v){let M=n.regulars[y]?.last;_=[v.hello,M&&(M>=4?v.warm:v.cold),_,!s&&v.bye].filter(Boolean).join(" ")}return w.text=_,s&&(w.inPerson=!0),w}}var Gi=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function f_({pc:n,before:e,goals:t}){let i=l=>ee[e[l]],s=t.style||t.liquid||t.loop,r=(l,c,h)=>h.reduce((u,d)=>u+(l(d)?.[c]||0),0),o=l=>Je(n,l),a=(l,...c)=>r(o,l,c)>=r(i,l,c);return a("speed","cpu")&&a("speed","gpu")&&a("gb","ssd")&&a("gb","ram1","ram2")&&(t.noise||t.style||a("price","psu"))&&(t.noise||t.temp||t.cpu||s||a("price","cooler"))&&(t.cpu||a("price","board"))&&(t.look||t.style||a("price","case"))&&(t.noise||s||Or.filter(l=>n.parts[l]).length>=Or.filter(l=>e[l]).length)}function Fr(n){let{pc:e,goals:t,before:i,type:s}=n,r=[],o=(a,l)=>r.push({text:a,ok:!!l,must:!0});if(t.virus&&o("No viruses",!e.virus),t.clean&&o("No dust",!e.dust.includes(!0)),t.ram&&o(`At least ${t.ram} GB of memory`,zi(e)>=t.ram),t.storage&&o(`At least ${S0(t.storage)} of storage`,(Je(e,"ssd")?.gb||0)>=t.storage),t.cpu&&o(`Processor speed of ${t.cpu} or more`,(Je(e,"cpu")?.speed||0)>=t.cpu),t.look&&o(`Case with ${"\u2605".repeat(t.look)} looks or better`,(Je(e,"case")?.look||0)>=t.look),t.score&&o(`FrameMark score of ${t.score.toLocaleString("en-US")} or more`,e.score>=t.score),t.style){let a=Fs(e,t.style).total;o(`${zn[t.style.theme].name} style of 60 or more (now ${a})`,a>=60)}return t.lights&&o("Every light working, and in step",!e.glow.fault&&!ls(e).dark&&ls(e).lit.length),t.liquid&&o("Liquid cooling fitted",Je(e,"cooler")?.rad),t.loop&&(o("Cooled by a water loop",Je(e,"cooler")?.loop),o("Loop left full overnight without a drip",e.coolant.tested)),t.temp&&o(`${t.temp} \xB0C or cooler`,e.verified&&Mi(e)<=t.temp),t.noise&&o(`${t.noise} dB or quieter`,e.verified&&Bi(e)<=t.noise),o("Seen starting up properly",e.verified),Object.keys(i).length&&o("No part swapped for a weaker one",f_(n)),o("Every screw tight",!vd(e)),o("Side panel on",e.panel.on),!t.clean&&Object.keys(i).length&&r.push({text:"Extra star: leave it free of dust",ok:!e.dust.includes(!0),must:!1}),r}var Td=n=>n_[zt(n)-1]+(Hn(n,"annex")?400:0);function zt(n){return mo.filter(e=>n.xp>=e).length}var dc=n=>mo[zt(n)]??null,Bs=n=>($t(n,"shelf")?5:3)+(Hn(n,"bench2")?1:0)+(Hn(n,"annex")?2:0),Sa=(n,e)=>e.days+($t(n,"patience")&&!e.rush?1:0),_o=(n,e)=>e.due-n.day,vo=(n,e)=>!!e.rush&&(n.day>e.arrived||n.time>e.rush.by),Ed=(n,e)=>Math.round(ee[e.id].price*(e.used?$t(n,"salvage")?.4:.25:.8)),fc=(n,e)=>Math.round(ee[e].price*($t(n,"bulk")?.95:1)*(1-(jn[n.event?.id]?.off||0))),wa=(n,e)=>$t(n,"trade")?e==="slow"?0:ic[e].price/2:ic[e].price;function Ta(n=Math.random,e=!1){let t={v:2,relaxed:e,day:1,time:rr,cash:300,xp:0,ratings:[],regulars:{},notes:[],inbox:[],jobs:[],market:[],items:[],orders:[],tools:[],fit:rc(),display:[],bench:null,nextId:1,today:{cash:300,done:0},...gd()};for(let i of["virus","dust","ram"])t.inbox.push(yo(t,i,n));return Rd(t,n),t}function l0(n){let e=({pc:t})=>Object.values(t.parts).every(i=>ee[i.id]);for(let t of["inbox","jobs","market"])n[t]=n[t].filter(e);n.callers=n.callers.filter(t=>e(t.job)),n.items=n.items.filter(t=>ee[t.id]),n.orders=n.orders.filter(t=>ee[t]),n.fit??=rc(),n.display=(n.display||[]).filter(e),n.fit.owned=n.fit.owned.filter(t=>Dt[t]);for(let t of Object.keys(ga))Dt[n.fit[t]]?.kind!==t&&(n.fit[t]=rc()[t]);return jn[n.event?.id]||(n.event=null),n.school?.by>0||(n.school=null),n.jobs.some(t=>t.id===n.bench)||(n.bench=n.jobs[0]?.id??null),n}function pc(n,e=Math.random){if(n?.v===2){for(let[h,u]of Object.entries(gd(n.ratings)))n[h]??=u;for(let h of[...n.inbox,...n.jobs,...n.market]){let u=oc();for(let d of["tidy","glow","coolant"])h.pc[d]??=u[d];h.type&&!["flip","free"].includes(h.type)&&(h.brokenBefore??=wd(h.pc))}return l0(n)}if(n?.v!==1)return null;let{day:t,cash:i,xp:s,ratings:r,tools:o,items:a,orders:l}=n,c={...Ta(e),day:t,cash:i,xp:s,ratings:r,tools:o,items:a,orders:l,today:{cash:i,done:0},...gd(r)};l0(c),c.inbox=[];for(let h of["virus","dust","ram"])c.inbox.push(yo(c,h,e));return Rd(c,e),c}var Ea=8;function E0(n=Math.random){let e={...Ta(n,!0),free:!0,xp:mo.at(-1),cash:0,inbox:[],callers:[],tools:Object.keys(rn),notes:[...Object.keys(xi),...Object.keys(ir).map(t=>`fault:${t}`)]};return e.fit={...rc(),owned:Object.keys(Dt).filter(t=>Dt[t].price)},bo(e),e}function bo(n,e=oc(),t=""){if(n.jobs.length>=Ea)return"There is no room for another PC. Take one apart first.";let i=n.nextId++,s=1;for(;n.jobs.some(r=>r.name===`Build ${s}`);)s++;return n.jobs.push({id:i,type:"free",name:t||`Build ${s}`,subject:"",text:"",goals:{},before:{},plan:{},pay:0,refund:0,deposit:0,xp:0,due:null,pc:e}),n.bench=i,""}function Ad(n,e){Ma(n,e),n.jobs.length||bo(n)}function A0(n,e){let{pc:t,subject:i}=n.display[e],s=bo(n,t,i);return s||n.display.splice(e,1),s}function R0(n=Math.random){for(;;){let e=Sd(go(mo.length,n,!1),Ft(Object.keys(zn),n),mo.length,n);if(e&&e.score>=70)return Object.assign(e.next,{on:!1,verified:!0,panel:{on:!0,screws:[!0,!0]}})}}var C0=n=>JSON.stringify({firstBoot:1,shop:n});function P0(n,e=Math.random){let t=(s,r=0)=>typeof s=="string"?s.length<3e3&&!/[<>"`]/.test(s):s===null||typeof s!="object"?!0:r<14&&Object.entries(s).every(([o,a])=>o!=="__proto__"&&t(o)&&t(a,r+1)),i=s=>Array.isArray(s)?"list":s===null?"none":typeof s;try{if(n.length>3e6)return null;let{firstBoot:s,shop:r}=JSON.parse(n);if(s!==1||r?.v!==2||!t(r))return null;let o=Ta(e);for(let l of Object.keys(o))if(!["bench","event","school"].includes(l)&&i(r[l])!==i(o[l]))return null;for(let l of["tally","today"])for(let c of Object.keys(o[l]))if(typeof r[l][c]!="number")return null;let a=pc(r,e);for(let l of[...a.inbox,...a.jobs,...a.callers.map(c=>c.job)])if(Fr(l),Hi(l.pc),typeof l.id!="number"||typeof l.pay!="number"||typeof l.text!="string")return null;for(let{pc:l}of[...a.market,...a.display])Hi(l),xo(l),Ra(l);return a}catch{return null}}function Si(n,e,t,i){e&&(n.cash+=e,n.ledger=[...n.ledger,{day:n.day,amount:e,text:t,kind:i}].slice(-200))}function va(n,e,t,i,s){n.mails=[...n.mails,{id:n.nextId++,day:n.day,kind:e,from:t,subject:i,text:s,read:!1}].slice(-30)}function I0(n,{name:e,stars:t,style:i=0,finale:s}){if(s)return yi[s-1].thanks||"It started. I heard it start.";let r=Os[e];if(r&&t!==4)return t===5?r.joy:r.cross;let o=i>=75&&t===5?Ql.style:Ql[t]||Ql[1];return o[n.ratings.length%o.length]}function p_(n,e){let t=n.reviews.filter(r=>r.day===n.day-1),i=t.find(r=>r.stars<=2),s=t.find(r=>r.stars===5);if(i)va(n,"person",i.name,"About my PC",`${i.text} I have left a review. It is not a nice one.`);else if(s&&e()<.5){let[r,o]=Ft(Qp,e);va(n,"person",s.name,r,o)}if(e()<.35){let[r,o,a]=Ft(Jp,e);va(n,"junk",r,o,a)}}function m_(n,e){let t=n.event!==null;if(n.event=null,t||e()>.5)return;let i=zt(n),s=Object.keys(jn).filter(o=>n.day>=jn[o].from&&i>=jn[o].level&&!n.pastDays.includes(o)&&!(o==="cut"&&n.relaxed)&&!(o==="school"&&n.school));if(!s.length)return;let r=Ft(s,e);if(n.event={id:r},n.pastDays=[...n.pastDays,r].slice(-3),r==="cut"){let o=rr+120+Math.floor(e()*180);Object.assign(n.event,{from:o,to:o+75+Math.floor(e()*45)})}}function L0(n,e,t){let i=(jn[n.event?.id]?.types||[]).filter(s=>e.includes(s));return i.length&&t()<.7?Ft(i,t):Ft(e,t)}var Mo=n=>n.event?.id==="cut"&&n.time>=n.event.from&&n.time<n.event.to;function g_(n,e){let t=_i.types.filter(i=>hs[i].level<=zt(n));n.school={done:0,by:n.day+_i.days,bonus:200+60*zt(n)};for(let i=1;i<=_i.pcs;i++){let s=yo(n,Ft(t,e),e,!1,!1,`${_i.name} ${i}`);n.inbox.push(Object.assign(s,{school:!0,days:_i.days,text:`PC ${i} of ${_i.pcs}. ${s.text} There is $${n.school.bonus} extra if all ${_i.pcs} are back by the end of day ${n.school.by}.`}))}}function k0(n,e=Math.random){if(!n.virus)return[];let t=(i,s,r)=>[...i].map(o=>[e(),o]).sort((o,a)=>o[0]-a[0]).slice(0,s).map(([,[o,a,l]])=>({name:o,where:a,opened:l,own:r}));return n.found||=[...t(jp,5,!1),...t(Zp,3,!0)].sort((i,s)=>i.name.localeCompare(s.name)),n.found}function D0(n,e){let{pc:t}=n,i=t.found.filter((o,a)=>e.includes(a));t.found=t.found.filter(o=>!i.includes(o));let s=i.filter(o=>o.own).map(o=>o.name);s.length&&n.type!=="flip"&&(n.lost=[...n.lost||[],...s]);let r=t.found.filter(o=>!o.own).length;return r||(t.virus=!1,t.found=null),{gone:i.length,lost:s,left:r}}var gd=(n=[])=>({event:null,pastDays:[],school:null,ledger:[],mails:[],reviews:[],callers:[],pickups:[],goals:[],finale:0,rep:Math.max(0,n.reduce((e,t)=>e+fd[t],0)),tally:{served:n.length,streak:0,best:0,counter:0,rush:0,flips:0,style:0,loops:0}}),ds=n=>as.filter(e=>n.rep>=e.at).length-1;function N0(n){let e=Object.keys(Fi).filter(t=>!n.goals.includes(t)&&Fi[t].now(n)>=Fi[t].of);for(let t of e)n.goals.push(t),Si(n,Fi[t].cash,`Goal: ${Fi[t].name}`,"goals"),n.rep+=e0;return e}var x_=150,y_=n=>n.day<=4?200:x_,__=4;function Rd(n,e){let t=ds(n),i=zt(n),s=n.day<=4?1:1+(e()<.3+t*.15?1:0)+(t>=3&&e()<.5?1:0)+(jn[n.event?.id]?.visitors||0),r=T0.filter(a=>hs[a].level<=i&&a!=="build");n.callers=[];for(let a=0;a<s;a++){let l=Math.round((n.day<=2?rr+120:rr+30)+(a+e())*(n.day<=2?240:390)/s);n.callers.push({at:l,came:!1,job:yo(n,L0(n,r,e),e,!n.relaxed&&l<rr+90,!0)})}(n.finale>0||ds(n)===as.length-1&&i>=ec)&&n.finale<yi.length&&!n.jobs.some(a=>a.finale)&&n.callers.unshift({at:rr+15,came:!1,job:v_(n,n.finale,e)})}function v_(n,e,t){let{type:i,wants:s,bonus:r,xp:o,days:a,subject:l,text:c}=yi[e],h=e===yi.length-1,u;do u=yo(h?{...n,xp:0}:n,i,t);while(s&&!u.goals[s]);return Object.assign(u,{id:n.nextId++,name:"R.",subject:l,text:c,xp:o,days:a,inPerson:!0,finale:e+1,pay:u.pay+r}),h&&(u.refund+=sc(u.pc,1,zt(n),t),u.pc.virus=!0,u.pc.dust.fill(!0),Object.assign(u,{pay:50,goals:{virus:!0,clean:!0},brokenBefore:wd(u.pc)})),u}function O0(n){let{callers:e,pickups:t,time:i}=n,s={};e[0]?.came&&i>=e[0].until&&!n.relaxed&&!e[0].job.finale&&(n.jobs.length>=Bs(n)?s.wrote=Cd(n):(s.left=e.shift().job.name,n.rep=Math.max(0,n.rep-1)));let r=e[0];if(r?.came)return{...s,caller:r};let o=t.find(a=>a.came)||t.find(a=>a.at<=i);return o?(s.came=!o.came,o.came=!0,{...s,pickup:o}):r&&r.at<=i?(r.came=!0,r.until=i+y_(n),{...s,came:!0,caller:r}):s}function U0(n){let[{job:e}]=n.callers;n.inbox.push(e);let t=Id(n,e.id);return t?n.inbox.pop():n.callers.shift(),t}function Cd(n){let{job:e}=n.callers.shift();return!e.rush&&!e.finale&&n.inbox.push(e),e.name}var F0=n=>n.callers.shift();function Pd(n,e){return n.pickups.splice(n.pickups.indexOf(e),1),K0(n,e)}function Id(n,e){if(n.jobs.length>=Bs(n))return"Your shelf is full.";let t=n.inbox.findIndex(s=>s.id===e);if(vo(n,n.inbox[t]))return"Too late for that one. They found someone else.";let[i]=n.inbox.splice(t,1);return i.due=n.day+Sa(n,i),Si(n,i.deposit,`Deposit from ${i.name}`,"jobs"),n.jobs.push(i),n.bench??=i.id,""}function B0(n,e,t){let i=e.reduce((r,o)=>r+fc(n,o),0)+wa(n,t);if(n.cash-i<nc)return`That would take you past your ${-nc} dollar overdraft.`;Si(n,-i,`Parts & Parcel, ${e.length} part${e.length===1?"":"s"}`,"parts");let s=[...new Set(e)].map(r=>`${e.filter(o=>o===r).length} \xD7 ${ee[r].name}`);return va(n,"receipt","Parts & Parcel",`Your order: $${i.toLocaleString("en-US")}`,`${s.join(", ")}. ${t==="fast"?"Already with you, we hope.":"It will be on your doorstep in the morning."} Thank you for keeping us in cardboard.`),t==="fast"?n.items.push(...e.map(r=>({id:r,broken:!1,used:!1}))):n.orders.push(...e),""}function z0(n,e){Si(n,Ed(n,e),`Sold ${ee[e.id].name}`,"parts"),n.items.splice(n.items.indexOf(e),1)}var b_=mo.at(-1);function Aa(n){return zt(n)-1+Math.max(0,Math.floor((n.xp-b_)/1e3))-n.tools.filter(t=>rn[t]&&!rn[t].price).length}function mc(n,e){let{price:t,level:i,needs:s}=rn[e];return $t(n,e)?"You have this already.":s&&!$t(n,s)?`Needs ${rn[s].name}`:t?zt(n)<i?`Needs level ${i}`:n.cash<t?"You cannot afford that yet":"":Aa(n)>0?"":"Needs a skill point"}function H0(n,e){let t=mc(n,e);return t||(Si(n,-(rn[e].price||0),rn[e].name,"shop"),n.tools.push(e),"")}var G0=.02,rc=()=>({owned:[],paint:"teal",floor:"boards",lamps:"shades",sleeves:"rolled"}),Hn=(n,e)=>!Dt[e].price||n.fit.owned.includes(e),Ra=n=>{let e=Math.max(...Object.keys(zn).map(t=>Fs(n,{theme:t}).total));return[60,75,90].filter(t=>e>=t).length};function gc(n){let e={};for(let t of n.fit.owned){let{kind:i,appeal:s}=Dt[t],r=i==="extra"?t:i;e[r]=Math.max(e[r]||0,s)}return ds(n)+Object.values(e).reduce((t,i)=>t+i,0)+n.display.reduce((t,i)=>t+Ra(i.pc),0)}var V0=n=>Math.round(gc(n)*G0*100),M_=n=>n.jobs.reduce((e,t)=>e+t.deposit,0);function Ld(n,e){let{price:t,level:i}=Dt[e];if(Hn(n,e))return"";if(Dt[e].needs&&!Hn(n,Dt[e].needs))return`Needs ${Dt[Dt[e].needs].name}`;if(zt(n)<i)return`Needs level ${i}`;if(n.cash<t)return"You cannot afford that yet";let s=t>5e3?M_(n):0;return n.cash-s<t?`$${s.toLocaleString("en-US")} of your money is for customers' parts`:""}function $0(n,e){let t=Ld(n,e);if(t)return t;let{kind:i,price:s}=Dt[e];return Hn(n,e)||(Si(n,-s,Dt[e].name,"shop"),n.fit.owned.push(e)),ga[i]&&(n.fit[i]=e),""}var Ca=n=>(Hn(n,"window")?md.window:0)+(Hn(n,"annex")?md.annex:0),Pa=n=>n.display.length<Ca(n);function W0(n,e){return!["flip","free"].includes(e.type)||!Pa(n)||Fr(e).some(t=>t.must&&!t.ok)?!1:(n.display.push({pc:e.pc,subject:e.subject||e.name,paid:e.paid||0,xp:e.xp}),n.free?Ad(n,e):Ma(n,e),!0)}function X0(n,e){let[{pc:t,paid:i,xp:s}]=n.display.splice(e,1);return q0(n,t,i,s)}function q0(n,e,t,i){let s=zt(n),r=Br(n,e);return Si(n,r,"Sold a repaired PC","used"),n.xp+=i,n.today.done+=1,n.tally.flips+=1,{type:"flip",pay:r,profit:r-t,xp:i,level:zt(n)>s?zt(n):0}}var Ia=(n,e=n.day)=>e!==n.day||!n.event?c0(e):n.event.id==="storm"?!0:["heat","market"].includes(n.event.id)?!1:c0(e),c0=n=>n>1&&Math.abs(Math.sin(n*78.233)*43758.5453)%1<.26,Br=(n,e)=>_a(xo(e)*($t(n,"restorer")?.68:.62));function h0(n,e=Math.random){let t=zt(n),i=go(t,e),s=xo(i)*.62,r=e();return sc(i,r<.15?0:r<.55?1:r<.85?2:3,t,e),i.virus=e()<.3,i.dust=i.dust.map(()=>e()<.6),{id:n.nextId++,seller:Ft(ud,e),note:Ft(Yp,e),price:_a(s*(.5+e()*.35)),arrived:n.day,pc:i}}function Y0(n,e){let t=n.market.find(i=>i.id===e);return n.jobs.length>=Bs(n)?"Your shelf is full.":n.cash<t.price?"You cannot afford that.":(Si(n,-t.price,`Loft Finds, from ${t.seller}`,"used"),n.market.splice(n.market.indexOf(t),1),n.jobs.push({id:e,type:"flip",name:"Your own",subject:`PC from ${t.seller}`,text:`\u201C${t.note}\u201D`,goals:{virus:!0},before:{},plan:{},pay:0,refund:0,deposit:0,paid:t.price,xp:60,due:null,pc:t.pc}),n.bench??=e,"")}function Ma(n,e){n.jobs.splice(n.jobs.indexOf(e),1),n.bench===e.id&&(n.bench=n.jobs[0]?.id??null)}function j0(n,e,t,i){n.ratings.push(t),n.reviews=[...n.reviews,{name:e.name,stars:t,text:i,day:n.day}].slice(-60),n.rep=Math.max(0,n.rep+fd[t]),n.tally.streak=t===5?n.tally.streak+1:0,n.tally.best=Math.max(n.tally.best,n.tally.streak),Os[e.name]&&(n.regulars[e.name]={last:t,bad:(n.regulars[e.name]?.bad||0)+(t<=3?1:0)})}function Z0(n,e){let t=Fr(e);if(t.some(p=>p.must&&!p.ok))return null;if(e.type==="flip")return Ma(n,e),q0(n,e.pc,e.paid,e.xp);let i=Math.max(0,-_o(n,e)),s=vo(n,e),r=Math.max(1,(t.every(p=>p.ok)?5:4)-i-(s?1:0)-(e.lost?1:0)),o=Os[e.name]&&(n.regulars[e.name]?.last||0)>=4,a=r===5?Math.round((e.pay-e.deposit)*(o?.3:.15)*($t(n,"charm")?1.5:1)*(e.inPerson&&jn[n.event?.id]?.tips||1)):0,l=e.rush&&!s?e.rush.extra:0,c=e.goals.style?Fs(e.pc,e.goals.style).total:0,h=Math.round(e.xp*r*(c>=90?1.5:1)/5),u=c>=75?Math.round((e.pay-e.deposit)*(c>=90?.5:.25)*($t(n,"stylist")?1.5:1)):0;Ma(n,e);let d={type:e.type,name:e.name,stars:r,pay:e.pay,due:e.pay-e.deposit+e.refund+a+l+u,refund:e.refund,tip:a,extra:l,style:c,praise:u,missed:s,late:i,lost:e.lost?.length||0,xp:h,loop:!!e.goals.loop,finale:e.finale||0,school:!!e.school};return e.inPerson?(n.pickups.push({...d,at:n.time+__,came:!1,inPerson:!0,box:e.pc.parts.case.id}),{waiting:!0,name:e.name}):K0(n,d)}function K0(n,e){let t=zt(n),{tally:i}=n;return e.words=I0(n,e),Si(n,e.due,`${e.name}, job done`,"jobs"),n.xp+=e.xp,j0(n,e,e.stars,e.words),n.today.done+=1,i.served+=1,e.inPerson&&(i.counter+=1),e.extra&&(i.rush+=1),e.loop&&(i.loops+=1),i.style=Math.max(i.style,e.style),e.school&&n.school&&(n.school.done+=1)===_i.pcs&&(e.bonus=n.school.bonus,Si(n,e.bonus,`Bonus from ${_i.name}`,"jobs"),n.school=null),e.finale&&(n.finale=Math.max(n.finale,e.finale)),e.finale===yi.length&&(n.keepsake=e.box),{...e,level:zt(n)>t?zt(n):0}}function kd({pc:n,before:e,brokenBefore:t=[]}){let i=(s,r)=>fn.filter(o=>qt[o].type===s).reduce((o,a)=>o+(ee[r(a)]?.price||0),0);return[...new Set(fn.map(s=>qt[s].type))].reduce((s,r)=>s+Math.max(0,i(r,o=>e[o])-i(r,o=>(!n.parts[o]?.broken||t.includes(o))&&n.parts[o]?.id)),0)}function Dd(n,e){if(e.type==="flip")for(let{id:t,broken:i,used:s}of Object.values(e.pc.parts))n.items.push({id:t,broken:i,used:s});else Si(n,-(e.deposit+kd(e)),`Refund to ${e.name}`,"jobs"),j0(n,e,1,I0(n,{name:e.name,stars:1}));Ma(n,e)}function J0(n,e=Math.random){let t=zt(n),i=[];for(;n.pickups.length;)i.push(Pd(n,n.pickups[0]));let s={handed:i,level:zt(n)>t?zt(n):0,done:n.today.done,delivered:n.orders.length,mail:0,bill:0,collected:[]};n.day+=1,n.time=rr;for(let u of n.jobs.filter(d=>d.type!=="flip"&&-_o(n,d)>=xd)){let{cash:d}=n;Dd(n,u),s.collected.push({name:u.name,cost:d-n.cash})}s.earned=n.cash-n.today.cash;for(let{pc:u}of n.jobs)!Je(u,"cooler")?.loop||u.coolant.level<Us||(u.parts.cooler.screws.includes(!1)?(tc(u),s.puddles=(s.puddles||0)+1):u.coolant.murky||(u.coolant.tested=!0));n.items.push(...n.orders.map(u=>({id:u,broken:!1,used:!1}))),n.orders=[],n.day%ba===0&&(s.bill=Td(n),Si(n,-s.bill,"Rent and power","rent"),va(n,"bank","Piggybank","Rent and power paid",`$${s.bill} has left your account for rent and power. The next one is due on day ${n.day+ba}.`)),n.school&&n.day>n.school.by&&(n.school=null),n.inbox=n.inbox.filter(u=>!u.rush&&(u.school?!!n.school:n.day-u.arrived<3));let r=zt(n);m_(n,e);let o=T0.filter(u=>hs[u].level<=r),a=[...o,...o.filter(u=>hs[u].level>=2),...o.filter(u=>hs[u].level>=3)],l=(u,d)=>{n.inbox.push(yo(n,u,e,d)),s.mail+=1};n.inbox.some(u=>u.type==="virus"||u.type==="dust")||l(Ft(["virus","dust"],e),!1);let c=$t(n,"word")?1:0,h=1+Math.floor(e()*2)+(r>=4?1:0)+c;for(let u=0;u<h&&n.inbox.length<7+c;u++)l(L0(n,a,e),!n.relaxed);return n.event?.id==="school"&&g_(n,e),n.market=n.market.filter(u=>n.day-u.arrived<2),r>=2&&n.market.length<2&&n.market.push(h0(n,e)),r>=4&&n.market.length<2&&e()<.5&&n.market.push(h0(n,e)),Rd(n,e),p_(n,e),n.today={cash:n.cash,done:0},s}var xr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gm=0,Mf=1,Vm=2;var gl=1,$m=2,Qo=3,_r=0,On=1,vn=2,Ki=0,ea=1,Qr=2,Sf=3,wf=4,Wm=5;var eo=100,Xm=101,qm=102,Ym=103,jm=104,Zm=200,Km=201,Jm=202,Qm=203,Tf=204,Ef=205,eg=206,tg=207,ng=208,ig=209,sg=210,rg=211,og=212,ag=213,lg=214,jc=0,Zc=1,Kc=2,Fo=3,Jc=4,Qc=5,eh=6,th=7,Lh=0,cg=1,hg=2,Ms=0,xl=1,yl=2,_l=3,to=4,vl=5,bl=6,Ml=7,hf="attached",ug="detached",Af=300,Ys=301,vr=302,Sl=303,wl=304,hr=1e3,ms=1001,nh=1002,on=1003,kh=1004;var Rf=1005;var Kn=1006,dg=1007;var no=1008;var si=1009,Cf=1010,Pf=1011,ta=1012,Dh=1013,Ji=1014,Xn=1015,Tn=1016,Nh=1017,Oh=1018,io=1020,If=35902,Lf=35899,kf=1021,Df=1022,Ri=1023,xs=1026,Ss=1027,Uh=1028,Fh=1029,br=1030,Bh=1031;var zh=1033,Tl=33776,El=33777,Al=33778,Rl=33779,Hh=35840,Gh=35841,Vh=35842,$h=35843,Wh=36196,Xh=37492,qh=37496,Yh=37488,jh=37489,Cl=37490,Zh=37491,Kh=37808,Jh=37809,Qh=37810,eu=37811,tu=37812,nu=37813,iu=37814,su=37815,ru=37816,ou=37817,au=37818,lu=37819,cu=37820,hu=37821,uu=36492,du=36494,fu=36495,pu=36283,mu=36284,Pl=36285,gu=36286;var Wa=2300,ih=2301,qc=2302,uf=2303,df=2400,ff=2401,pf=2402;var fg=3200;var Il=0,pg=1,js="",Zn="srgb",Xa="srgb-linear",qa="linear",Nt="srgb";var Yc=7680;var mg=519,gg=512,xg=513,yg=514,Nf=515,_g=516,vg=517,Of=518,Uf=519,bg=35044;var Ff="300 es",Ei=2e3,Bo=2001;function S_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var w_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(w_.Float16Array=Float16Array);function T_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mg(){let n=Ya("canvas");return n.style.display="block",n}var Q0={},zo=null;function Bf(...n){let e="THREE."+n.shift();zo?zo("log",e,...n):console.log(e,...n)}function Sg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=Sg(n);let e="THREE."+n.shift();if(zo)zo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Sg(n);let e="THREE."+n.shift();if(zo)zo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function gs(...n){let e=n.join(" ");e in Q0||(Q0[e]=!0,Qe(...n))}function wg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Tg={[jc]:jc,[Kc]:eh,[Jc]:Jc,[Fo]:Qc,[Zc]:Zc,[eh]:Kc,[th]:th,[Qc]:Fo},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],em=1234567,Ha=Math.PI/180,Wr=180/Math.PI;function so(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function zf(n,e){return(n%e+e)%e}function E_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function A_(n,e,t){return n!==e?(t-n)/(e-n):0}function Ga(n,e,t){return(1-t)*n+t*e}function R_(n,e,t,i){return Ga(n,e,1-Math.exp(-t*i))}function C_(n,e=1){return e-Math.abs(zf(n,e*2)-e)}function P_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function I_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function L_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function k_(n,e){return n+Math.random()*(e-n)}function D_(n){return n*(.5-Math.random())}function N_(n){n!==void 0&&(em=n);let e=em+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O_(n){return n*Ha}function U_(n){return n*Wr}function F_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function B_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ll(n){return Math.pow(2,Math.floor(Math.log2(n)))}function z_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),f=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*f,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*f,a*c);break;case"ZYZ":n.set(l*f,l*p,a*h,a*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Hf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ag(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Hf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var xu={DEG2RAD:Ha,RAD2DEG:Wr,generateUUID:so,clamp:xt,euclideanModulo:zf,mapLinear:E_,inverseLerp:A_,lerp:Ga,damp:R_,pingpong:C_,smoothstep:P_,smootherstep:I_,randInt:L_,randFloat:k_,randFloatSpread:D_,seededRandom:N_,degToRad:O_,radToDeg:U_,isPowerOfTwo:F_,ceilPowerOfTwo:B_,floorPowerOfTwo:Ll,setQuaternionFromProperEuler:z_,normalize:Ag,denormalize:Eg},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],f=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*y;m<0&&(d=-d,p=-p,f=-f,y=-y,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w,l=l*g+d*a,c=c*g+p*a,h=h*g+f*a,u=u*g+y*a}else{l=l*g+d*a,c=c*g+p*a,h=h*g+f*a,u=u*g+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return e[t]=a*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-a*p,e[t+2]=c*f+h*p+a*d-l*u,e[t+3]=h*f-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nd.copy(this).projectOnVector(e),this.sub(Nd)}reflect(e){return this.sub(Nd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nd=new D,tm=new ui,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],y=s[0],m=s[3],g=s[6],_=s[1],w=s[4],b=s[7],v=s[2],M=s[5],x=s[8];return r[0]=o*y+a*_+l*v,r[3]=o*m+a*w+l*M,r[6]=o*g+a*b+l*x,r[1]=c*y+h*_+u*v,r[4]=c*m+h*w+u*M,r[7]=c*g+h*b+u*x,r[2]=d*y+p*_+f*v,r[5]=d*m+p*w+f*M,r[8]=d*g+p*b+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,f=t*u+i*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Od.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Od.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Od.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Od=new ot,nm=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H_(){let n={enabled:!0,workingColorSpace:Xa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=Uo(s.r),s.g=Uo(s.g),s.b=Uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===js?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xa]:{primaries:e,whitePoint:i,transfer:qa,toXYZ:nm,fromXYZ:im,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:nm,fromXYZ:im,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),n}var bt=H_();function Ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var So,sh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{So===void 0&&(So=Ya("canvas")),So.width=e.width,So.height=e.height;let s=So.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=So}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ws(t[i]/255)*255):t[i]=Ws(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},G_=0,Ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ud(s[o].image)):r.push(Ud(s[o]))}else r=Ud(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ud(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var V_=0,Fd=new D,Jn=class n extends qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ms,s=ms,r=Kn,o=no,a=Ri,l=si,c=n.DEFAULT_ANISOTROPY,h=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=so(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fd).x}get height(){return this.source.getSize(Fd).y}get depth(){return this.source.getSize(Fd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case ms:e.x=e.x<0?0:1;break;case nh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case ms:e.y=e.y<0?0:1;break;case nh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Af;Jn.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(p+1)/2,v=(g+1)/2,M=(h+d)/4,x=(u+y)/4,S=(f+m)/4;return w>b&&w>v?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=x/i):b>v?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=S/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=x/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rh=class extends qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Jn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends rh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ja=class extends Jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oh=class extends Jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,d,p,f,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,p,f,y,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,p,f,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/wo.setFromMatrixColumn(e,0).length(),r=1/wo.setFromMatrixColumn(e,1).length(),o=1/wo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,f=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=f+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,y=c*u;t[0]=d+y*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-f,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,f=a*h,y=a*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,f=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=f*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,p=o*c,f=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($_,e,W_)}lookAt(e,t,i){let s=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),or.crossVectors(i,li),or.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),or.crossVectors(i,li)),or.normalize(),yc.crossVectors(li,or),s[0]=or.x,s[4]=yc.x,s[8]=li.x,s[1]=or.y,s[5]=yc.y,s[9]=li.y,s[2]=or.z,s[6]=yc.z,s[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],y=i[6],m=i[10],g=i[14],_=i[3],w=i[7],b=i[11],v=i[15],M=s[0],x=s[4],S=s[8],C=s[12],E=s[1],k=s[5],O=s[9],I=s[13],B=s[2],W=s[6],L=s[10],N=s[14],F=s[3],V=s[7],q=s[11],he=s[15];return r[0]=o*M+a*E+l*B+c*F,r[4]=o*x+a*k+l*W+c*V,r[8]=o*S+a*O+l*L+c*q,r[12]=o*C+a*I+l*N+c*he,r[1]=h*M+u*E+d*B+p*F,r[5]=h*x+u*k+d*W+p*V,r[9]=h*S+u*O+d*L+p*q,r[13]=h*C+u*I+d*N+p*he,r[2]=f*M+y*E+m*B+g*F,r[6]=f*x+y*k+m*W+g*V,r[10]=f*S+y*O+m*L+g*q,r[14]=f*C+y*I+m*N+g*he,r[3]=_*M+w*E+b*B+v*F,r[7]=_*x+w*k+b*W+v*V,r[11]=_*S+w*O+b*L+v*q,r[15]=_*C+w*I+b*N+v*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],y=e[7],m=e[11],g=e[15],_=l*p-c*d,w=a*p-c*u,b=a*d-l*u,v=o*p-c*h,M=o*d-l*h,x=o*u-a*h;return t*(y*_-m*w+g*b)-i*(f*_-m*v+g*M)+s*(f*w-y*v+g*x)-r*(f*b-y*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],y=e[13],m=e[14],g=e[15],_=t*a-i*o,w=t*l-s*o,b=t*c-r*o,v=i*l-s*a,M=i*c-r*a,x=s*c-r*l,S=h*y-u*f,C=h*m-d*f,E=h*g-p*f,k=u*m-d*y,O=u*g-p*y,I=d*g-p*m,B=_*I-w*O+b*k+v*E-M*C+x*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return e[0]=(a*I-l*O+c*k)*W,e[1]=(s*O-i*I-r*k)*W,e[2]=(y*x-m*M+g*v)*W,e[3]=(d*M-u*x-p*v)*W,e[4]=(l*E-o*I-c*C)*W,e[5]=(t*I-s*E+r*C)*W,e[6]=(m*b-f*x-g*w)*W,e[7]=(h*x-d*b+p*w)*W,e[8]=(o*O-a*E+c*S)*W,e[9]=(i*E-t*O-r*S)*W,e[10]=(f*M-y*b+g*_)*W,e[11]=(u*b-h*M-p*_)*W,e[12]=(a*C-o*k-l*S)*W,e[13]=(t*k-i*C+s*S)*W,e[14]=(y*w-f*v-m*_)*W,e[15]=(h*v-u*w+d*_)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,f=r*u,y=o*h,m=o*u,g=a*u,_=l*c,w=l*h,b=l*u,v=i.x,M=i.y,x=i.z;return s[0]=(1-(y+g))*v,s[1]=(p+b)*v,s[2]=(f-w)*v,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(d+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(f+w)*x,s[9]=(m-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=wo.set(s[0],s[1],s[2]).length(),a=wo.set(s[4],s[5],s[6]).length(),l=wo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vi.copy(this);let c=1/o,h=1/a,u=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,t.setFromRotationMatrix(Vi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ei,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),f,y;if(l)f=r/(o-r),y=o*r/(o-r);else if(a===Ei)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Bo)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ei,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),f,y;if(l)f=1/(o-r),y=o/(o-r);else if(a===Ei)f=-2/(o-r),y=-(o+r)/(o-r);else if(a===Bo)f=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wo=new D,Vi=new mt,$_=new D(0,0,0),W_=new D(1,1,1),or=new D,yc=new D,li=new D,sm=new mt,rm=new ui,ys=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rm.setFromEuler(this),this.setFromQuaternion(rm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},X_=0,om=new D,To=new ui,zs=new mt,_c=new D,La=new D,q_=new D,Y_=new ui,am=new D(1,0,0),lm=new D(0,1,0),cm=new D(0,0,1),hm={type:"added"},j_={type:"removed"},Eo={type:"childadded",child:null},Bd={type:"childremoved",child:null},zd=!0,Hd=!0,yn=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ys,i=new ui,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new ot}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=zd,this.matrixWorldAutoUpdate=Hd,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.multiply(To),this}rotateOnWorldAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.premultiply(To),this}rotateX(e){return this.rotateOnAxis(am,e)}rotateY(e){return this.rotateOnAxis(lm,e)}rotateZ(e){return this.rotateOnAxis(cm,e)}translateOnAxis(e,t){return om.copy(e).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(am,e)}translateY(e){return this.translateOnAxis(lm,e)}translateZ(e){return this.translateOnAxis(cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_c.copy(e):_c.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(La,_c,this.up):zs.lookAt(_c,La,this.up),this.quaternion.setFromRotationMatrix(zs),s&&(zs.extractRotation(s.matrixWorld),To.setFromRotationMatrix(zs),this.quaternion.premultiply(To.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hm),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j_),Bd.child=e,this.dispatchEvent(Bd),Bd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hm),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,q_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,Y_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hd=e}};yn.DEFAULT_UP=new D(0,1,0);var tt=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z_={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},zr={h:0,s:0,l:0};function Gd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=zf(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Gd(o,r,e+1/3),this.g=Gd(o,r,e),this.b=Gd(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zn){function i(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zn){let i=Rg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return bt.workingToColorSpace(Vn.copy(this),e),Math.round(xt(Vn.r*255,0,255))*65536+Math.round(xt(Vn.g*255,0,255))*256+Math.round(xt(Vn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Vn.copy(this),t);let i=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Zn){bt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,i=Vn.g,s=Vn.b;return e!==Zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(zr),$i.s===0&&($i.h=zr.h),zr.s===0&&(zr.h=$i.h);let i=Ga($i.h,zr.h,t),s=Ga($i.s,zr.s,t),r=Ga($i.l,zr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Ue;Ue.NAMES=Rg;var Za=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},di=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wi=new D,Hs=new D,Vd=new D,Gs=new D,Ao=new D,Ro=new D,um=new D,$d=new D,Wd=new D,Xd=new D,qd=new Rt,Yd=new Rt,jd=new Rt,Ka=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wi.subVectors(e,t),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wi.subVectors(s,t),Hs.subVectors(i,t),Vd.subVectors(e,t);let o=Wi.dot(Wi),a=Wi.dot(Hs),l=Wi.dot(Vd),c=Hs.dot(Hs),h=Hs.dot(Vd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Gs)===null?!1:Gs.x>=0&&Gs.y>=0&&Gs.x+Gs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gs.x),l.addScaledVector(o,Gs.y),l.addScaledVector(a,Gs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return qd.setScalar(0),Yd.setScalar(0),jd.setScalar(0),qd.fromBufferAttribute(e,t),Yd.fromBufferAttribute(e,i),jd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qd,r.x),o.addScaledVector(Yd,r.y),o.addScaledVector(jd,r.z),o}static isFrontFacing(e,t,i,s){return Wi.subVectors(i,t),Hs.subVectors(e,t),Wi.cross(Hs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Hs.subVectors(this.a,this.b),Wi.cross(Hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ao.subVectors(s,i),Ro.subVectors(r,i),$d.subVectors(e,i);let l=Ao.dot($d),c=Ro.dot($d);if(l<=0&&c<=0)return t.copy(i);Wd.subVectors(e,s);let h=Ao.dot(Wd),u=Ro.dot(Wd);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Ao,o);Xd.subVectors(e,r);let p=Ao.dot(Xd),f=Ro.dot(Xd);if(f>=0&&p<=f)return t.copy(r);let y=p*c-l*f;if(y<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Ro,a);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return um.subVectors(r,s),a=(u-h)/(u-h+(p-f)),t.copy(s).addScaledVector(um,a);let g=1/(m+y+d);return o=y*g,a=d*g,t.copy(i).addScaledVector(Ao,o).addScaledVector(Ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vc.copy(i.boundingBox)),vc.applyMatrix4(e.matrixWorld),this.union(vc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ka),bc.subVectors(this.max,ka),Co.subVectors(e.a,ka),Po.subVectors(e.b,ka),Io.subVectors(e.c,ka),!Zd(K_,Co,Po,Io,bc)))return!1;ar.subVectors(Po,Co),lr.subVectors(Io,Po),Hr.subVectors(Co,Io);let t=[0,-ar.z,ar.y,0,-lr.z,lr.y,0,-Hr.z,Hr.y,ar.z,0,-ar.x,lr.z,0,-lr.x,Hr.z,0,-Hr.x,-ar.y,ar.x,0,-lr.y,lr.x,0,-Hr.y,Hr.x,0];return Zd(t,Co,Po,Io,bc)?(Mc.crossVectors(ar,lr),t=[Mc.x,Mc.y,Mc.z],Zd(t,Co,Po,Io,bc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vs=[new D,new D,new D,new D,new D,new D,new D,new D],Xi=new D,vc=new Dn,Co=new D,Po=new D,Io=new D,ar=new D,lr=new D,Hr=new D,ka=new D,bc=new D,Mc=new D,Gr=new D,K_=[1,0,0,0,1,0,0,0,1];function Zd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gr.fromArray(n,r);let a=s.x*Math.abs(Gr.x)+s.y*Math.abs(Gr.y)+s.z*Math.abs(Gr.z),l=e.dot(Gr),c=t.dot(Gr),h=i.dot(Gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var xn=new D,Sc=new be,J_=0,pn=class extends qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bg,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?Hf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix3(e),this.setXY(t,Sc.x,Sc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ag(e,this.array)}};var $o=class extends pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wo=class extends pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends pn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Q_=new Dn,Da=new D,Kd=new D,Yi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Q_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Da.subVectors(e,this.center);let t=Da.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Da,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Da.copy(e.center).add(Kd)),this.expandByPoint(Da.copy(e.center).sub(Kd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ev=0,Ti=new mt,Jd=new yn,Lo=new D,ci=new Dn,Na=new Dn,fs=new D,wc=new D,Tc=new D,Qt=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(S_(e)?Wo:$o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return Jd.lookAt(e),Jd.updateMatrix(),this.applyMatrix4(Jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(wc.addVectors(this.boundingBox.min,ci.min),Tc.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(wc),this.boundingBox.expandByPoint(Tc)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Na.setFromBufferAttribute(a),this.morphTargetsRelative?(wc.addVectors(ci.min,Na.min),Tc.addVectors(ci.max,Na.max),ci.expandByPoint(wc),ci.expandByPoint(Tc)):(ci.expandByPoint(Na.min),ci.expandByPoint(Na.max))}ci.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)fs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fs));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fs.fromBufferAttribute(a,c),l&&(Lo.fromBufferAttribute(e,c),fs.add(Lo)),s=Math.max(s,i.distanceToSquared(fs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new D,l[C]=new D;let h=new D,u=new D,d=new D,p=new be,f=new be,y=new be,m=new D,g=new D;function _(C,E,k){c[C]=c[E]=c[k]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,k),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),y.fromBufferAttribute(r,k),u.sub(h),d.sub(h),f.sub(p),y.sub(p);let O=1/(f.x*y.y-y.x*f.y);isFinite(O)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(O),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-y.x).multiplyScalar(O),a[C].add(m),a[E].add(m),a[k].add(m),l[C].add(g),l[E].add(g),l[k].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,E=w.length;C<E;++C){let k=w[C],O=k.start,I=k.count;for(let B=O,W=Math.min(e.count,O+I);B<W;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new D,v=new D,M=new D,x=new D;function S(C){M.fromBufferAttribute(s,C),x.copy(M);let E=a[C];b.copy(E),b.sub(M.multiplyScalar(M.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),v.crossVectors(x,E);let O=v.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,O)}for(let C=0,E=i.count;C<E;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fs.fromBufferAttribute(e,t),fs.normalize(),e.setXYZ(t,fs.x,fs.y,fs.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new pn(d,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qd=new D,tv=new D,nv=new ot,hi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Qd.subVectors(i,t).cross(tv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Qd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||nv.getNormalMatrix(e),s=this.coplanarPoint(Qd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},iv=0,_s=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=so(),this.name="",this.type="Material",this.blending=ea,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tf,this.blendDst=Ef,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yc,this.stencilZFail=Yc,this.stencilZPass=Yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $s=new D,ef=new D,Ec=new D,Ac=new D,Xs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($s.copy(this.origin).addScaledVector(this.direction,t),$s.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ef.copy(e).add(t).multiplyScalar(.5),Ec.copy(t).sub(e).normalize(),Ac.copy(this.origin).sub(ef);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ec),a=Ac.dot(this.direction),l=-Ac.dot(Ec),c=Ac.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*l-a,d=o*a-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let y=1/h;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ef).addScaledVector(Ec,d),p}intersectSphere(e,t){if(e.radius<0)return null;$s.subVectors(e.center,this.origin);let i=$s.dot(this.direction),s=$s.dot($s)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$s)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,p=e.z-o.z,f=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=i.x-o.x,_=i.y-o.y,w=i.z-o.z,b=Math.abs(l),v=Math.abs(c),M=Math.abs(h),x,S,C,E,k,O,I,B,W,L,N,F;if(b>=v&&b>=M?(C=l,O=u,W=f,F=g,l>=0?(x=c,S=h,E=d,k=p,I=y,B=m,L=_,N=w):(x=h,S=c,E=p,k=d,I=m,B=y,L=w,N=_)):v>=M?(C=c,O=d,W=y,F=_,c>=0?(x=h,S=l,E=p,k=u,I=m,B=f,L=w,N=g):(x=l,S=h,E=u,k=p,I=f,B=m,L=g,N=w)):(C=h,O=p,W=m,F=w,h>=0?(x=l,S=c,E=u,k=d,I=f,B=y,L=g,N=_):(x=c,S=l,E=d,k=u,I=y,B=f,L=_,N=g)),C===0)return null;let V=x/C,q=S/C,he=1/C,j=E-V*O,ue=k-q*O,z=I-V*W,oe=B-q*W,ne=L-V*F,le=N-q*F,de=ne*oe-le*z,ve=j*le-ue*ne,Ne=z*ue-oe*j;if(s){if(de<0||ve<0||Ne<0)return null}else if((de<0||ve<0||Ne<0)&&(de>0||ve>0||Ne>0))return null;let ge=de+ve+Ne;if(ge===0)return null;let Ge=he*(de*O+ve*W+Ne*F);return(ge>0?Ge<0:Ge>0)?null:this.at(Ge/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dm=new mt,Vr=new Xs,Rc=new Yi,fm=new D,Cc=new D,Pc=new D,Ic=new D,pm=new D,mm=new D,gm=new D,Lc=new be,kc=new be,Dc=new be,tf=new Rt,Nc=new Rt,xm=new D,Oc=new D,Oe=class extends yn{constructor(e=new Qt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Nc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(tf.fromBufferAttribute(o[c],t),a?Nc.addScaledVector(tf,u):Nc.addScaledVector(tf.sub(i),u))}i.add(Nc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(r),Vr.copy(e.ray).recast(e.near),!(Rc.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(Rc,fm)===null||Vr.origin.distanceToSquared(fm)>(e.far-e.near)**2))&&(dm.copy(r).invert(),Vr.copy(e.ray).applyMatrix4(dm),!(i.boundingBox!==null&&Vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let m=d[f],g=o[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,v=w;b<v;b+=3){let M=a.getX(b),x=a.getX(b+1),S=a.getX(b+2);s=Uc(this,g,e,i,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=f,g=y;m<g;m+=3){let _=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=Uc(this,o,e,i,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let m=d[f],g=o[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,v=w;b<v;b+=3){let M=b,x=b+1,S=b+2;s=Uc(this,g,e,i,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=f,g=y;m<g;m+=3){let _=m,w=m+1,b=m+2;s=Uc(this,o,e,i,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function sv(n,e,t,i,s,r,o,a){let l;if(e.side===On?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===_r,a),l===null)return null;Oc.copy(a),Oc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Oc);return c<t.near||c>t.far?null:{distance:c,point:Oc.clone(),object:n}}function Uc(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Cc),n.getVertexAttribute("position",l,Pc),n.getVertexAttribute("position",c,Ic);let h=sv(n,e,t,i,Cc,Pc,Ic,xm);if(h){let u=new D;Ka.getBarycoord(xm,Cc,Pc,Ic,u),s&&(n.getVertexAttribute("uv",a,Lc),n.getVertexAttribute("uv",l,kc),n.getVertexAttribute("uv",c,Dc),h.uv=new be().addScaledVector(Lc,u.x).addScaledVector(kc,u.y).addScaledVector(Dc,u.z)),r&&(n.getVertexAttribute("uv1",a,Lc),n.getVertexAttribute("uv1",l,kc),n.getVertexAttribute("uv1",c,Dc),h.uv1=new be().addScaledVector(Lc,u.x).addScaledVector(kc,u.y).addScaledVector(Dc,u.z)),o&&(n.getVertexAttribute("normal",a,pm),n.getVertexAttribute("normal",l,mm),n.getVertexAttribute("normal",c,gm),h.normal=new D().addScaledVector(pm,u.x).addScaledVector(mm,u.y).addScaledVector(gm,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Ka.getNormal(Cc,Pc,Ic,d.normal),h.face=d,h.barycoord=u}return h}var Oa=new Rt,ym=new Rt,_m=new Rt,vm=new Rt,Ua=new Rt,Fc=new D,nf=new Yi,bm=new mt,sf=new Xs,Ja=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hf,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Fc),this.boundingBox.expandByPoint(Fc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Fc),this.boundingSphere.expandByPoint(Fc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nf.copy(this.boundingSphere),nf.applyMatrix4(s),e.ray.intersectsSphere(nf)!==!1&&(bm.copy(s).invert(),sf.copy(e.ray).applyMatrix4(bm),!(this.boundingBox!==null&&sf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sf)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ua.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ua),i.x=Ua.x,i.y=Ua.y,i.z=Ua.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ug?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;ym.fromBufferAttribute(s.attributes.skinIndex,e),_m.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Oa.copy(t),t.set(0,0,0,0)):(Oa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Oa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=_m.getComponent(r);if(o!==0){let a=ym.getComponent(r);vm.copy(Oa).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(vm,o)}}return t.isVector4&&(t.w=Oa.w),t.applyMatrix4(this.bindMatrixInverse)}},Xo=class extends yn{constructor(){super(),this.isBone=!0,this.type="Bone"}},qo=class extends Jn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=on,h=on,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mm=new mt,rv=new mt,Qa=class n{constructor(e=[],t=[]){this.uuid=so(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new mt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:rv;Mm.multiplyMatrices(a,t[r]),Mm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new qo(t,e,e,Ri,Xn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Qe("Skeleton: No bone found with UUID:",r),o=new Xo),this.bones.push(o),this.boneInverses.push(new mt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Yo=class extends pn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ko=new mt,Sm=new mt,Bc=[],wm=new Dn,ov=new mt,Fa=new Oe,Ba=new Yi,ur=class extends Oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ov)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ko),wm.copy(e.boundingBox).applyMatrix4(ko),this.boundingBox.union(wm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ko),Ba.copy(e.boundingSphere).applyMatrix4(ko),this.boundingSphere.union(Ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),e.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ko),Sm.multiplyMatrices(i,ko),Fa.matrixWorld=Sm,Fa.raycast(e,Bc);for(let o=0,a=Bc.length;o<a;o++){let l=Bc[o];l.instanceId=r,l.object=this,t.push(l)}Bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(s*this.count),s,this.count,Uh,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$r=new Yi,av=new be(.5,.5),zc=new D,dr=class{constructor(e=new hi,t=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],y=r[9],m=r[10],g=r[11],_=r[12],w=r[13],b=r[14],v=r[15];if(s[0].setComponents(c-o,p-h,g-f,v-_).normalize(),s[1].setComponents(c+o,p+h,g+f,v+_).normalize(),s[2].setComponents(c+a,p+u,g+y,v+w).normalize(),s[3].setComponents(c-a,p-u,g-y,v-w).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,p-d,g-m,v-b).normalize();else if(s[4].setComponents(c-l,p-d,g-m,v-b).normalize(),t===Ei)s[5].setComponents(c+l,p+d,g+m,v+b).normalize();else if(t===Bo)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);let t=av.distanceTo(e.center);return $r.radius=.7071067811865476+t,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(zc.x=s.normal.x>0?e.max.x:e.min.x,zc.y=s.normal.y>0?e.max.y:e.min.y,zc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tm=new mt,ah=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Tm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new dr),i[s].setFromProjectionMatrix(Tm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new dr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var el=class extends _s{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lh=new D,ch=new D,Em=new mt,za=new Xs,Hc=new Yi,rf=new D,Am=new D,hh=class extends yn{constructor(e=new Qt,t=new el){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)lh.fromBufferAttribute(t,s-1),ch.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=lh.distanceTo(ch);e.setAttribute("lineDistance",new gt(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(s),Hc.radius+=r,e.ray.intersectsSphere(Hc)===!1)return;Em.copy(s).invert(),za.copy(e.ray).applyMatrix4(Em);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let y=p,m=f-1;y<m;y+=c){let g=h.getX(y),_=h.getX(y+1),w=Gc(this,e,za,l,g,_,y);w&&t.push(w)}if(this.isLineLoop){let y=h.getX(f-1),m=h.getX(p),g=Gc(this,e,za,l,y,m,f-1);g&&t.push(g)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let y=p,m=f-1;y<m;y+=c){let g=Gc(this,e,za,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Gc(this,e,za,l,f-1,p,f-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(lh.fromBufferAttribute(a,s),ch.fromBufferAttribute(a,r),t.distanceSqToSegment(lh,ch,rf,Am)>i)return;rf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(rf);if(!(c<e.near||c>e.far))return{distance:c,point:Am.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Rm=new D,Cm=new D,uh=class extends hh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Rm.fromBufferAttribute(t,s),Cm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Rm.distanceTo(Cm);e.setAttribute("lineDistance",new gt(i,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tl=class extends Jn{constructor(e=[],t=Ys,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xr=class extends Jn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Jn{constructor(e,t,i=Ji,s,r,o,a=on,l=on,c,h=xs,u=1){if(h!==xs&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nl=class extends ji{constructor(e,t=Ji,i=Ys,s,r,o=on,a=on,l,c=xs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},il=class extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class n extends Qt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,t,e,o,r,0),f("z","y","x",1,-1,i,t,-e,o,r,1),f("x","z","y",1,1,e,i,t,s,o,2),f("x","z","y",1,-1,e,i,-t,s,o,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function f(y,m,g,_,w,b,v,M,x,S,C){let E=b/x,k=v/S,O=b/2,I=v/2,B=M/2,W=x+1,L=S+1,N=0,F=0,V=new D;for(let q=0;q<L;q++){let he=q*k-I;for(let j=0;j<W;j++){let ue=j*E-O;V[y]=ue*_,V[m]=he*w,V[g]=B,c.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[g]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(j/x),u.push(1-q/S),N+=1}}for(let q=0;q<S;q++)for(let he=0;he<x;he++){let j=d+he+W*q,ue=d+he+W*(q+1),z=d+(he+1)+W*(q+1),oe=d+(he+1)+W*q;l.push(j,ue,oe),l.push(ue,z,oe),F+=6}a.addGroup(p,F,C),p+=F,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},sl=class n extends Qt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=i*2+r,y=s+1,m=new D,g=new D;for(let _=0;_<=f;_++){let w=0,b=0,v=0,M=0;if(_<=i){let C=_/i,E=C*Math.PI/2;b=-h-e*Math.cos(E),v=e*Math.sin(E),M=-e*Math.cos(E),w=C*u}else if(_<=i+r){let C=(_-i)/r;b=-h+C*t,v=e,M=0,w=u+C*d}else{let C=(_-i-r)/i,E=C*Math.PI/2;b=h+e*Math.sin(E),v=e*Math.cos(E),M=e*Math.sin(E),w=u+d+C*u}let x=Math.max(0,Math.min(1,w/p)),S=0;_===0?S=-.5/s:_===f&&(S=.5/s);for(let C=0;C<=s;C++){let E=C/s,k=E*Math.PI*2,O=Math.sin(k),I=Math.cos(k);g.x=-v*I,g.y=b,g.z=v*O,a.push(g.x,g.y,g.z),m.set(-v*I,M,v*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+S,x)}if(_>0){let C=(_-1)*y;for(let E=0;E<s;E++){let k=C+E,O=C+E+1,I=_*y+E,B=_*y+E+1;o.push(k,O,I),o.push(O,B,I)}}}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},qr=class n extends Qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vs=class n extends Qt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,y=[],m=i/2,g=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function _(){let b=new D,v=new D,M=0,x=(t-e)/i;for(let S=0;S<=r;S++){let C=[],E=S/r,k=E*(t-e)+e;for(let O=0;O<=s;O++){let I=O/s,B=I*l+a,W=Math.sin(B),L=Math.cos(B);v.x=k*W,v.y=-E*i+m,v.z=k*L,u.push(v.x,v.y,v.z),b.set(W,x,L).normalize(),d.push(b.x,b.y,b.z),p.push(I,1-E),C.push(f++)}y.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let E=y[C][S],k=y[C+1][S],O=y[C+1][S+1],I=y[C][S+1];(e>0||C!==0)&&(h.push(E,k,I),M+=3),(t>0||C!==r-1)&&(h.push(k,O,I),M+=3)}c.addGroup(g,M,0),g+=M}function w(b){let v=f,M=new be,x=new D,S=0,C=b===!0?e:t,E=b===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*E,0),d.push(0,E,0),p.push(.5,.5),f++;let k=f;for(let O=0;O<=s;O++){let B=O/s*l+a,W=Math.cos(B),L=Math.sin(B);x.x=C*L,x.y=m*E,x.z=C*W,u.push(x.x,x.y,x.z),d.push(0,E,0),M.x=W*.5+.5,M.y=L*.5*E+.5,p.push(M.x,M.y),f++}for(let O=0;O<s;O++){let I=v+O,B=k+O;b===!0?h.push(B,B+1,I):h.push(B+1,B,I),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yr=class n extends vs{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dh=class n extends Qt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new D,b=new D,v=new D;for(let M=0;M<t.length;M+=3)p(t[M+0],w),p(t[M+1],b),p(t[M+2],v),l(w,b,v,_)}function l(_,w,b,v){let M=v+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let C=_.clone().lerp(b,S/M),E=w.clone().lerp(b,S/M),k=M-S;for(let O=0;O<=k;O++)O===0&&S===M?x[S][O]=C:x[S][O]=C.clone().lerp(E,O/k)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let E=Math.floor(C/2);C%2===0?(d(x[S][E+1]),d(x[S+1][E]),d(x[S][E])):(d(x[S][E+1]),d(x[S+1][E+1]),d(x[S+1][E]))}}function c(_){let w=new D;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(_),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let _=new D;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let b=m(_)/2/Math.PI+.5,v=g(_)/Math.PI+.5;o.push(b,1-v)}f(),u()}function u(){for(let _=0;_<o.length;_+=6){let w=o[_+0],b=o[_+2],v=o[_+4],M=Math.max(w,b,v),x=Math.min(w,b,v);M>.9&&x<.1&&(w<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),v<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,w){let b=_*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function f(){let _=new D,w=new D,b=new D,v=new D,M=new be,x=new be,S=new be;for(let C=0,E=0;C<r.length;C+=9,E+=6){_.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),M.set(o[E+0],o[E+1]),x.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),v.copy(_).add(w).add(b).divideScalar(3);let k=m(v);y(M,E+0,_,k),y(x,E+2,w,k),y(S,E+4,b,k)}}function y(_,w,b,v){v<0&&_.x===1&&(o[w]=_.x-1),b.x===0&&b.z===0&&(o[w]=v/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],o=[],a=new D,l=new mt;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(xt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(xt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rl=class extends fi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fh=class extends rl{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gf(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Pm=new D,Im=new D,of=new Gf,af=new Gf,lf=new Gf,qs=class extends fi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Im.subVectors(s[0],s[1]).add(s[0]),c=Im);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),of.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,y,m),af.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,y,m),lf.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,y,m)}else this.curveType==="catmullrom"&&(of.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),af.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),lf.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(of.calc(l),af.calc(l),lf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function lv(n,e){let t=1-n;return t*t*e}function cv(n,e){return 2*(1-n)*n*e}function hv(n,e){return n*n*e}function Va(n,e,t,i){return lv(n,e)+cv(n,t)+hv(n,i)}function uv(n,e){let t=1-n;return t*t*t*e}function dv(n,e){let t=1-n;return 3*t*t*n*e}function fv(n,e){return 3*(1-n)*n*n*e}function pv(n,e){return n*n*n*e}function $a(n,e,t,i,s){return uv(n,e)+dv(n,t)+fv(n,i)+pv(n,s)}var ph=class extends fi{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($a(e,s.x,r.x,o.x,a.x),$a(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mh=class extends fi{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($a(e,s.x,r.x,o.x,a.x),$a(e,s.y,r.y,o.y,a.y),$a(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gh=class extends fi{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends fi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends fi{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Va(e,s.x,r.x,o.x),Va(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends fi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Va(e,s.x,r.x,o.x),Va(e,s.y,r.y,o.y),Va(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yh=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Lm(a,l.x,c.x,h.x,u.x),Lm(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},mf=Object.freeze({__proto__:null,ArcCurve:fh,CatmullRomCurve3:qs,CubicBezierCurve:ph,CubicBezierCurve3:mh,EllipseCurve:rl,LineCurve:gh,LineCurve3:jr,QuadraticBezierCurve:xh,QuadraticBezierCurve3:Zr,SplineCurve:yh}),ol=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new mf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};var al=class n extends dh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var $n=class n extends Qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],f=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let w=0;w<c;w++){let b=w*u-r;f.push(b,-_,0),y.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let w=_+c*g,b=_+c*(g+1),v=_+1+c*(g+1),M=_+1+c*g;p.push(w,b,M),p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wn=class n extends Qt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,p=[],f=[],y=[],m=[];for(let g=0;g<=i;g++){let _=[],w=g/i,b=o+w*a,v=e*Math.cos(b),M=Math.sqrt(e*e-v*v),x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let C=S/t,E=s+C*r;u.x=-M*Math.cos(E),u.y=v,u.z=M*Math.sin(E),f.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(C+x,1-w),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let w=h[g][_+1],b=h[g][_],v=h[g+1][_],M=h[g+1][_+1];(g!==0||o>0)&&p.push(w,b,M),(g!==i-1||l<Math.PI)&&p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Nn=class n extends Qt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new D,p=new D,f=new D;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(g/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,b=(s+1)*y+m;l.push(g,_,b),l.push(_,w,b)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var fr=class n extends Qt{constructor(e=new Zr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new be,h=new D,u=[],d=[],p=[],f=[];y(),this.setIndex(f),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function y(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),_(),g()}function m(w){h=e.getPointAt(w/t,h);let b=o.normals[w],v=o.binormals[w];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,S=Math.sin(x),C=-Math.cos(x);l.x=C*b.x+S*v.x,l.y=C*b.y+S*v.y,l.z=C*b.z+S*v.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let v=(s+1)*(w-1)+(b-1),M=(s+1)*w+(b-1),x=(s+1)*w+b,S=(s+1)*(w-1)+b;f.push(v,M,S),f.push(M,x,S)}}function _(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)c.x=w/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new mf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ro(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(km(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(km(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=ro(n[t]);for(let s in i)e[s]=i[s]}return e}function km(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Zs={clone:ro,merge:qn},gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gv,this.fragmentShader=xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jo=class extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends _s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ll=class extends _s{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Lh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_h=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vh=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Vc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var pr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bh=class extends pr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ff:r=e,a=2*t-i;break;case pf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ff:o=e,l=2*i-t;break;case pf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(s-t),y=f*f,m=y*f,g=-d*m+2*d*y-d*f,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*f+1,w=(-1-p)*m+(1.5+p)*y+.5*f,b=p*m-p*y;for(let v=0;v!==a;++v)r[v]=g*o[h+v]+_*o[c+v]+w*o[l+v]+b*o[u+v];return r}},Mh=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Sh=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wh=class extends pr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-t)/(s-t),y=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*f;return r}let d=a*2,p=e-1;for(let f=0;f!==a;++f){let y=o[c+f],m=o[l+f],g=p*d+f*2,_=u[g],w=u[g+1],b=e*d+f*2,v=h[b],M=h[b+1],x=_v(i,t,_,v,s);r[f]=Cg(x,y,w,M,m)}return r}};function Cg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function yv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function _v(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Cg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=yv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var pi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Vc(e.settings)&&(i.settings={inTangents:Do(e.settings.inTangents,Array),outTangents:Do(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wa:t=this.InterpolantFactoryMethodDiscrete;break;case ih:t=this.InterpolantFactoryMethodLinear;break;case qc:t=this.InterpolantFactoryMethodSmooth;break;case uf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return ih;case this.InterpolantFactoryMethodSmooth:return qc;case this.InterpolantFactoryMethodBezier:return uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Vc(this.settings)&&(Dm(this.settings.inTangents,e),Dm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Vc(this.settings)&&(Nm(this.settings.inTangents,e),Nm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){it("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&T_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let y=t[u+f];if(y!==t[d+f]||y!==t[p+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Vc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Nm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=ih;var mr=class extends pi{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Wa;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};Th.prototype.ValueTypeName="color";var Eh=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};Eh.prototype.ValueTypeName="number";var Ah=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},cl=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}};cl.prototype.ValueTypeName="quaternion";cl.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends pi{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Wa;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};Rh.prototype.ValueTypeName="vector";var Ch=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pg=new Ch,Ph=class{constructor(e){this.manager=e!==void 0?e:Pg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zi=class extends Kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cf=new mt,Om=new D,Um=new D,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Om.setFromMatrixPosition(e.matrixWorld),t.position.copy(Om),Um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Um),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(cf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Bo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$c=new D,Wc=new ui,ps=new D,hl=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($c,Wc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Wc,ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose($c,Wc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Wc,ps.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cr=new D,Fm=new be,Bm=new be,nn=class extends hl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,Fm,Bm),t.subVectors(Bm,Fm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ha*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gf=class extends Zo{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Wr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ul=class extends Kr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xf=class extends Zo{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},bs=class extends Kr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Jr=class extends hl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yf=class extends Zo{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new yf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var No=-90,Oo=1,Ko=class extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(No,Oo,e,t);s.layers=this.layers,this.add(s);let r=new nn(No,Oo,e,t);r.layers=this.layers,this.add(r);let o=new nn(No,Oo,e,t);o.layers=this.layers,this.add(o);let a=new nn(No,Oo,e,t);a.layers=this.layers,this.add(a);let l=new nn(No,Oo,e,t);l.layers=this.layers,this.add(l);let c=new nn(No,Oo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Ih=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=vv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function vv(){this._document.hidden===!1&&this.reset()}var $f="\\[\\]\\.:\\/",bv=new RegExp("["+$f+"]","g"),Wf="[^"+$f+"]",Mv="[^"+$f.replace("\\.","")+"]",Sv=/((?:WC+[\/:])*)/.source.replace("WC",Wf),wv=/(WCOD+)?/.source.replace("WCOD",Mv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wf),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wf),Av=new RegExp("^"+Sv+wv+Tv+Ev+"$"),Rv=["material","materials","bones","map"],Xc=["__proto__","constructor","prototype"],_f=class{constructor(e,t,i){let s=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bv,"")}static parseTrackName(e){let t=Av.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xc.includes(i)||Xc.includes(t.objectIndex)||Xc.includes(s)||Xc.includes(r)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=_f;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LT=new Float32Array(1);var zm=new mt,fl=class{constructor(e,t,i=0,s=1/0){this.ray=new Xs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zm),this}intersectObject(e,t=!0,i=[]){return vf(e,this,i,t),i.sort(Hm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)vf(e[s],this,i,t);return i.sort(Hm),i}};function Hm(n,e){return n.distance-e.distance}function vf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)vf(r[o],e,t,!0)}}var Jo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=xt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(xt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var pl=class extends uh{constructor(e=10,t=10,i=4473924,s=8947848){i=new Ue(i),s=new Ue(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,p=0,f=-a;d<=t;d++,f+=o){l.push(-a,0,f,a,0,f),l.push(f,0,-a,f,0,a);let y=d===r?i:s;y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3}let h=new Qt;h.setAttribute("position",new gt(l,3)),h.setAttribute("color",new gt(c,3));let u=new el({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var ml=class extends qi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Xf(n,e,t,i){let s=Cv(i);switch(t){case kf:return n*e;case Uh:return n*e/s.components*s.byteLength;case Fh:return n*e/s.components*s.byteLength;case br:return n*e*2/s.components*s.byteLength;case Bh:return n*e*2/s.components*s.byteLength;case Df:return n*e*3/s.components*s.byteLength;case Ri:return n*e*4/s.components*s.byteLength;case zh:return n*e*4/s.components*s.byteLength;case Tl:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Al:case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:case $h:return Math.max(n,16)*Math.max(e,8)/4;case Hh:case Vh:return Math.max(n,8)*Math.max(e,8)/2;case Wh:case Xh:case Yh:case jh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qh:case Cl:case Zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case su:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uu:case du:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pu:case mu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pl:case gu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cv(n){switch(n){case si:case Cf:return{byteLength:1,components:1};case ta:case Pf:case Tn:return{byteLength:2,components:1};case Nh:case Oh:return{byteLength:2,components:4};case Ji:case Dh:case Xn:return{byteLength:4,components:1};case If:case Lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ov(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let y=d[p],m=d[f];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,y=d.length;f<y;f++){let m=d[f];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Uv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fv=`#ifdef USE_ALPHAHASH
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
#endif`,Bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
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
#endif`,$v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wv=`#ifdef USE_BATCHING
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
#endif`,Xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Kv=`#ifdef USE_BUMPMAP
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
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ob=`#define PI 3.141592653589793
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
} // validated`,ab=`vec3 transformedNormal = objectNormal;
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
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ub=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,db="gl_FragColor = linearToOutputTexel( gl_FragColor );",fb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pb=`#ifdef USE_ENVMAP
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
#endif`,mb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gb=`#ifdef USE_ENVMAP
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
#endif`,xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yb=`#ifdef USE_ENVMAP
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
#endif`,_b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sb=`#ifdef USE_GRADIENTMAP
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
}`,wb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ab=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rb=`#ifdef USE_ANISOTROPY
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
#endif`,Cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ib=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kb=`PhysicalMaterial material;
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
#endif`,Db=`uniform sampler2D dfgLUT;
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
}`,Nb=`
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
#endif`,Ob=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ub=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$b=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xb=`#if defined( USE_POINTS_UV )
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
#endif`,qb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jb=`#ifdef USE_MORPHTARGETS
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
#endif`,Qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,o1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform float backgroundBlurriness;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,$1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,K1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,tM=`#define MATCAP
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
}`,nM=`#define NORMAL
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
}`,iM=`#define NORMAL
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
}`,sM=`#define PHONG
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
}`,rM=`#define PHONG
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
}`,oM=`#define STANDARD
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
}`,aM=`#define STANDARD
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
}`,lM=`#define TOON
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
}`,cM=`#define TOON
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
}`,hM=`uniform float size;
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
}`,uM=`uniform vec3 diffuse;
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
}`,dM=`#include <common>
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
}`,fM=`uniform vec3 color;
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
}`,pM=`uniform float rotation;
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
}`,mM=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Uv,alphahash_pars_fragment:Fv,alphamap_fragment:Bv,alphamap_pars_fragment:zv,alphatest_fragment:Hv,alphatest_pars_fragment:Gv,aomap_fragment:Vv,aomap_pars_fragment:$v,batching_pars_vertex:Wv,batching_vertex:Xv,begin_vertex:qv,beginnormal_vertex:Yv,bsdfs:jv,iridescence_fragment:Zv,bumpmap_pars_fragment:Kv,clipping_planes_fragment:Jv,clipping_planes_pars_fragment:Qv,clipping_planes_pars_vertex:eb,clipping_planes_vertex:tb,color_fragment:nb,color_pars_fragment:ib,color_pars_vertex:sb,color_vertex:rb,common:ob,defaultnormal_vertex:ab,displacementmap_pars_vertex:lb,displacementmap_vertex:cb,emissivemap_fragment:hb,emissivemap_pars_fragment:ub,colorspace_fragment:db,colorspace_pars_fragment:fb,envmap_fragment:pb,envmap_common_pars_fragment:mb,envmap_pars_fragment:gb,envmap_pars_vertex:xb,envmap_physical_pars_fragment:Rb,envmap_vertex:yb,fog_vertex:_b,fog_pars_vertex:vb,fog_fragment:bb,fog_pars_fragment:Mb,gradientmap_pars_fragment:Sb,lightmap_pars_fragment:wb,lights_lambert_fragment:Tb,lights_lambert_pars_fragment:Eb,lights_pars_begin:Ab,lights_toon_fragment:Cb,lights_toon_pars_fragment:Pb,lights_phong_fragment:Ib,lights_phong_pars_fragment:Lb,lights_physical_fragment:kb,lights_physical_pars_fragment:Db,lights_fragment_begin:Nb,lights_fragment_maps:Ob,lights_fragment_end:Ub,lightprobes_pars_fragment:Fb,logdepthbuf_fragment:Bb,logdepthbuf_pars_fragment:zb,logdepthbuf_pars_vertex:Hb,logdepthbuf_vertex:Gb,map_fragment:Vb,map_pars_fragment:$b,map_particle_fragment:Wb,map_particle_pars_fragment:Xb,metalnessmap_fragment:qb,metalnessmap_pars_fragment:Yb,morphinstance_vertex:jb,morphcolor_vertex:Zb,morphnormal_vertex:Kb,morphtarget_pars_vertex:Jb,morphtarget_vertex:Qb,normal_fragment_begin:e1,normal_fragment_maps:t1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:s1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:c1,opaque_fragment:h1,packing:u1,premultiplied_alpha_fragment:d1,project_vertex:f1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:_1,shadowmap_vertex:v1,shadowmask_pars_fragment:b1,skinbase_vertex:M1,skinning_pars_vertex:S1,skinning_vertex:w1,skinnormal_vertex:T1,specularmap_fragment:E1,specularmap_pars_fragment:A1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:P1,transmission_pars_fragment:I1,uv_pars_fragment:L1,uv_pars_vertex:k1,uv_vertex:D1,worldpos_vertex:N1,background_vert:O1,background_frag:U1,backgroundCube_vert:F1,backgroundCube_frag:B1,cube_vert:z1,cube_frag:H1,depth_vert:G1,depth_frag:V1,distance_vert:$1,distance_frag:W1,equirect_vert:X1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:j1,meshbasic_vert:Z1,meshbasic_frag:K1,meshlambert_vert:J1,meshlambert_frag:Q1,meshmatcap_vert:eM,meshmatcap_frag:tM,meshnormal_vert:nM,meshnormal_frag:iM,meshphong_vert:sM,meshphong_frag:rM,meshphysical_vert:oM,meshphysical_frag:aM,meshtoon_vert:lM,meshtoon_frag:cM,points_vert:hM,points_frag:uM,shadow_vert:dM,shadow_frag:fM,sprite_vert:pM,sprite_frag:mM},Nl=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new tl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Ki});r.uniforms.tEquirect.value=t;let o=new Oe(s,r),a=t.minFilter;return t.minFilter===no&&(t.minFilter=Kn),new Ko(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},vu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ko(1,10,null),this._boxMesh=new Oe(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ys||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ig(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ig(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bu(n,e,t){return new Nl(n,{minFilter:no,generateMipmaps:e,type:Tn,colorSpace:Xa,depthBuffer:t})}function ra(n,e,t){return new _n({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:On,blending:Ki,depthTest:!1,depthWrite:!1})}function Ig(n){return ra(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lg(n){return ra(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gM=256,kg=256,xM=512,jf=class{constructor(e){this._cubeMapGenerator=new vu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ll(6/r),16),gM),a=Math.min(2*o,kg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=bu(o,!1,!1),i.texture.minFilter=Kn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yM());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ys||e.mapping===vr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ll(s),kg),xM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yM(){return ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ts={basic:{uniforms:qn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:qn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:qn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:qn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:qn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:qn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:qn([Le.points,Le.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:qn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:qn([Le.common,Le.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:qn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:qn([Le.sprite,Le.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:qn([Le.common,Le.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:qn([Le.lights,Le.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ts.physical={uniforms:qn([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var yu={r:0,b:0,g:0},_M=new mt,Qg=new ot;Qg.set(-1,0,0,0,1,0,0,0,1);function vM(n,e,t,i,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function y(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Ys||x===vr||x===Sl||x===wl)&&v.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(v):M=e.get(M)}return M}function m(v){let M=v.background,x=p.get(v);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(v,x));let S=v.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;f===null&&(f=new jf(n)),x.renderTarget=f.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(v){let M=!1,x=y(v);x===null?w(o,a):x&&x.isColor&&(w(x,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,M){let x=y(M);x&&x.isCubeTexture?(c===void 0&&(c=new Oe(new ln(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:ro(Ts.backgroundCube.uniforms),vertexShader:Ts.backgroundCube.vertexShader,fragmentShader:Ts.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qg),c.material.toneMapped=bt.getTransfer(x.colorSpace)!==Nt,(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Oe(new $n(2,2),new _n({name:"BackgroundMaterial",uniforms:ro(Ts.background.uniforms),vertexShader:Ts.background.vertexShader,fragmentShader:Ts.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=bt.getTransfer(x.colorSpace)!==Nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function w(v,M){v.getRGB(yu,Vf(n)),t.buffers.color.setClear(yu.r,yu.g,yu.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,w(o,a)},render:g,addToRenderList:_,dispose:b}}function bM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(k,O,I,B,W){let L=!1,N=u(k,B,I,O);r!==N&&(r=N,c(r.object)),L=p(k,B,I,W),L&&f(k,B,I,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,b(k,O,I,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function u(k,O,I,B){let W=B.wireframe===!0,L=i[O.id];L===void 0&&(L={},i[O.id]=L);let N=k.isInstancedMesh===!0?k.id:0,F=L[N];F===void 0&&(F={},L[N]=F);let V=F[I.id];V===void 0&&(V={},F[I.id]=V);let q=V[W];return q===void 0&&(q=d(l()),V[W]=q),q}function d(k){let O=[],I=[],B=[];for(let W=0;W<t;W++)O[W]=0,I[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:B,object:k,attributes:{},index:null}}function p(k,O,I,B){let W=r.attributes,L=O.attributes,N=0,F=I.getAttributes();for(let V in F)if(F[V].location>=0){let he=W[V],j=L[V];if(j===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),he===void 0||he.attribute!==j||j&&he.data!==j.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function f(k,O,I,B){let W={},L=O.attributes,N=0,F=I.getAttributes();for(let V in F)if(F[V].location>=0){let he=L[V];he===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(he=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(he=k.instanceColor));let j={};j.attribute=he,he&&he.data&&(j.data=he.data),W[V]=j,N++}r.attributes=W,r.attributesNum=N,r.index=B}function y(){let k=r.newAttributes;for(let O=0,I=k.length;O<I;O++)k[O]=0}function m(k){g(k,0)}function g(k,O){let I=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;I[k]=1,B[k]===0&&(n.enableVertexAttribArray(k),B[k]=1),W[k]!==O&&(n.vertexAttribDivisor(k,O),W[k]=O)}function _(){let k=r.newAttributes,O=r.enabledAttributes;for(let I=0,B=O.length;I<B;I++)O[I]!==k[I]&&(n.disableVertexAttribArray(I),O[I]=0)}function w(k,O,I,B,W,L,N){N===!0?n.vertexAttribIPointer(k,O,I,W,L):n.vertexAttribPointer(k,O,I,B,W,L)}function b(k,O,I,B){y();let W=B.attributes,L=I.getAttributes(),N=O.defaultAttributeValues;for(let F in L){let V=L[F];if(V.location>=0){let q=W[F];if(q===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(q=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(q=k.instanceColor)),q!==void 0){let he=q.normalized,j=q.itemSize,ue=e.get(q);if(ue===void 0)continue;let z=ue.buffer,oe=ue.type,ne=ue.bytesPerElement,le=oe===n.INT||oe===n.UNSIGNED_INT||q.gpuType===Dh;if(q.isInterleavedBufferAttribute){let de=q.data,ve=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Ne=q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)g(V.location+ge,de.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ge=0;ge<V.locationSize;ge++)m(V.location+ge);n.bindBuffer(n.ARRAY_BUFFER,z);for(let ge=0;ge<V.locationSize;ge++)w(V.location+ge,j/V.locationSize,oe,he,ve*ne,(Ne+j/V.locationSize*ge)*ne,le)}else{if(q.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)g(V.location+de,q.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let de=0;de<V.locationSize;de++)m(V.location+de);n.bindBuffer(n.ARRAY_BUFFER,z);for(let de=0;de<V.locationSize;de++)w(V.location+de,j/V.locationSize,oe,he,j*ne,j/V.locationSize*de*ne,le)}}else if(N!==void 0){let he=N[F];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(V.location,he);break;case 3:n.vertexAttrib3fv(V.location,he);break;case 4:n.vertexAttrib4fv(V.location,he);break;default:n.vertexAttrib1fv(V.location,he)}}}}_()}function v(){C();for(let k in i){let O=i[k];for(let I in O){let B=O[I];for(let W in B){let L=B[W];for(let N in L)h(L[N].object),delete L[N];delete B[W]}}delete i[k]}}function M(k){if(i[k.id]===void 0)return;let O=i[k.id];for(let I in O){let B=O[I];for(let W in B){let L=B[W];for(let N in L)h(L[N].object),delete L[N];delete B[W]}}delete i[k.id]}function x(k){for(let O in i){let I=i[O];for(let B in I){let W=I[B];if(W[k.id]===void 0)continue;let L=W[k.id];for(let N in L)h(L[N].object),delete L[N];delete W[k.id]}}}function S(k){for(let O in i){let I=i[O],B=k.isInstancedMesh===!0?k.id:0,W=I[B];if(W!==void 0){for(let L in W){let N=W[L];for(let F in N)h(N[F].object),delete N[F];delete W[L]}delete I[B],Object.keys(I).length===0&&delete i[O]}}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function MM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function SM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Ri&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==si&&x!==Xn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:v,samples:M}}function wM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new hi,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,w=_*4,b=g.clippingState||null;l.value=b,b=h(f,d,w,p);for(let v=0;v!==w;++v)b[v]=t[v];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,f){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,f!==!0||m===null){let g=p+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,b=p;w!==y;++w,b+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Dg=256,TM=3,EM=20,ex=256,tx=16,AM=3,RM=new D,CM=new Ue,ia=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=RM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(CM));let m=new Ko(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dg,Ll(e))}_fromTexture(e,t){e.mapping===Ys||e.mapping===vr?this._setSize(e.image.length===0?Dg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=bu(e,!1,!1),i=Math.log2(e)-TM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=PM(),this._integrationMaterial=IM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-AM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ex*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=LM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function PM(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ex}u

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
	`)}function IM(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tx}},`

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
	`)}function LM(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${EM}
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
	`)}function kM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Sl||p===wl)if(e.has(d)){let f=e.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let y=new Nl(f.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Sl||p===wl,y=p===Ys||p===vr;if(f||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new ia(n)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return f&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new ia(n)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,p){return p===Sl?d.mapping=Ys:p===wl&&(d.mapping=vr),d}function l(d){let p=0,f=6;for(let y=0;y<f;y++)d[y]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function DM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&gs("WebGLRenderer: "+i+" extension not supported."),s}}}function NM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let y=r.get(f);y&&(e.remove(y),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(f){let y=f.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function u(f){let y=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,w=m.count>=65535?Wo:$o,b=new w(Math.ceil(_/3)*6,1),v=b.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,C=0;S<_;S+=3){let E=x[S+0],k=x[S+1],O=x[S+2];v[C++]=E,v[C++]=k,v[C++]=k,v[C++]=O,v[C++]=O,v[C++]=E}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let C=x+0,E=x+1,k=x+2;v[S++]=C,v[S++]=E,v[S++]=E,v[S++]=k,v[S++]=k,v[S++]=C}}b.version=g;let M=r.get(f);M&&e.remove(M),r.set(f,b)}function d(f){let y=r.get(f);if(y){let m=f.index;m!==null&&y.version<m.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function OM(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let y=0;for(let m=0;m<p;m++)y+=d[m];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function UM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function FM(n,e,t){let i=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;p===!0&&(w=1),f===!0&&(w=2),y===!0&&(w=3);let b=a.attributes.position.count*w,v=1;b>e.maxTextureSize&&(v=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*v*4*u),x=new ja(M,b,v,u);x.type=Xn,x.needsUpdate=!0;let S=w*4;for(let E=0;E<u;E++){let k=m[E],O=g[E],I=_[E],B=b*v*4*E;for(let W=0;W<k.count;W++){let L=W*S;p===!0&&(s.fromBufferAttribute(k,W),M[B+L+0]=s.x,M[B+L+1]=s.y,M[B+L+2]=s.z,M[B+L+3]=0),f===!0&&(s.fromBufferAttribute(O,W),M[B+L+4]=s.x,M[B+L+5]=s.y,M[B+L+6]=s.z,M[B+L+7]=0),y===!0&&(s.fromBufferAttribute(I,W),M[B+L+8]=s.x,M[B+L+9]=s.y,M[B+L+10]=s.z,M[B+L+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new be(b,v)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function BM(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var zM={[xl]:"LINEAR_TONE_MAPPING",[yl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[to]:"ACES_FILMIC_TONE_MAPPING",[bl]:"AGX_TONE_MAPPING",[Ml]:"NEUTRAL_TONE_MAPPING",[vl]:"CUSTOM_TONE_MAPPING"};function HM(n,e,t,i,s,r){let o=new an(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Qt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Oe(h,u),p=new Jr(-1,1,1,-1,0,1),f=null,y=null,m=!1,g,_=null,w=[],b=!1,v=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<w.length;S++){let C=w[S];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let x=o.width,S=o.height;w.length>0&&a===null&&(a=new an(x,S,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new an(x,S,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(E=>E.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ji(x,S),r===!0&&(c.format=Ss,c.type=io)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let E=0;E<w.length;E++){let k=w[E];k.setSize&&k.setSize(x,S),C&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Ms&&w.length===0)return!1;if(_=x,x!==null){let S=x.width,C=x.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Ms,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),S=(x-v)/1e3;v=x;let C=o,E=a;for(let k=0;k<w.length;k++){let O=w[k];O.enabled!==!1&&(O.render(M,E,C,S),O.needsSwap!==!1&&(C=E,E=E===a?l:a))}if(f!==M.outputColorSpace||y!==M.toneMapping){f=M.outputColorSpace,y=M.toneMapping,u.defines={},bt.getTransfer(f)===Nt&&(u.defines.SRGB_TRANSFER="");let k=zM[y];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(d,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var nx=new Jn,ix=new ji(1,1),sx=new nl(1),rx=new ja,ox=new oh,ax=new tl,Ng=[],Og=[],Ug=new Float32Array(16),Fg=new Float32Array(9),Bg=new Float32Array(4);function oa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ng[s];if(r===void 0&&(r=new Float32Array(s),Ng[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function An(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mu(n,e){let t=Og[e];t===void 0&&(t=new Int32Array(e),Og[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function GM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function VM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),An(t,e)}}function $M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),An(t,e)}}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),An(t,e)}}function XM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(En(t,i))return;Bg.set(i),n.uniformMatrix2fv(this.addr,!1,Bg),An(t,i)}}function qM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(En(t,i))return;Fg.set(i),n.uniformMatrix3fv(this.addr,!1,Fg),An(t,i)}}function YM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(En(t,i))return;Ug.set(i),n.uniformMatrix4fv(this.addr,!1,Ug),An(t,i)}}function jM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),An(t,e)}}function KM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),An(t,e)}}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),An(t,e)}}function QM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function eS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),An(t,e)}}function tS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),An(t,e)}}function nS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),An(t,e)}}function Su(n){return n.version===0&&(n.compareFunction=Uf,n.needsUpdate=!0),n}function iS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Su(ix):r=nx,t.setTexture2D(e||r,s)}function sS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ox,s)}function rS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Su(sx):r=ax,t.setTextureCube(e||r,s)}function oS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rx,s)}function aS(n){switch(n){case 5126:return GM;case 35664:return VM;case 35665:return $M;case 35666:return WM;case 35674:return XM;case 35675:return qM;case 35676:return YM;case 5124:case 35670:return jM;case 35667:case 35671:return ZM;case 35668:case 35672:return KM;case 35669:case 35673:return JM;case 5125:return QM;case 36294:return eS;case 36295:return tS;case 36296:return nS;case 35678:case 36198:case 36298:case 36306:case 35682:return iS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return rS;case 36289:case 36303:case 36311:case 36292:return oS}}function lS(n,e){n.uniform1fv(this.addr,e)}function cS(n,e){let t=oa(e,this.size,2);n.uniform2fv(this.addr,t)}function hS(n,e){let t=oa(e,this.size,3);n.uniform3fv(this.addr,t)}function uS(n,e){let t=oa(e,this.size,4);n.uniform4fv(this.addr,t)}function dS(n,e){let t=oa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fS(n,e){let t=oa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function pS(n,e){let t=oa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function mS(n,e){n.uniform1iv(this.addr,e)}function gS(n,e){n.uniform2iv(this.addr,e)}function xS(n,e){n.uniform3iv(this.addr,e)}function yS(n,e){n.uniform4iv(this.addr,e)}function _S(n,e){n.uniform1uiv(this.addr,e)}function vS(n,e){n.uniform2uiv(this.addr,e)}function bS(n,e){n.uniform3uiv(this.addr,e)}function MS(n,e){n.uniform4uiv(this.addr,e)}function SS(n,e,t){let i=this.cache,s=e.length,r=Mu(t,s);En(i,r)||(n.uniform1iv(this.addr,r),An(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Su(ix):o=nx;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function wS(n,e,t){let i=this.cache,s=e.length,r=Mu(t,s);En(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ox,r[o])}function TS(n,e,t){let i=this.cache,s=e.length,r=Mu(t,s);En(i,r)||(n.uniform1iv(this.addr,r),An(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Su(sx):o=ax;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function ES(n,e,t){let i=this.cache,s=e.length,r=Mu(t,s);En(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rx,r[o])}function AS(n){switch(n){case 5126:return lS;case 35664:return cS;case 35665:return hS;case 35666:return uS;case 35674:return dS;case 35675:return fS;case 35676:return pS;case 5124:case 35670:return mS;case 35667:case 35671:return gS;case 35668:case 35672:return xS;case 35669:case 35673:return yS;case 5125:return _S;case 36294:return vS;case 36295:return bS;case 36296:return MS;case 35678:case 36198:case 36298:case 36306:case 35682:return SS;case 35679:case 36299:case 36307:return wS;case 35680:case 36300:case 36308:case 36293:return TS;case 36289:case 36303:case 36311:case 36292:return ES}}var Zf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=aS(t.type)}},Kf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AS(t.type)}},Jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},qf=/(\w+)(\])?(\[|\.)?/g;function zg(n,e){n.seq.push(e),n.map[e.id]=e}function RS(n,e,t){let i=n.name,s=i.length;for(qf.lastIndex=0;;){let r=qf.exec(i),o=qf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zg(t,c===void 0?new Zf(a,n,e):new Kf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Jf(a),zg(t,u)),t=u}}}var na=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);RS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Hg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var CS=37297,PS=0;function IS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Gg=new ot;function LS(n){bt._getMatrix(Gg,bt.workingColorSpace,n);let e=`mat3( ${Gg.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case qa:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+IS(n.getShaderSource(e),a)}else return r}function kS(n,e){let t=LS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var DS={[xl]:"Linear",[yl]:"Reinhard",[_l]:"Cineon",[to]:"ACESFilmic",[bl]:"AgX",[Ml]:"Neutral",[vl]:"Custom"};function NS(n,e){let t=DS[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _u=new D;function OS(){bt.getLuminanceCoefficients(_u);let n=_u.x.toFixed(4),e=_u.y.toFixed(4),t=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function US(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function FS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function BS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Dl(n){return n!==""}function $g(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(n){return n.replace(zS,HS)}function HS(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qf(t)}var GS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xg(n){return n.replace(GS,VS)}function VS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var $S={[gl]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function WS(n){return $S[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XS={[vr]:"ENVMAP_MODE_REFRACTION"};function qS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":XS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var YS={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[cg]:"ENVMAP_BLENDING_MIX",[hg]:"ENVMAP_BLENDING_ADD"};function jS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":YS[n.combine]||"ENVMAP_BLENDING_NONE"}function ZS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=WS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qS(t),u=jS(t),d=US(t),p=FS(r),f=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Dl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Dl).join(`
`),m.length>0&&(m+=`
`)):(y=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),m=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?NS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,kS("linearToOutputTexel",t.outputColorSpace),OS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dl).join(`
`)),o=Qf(o),o=$g(o,t),o=Wg(o,t),a=Qf(a),a=$g(a,t),a=Wg(a,t),o=Xg(o),a=Xg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+o,w=g+m+a,b=Hg(s,s.VERTEX_SHADER,_),v=Hg(s,s.FRAGMENT_SHADER,w);s.attachShader(f,b),s.attachShader(f,v),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(E){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(f)||"",O=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(v)||"",B=k.trim(),W=O.trim(),L=I.trim(),N=!0,F=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,b,v);else{let V=Vg(s,b,"vertex"),q=Vg(s,v,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+V+`
`+q)}else B!==""?Qe("WebGLProgram: Program Info Log:",B):(W===""||L==="")&&(F=!1);F&&(E.diagnostics={runnable:N,programLog:B,vertexShader:{log:W,prefix:y},fragmentShader:{log:L,prefix:m}})}s.deleteShader(b),s.deleteShader(v),x=new na(s,f),S=BS(s,f)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,CS)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=PS++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=v,this}var KS=0,ep=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tp(e),t.set(e,i)),i}},tp=class{constructor(e){this.id=KS++,this.code=e,this.usedTimes=0}};function JS(n){return n===br||n===Cl||n===Pl}function QS(n,e,t,i,s,r){let o=new Go,a=new ep,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,S,C,E,k,O){let I=E.fog,B=k.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=e.get(x.envMap||W,L),F=d[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&Qe("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=q!==void 0?q.length:0,j=0;B.morphAttributes.position!==void 0&&(j=1),B.morphAttributes.normal!==void 0&&(j=2),B.morphAttributes.color!==void 0&&(j=3);let ue,z,oe,ne;if(F){let Re=Ts[F];ue=Re.vertexShader,z=Re.fragmentShader}else{ue=x.vertexShader,z=x.fragmentShader;let Re=a.getVertexShaderStage(x),ft=a.getFragmentShaderStage(x);a.update(x,Re,ft),oe=Re.id,ne=ft.id}let le=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),ve=k.isInstancedMesh===!0,Ne=k.isBatchedMesh===!0,ge=!!x.map,Ge=!!x.matcap,Ve=!!N,$e=Ve&&N.isPMREMTexture===!0,wt=!!x.aoMap,Bt=!!x.lightMap,gn=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,kn=!!x.displacementMap,tn=!!x.emissiveMap,ct=!!x.metalnessMap,At=!!x.roughnessMap,Pn=x.anisotropy>0,R=x.clearcoat>0,xe=x.diffuseRoughness>0,ke=x.dispersion>0,Ke=x.retroreflectivity>0,ae=x.iridescence>0,ht=x.sheen>0,Fe=x.transmission>0,je=Pn&&!!x.anisotropyMap,P=R&&!!x.clearcoatMap,T=R&&!!x.clearcoatNormalMap,Y=R&&!!x.clearcoatRoughnessMap,fe=xe&&!!x.diffuseRoughnessMap,se=ae&&!!x.iridescenceMap,ye=ae&&!!x.iridescenceThicknessMap,Se=ht&&!!x.sheenColorMap,te=ht&&!!x.sheenRoughnessMap,re=!!x.specularMap,pe=!!x.specularColorMap,Ce=!!x.specularIntensityMap,U=Fe&&!!x.transmissionMap,ie=Fe&&!!x.thicknessMap,ce=!!x.gradientMap,Me=!!x.alphaMap,we=x.alphaTest>0,Te=!!x.alphaHash,nt=!!x.extensions,me=Ms;x.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(me=n.toneMapping);let ut=$e?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,We={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:ue,fragmentShader:z,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Ne,batchingColor:Ne&&k._colorsTexture!==null,instancing:ve,instancingColor:ve&&k.instanceColor!==null,instancingMorph:ve&&k.morphTexture!==null,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ge,matcap:Ge,envMap:Ve,envMapMode:Ve&&N.mapping,envMapPMREM:$e,envMapMaxLod:$e?ut.length-1:null,envMapSize:$e?ut[0].width:null,aoMap:wt,lightMap:Bt,bumpMap:gn,normalMap:Et,displacementMap:kn,emissiveMap:tn,normalMapObjectSpace:Et&&x.normalMapType===pg,normalMapTangentSpace:Et&&x.normalMapType===Il,packedNormalMap:Et&&x.normalMapType===Il&&JS(x.normalMap.format),metalnessMap:ct,roughnessMap:At,anisotropy:Pn,anisotropyMap:je,clearcoat:R,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:xe,diffuseRoughnessMap:fe,dispersion:ke,retroreflection:Ke,iridescence:ae,iridescenceMap:se,iridescenceThicknessMap:ye,sheen:ht,sheenColorMap:Se,sheenRoughnessMap:te,specularMap:re,specularColorMap:pe,specularIntensityMap:Ce,transmission:Fe,transmissionMap:U,thicknessMap:ie,gradientMap:ce,opaque:x.transparent===!1&&x.blending===ea&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:we,alphaHash:Te,combine:x.combine,mapUv:ge&&p(x.map.channel),aoMapUv:wt&&p(x.aoMap.channel),lightMapUv:Bt&&p(x.lightMap.channel),bumpMapUv:gn&&p(x.bumpMap.channel),normalMapUv:Et&&p(x.normalMap.channel),displacementMapUv:kn&&p(x.displacementMap.channel),emissiveMapUv:tn&&p(x.emissiveMap.channel),metalnessMapUv:ct&&p(x.metalnessMap.channel),roughnessMapUv:At&&p(x.roughnessMap.channel),anisotropyMapUv:je&&p(x.anisotropyMap.channel),clearcoatMapUv:P&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(x.sheenRoughnessMap.channel),specularMapUv:re&&p(x.specularMap.channel),specularColorMapUv:pe&&p(x.specularColorMap.channel),specularIntensityMapUv:Ce&&p(x.specularIntensityMap.channel),transmissionMapUv:U&&p(x.transmissionMap.channel),thicknessMapUv:ie&&p(x.thicknessMap.channel),alphaMapUv:Me&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Et||Pn),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(ge||Me),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:j,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:ge&&x.map.isVideoTexture===!0&&bt.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:tn&&x.emissiveMap.isVideoTexture===!0&&bt.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vn,flipSided:x.side===On,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=d[x.type],C;if(S){let E=Ts[S];C=Zs.clone(E.uniforms)}else C=x.uniforms;return C}function w(x,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new ZS(n,S,x,s),c.push(C),h.set(S,C)),C}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function v(x){a.remove(x)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:v,programs:c,dispose:M}}function ew(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function tw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Yg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,y,m,g){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},n[e]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=f,_.materialVariant=o(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,p,f,y,m,g,_){_.reversedDepth===!0&&(m=-m);let w=a(d,p,f,y,m,g);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):t.push(w)}function c(d,p,f,y,m,g){let _=a(d,p,f,y,m,g);f.transmission>0?i.unshift(_):f.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,p){t.length>1&&t.sort(d||tw),i.length>1&&i.sort(p||Yg),s.length>1&&s.sort(p||Yg)}function u(){for(let d=e,p=n.length;d<p;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function nw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new jg,n.set(i,[o])):s>=r.length?(o=new jg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function iw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ue};break;case"SpotLight":t={position:new D,direction:new D,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function sw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rw=0;function ow(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function aw(n){let e=new iw,t=sw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new mt,o=new mt;function a(c){let h=0,u=0,d=0,p=0,f=0,y=0,m=0,g=0,_=0,w=0,b=0,v=0,M=0,x=0,S=0,C=0;c.sort(ow);for(let k=0,O=c.length;k<O;k++){let I=c[k],B=I.color,W=I.intensity,L=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===br?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*W,u+=B.g*W,d+=B.b*W;else if(I.isSunLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,q=t.get(I);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[f]=q,i.sunShadowMap[f]=N;let he=V.getViewportCount();for(let j=0;j<he;j++)i.sunShadowMatrix[y+j]=V.getMatrix(j),i.sunShadowCascade[y+j]=V._cascadeData[j];y+=he,f++}i.sun[p]=F,p++}else if(I.isDirectionalLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,q=t.get(I);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=I.shadow.matrix,v++}i.directional[m]=F,m++}else if(I.isSpotLight){let F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(B).multiplyScalar(W),F.distance=L,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,i.spot[_]=F;let V=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,V.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[_]=V.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=N,x++}_++}else if(I.isRectAreaLight){let F=e.get(I);F.color.copy(B).multiplyScalar(W),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=F,w++}else if(I.isPointLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let V=I.shadow,q=t.get(I);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=F,g++}else if(I.isHemisphereLight){let F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(W),F.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[b]=F,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==w||E.hemiLength!==b||E.numSunShadows!==f||E.numDirectionalShadows!==v||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=m,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=w,E.hemiLength=b,E.numSunShadows=f,E.numDirectionalShadows=v,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=S,i.version=rw++)}function l(c,h){let u=0,d=0,p=0,f=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let v=i.sun[u];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(b.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let v=i.rectArea[y];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let v=i.point[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let v=i.hemi[m];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Zg(n){let e=new aw(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function lw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zg(n),e.set(s,[a])):r>=o.length?(a=new Zg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var cw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hw=`uniform sampler2D shadow_pass;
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
}`,uw=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],dw=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Kg=new mt,kl=new D,Yf=new D;function fw(n,e,t){let i=new dr,s=new be,r=new be,o=new Rt,a=new _h,l=new vh,c={},h=t.maxTextureSize,u={[_r]:On,[On]:_r,[vn]:vn},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:cw,fragmentShader:hw}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Qt;f.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Oe(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let g=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===$m&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gl);let C=n.getRenderTarget(),E=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ki),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=M.length;B<W;B++){let L=M[B],N=L.shadow;if(N===void 0){Qe("WebGLShadowMap:",L,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let F=N.getFrameExtents();s.multiply(F),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,N.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=V,N.map===null||I===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Qo){if(L.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new an(s.x,s.y,{format:br,type:Tn,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),N.map.texture.name=L.name+".shadowMap",N.map.depthTexture=new ji(s.x,s.y,Xn),N.map.depthTexture.name=L.name+".shadowMapDepth",N.map.depthTexture.format=xs,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=on,N.map.depthTexture.magFilter=on}else L.isPointLight?(N.map=new Nl(s.x),N.map.depthTexture=new nl(s.x,Ji)):(N.map=new an(s.x,s.y),N.map.depthTexture=new ji(s.x,s.y,Ji)),N.map.depthTexture.name=L.name+".shadowMap",N.map.depthTexture.format=xs,this.type===gl?(N.map.depthTexture.compareFunction=V?Of:Nf,N.map.depthTexture.minFilter=Kn,N.map.depthTexture.magFilter=Kn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=on,N.map.depthTexture.magFilter=on);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();L.isPointLight!==!0&&N.updateMatrices(L,S);let he=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let j=0;j<q;j++){let ue=N.getCamera(j);if(L.isPointLight){let z=N.camera,oe=N.matrix,ne=L.distance||z.far;ne!==z.far&&(z.far=ne,z.updateProjectionMatrix()),kl.setFromMatrixPosition(L.matrixWorld),z.position.copy(kl),Yf.copy(z.position),Yf.add(uw[j]),z.up.copy(dw[j]),z.lookAt(Yf),z.updateMatrixWorld(),oe.makeTranslation(-kl.x,-kl.y,-kl.z),Kg.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Kg,z.coordinateSystem,z.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,j),n.clear();else{j===0&&(n.setRenderTarget(N.map),n.clear());let z=N.getViewport(j);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),O.viewport(o)}i=N.getFrustum(j),b(x,S,ue,L,he,this.type)}N.isPointLightShadow!==!0&&this.type===Qo&&_(N,S),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,E,k)};function _(M,x){let S=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new an(s.x,s.y,{format:br,type:Tn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,S,p,y,null)}function w(M,x,S,C){let E=null,k=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)E=k;else if(E=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=E.uuid,I=x.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let W=B[I];W===void 0&&(W=E.clone(),B[I]=W,x.addEventListener("dispose",v)),E=W}if(E.visible=x.visible,E.wireframe=x.wireframe,C===Qo?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=n.properties.get(E);O.light=S}return E}function b(M,x,S,C,E,k){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===Qo)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let B=e.update(M),W=M.material;if(Array.isArray(W)){let L=B.groups;for(let N=0,F=L.length;N<F;N++){let V=L[N],q=W[V.materialIndex];if(q&&q.visible){let he=w(M,q,C,k);M.onBeforeShadow(n,M,x,S,B,he,V),n.renderBufferDirect(S,null,B,he,M,V),M.onAfterShadow(n,M,x,S,B,he,V)}}}else if(W.visible){let L=w(M,W,C,k);M.onBeforeShadow(n,M,x,S,B,L,null),n.renderBufferDirect(S,null,B,L,M,null),M.onAfterShadow(n,M,x,S,B,L,null)}}let I=M.children;for(let B=0,W=I.length;B<W;B++)b(I[B],x,S,C,E,k)}function v(M){M.target.removeEventListener("dispose",v);for(let S in c){let C=c[S],E=M.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function pw(n,e){function t(){let U=!1,ie=new Rt,ce=null,Me=new Rt(0,0,0,0);return{setMask:function(we){ce!==we&&!U&&(n.colorMask(we,we,we,we),ce=we)},setLocked:function(we){U=we},setClear:function(we,Te,nt,me,ut){ut===!0&&(we*=me,Te*=me,nt*=me),ie.set(we,Te,nt,me),Me.equals(ie)===!1&&(n.clearColor(we,Te,nt,me),Me.copy(ie))},reset:function(){U=!1,ce=null,Me.set(-1,0,0,0)}}}function i(){let U=!1,ie=!1,ce=null,Me=null,we=null;return{setReversed:function(Te){if(ie!==Te){let nt=e.get("EXT_clip_control");Te?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),ie=Te;let me=we;we=null,this.setClear(me)}},getReversed:function(){return ie},setTest:function(Te){Te?de(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(Te){ce!==Te&&!U&&(n.depthMask(Te),ce=Te)},setFunc:function(Te){if(ie&&(Te=Tg[Te]),Me!==Te){switch(Te){case jc:n.depthFunc(n.NEVER);break;case Zc:n.depthFunc(n.ALWAYS);break;case Kc:n.depthFunc(n.LESS);break;case Fo:n.depthFunc(n.LEQUAL);break;case Jc:n.depthFunc(n.EQUAL);break;case Qc:n.depthFunc(n.GEQUAL);break;case eh:n.depthFunc(n.GREATER);break;case th:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Te}},setLocked:function(Te){U=Te},setClear:function(Te){we!==Te&&(we=Te,ie&&(Te=1-Te),n.clearDepth(Te))},reset:function(){U=!1,ce=null,Me=null,we=null,ie=!1}}}function s(){let U=!1,ie=null,ce=null,Me=null,we=null,Te=null,nt=null,me=null,ut=null;return{setTest:function(We){U||(We?de(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(We){ie!==We&&!U&&(n.stencilMask(We),ie=We)},setFunc:function(We,Re,ft){(ce!==We||Me!==Re||we!==ft)&&(n.stencilFunc(We,Re,ft),ce=We,Me=Re,we=ft)},setOp:function(We,Re,ft){(Te!==We||nt!==Re||me!==ft)&&(n.stencilOp(We,Re,ft),Te=We,nt=Re,me=ft)},setLocked:function(We){U=We},setClear:function(We){ut!==We&&(n.clearStencil(We),ut=We)},reset:function(){U=!1,ie=null,ce=null,Me=null,we=null,Te=null,nt=null,me=null,ut=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],y=null,m=!1,g=null,_=null,w=null,b=null,v=null,M=null,x=null,S=new Ue(0,0,0),C=0,E=!1,k=null,O=null,I=null,B=null,W=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=F>=1):V.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=F>=2);let q=null,he={},j=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),z=new Rt().fromArray(j),oe=new Rt().fromArray(ue);function ne(U,ie,ce,Me){let we=new Uint8Array(4),Te=n.createTexture();n.bindTexture(U,Te),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<ce;nt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(ie+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Te}let le={};le[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(n.DEPTH_TEST),o.setFunc(Fo),Et(!1),kn(Mf),de(n.CULL_FACE),Bt(Ki);function de(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ve(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ne(U,ie){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ie&&d[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),d[n.DRAW_FRAMEBUFFER]=ie,d[n.READ_FRAMEBUFFER]=ie,!0):d[U]===ie?!1:(n.bindFramebuffer(U,ie),d[U]=ie,!0)}function ge(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function Ge(U,ie){let ce=f,Me=!1;if(U){ce=p.get(ie),ce===void 0&&(ce=[],p.set(ie,ce));let we=U.textures;if(ce.length!==we.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,nt=we.length;Te<nt;Te++)ce[Te]=n.COLOR_ATTACHMENT0+Te;ce.length=we.length,Me=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ce)}function Ve(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let $e={[eo]:n.FUNC_ADD,[Xm]:n.FUNC_SUBTRACT,[qm]:n.FUNC_REVERSE_SUBTRACT};$e[Ym]=n.MIN,$e[jm]=n.MAX;let wt={[Zm]:n.ZERO,[Km]:n.ONE,[Jm]:n.SRC_COLOR,[Tf]:n.SRC_ALPHA,[sg]:n.SRC_ALPHA_SATURATE,[ng]:n.DST_COLOR,[eg]:n.DST_ALPHA,[Qm]:n.ONE_MINUS_SRC_COLOR,[Ef]:n.ONE_MINUS_SRC_ALPHA,[ig]:n.ONE_MINUS_DST_COLOR,[tg]:n.ONE_MINUS_DST_ALPHA,[rg]:n.CONSTANT_COLOR,[og]:n.ONE_MINUS_CONSTANT_COLOR,[ag]:n.CONSTANT_ALPHA,[lg]:n.ONE_MINUS_CONSTANT_ALPHA};function Bt(U,ie,ce,Me,we,Te,nt,me,ut,We){if(U===Ki){m===!0&&(ve(n.BLEND),m=!1);return}if(m===!1&&(de(n.BLEND),m=!0),U!==Wm){if(U!==g||We!==E){if((_!==eo||v!==eo)&&(n.blendEquation(n.FUNC_ADD),_=eo,v=eo),We)switch(U){case ea:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qr:n.blendFunc(n.ONE,n.ONE);break;case Sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",U);break}else switch(U){case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sf:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",U);break}w=null,b=null,M=null,x=null,S.set(0,0,0),C=0,g=U,E=We}return}we=we||ie,Te=Te||ce,nt=nt||Me,(ie!==_||we!==v)&&(n.blendEquationSeparate($e[ie],$e[we]),_=ie,v=we),(ce!==w||Me!==b||Te!==M||nt!==x)&&(n.blendFuncSeparate(wt[ce],wt[Me],wt[Te],wt[nt]),w=ce,b=Me,M=Te,x=nt),(me.equals(S)===!1||ut!==C)&&(n.blendColor(me.r,me.g,me.b,ut),S.copy(me),C=ut),g=U,E=!1}function gn(U,ie){U.side===vn?ve(n.CULL_FACE):de(n.CULL_FACE);let ce=U.side===On;ie&&(ce=!ce),Et(ce),U.blending===ea&&U.transparent===!1?Bt(Ki):Bt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Me=U.stencilWrite;a.setTest(Me),Me&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(U){k!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),k=U)}function kn(U){U!==Gm?(de(n.CULL_FACE),U!==O&&(U===Mf?n.cullFace(n.BACK):U===Vm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),O=U}function tn(U){U!==I&&(N&&n.lineWidth(U),I=U)}function ct(U,ie,ce){U?(de(n.POLYGON_OFFSET_FILL),(B!==ie||W!==ce)&&(B=ie,W=ce,o.getReversed()&&(ie=-ie,ce=-ce),n.polygonOffset(ie,ce))):ve(n.POLYGON_OFFSET_FILL)}function At(U){U?de(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Pn(U){U===void 0&&(U=n.TEXTURE0+L-1),q!==U&&(n.activeTexture(U),q=U)}function R(U,ie,ce){ce===void 0&&(q===null?ce=n.TEXTURE0+L-1:ce=q);let Me=he[ce];Me===void 0&&(Me={type:void 0,texture:void 0},he[ce]=Me),(Me.type!==U||Me.texture!==ie)&&(q!==ce&&(n.activeTexture(ce),q=ce),n.bindTexture(U,ie||le[U]),Me.type=U,Me.texture=ie)}function xe(){let U=he[q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ke(){try{n.compressedTexImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function Ke(){try{n.compressedTexImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function ae(){try{n.texSubImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function ht(){try{n.texSubImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function P(){try{n.texStorage2D(...arguments)}catch(U){it("WebGLState:",U)}}function T(){try{n.texStorage3D(...arguments)}catch(U){it("WebGLState:",U)}}function Y(){try{n.texImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function fe(){try{n.texImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function se(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function ye(U,ie){u[U]!==ie&&(n.pixelStorei(U,ie),u[U]=ie)}function Se(U){z.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),z.copy(U))}function te(U){oe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),oe.copy(U))}function re(U,ie){let ce=c.get(ie);ce===void 0&&(ce=new WeakMap,c.set(ie,ce));let Me=ce.get(U);Me===void 0&&(Me=n.getUniformBlockIndex(ie,U.name),n.uniformBlockBinding(ie,Me,Me),ce.set(U,Me))}function pe(U,ie,ce){let we=c.get(ie).get(U);l[we]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,ce),l[we]=ce)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,he={},d={},l={},p=new WeakMap,f=[],y=null,m=!1,g=null,_=null,w=null,b=null,v=null,M=null,x=null,S=new Ue(0,0,0),C=0,E=!1,k=null,O=null,I=null,B=null,W=null,z.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:ve,bindFramebuffer:Ne,getBoundFramebuffer:ge,drawBuffers:Ge,useProgram:Ve,setBlending:Bt,setMaterial:gn,setFlipSided:Et,setCullFace:kn,setLineWidth:tn,setPolygonOffset:ct,setScissorTest:At,activeTexture:Pn,bindTexture:R,unbindTexture:xe,compressedTexImage2D:ke,compressedTexImage3D:Ke,texImage2D:Y,texImage3D:fe,pixelStorei:ye,getParameter:se,updateUBOMapping:re,uniformBlockBinding:pe,texStorage2D:P,texStorage3D:T,texSubImage2D:ae,texSubImage3D:ht,compressedTexSubImage2D:Fe,compressedTexSubImage3D:je,scissor:Se,viewport:te,reset:Ce}}function mw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,y=new FinalizationRegistry(P=>f.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):Ya("canvas")}function _(P,T,Y){let fe=1,se=je(P);if((se.width>Y||se.height>Y)&&(fe=Y/Math.max(se.width,se.height)),fe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ye=Math.floor(fe*se.width),Se=Math.floor(fe*se.height);d===void 0&&(d=g(ye,Se));let te=T?g(ye,Se):d;return te.width=ye,te.height=Se,te.getContext("2d").drawImage(P,0,0,ye,Se),Qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ye+"x"+Se+")."),te}else return"data"in P&&Qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function w(P){return P.type===Xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){n.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,T,Y,fe,se,ye=!1){if(P!==null){if(n[P]!==void 0)return n[P];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Se;fe&&(Se=e.get("EXT_texture_norm16"),Se||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=T;if(T===n.RED&&(Y===n.FLOAT&&(te=n.R32F),Y===n.HALF_FLOAT&&(te=n.R16F),Y===n.UNSIGNED_BYTE&&(te=n.R8),Y===n.UNSIGNED_SHORT&&Se&&(te=Se.R16_EXT),Y===n.SHORT&&Se&&(te=Se.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.R8UI),Y===n.UNSIGNED_SHORT&&(te=n.R16UI),Y===n.UNSIGNED_INT&&(te=n.R32UI),Y===n.BYTE&&(te=n.R8I),Y===n.SHORT&&(te=n.R16I),Y===n.INT&&(te=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(te=n.RG32F),Y===n.HALF_FLOAT&&(te=n.RG16F),Y===n.UNSIGNED_BYTE&&(te=n.RG8),Y===n.UNSIGNED_SHORT&&Se&&(te=Se.RG16_EXT),Y===n.SHORT&&Se&&(te=Se.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RG8UI),Y===n.UNSIGNED_SHORT&&(te=n.RG16UI),Y===n.UNSIGNED_INT&&(te=n.RG32UI),Y===n.BYTE&&(te=n.RG8I),Y===n.SHORT&&(te=n.RG16I),Y===n.INT&&(te=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGB16UI),Y===n.UNSIGNED_INT&&(te=n.RGB32UI),Y===n.BYTE&&(te=n.RGB8I),Y===n.SHORT&&(te=n.RGB16I),Y===n.INT&&(te=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),Y===n.UNSIGNED_INT&&(te=n.RGBA32UI),Y===n.BYTE&&(te=n.RGBA8I),Y===n.SHORT&&(te=n.RGBA16I),Y===n.INT&&(te=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&Se&&(te=Se.RGB16_EXT),Y===n.SHORT&&Se&&(te=Se.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),T===n.RGBA){let re=ye?qa:bt.getTransfer(se);Y===n.FLOAT&&(te=n.RGBA32F),Y===n.HALF_FLOAT&&(te=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(te=re===Nt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Se&&(te=Se.RGBA16_EXT),Y===n.SHORT&&Se&&(te=Se.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(P,T){let Y;return P?T===null||T===Ji||T===io?Y=n.DEPTH24_STENCIL8:T===Xn?Y=n.DEPTH32F_STENCIL8:T===ta&&(Y=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===io?Y=n.DEPTH_COMPONENT24:T===Xn?Y=n.DEPTH_COMPONENT32F:T===ta&&(Y=n.DEPTH_COMPONENT16),Y}function S(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);i.get(P).__ref=T,f.add(T),y.register(P,T,T)}function E(P){let T=i.get(P).__ref;T!==void 0&&(f.delete(T),y.unregister(T))}function k(P){I(P.target)}function O(P){B(P.target)}function I(P){P.removeEventListener("dispose",k),E(P),L(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function B(P){P.removeEventListener("dispose",O),E(P),F(P)}function W(){for(let P of f){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):I(T))}f.clear(),u.clear()}function L(P){let T=i.get(P);if(T.__webglInit===void 0)return;let Y=P.source,fe=p.get(Y);if(fe){let se=fe[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&N(P),Object.keys(fe).length===0&&p.delete(Y)}i.remove(P)}function N(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let Y=P.source,fe=p.get(Y);delete fe[T.__cacheKey],o.memory.textures--}function F(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&I(Y),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let ye=0;ye<T.__webglFramebuffer[se].length;ye++)n.deleteFramebuffer(T.__webglFramebuffer[se][ye]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let fe=P.textures;for(let se=0,ye=fe.length;se<ye;se++){let Se=i.get(fe[se]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(fe[se])}i.remove(P)}let V=0;function q(){V=0}function he(){return V}function j(P){V=P}function ue(){let P=V;return P>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function oe(P,T){let Y=i.get(P);if(P.isVideoTexture&&ht(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let fe=P.image;if(fe===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function ne(P,T){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Bt(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function le(P,T){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Bt(Y,P,T);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function de(P,T){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){gn(Y,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let ve={[hr]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[nh]:n.MIRRORED_REPEAT},Ne={[on]:n.NEAREST,[kh]:n.NEAREST_MIPMAP_NEAREST,[Rf]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[dg]:n.LINEAR_MIPMAP_NEAREST,[no]:n.LINEAR_MIPMAP_LINEAR},ge={[gg]:n.NEVER,[Uf]:n.ALWAYS,[xg]:n.LESS,[Nf]:n.LEQUAL,[yg]:n.EQUAL,[Of]:n.GEQUAL,[_g]:n.GREATER,[vg]:n.NOTEQUAL};function Ge(P,T){let Y=T.magFilter,fe=T.minFilter;if(T.type===Xn&&T.format!==xs&&T.format!==Ss&&e.has("OES_texture_float_linear")===!1&&((Y!==on||fe!==on&&fe!==kh)&&gs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=on,fe=fe!==on&&fe!==Kn&&T.mipmaps.length>0?kh:on),n.texParameteri(P,n.TEXTURE_WRAP_S,ve[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ve[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ve[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ne[Y]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ne[fe]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==Rf&&T.minFilter!==no||T.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ve(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",k),C(T));let fe=T.source,se=p.get(fe);se===void 0&&(se={},p.set(fe,se));let ye=z(T);if(ye!==P.__cacheKey){se[ye]===void 0&&(se[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),se[ye].usedTimes++;let Se=se[P.__cacheKey];Se!==void 0&&(se[P.__cacheKey].usedTimes--,Se.usedTimes===0&&N(T)),P.__cacheKey=ye,P.__webglTexture=se[ye].texture}return Y}function $e(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function wt(P,T,Y,fe){let ye=P.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,fe,T.data);else{ye.sort((Ce,U)=>Ce.start-U.start);let Se=0;for(let Ce=1;Ce<ye.length;Ce++){let U=ye[Se],ie=ye[Ce],ce=U.start+U.count,Me=$e(ie.start,T.width,4),we=$e(U.start,T.width,4);ie.start<=ce+1&&Me===we&&$e(ie.start+ie.count-1,T.width,4)===Me?U.count=Math.max(U.count,ie.start+ie.count-U.start):(++Se,ye[Se]=ie)}ye.length=Se+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ce=0,U=ye.length;Ce<U;Ce++){let ie=ye[Ce],ce=Math.floor(ie.start/4),Me=Math.ceil(ie.count/4),we=ce%T.width,Te=Math.floor(ce/T.width),nt=Me,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,we,Te,nt,me,Y,fe,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Bt(P,T,Y){let fe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=n.TEXTURE_3D);let se=Ve(P,T),ye=T.source;t.bindTexture(fe,P.__webglTexture,n.TEXTURE0+Y);let Se=i.get(ye);if(ye.version!==Se.__version||se===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let me=bt.getPrimaries(bt.workingColorSpace),ut=T.colorSpace===js?null:bt.getPrimaries(T.colorSpace),We=T.colorSpace===js||me===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let re=_(T.image,!1,s.maxTextureSize);re=Fe(T,re);let pe=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),U=M(T.internalFormat,pe,Ce,T.normalized,T.colorSpace,T.isVideoTexture);Ge(fe,T);let ie,ce=T.mipmaps,Me=T.isVideoTexture!==!0,we=Se.__version===void 0||se===!0,Te=ye.dataReady,nt=S(T,re);if(T.isDepthTexture)U=x(T.format===Ss,T.type),we&&(Me?t.texStorage2D(n.TEXTURE_2D,1,U,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,U,re.width,re.height,0,pe,Ce,null));else if(T.isDataTexture)if(ce.length>0){Me&&we&&t.texStorage2D(n.TEXTURE_2D,nt,U,ce[0].width,ce[0].height);for(let me=0,ut=ce.length;me<ut;me++)ie=ce[me],Me?Te&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ie.width,ie.height,pe,Ce,ie.data):t.texImage2D(n.TEXTURE_2D,me,U,ie.width,ie.height,0,pe,Ce,ie.data);T.generateMipmaps=!1}else Me?(we&&t.texStorage2D(n.TEXTURE_2D,nt,U,re.width,re.height),Te&&wt(T,re,pe,Ce)):t.texImage2D(n.TEXTURE_2D,0,U,re.width,re.height,0,pe,Ce,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,U,ce[0].width,ce[0].height,re.depth);for(let me=0,ut=ce.length;me<ut;me++)if(ie=ce[me],T.format!==Ri)if(pe!==null)if(Me){if(Te)if(T.layerUpdates.size>0){let We=Xf(ie.width,ie.height,T.format,T.type);for(let Re of T.layerUpdates){let ft=ie.data.subarray(Re*We/ie.data.BYTES_PER_ELEMENT,(Re+1)*We/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Re,ie.width,ie.height,1,pe,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,re.depth,pe,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,U,ie.width,ie.height,re.depth,0,ie.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,re.depth,pe,Ce,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,U,ie.width,ie.height,re.depth,0,pe,Ce,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&we&&t.texStorage2D(n.TEXTURE_2D,nt,U,ce[0].width,ce[0].height);for(let me=0,ut=ce.length;me<ut;me++)ie=ce[me],T.format!==Ri?pe!==null?Me?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,ie.width,ie.height,pe,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,me,U,ie.width,ie.height,0,ie.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Te&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ie.width,ie.height,pe,Ce,ie.data):t.texImage2D(n.TEXTURE_2D,me,U,ie.width,ie.height,0,pe,Ce,ie.data)}else if(T.isDataArrayTexture)if(Me){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,U,re.width,re.height,re.depth),Te)if(T.layerUpdates.size>0){let me=Xf(re.width,re.height,T.format,T.type);for(let ut of T.layerUpdates){let We=re.data.subarray(ut*me/re.data.BYTES_PER_ELEMENT,(ut+1)*me/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,re.width,re.height,1,pe,Ce,We)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,Ce,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,re.width,re.height,re.depth,0,pe,Ce,re.data);else if(T.isData3DTexture)Me?(we&&t.texStorage3D(n.TEXTURE_3D,nt,U,re.width,re.height,re.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,Ce,re.data)):t.texImage3D(n.TEXTURE_3D,0,U,re.width,re.height,re.depth,0,pe,Ce,re.data);else if(T.isFramebufferTexture){if(we)if(Me)t.texStorage2D(n.TEXTURE_2D,nt,U,re.width,re.height);else{let me=re.width,ut=re.height;for(let We=0;We<nt;We++)t.texImage2D(n.TEXTURE_2D,We,U,me,ut,0,pe,Ce,null),me>>=1,ut>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let me=n.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==me){me.appendChild(re),u.add(T),me.onpaint=ft=>{let sn=ft.changedElements;for(let Z of u)sn.includes(Z.image)&&(Z.needsUpdate=!0)},me.requestPaint();return}let ut;try{ut=me.getElementImageDefaultSize(re)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;me.requestPaint();return}let We=Math.ceil(ut.width),Re=Math.ceil(ut.height);if(We===0||Re===0)return;(we||P.__width!==We||P.__height!==Re)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,We,Re,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=We,P.__height=Re),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,re,{width:We,height:Re}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(Me&&we){let me=je(ce[0]);t.texStorage2D(n.TEXTURE_2D,nt,U,me.width,me.height)}for(let me=0,ut=ce.length;me<ut;me++)ie=ce[me],Me?Te&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,pe,Ce,ie):t.texImage2D(n.TEXTURE_2D,me,U,pe,Ce,ie);T.generateMipmaps=!1}else if(Me){if(we){let me=je(re);t.texStorage2D(n.TEXTURE_2D,nt,U,me.width,me.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Ce,re)}else t.texImage2D(n.TEXTURE_2D,0,U,pe,Ce,re);w(T)&&T.mipmapsAutoUpdate===!0&&b(fe),Se.__version=ye.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function gn(P,T,Y){if(T.image.length!==6)return;let fe=Ve(P,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let ye=i.get(se);if(se.version!==ye.__version||fe===!0){t.activeTexture(n.TEXTURE0+Y);let Se=bt.getPrimaries(bt.workingColorSpace),te=T.colorSpace===js?null:bt.getPrimaries(T.colorSpace),re=T.colorSpace===js||Se===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let pe=T.isCompressedTexture||T.image[0].isCompressedTexture,Ce=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Re=0;Re<6;Re++)!pe&&!Ce?U[Re]=_(T.image[Re],!0,s.maxCubemapSize):U[Re]=Ce?T.image[Re].image:T.image[Re],U[Re]=Fe(T,U[Re]);let ie=U[0],ce=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),we=M(T.internalFormat,ce,Me,T.normalized,T.colorSpace),Te=T.isVideoTexture!==!0,nt=ye.__version===void 0||fe===!0,me=se.dataReady,ut=S(T,ie);Ge(n.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(we=x(T.format===Ss,T.type),nt)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,we,ie.width,ie.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,ie.width,ie.height,0,ce,Me,null)}else if(pe){Te&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,we,ie.width,ie.height);for(let Re=0;Re<6;Re++){We=U[Re].mipmaps;for(let ft=0;ft<We.length;ft++){let sn=We[ft];T.format!==Ri?ce!==null?Te?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ft,0,0,sn.width,sn.height,ce,sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ft,we,sn.width,sn.height,0,sn.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ft,0,0,sn.width,sn.height,ce,Me,sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ft,we,sn.width,sn.height,0,ce,Me,sn.data)}}}else{if(We=T.mipmaps,Te&&nt){We.length>0&&ut++;let Re=je(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,we,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ce){Te?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,U[Re].width,U[Re].height,ce,Me,U[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,U[Re].width,U[Re].height,0,ce,Me,U[Re].data);for(let ft=0;ft<We.length;ft++){let Z=We[ft].image[Re].image;Te?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ft+1,0,0,Z.width,Z.height,ce,Me,Z.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ft+1,we,Z.width,Z.height,0,ce,Me,Z.data)}}else{Te?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ce,Me,U[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,ce,Me,U[Re]);for(let ft=0;ft<We.length;ft++){let sn=We[ft];Te?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ft+1,0,0,ce,Me,sn.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ft+1,we,ce,Me,sn.image[Re])}}}w(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ye.__version=se.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Et(P,T,Y,fe,se,ye){let Se=r.convert(Y.format,Y.colorSpace),te=r.convert(Y.type),re=M(Y.internalFormat,Se,te,Y.normalized,Y.colorSpace),pe=i.get(T),Ce=i.get(Y);if(Ce.__renderTarget=T,!pe.__hasExternalTextures){let U=Math.max(1,T.width>>ye),ie=Math.max(1,T.height>>ye);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ye,re,U,ie,T.depth,0,Se,te,null):t.texImage2D(se,ye,re,U,ie,0,Se,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,se,Ce.__webglTexture,0,Ke(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,se,Ce.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function kn(P,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let fe=T.depthTexture,se=fe&&fe.isDepthTexture?fe.type:null,ye=x(T.stencilBuffer,se),Se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ae(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(T),ye,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(T),ye,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ye,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,P)}else{let fe=T.textures;for(let se=0;se<fe.length;se++){let ye=fe[se],Se=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),re=M(ye.internalFormat,Se,te,ye.normalized,ye.colorSpace);ae(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(T),re,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(T),re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,re,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tn(P,T,Y){let fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(T.depthTexture);se.__renderTarget=T;let ye=fe?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||ye.width!==T.width||ye.height!==T.height)&&(ye.width=T.width,ye.height=T.height,T.depthTexture.needsUpdate=!0),fe?de(T.depthTexture,0):oe(T.depthTexture,0);let Se=se.__webglTexture,te=Ke(T),re=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,pe=T.depthTexture.format===Ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===xs)ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,re,Se,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,pe,re,Se,0);else if(T.depthTexture.format===Ss)ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,re,Se,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,pe,re,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(P){let T=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let fe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",se)};fe.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=fe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let fe=0;fe<6;fe++)tn(T.__webglFramebuffer[fe],P,fe);else P.texture.mipmaps.length>0?tn(T.__webglFramebuffer[0],P,0):tn(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=n.createRenderbuffer(),kn(T.__webglDepthbuffer[fe],P,!1);else{let se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ye)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),kn(T.__webglDepthbuffer,P,!1);else{let se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function At(P,T,Y){let fe=i.get(P);T!==void 0&&Et(fe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ct(P)}function Pn(P){let T=P.texture,Y=i.get(P),fe=i.get(T);P.addEventListener("dispose",O),C(P);let se=P.textures,ye=P.isWebGLCubeRenderTarget===!0,Se=se.length>1;if(Se||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=T.version,o.memory.textures++),ye){Y.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps.length>0){Y.__webglFramebuffer[te]=[];for(let re=0;re<T.mipmaps.length;re++)Y.__webglFramebuffer[te][re]=n.createFramebuffer()}else Y.__webglFramebuffer[te]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)Y.__webglFramebuffer[te]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Se)for(let te=0,re=se.length;te<re;te++){let pe=i.get(se[te]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ae(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let re=se[te];Y.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[te]);let pe=r.convert(re.format,re.colorSpace),Ce=r.convert(re.type),U=M(re.internalFormat,pe,Ce,re.normalized,re.colorSpace,P.isXRRenderTarget===!0),ie=Ke(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,U,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,Y.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),kn(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)Et(Y.__webglFramebuffer[te][re],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else Et(Y.__webglFramebuffer[te],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);w(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let te=0,re=se.length;te<re;te++){let pe=se[te],Ce=i.get(pe),U=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Ce.__webglTexture),Ge(U,pe),Et(Y.__webglFramebuffer,P,pe,n.COLOR_ATTACHMENT0+te,U,0),w(pe)&&b(U)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,fe.__webglTexture),Ge(te,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)Et(Y.__webglFramebuffer[re],P,T,n.COLOR_ATTACHMENT0,te,re);else Et(Y.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,te,0);w(T)?b(te):T.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ct(P)}function R(P){let T=P.textures;for(let Y=0,fe=T.length;Y<fe;Y++){let se=T[Y];if(w(se)&&se.mipmapsAutoUpdate===!0){let ye=v(P),Se=i.get(se).__webglTexture;t.bindTexture(ye,Se),b(ye),t.unbindTexture()}}}let xe=[];function ke(P){if(P.samples>0){if(ae(P)===!1){let T=P.textures,Y=P.width,fe=P.height,se=n.COLOR_BUFFER_BIT,ye=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(P),te=T.length>1;if(te)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let Ce=i.get(T[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ce,0)}n.blitFramebuffer(0,0,Y,fe,0,0,Y,fe,se,n.NEAREST),l===!0&&(xe.length=0,xe.push(n.COLOR_ATTACHMENT0+pe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&xe.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let Ce=i.get(T[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ke(P){return Math.min(s.maxSamples,P.samples)}function ae(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ht(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Fe(P,T){let Y=P.colorSpace,fe=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Xa&&Y!==js&&(bt.getTransfer(Y)===Nt?(fe!==Ri||se!==si)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",Y)),T}function je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=q,this.getTextureUnits=he,this.setTextureUnits=j,this.setTexture2D=oe,this.setTexture2DArray=ne,this.setTexture3D=le,this.setTextureCube=de,this.rebindTextures=At,this.setupRenderTarget=Pn,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ae,this.dispose=W}function gw(n,e){function t(i,s=js){let r,o=bt.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===If)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cf)return n.BYTE;if(i===Pf)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===Dh)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===Tn)return n.HALF_FLOAT;if(i===kf)return n.ALPHA;if(i===Df)return n.RGB;if(i===Ri)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===Uh)return n.RED;if(i===Fh)return n.RED_INTEGER;if(i===br)return n.RG;if(i===Bh)return n.RG_INTEGER;if(i===zh)return n.RGBA_INTEGER;if(i===Tl||i===El||i===Al||i===Rl)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hh||i===Gh||i===Vh||i===$h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wh||i===Xh||i===qh||i===Yh||i===jh||i===Cl||i===Zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wh||i===Xh)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yh)return r.COMPRESSED_R11_EAC;if(i===jh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Cl)return r.COMPRESSED_RG11_EAC;if(i===Zh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kh||i===Jh||i===Qh||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===hu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===iu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===su)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ru)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ou)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===au)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uu||i===du||i===fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uu)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pu||i===mu||i===Pl||i===gu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===pu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yw=`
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

}`,np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new il(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _n({vertexShader:xw,fragmentShader:yw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ip=class extends qi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,y=typeof XRWebGLBinding<"u",m=new np,g={},_=t.getContextAttributes(),w=null,b=null,v=[],M=[],x=new be,S=null,C=null,E=new nn;E.viewport=new Rt;let k=new nn;k.viewport=new Rt;let O=[E,k],I=new Ih,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let oe=v[z];return oe===void 0&&(oe=new Vo,v[z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(z){let oe=v[z];return oe===void 0&&(oe=new Vo,v[z]=oe),oe.getGripSpace()},this.getHand=function(z){let oe=v[z];return oe===void 0&&(oe=new Vo,v[z]=oe),oe.getHandSpace()};function L(z){let oe=M.indexOf(z.inputSource);if(oe===-1)return;let ne=v[oe];ne!==void 0&&(ne.update(z.inputSource,z.frame,c||o),ne.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let z=0;z<v.length;z++){let oe=M[z];oe!==null&&(M[z]=null,v[z].disconnect(oe))}B=null,W=null,m.reset();for(let z in g)delete g[z];if(e.setRenderTarget(w),p=null,d=null,u=null,s=null,b=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),C!==null){let z=C.camera;z.fov=C.fov,z.zoom=C.zoom,z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,le=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=_.stencil?Ss:xs,le=_.stencil?io:Ji);let ve={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new an(d.textureWidth,d.textureHeight,{format:Ri,type:si,depthTexture:new ji(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new an(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:si,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(z){for(let oe=0;oe<z.removed.length;oe++){let ne=z.removed[oe],le=M.indexOf(ne);le>=0&&(M[le]=null,v[le].disconnect(ne))}for(let oe=0;oe<z.added.length;oe++){let ne=z.added[oe],le=M.indexOf(ne);if(le===-1){for(let ve=0;ve<v.length;ve++)if(ve>=M.length){M.push(ne),le=ve;break}else if(M[ve]===null){M[ve]=ne,le=ve;break}if(le===-1)break}let de=v[le];de&&de.connect(ne)}}function V(z,oe){oe===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(oe.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let oe=z.near,ne=z.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),I.near=k.near=E.near=oe,I.far=k.far=E.far=ne,(B!==I.near||W!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,W=I.far),I.layers.mask=z.layers.mask|6,E.layers.mask=I.layers.mask&-5,k.layers.mask=I.layers.mask&-3;let le=z.parent,de=I.cameras;V(I,le);for(let ve=0;ve<de.length;ve++)V(de[ve],le);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&z.isPerspectiveCamera&&(C={camera:z,fov:z.fov,zoom:z.zoom}),q(z,I,le)};function q(z,oe,ne){ne===null?z.matrix.copy(oe.matrixWorld):(z.matrix.copy(ne.matrixWorld),z.matrix.invert(),z.matrix.multiply(oe.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(oe.projectionMatrix),z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Wr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(z){return g[z]};let he=null;function j(z,oe){if(h=oe.getViewerPose(c||o),f=oe,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let le=!1;ne.length!==I.cameras.length&&(I.cameras.length=0,le=!0);for(let ge=0;ge<ne.length;ge++){let Ge=ne[ge],Ve=null;if(p!==null)Ve=p.getViewport(Ge);else{let wt=u.getViewSubImage(d,Ge);Ve=wt.viewport,ge===0&&(e.setRenderTargetTextures(b,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(b))}let $e=O[ge];$e===void 0&&($e=new nn,$e.layers.enable(ge),$e.viewport=new Rt,O[ge]=$e),$e.matrix.fromArray(Ge.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ge.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ge===0&&(I.matrix.copy($e.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),le===!0&&I.cameras.push($e)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let ge=u.getDepthInformation(ne[0]);ge&&ge.isValid&&ge.texture&&m.init(ge,s.renderState)}if(de&&de.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let ge=0;ge<ne.length;ge++){let Ge=ne[ge].camera;if(Ge){let Ve=g[Ge];Ve||(Ve=new il,g[Ge]=Ve);let $e=u.getCameraImage(Ge);Ve.sourceTexture=$e}}}}for(let ne=0;ne<v.length;ne++){let le=M[ne],de=v[ne];le!==null&&de!==void 0&&de.update(le,oe,c||o)}he&&he(z,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),f=null}let ue=new Jg;ue.setAnimationLoop(j),this.setAnimationLoop=function(z){he=z},this.dispose=function(){}}},_w=new mt,lx=new ot;lx.set(-1,0,0,0,1,0,0,0,1);function vw(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Vf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===On&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===On&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),w=_.envMap,b=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(_w.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===On&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bw(n,e,t,i){let s={},r={};function o(_,w){let b=w.program;i.uniformBlockBinding(_,b,s[_.id])}function a(_,w){let b=s[_.id];b===void 0&&(f(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let v=w.program;i.updateUBOMapping(_,v);let M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let w=n.createBuffer(),b=_.__size,v=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,v),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],b=_.uniforms,v=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,x=b.length;M<x;M++){let S=b[M];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)h(S[C],M,C,v);else h(S,M,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,b,v){if(d(_,w,b,v)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let E=x[C],k=y(E,!0);u(E,_.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function u(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function d(_,w,b,v){let M=_.value,x=w+"_"+b;if(Array.isArray(M)){v[x]===void 0&&(v[x]=[]);let S=v[x],C=!1;for(let E=0;E<M.length;E++)p(M[E],S,E)===!0&&(C=!0);return C}return p(M,v,x)}function p(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let v=w[b];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function f(_){let w=_.uniforms,b=0,v=16;for(let x=0,S=w.length;x<S;x++){let C=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,k=C.length;E<k;E++){let O=C[E],I=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(w[x])||Array.isArray(O.value),W=b;for(let N=0,F=I.length;N<F;N++){let V=I[N],q=y(V,B),he=b%v,j=he%q.boundary,ue=he+j;b+=j,ue!==0&&v-ue<q.storage&&(b+=v-ue),N===0&&(W=b),b+=q.storage}let L=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new L((b-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let M=b%v;return M>0&&(b+=v-M),_.__size=b,_.__cache={},this}function y(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let w=_.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Mw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function Sw(){return ws===null&&(ws=new qo(Mw,16,16,br,Tn),ws.name="DFG_LUT",ws.minFilter=Kn,ws.magFilter=Kn,ws.wrapS=ms,ws.wrapT=ms,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var sa=class{constructor(e={}){let{canvas:t=Mg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=si}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let y=p,m=new Set([zh,Bh,Fh]),g=new Set([si,Ji,ta,io,Nh,Oh]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,M=null,x=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,k=!1,O=null,I=null,B=null,W=null;this._outputColorSpace=Zn;let L=0,N=0,F=null,V=-1,q=null,he=new Rt,j=new Rt,ue=null,z=new Ue(0),oe=0,ne=t.width,le=t.height,de=1,ve=null,Ne=null,ge=new Rt(0,0,ne,le),Ge=new Rt(0,0,ne,le),Ve=!1,$e=new dr,wt=new ah,Bt=!1,gn=!1,Et=new mt,kn=new D,tn=new Rt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Pn(){return F===null?de:1}let R=i;function xe(A,H){return t.getContext(A,H)}let ke,Ke,ae,ht,Fe,je,P,T,Y,fe,se,ye,Se,te,re,pe,Ce,U,ie,ce,Me,we,Te;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Re,!1),R===null){let H="webgl2";if(R=xe(H,A),R===null)throw xe(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(A){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),it("WebGLRenderer: "+A.message),A}function nt(){ke=new DM(R),ke.init(),Me=new gw(R,ke),Ke=new SM(R,ke,e,Me),ae=new pw(R,ke),Ke.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),I=R.createFramebuffer(),B=R.createFramebuffer(),W=R.createFramebuffer(),ht=new UM(R),Fe=new ew,je=new mw(R,ke,ae,Fe,Ke,Me,ht),P=new kM(E),T=new Ov(R),we=new bM(R,T),Y=new NM(R,T,ht,we),fe=new BM(R,Y,T,we,ht),U=new FM(R,Ke,je),re=new wM(Fe),se=new QS(E,P,ke,Ke,we,re),ye=new vw(E,Fe),Se=new nw,te=new lw(ke),Ce=new vM(E,P,ae,fe,f,l),pe=new fw(E,fe,Ke),Te=new bw(R,ht,Ke,ae),ie=new MM(R,ke,ht),ce=new OM(R,ke,ht),ht.programs=se.programs,E.capabilities=Ke,E.extensions=ke,E.properties=Fe,E.renderLists=Se,E.shadowMap=pe,E.state=ae,E.info=ht}y!==si&&(C=new HM(y,t.width,t.height,a,s,r));let me=new ip(E,R);this.xr=me,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A===void 0||A===de||(de=A,this.setSize(ne,le,!1))},this.getSize=function(A){return A.set(ne,le)},this.setSize=function(A,H,Q=!0){if(me.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=A,le=H,t.width=Math.floor(A*de),t.height=Math.floor(H*de),Q===!0&&(t.style.width=A+"px",t.style.height=H+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(ne*de,le*de).floor()},this.setDrawingBufferSize=function(A,H,Q){ne=A,le=H,de=Q,t.width=Math.floor(A*Q),t.height=Math.floor(H*Q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(y===si){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(he)},this.getViewport=function(A){return A.copy(ge)},this.setViewport=function(A,H,Q,K){A.isVector4?ge.set(A.x,A.y,A.z,A.w):ge.set(A,H,Q,K),ae.viewport(he.copy(ge).multiplyScalar(Pn()).round())},this.getScissor=function(A){return A.copy(Ge)},this.setScissor=function(A,H,Q,K){A.isVector4?Ge.set(A.x,A.y,A.z,A.w):Ge.set(A,H,Q,K),ae.scissor(j.copy(Ge).multiplyScalar(Pn()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(A){ae.setScissorTest(Ve=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){Ne=A},this.getClearColor=function(A){return A.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,Q=!0){let K=0;if(A){let J=!1;if(F!==null){let Ee=F.texture.format;J=m.has(Ee)}if(J){let Ee=F.texture.type,ze=g.has(Ee),Ae=Ce.getClearColor(),De=Ce.getClearAlpha(),et=Ae.r,rt=Ae.g,Tt=Ae.b;ze?(_[0]=et,_[1]=rt,_[2]=Tt,_[3]=De,R.clearBufferuiv(R.COLOR,0,_)):(w[0]=et,w[1]=rt,w[2]=Tt,w[3]=De,R.clearBufferiv(R.COLOR,0,w))}else K|=R.COLOR_BUFFER_BIT}H&&(K|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&R.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),C!==null&&C.dispose(),Ce.dispose(),Se.dispose(),te.dispose(),je.dispose(),Fe.dispose(),P.dispose(),fe.dispose(),Y.dispose(),we.dispose(),Te.dispose(),se.dispose(),me.dispose(),me.removeEventListener("sessionstart",Be),me.removeEventListener("sessionend",It),Lt.stop()};function ut(A){A.preventDefault(),Bf("WebGLRenderer: Context Lost."),k=!0}function We(){Bf("WebGLRenderer: Context Restored."),k=!1;let A=ht.autoReset,H=pe.enabled,Q=pe.autoUpdate,K=pe.needsUpdate,J=pe.type;nt(),ht.autoReset=A,pe.enabled=H,pe.autoUpdate=Q,pe.needsUpdate=K,pe.type=J}function Re(A){it("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){let H=A.target;H.removeEventListener("dispose",ft),sn(H)}function sn(A){Z(A),Fe.remove(A)}function Z(A){let H=Fe.get(A).programs;H!==void 0&&(H.forEach(function(Q){se.releaseProgram(Q)}),(A.isShaderMaterial||A.isNodeMaterial)&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,Q,K,J,Ee){H===null&&(H=ct);let ze=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ae=qy(A,H,Q,K,J);ae.setMaterial(K,ze);let De=Q.index,et=1;if(K.wireframe===!0){if(De=Y.getWireframeAttribute(Q),De===void 0)return;et=2}let rt=Q.drawRange,Tt=Q.attributes.position,Ze=rt.start*et,vt=(rt.start+rt.count)*et;Ee!==null&&(Ze=Math.max(Ze,Ee.start*et),vt=Math.min(vt,(Ee.start+Ee.count)*et)),De!==null?(Ze=Math.max(Ze,0),vt=Math.min(vt,De.count)):Tt!=null&&(Ze=Math.max(Ze,0),vt=Math.min(vt,Tt.count));let un=vt-Ze;if(un<0||un===1/0)return;we.setup(J,K,Ae,Q,De);let Xt,Wt=ie;if(De!==null&&(Xt=T.get(De),Wt=ce,Wt.setIndex(Xt)),J.isMesh)K.wireframe===!0?(ae.setLineWidth(K.wireframeLinewidth*Pn()),Wt.setMode(R.LINES)):Wt.setMode(R.TRIANGLES);else if(J.isLine){let Fn=K.linewidth;Fn===void 0&&(Fn=1),ae.setLineWidth(Fn*Pn()),J.isLineSegments?Wt.setMode(R.LINES):J.isLineLoop?Wt.setMode(R.LINE_LOOP):Wt.setMode(R.LINE_STRIP)}else J.isPoints?Wt.setMode(R.POINTS):J.isSprite&&Wt.setMode(R.TRIANGLES);if(J.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))Wt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Fn=J._multiDrawStarts,He=J._multiDrawCounts,Yn=J._multiDrawCount,Ot=De?T.get(De).bytesPerElement:1,Pr=Fe.get(K).currentProgram.getUniforms();for(let Bn=0;Bn<Yn;Bn++)Pr.setValue(R,"_gl_DrawID",Bn),Wt.render(Fn[Bn]/Ot,He[Bn])}else if(J.isInstancedMesh)Wt.renderInstances(Ze,un,J.count);else if(Q.isInstancedBufferGeometry){let Fn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,He=Math.min(Q.instanceCount,Fn);Wt.renderInstances(Ze,un,He)}else Wt.render(Ze,un)};function _e(A,H,Q,K){O!==null&&A.isNodeMaterial&&O.setObject(K,A),Bt===!0&&re.setState(A,Q,!1),A.transparent===!0&&A.side===vn&&A.forceSinglePass===!1?(A.side=On,A.needsUpdate=!0,Cr(A,H,K),A.side=_r,A.needsUpdate=!0,Cr(A,H,K),A.side=vn):Cr(A,H,K)}this.compile=function(A,H,Q=null){Q===null&&(Q=A),O!==null&&O.renderStart(A,H,Q),M=te.get(Q),M.init(H),S.push(M),Q.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),A!==Q&&A.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),gn=this.localClippingEnabled,Bt=re.init(this.clippingPlanes,gn),Bt===!0&&re.setGlobalState(this.clippingPlanes,H),O!==null&&pe.render(M.state.shadowsArray,Q,H);let K=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let ze=0;ze<Ee.length;ze++){let Ae=Ee[ze];_e(Ae,Q,H,J),K.add(Ae)}else _e(Ee,Q,H,J),K.add(Ee)}),M=S.pop(),O!==null&&O.renderEnd(),K},this.compileAsync=function(A,H,Q=null){let K=this.compile(A,H,Q);return new Promise(J=>{function Ee(){if(K.forEach(function(ze){let De=Fe.get(ze).currentProgram;(De===void 0||De.isReady())&&K.delete(ze)}),K.size===0){J(A);return}setTimeout(Ee,10)}ke.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Xe=null;function pt(A){Xe&&Xe(A)}function Be(){Lt.stop()}function It(){Lt.start()}let Lt=new Jg;Lt.setAnimationLoop(pt),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(A){Xe=A,me.setAnimationLoop(A),A===null?Lt.stop():Lt.start()},me.addEventListener("sessionstart",Be),me.addEventListener("sessionend",It),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(A,H);let Q=me.enabled===!0&&me.isPresenting===!0,K=C!==null&&(F===null||Q)&&C.begin(E,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(H),H=me.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,H,F),M=te.get(A,S.length),M.init(H),M.state.textureUnits=je.getTextureUnits(),S.push(M),Et.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?wt.setFromArrayCamera(H):$e.setFromProjectionMatrix(Et,Ei,H.reversedDepth),gn=this.localClippingEnabled,Bt=re.init(this.clippingPlanes,gn),v=Se.get(A,x.length),v.init(),x.push(v),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let ze=E.xr.getDepthSensingMesh();ze!==null&&Zt(ze,H,-1/0,E.sortObjects)}Zt(A,H,0,E.sortObjects),v.finish(),O!==null&&O.updateLights(M.state.lightsArray),E.sortObjects===!0&&v.sort(ve,Ne),At=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,At&&Ce.addToRenderList(v,A),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&re.beginShadows();let J=M.state.shadowsArray;if(pe.render(J,A,H),Bt===!0&&re.endShadows(),(K&&C.hasRenderPass())===!1){let ze=v.opaque,Ae=v.transmissive;if(M.setupLights(),H.isArrayCamera){let De=H.cameras;if(Ae.length>0)for(let et=0,rt=De.length;et<rt;et++){let Tt=De[et];ss(ze,Ae,A,Tt)}At&&Ce.render(A);for(let et=0,rt=De.length;et<rt;et++){let Tt=De[et];dn(v,A,Tt,Tt.viewport)}}else Ae.length>0&&ss(ze,Ae,A,H),At&&Ce.render(A),dn(v,A,H)}F!==null&&N===0&&(je.updateMultisampleRenderTarget(F),je.updateRenderTargetMipmap(F)),K&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,H),we.resetDefaultState(),V=-1,q=null,S.pop(),S.length>0?(M=S[S.length-1],je.setTextureUnits(M.state.textureUnits),Bt===!0&&re.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?v=x[x.length-1]:v=null,O!==null&&O.renderEnd()};function Zt(A,H,Q,K){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let ze=H.isArrayCamera?wt:$e;if(!A.frustumCulled||A.intersectsFrustum(ze)){K&&tn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Et);let Ae=fe.update(A),De=A.material;De.visible&&v.push(A,Ae,De,Q,tn.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let ze=H.isArrayCamera?wt:$e;if(!A.frustumCulled||A.intersectsFrustum(ze)){let Ae=fe.update(A),De=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),tn.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),tn.copy(Ae.boundingSphere.center)),tn.applyMatrix4(A.matrixWorld).applyMatrix4(Et)),Array.isArray(De)){let et=Ae.groups;for(let rt=0,Tt=et.length;rt<Tt;rt++){let Ze=et[rt],vt=De[Ze.materialIndex];vt&&vt.visible&&v.push(A,Ae,vt,Q,tn.z,Ze,H)}}else De.visible&&v.push(A,Ae,De,Q,tn.z,null,H)}}}let Ee=A.children;for(let ze=0,Ae=Ee.length;ze<Ae;ze++)Zt(Ee[ze],H,Q,K)}function dn(A,H,Q,K){let{opaque:J,transmissive:Ee,transparent:ze}=A;M.setupLightsView(Q),Bt===!0&&re.setGlobalState(E.clippingPlanes,Q),K&&ae.viewport(he.copy(K)),J.length>0&&fo(J,H,Q),Ee.length>0&&fo(Ee,H,Q),ze.length>0&&fo(ze,H,Q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ss(A,H,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let Ze=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new an(1,1,{generateMipmaps:!0,type:Ze?Tn:si,minFilter:no,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ee=M.state.transmissionRenderTarget[K.id],ze=K.viewport||he;Ee.setSize(ze.z*E.transmissionResolutionScale,ze.w*E.transmissionResolutionScale);let Ae=E.getRenderTarget(),De=E.getActiveCubeFace(),et=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(z),oe=E.getClearAlpha(),oe<1&&E.setClearColor(16777215,.5),E.clear(),At&&Ce.render(Q);let rt=E.toneMapping;E.toneMapping=Ms;let Tt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),Bt===!0&&re.setGlobalState(E.clippingPlanes,K),fo(A,Q,K),je.updateMultisampleRenderTarget(Ee),je.updateRenderTargetMipmap(Ee),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let vt=0,un=H.length;vt<un;vt++){let Xt=H[vt],{object:Wt,geometry:Fn,material:He,group:Yn}=Xt;if(He.side===vn&&Wt.layers.test(K.layers)){let Ot=He.side;He.side=On,He.needsUpdate=!0,Zl(Wt,Q,K,Fn,He,Yn),He.side=Ot,He.needsUpdate=!0,Ze=!0}}Ze===!0&&(je.updateMultisampleRenderTarget(Ee),je.updateRenderTargetMipmap(Ee))}E.setRenderTarget(Ae,De,et),E.setClearColor(z,oe),Tt!==void 0&&(K.viewport=Tt),E.toneMapping=rt}function fo(A,H,Q){let K=H.isScene===!0?H.overrideMaterial:null;for(let J=0,Ee=A.length;J<Ee;J++){let ze=A[J],{object:Ae,geometry:De,group:et}=ze,rt=ze.material;rt.allowOverride===!0&&K!==null&&(rt=K),Ae.layers.test(Q.layers)&&Zl(Ae,H,Q,De,rt,et)}}function Zl(A,H,Q,K,J,Ee){O!==null&&J.isNodeMaterial&&O.setObject(A,J),A.onBeforeRender(E,H,Q,K,J,Ee),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(E,H,Q,K,A,Ee),J.transparent===!0&&J.side===vn&&J.forceSinglePass===!1?(J.side=On,J.needsUpdate=!0,E.renderBufferDirect(Q,H,K,J,A,Ee),J.side=_r,J.needsUpdate=!0,E.renderBufferDirect(Q,H,K,J,A,Ee),J.side=vn):E.renderBufferDirect(Q,H,K,J,A,Ee),A.onAfterRender(E,H,Q,K,J,Ee)}function Kl(A){let H=0;for(let Q of A)Q.texture!==null&&H++;return H}function Cr(A,H,Q){H.isScene!==!0&&(H=ct);let K=Fe.get(A),J=M.state.lights,Ee=M.state.shadowsArray,ze=J.state.version,Ae=se.getParameters(A,J.state,Ee,H,Q,M.state.lightProbeGridArray),De=se.getProgramCacheKey(Ae),et=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=P.get(A.envMap||K.environment,rt),K.envMapRotation=K.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",ft),et=new Map,K.programs=et,K.programVariants=new Map);let Tt=et.get(De);if(Tt!==void 0){if(K.currentProgram===Tt&&K.lightsStateVersion===ze)return $p(A,Ae),Tt}else Ae.uniforms=se.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,Q,Ae),A.onBeforeCompile(Ae,E),Tt=se.acquireProgram(Ae,De),et.set(De,Tt),K.uniforms=Ae.uniforms;let Ze=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=re.uniform),$p(A,Ae),K.needsLights=jy(A),K.lightsStateVersion=ze,K.needsLights&&(Ze.ambientLightColor.value=J.state.ambient,Ze.sunLights.value=J.state.sun,Ze.sunLightShadows.value=J.state.sunShadow,Ze.directionalLights.value=J.state.directional,Ze.directionalLightShadows.value=J.state.directionalShadow,Ze.spotLights.value=J.state.spot,Ze.spotLightShadows.value=J.state.spotShadow,Ze.rectAreaLights.value=J.state.rectArea,Ze.ltc_1.value=J.state.rectAreaLTC1,Ze.ltc_2.value=J.state.rectAreaLTC2,Ze.pointLights.value=J.state.point,Ze.pointLightShadows.value=J.state.pointShadow,Ze.hemisphereLights.value=J.state.hemi,Ze.sunShadowMatrix.value=J.state.sunShadowMatrix,Ze.sunShadowCascade.value=J.state.sunShadowCascade,Ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ze.spotLightMatrix.value=J.state.spotLightMatrix,Ze.spotLightMap.value=J.state.spotLightMap,Ze.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=Kl(M.state.lightProbeGridArray),K.currentProgram=Tt,K.uniformsList=null,Tt}function Xy(A,H,Q,K,J){let Ee=Fe.get(A),ze=Ee.currentProgram.id+","+K+","+J,Ae=Ee.programVariants.get(ze);return Ae===void 0?(Ae=Cr(A,H,Q),Ee.programVariants.set(ze,Ae)):(Ee.currentProgram=Ae,Ee.uniformsList=null,Ee.outputColorSpace=K,Ee.toneMapping=J),Ae}function Vp(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=na.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function $p(A,H){let Q=Fe.get(A);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function qy(A,H,Q,K,J){H.isScene!==!0&&(H=ct),je.resetTextureUnits();let Ee=H.fog,ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Ae=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:bt.workingColorSpace,De=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,et=P.get(K.envMap||ze,De),rt=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Tt=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ze=!!Q.morphAttributes.position,vt=!!Q.morphAttributes.normal,un=!!Q.morphAttributes.color,Xt=Ms;K.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Xt=E.toneMapping);let Wt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Fn=Wt!==void 0?Wt.length:0,He=Fe.get(K),Yn=M.state.lights;if(Bt===!0&&(gn===!0||A!==q)){let Kt=A===q&&K.id===V;re.setState(K,A,Kt)}let Ot=!1,Pr=!1;K.version===He.__version?He.needsLights&&He.lightsStateVersion!==Yn.state.version||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==et||K.fog===!0&&He.fog!==Ee||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==re.numPlanes||He.numIntersection!==re.numIntersection)||He.vertexAlphas!==rt||He.vertexTangents!==Tt||He.morphTargets!==Ze||He.morphNormals!==vt||He.morphColors!==un||He.morphTargetsCount!==Fn||He.numLightProbeGrids!==Kl(M.state.lightProbeGridArray)?Ot=!0:(He.outputColorSpace!==Ae||He.toneMapping!==Xt)&&(Pr=!0):(Ot=!0,He.__version=K.version);let Bn=He.currentProgram;(Ot===!0||Pr===!0)&&(Bn=Pr===!0?Xy(K,H,J,Ae,Xt):Cr(K,H,J),O&&K.isNodeMaterial&&O.onUpdateProgram(K,Bn,He));let Jl=!1,nr=!1,Ir=!1,kt=Bn.getUniforms(),In=He.uniforms;if(ae.useProgram(Bn.program)&&(Jl=!0,nr=!0,Ir=!0),K.id!==V&&(V=K.id,nr=!0),Jl||q!==A){ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),kt.setValue(R,"projectionMatrix",A.projectionMatrix),kt.setValue(R,"viewMatrix",A.matrixWorldInverse);let Sn=kt.map.cameraPosition;Sn!==void 0&&Sn.setValue(R,kn.setFromMatrixPosition(A.matrixWorld)),Ke.logarithmicDepthBuffer&&kt.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&kt.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,nr=!0,Ir=!0)}if(He.needsLights&&(Yn.state.sunShadowMap.length>0&&kt.setValue(R,"sunShadowMap",Yn.state.sunShadowMap,je),Yn.state.directionalShadowMap.length>0&&kt.setValue(R,"directionalShadowMap",Yn.state.directionalShadowMap,je),Yn.state.spotShadowMap.length>0&&kt.setValue(R,"spotShadowMap",Yn.state.spotShadowMap,je),Yn.state.pointShadowMap.length>0&&kt.setValue(R,"pointShadowMap",Yn.state.pointShadowMap,je)),J.isSkinnedMesh){kt.setOptional(R,J,"bindMatrix"),kt.setOptional(R,J,"bindMatrixInverse");let Kt=J.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),kt.setValue(R,"boneTexture",Kt.boneTexture,je))}J.isBatchedMesh&&(kt.setOptional(R,J,"batchingTexture"),kt.setValue(R,"batchingTexture",J._matricesTexture,je),kt.setOptional(R,J,"batchingIdTexture"),kt.setValue(R,"batchingIdTexture",J._indirectTexture,je),kt.setOptional(R,J,"batchingColorTexture"),J._colorsTexture!==null&&kt.setValue(R,"batchingColorTexture",J._colorsTexture,je));let Ni=Q.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&U.update(J,Q,Bn),(nr||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,kt.setValue(R,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(In.envMapIntensity.value=H.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=Sw()),nr){if(kt.setValue(R,"toneMappingExposure",E.toneMappingExposure),He.needsLights&&Yy(In,Ir),Ee&&K.fog===!0&&ye.refreshFogUniforms(In,Ee),ye.refreshMaterialUniforms(In,K,de,le,M.state.transmissionRenderTarget[A.id]),He.needsLights&&He.numLightProbeGrids>0){let Kt=b,Sn=0;for(let rs of M.state.lightProbeGridArray)rs.texture!==null&&(Kt.textures[Sn]=rs.texture,Kt.min[Sn]=rs.boundingBox.min,Kt.max[Sn]=rs.boundingBox.max,Kt.resolution[Sn]=rs.resolution,Kt.intensity[Sn]=rs.intensity,Sn++);for(let rs in Kt)Kt[rs].length=Sn;In.probesSH.value=Kt.textures,In.probesMin.value=Kt.min,In.probesMax.value=Kt.max,In.probesResolution.value=Kt.resolution,In.probesIntensity.value=Kt.intensity}na.upload(R,Vp(He),In,je)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(na.upload(R,Vp(He),In,je),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&kt.setValue(R,"center",J.center),kt.setValue(R,"modelViewMatrix",J.modelViewMatrix),kt.setValue(R,"normalMatrix",J.normalMatrix),kt.setValue(R,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let Kt=K.uniformsGroups;for(let Sn=0,rs=Kt.length;Sn<rs;Sn++){let Xp=Kt[Sn];Te.update(Xp,Bn),Te.bind(Xp,Bn)}}return Bn}function Yy(A,H){A.ambientLightColor.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function jy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,H,Q){let K=Fe.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=H,Fe.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let Q=Fe.get(A);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,Q=0){F=A,L=H,N=Q;let K=null,J=!1,Ee=!1;if(A){let Ae=Fe.get(A);if(Ae.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(R.FRAMEBUFFER,Ae.__webglFramebuffer),he.copy(A.viewport),j.copy(A.scissor),ue=A.scissorTest,ae.viewport(he),ae.scissor(j),ae.setScissorTest(ue),V=-1;return}else if(Ae.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(Ae.__hasExternalTextures)je.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(Ae.__boundDepthTexture!==rt){if(rt!==null&&Fe.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);let et=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[H])?K=et[H][Q]:K=et[H],J=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?K=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?K=et[Q]:K=et,he.copy(A.viewport),j.copy(A.scissor),ue=A.scissorTest}else he.copy(ge).multiplyScalar(de).round(),j.copy(Ge).multiplyScalar(de).round(),ue=Ve;if(Q!==0&&(K=I),ae.bindFramebuffer(R.FRAMEBUFFER,K)&&ae.drawBuffers(A,K),ae.viewport(he),ae.scissor(j),ae.setScissorTest(ue),J){let Ae=Fe.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,Q)}else if(Ee){let Ae=H;for(let De=0;De<A.textures.length;De++){let et=Fe.get(A.textures[De]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+De,et.__webglTexture,Q,Ae)}}else if(A!==null&&Q!==0){let Ae=Fe.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ae.__webglTexture,Q)}V=-1};function Wp(A){let H=Fe.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Ke.textureFormatReadable(A.format),H.__typeReadable=Ke.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,Q,K,J,Ee,ze,Ae=0){if(!(A&&A.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De){let et=ae.getBoundFramebuffer(R.READ_FRAMEBUFFER);ae.bindFramebuffer(R.READ_FRAMEBUFFER,De);try{let rt=A.textures[Ae],Tt=rt.format,Ze=rt.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ae);let vt=Wp(rt);if(vt.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-K&&Q>=0&&Q<=A.height-J&&R.readPixels(H,Q,K,J,Me.convert(Tt),Me.convert(Ze),Ee)}finally{ae.bindFramebuffer(R.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,H,Q,K,J,Ee,ze,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De)if(H>=0&&H<=A.width-K&&Q>=0&&Q<=A.height-J){let et=ae.getBoundFramebuffer(R.READ_FRAMEBUFFER);ae.bindFramebuffer(R.READ_FRAMEBUFFER,De);let rt=A.textures[Ae],Tt=rt.format,Ze=rt.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ae);let vt=Wp(rt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,un),R.bufferData(R.PIXEL_PACK_BUFFER,Ee.byteLength,R.STREAM_READ),R.readPixels(H,Q,K,J,Me.convert(Tt),Me.convert(Ze),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(R.READ_FRAMEBUFFER,et);let Xt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await wg(R,Xt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,un),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ee),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(un),R.deleteSync(Xt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,Q=0){let K=Math.pow(2,-Q),J=Math.floor(A.image.width*K),Ee=Math.floor(A.image.height*K),ze=H!==null?H.x:0,Ae=H!==null?H.y:0;je.setTexture2D(A,0),ae.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,Q,0,0,ze,Ae,J,Ee),ae.unbindTexture()},this.copyTextureToTexture=function(A,H,Q=null,K=null,J=0,Ee=0){let ze,Ae,De,et,rt,Tt,Ze,vt,un,Xt=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(Q!==null)ze=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,et=Q.min.x,rt=Q.min.y,Tt=Q.isBox3?Q.min.z:0;else{let kt=Math.pow(2,-J);ze=Math.floor(A.width*kt),Ae=Math.floor(A.height*kt),A.isDataArrayTexture?De=Xt.depth:A.isData3DTexture?De=Math.floor(Xt.depth*kt):De=1,et=0,rt=0,Tt=0}K!==null?(Ze=K.x,vt=K.y,un=K.z):(Ze=0,vt=0,un=0);let Wt=Me.convert(H.format),Fn=Me.convert(H.type),He;H.isData3DTexture?(je.setTexture3D(H,0),He=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(je.setTexture2DArray(H,0),He=R.TEXTURE_2D_ARRAY):(je.setTexture2D(H,0),He=R.TEXTURE_2D),ae.activeTexture(R.TEXTURE0),ae.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),ae.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ae.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);let Yn=ae.getParameter(R.UNPACK_ROW_LENGTH),Ot=ae.getParameter(R.UNPACK_IMAGE_HEIGHT),Pr=ae.getParameter(R.UNPACK_SKIP_PIXELS),Bn=ae.getParameter(R.UNPACK_SKIP_ROWS),Jl=ae.getParameter(R.UNPACK_SKIP_IMAGES);ae.pixelStorei(R.UNPACK_ROW_LENGTH,Xt.width),ae.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Xt.height),ae.pixelStorei(R.UNPACK_SKIP_PIXELS,et),ae.pixelStorei(R.UNPACK_SKIP_ROWS,rt),ae.pixelStorei(R.UNPACK_SKIP_IMAGES,Tt);let nr=A.isDataArrayTexture||A.isData3DTexture,Ir=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let kt=Fe.get(A),In=Fe.get(H),Ni=Fe.get(kt.__renderTarget),Kt=Fe.get(In.__renderTarget);ae.bindFramebuffer(R.READ_FRAMEBUFFER,Ni.__webglFramebuffer),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Sn=0;Sn<De;Sn++)nr&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,J,Tt+Sn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Fe.get(H).__webglTexture,Ee,un+Sn)),R.blitFramebuffer(et,rt,et+ze,rt+Ae,Ze,vt,Ze+ze,vt+Ae,R.DEPTH_BUFFER_BIT,R.NEAREST);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Fe.has(A)){let kt=Fe.get(A),In=Fe.get(H);ae.bindFramebuffer(R.READ_FRAMEBUFFER,B),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,W);for(let Ni=0;Ni<De;Ni++)nr?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,kt.__webglTexture,J,Tt+Ni):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,kt.__webglTexture,J),Ir?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,In.__webglTexture,Ee,un+Ni):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,In.__webglTexture,Ee),J!==0?R.blitFramebuffer(et,rt,et+ze,rt+Ae,Ze,vt,Ze+ze,vt+Ae,R.COLOR_BUFFER_BIT,R.NEAREST):Ir?R.copyTexSubImage3D(He,Ee,Ze,vt,un+Ni,et,rt,ze,Ae):R.copyTexSubImage2D(He,Ee,Ze,vt,et,rt,ze,Ae);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ir?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(He,Ee,Ze,vt,un,ze,Ae,De,Wt,Fn,Xt.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(He,Ee,Ze,vt,un,Xt.width,Xt.height,De,Wt,Xt.data):R.texSubImage3D(He,Ee,Ze,vt,un,ze,Ae,De,Wt,Fn,Xt):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ee,Ze,vt,ze,Ae,Wt,Fn,Xt.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ee,Ze,vt,Xt.width,Xt.height,Wt,Xt.data):R.texSubImage2D(R.TEXTURE_2D,Ee,Ze,vt,ze,Ae,Wt,Fn,Xt);ae.pixelStorei(R.UNPACK_ROW_LENGTH,Yn),ae.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ot),ae.pixelStorei(R.UNPACK_SKIP_PIXELS,Pr),ae.pixelStorei(R.UNPACK_SKIP_ROWS,Bn),ae.pixelStorei(R.UNPACK_SKIP_IMAGES,Jl),Ee===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&R.generateMipmap(He),ae.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),ae.unbindTexture()},this.resetState=function(){L=0,N=0,F=null,ae.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var cx={type:"change"},rp={type:"start"},ux={type:"end"},wu=new Xs,hx=new hi,ww=Math.cos(70*xu.DEG2RAD),Rn=new D,ri=2*Math.PI,Ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sp=1e-6,Tu=class extends ml{constructor(e,t=null){super(e,t),this.state=Ut.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xr.ROTATE,MIDDLE:xr.DOLLY,RIGHT:xr.PAN},this.touches={ONE:yr.ROTATE,TWO:yr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new ui,this._lastTargetPosition=new D,this._quat=new ui().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jo,this._sphericalDelta=new Jo,this._scale=1,this._panOffset=new D,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new D,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ew.bind(this),this._onPointerDown=Tw.bind(this),this._onPointerUp=Aw.bind(this),this._onContextMenu=Dw.bind(this),this._onMouseWheel=Pw.bind(this),this._onKeyDown=Iw.bind(this),this._onTouchStart=Lw.bind(this),this._onTouchMove=kw.bind(this),this._onMouseDown=Rw.bind(this),this._onMouseMove=Cw.bind(this),this._interceptControlDown=Nw.bind(this),this._interceptControlUp=Ow.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ut.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(cx),this.update(),this.state=Ut.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Rn.copy(t).sub(this.target),Rn.applyQuaternion(this._quat),this._spherical.setFromVector3(Rn),this.autoRotate&&this.state===Ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ri:i>Math.PI&&(i-=ri),s<-Math.PI?s+=ri:s>Math.PI&&(s-=ri),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Rn.setFromSpherical(this._spherical),Rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Rn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(wu.origin.copy(this.object.position),wu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wu.direction))<ww?this.object.lookAt(this.target):(hx.setFromNormalAndCoplanarPoint(this.object.up,this.target),wu.intersectPlane(hx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sp||this._lastTargetPosition.distanceToSquared(this.target)>sp?(this.dispatchEvent(cx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ri/60*this.autoRotateSpeed*e:ri/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rn.setFromMatrixColumn(t,0),Rn.multiplyScalar(-e),this._panOffset.add(Rn)}_panUp(e,t){this.screenSpacePanning===!0?Rn.setFromMatrixColumn(t,1):(Rn.setFromMatrixColumn(t,0),Rn.crossVectors(this.object.up,Rn)),Rn.multiplyScalar(e),this._panOffset.add(Rn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Rn.copy(s).sub(this.target);let r=Rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Tw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ew(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Aw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ux),this.state=Ut.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Rw(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ut.DOLLY;break;case xr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ut.ROTATE}break;case xr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ut.PAN}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent(rp)}function Cw(n){switch(this.state){case Ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Pw(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ut.NONE||(n.preventDefault(),this.dispatchEvent(rp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ux))}function Iw(n){this.enabled!==!1&&this._handleKeyDown(n)}function Lw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case yr.ROTATE:if(this.enableRotate===!1){this.state=Ut.NONE;break}this._handleTouchStartRotate(n),this.state=Ut.TOUCH_ROTATE;break;case yr.PAN:if(this.enablePan===!1){this.state=Ut.NONE;break}this._handleTouchStartPan(n),this.state=Ut.TOUCH_PAN;break;default:this.state=Ut.NONE}break;case 2:switch(this.touches.TWO){case yr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ut.TOUCH_DOLLY_PAN;break;case yr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ut.TOUCH_DOLLY_ROTATE;break;default:this.state=Ut.NONE}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent(rp)}function kw(n){switch(this._trackPointer(n),this.state){case Ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ut.NONE}}function Dw(n){this.enabled!==!1&&n.preventDefault()}function Nw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ow(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Eu=class extends di{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ln;e.deleteAttribute("uv");let t=new Yt({side:On}),i=new Yt,s=new bs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Oe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ur(e,i,6),a=new yn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Oe(e,aa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Oe(e,aa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Oe(e,aa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Oe(e,aa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Oe(e,aa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Oe(e,aa(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function aa(n){return new ll({color:0,emissive:16777215,emissiveIntensity:n})}var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Uw=new Jr(-1,1,1,-1,0,1),op=class extends Qt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},Fw=new op,Es=class{constructor(e){this._mesh=new Oe(Fw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Uw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Au=class extends Qn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _n?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zs.clone(e.uniforms),this.material=new _n({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Es(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ol=class extends Qn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ru=class extends Qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Cu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new be);this._width=i.width,this._height=i.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Au(la),this.copyPass.material.blending=Ki,this.timer=new dl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ol!==void 0&&(o instanceof Ol?i=!0:o instanceof Ru&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ul=class extends Qn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var dx={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ca=class n extends Qn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,o,{type:Tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new an(r,o,{type:Tn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new an(r,o,{type:Tn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=dx;this.highPassUniforms=Zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _n({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new be(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zs.clone(la.uniforms),this.blendMaterial=new _n({uniforms:this.copyUniforms,vertexShader:la.vertexShader,fragmentShader:la.fragmentShader,premultipliedAlpha:!0,blending:Qr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new en,this._fsQuad=new Es(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new _n({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new _n({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ca.BlurDirectionX=new be(1,0);ca.BlurDirectionY=new be(0,1);var Fl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Pu=class extends Qn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zs.clone(Fl.uniforms),this.material=new jo({name:Fl.name,uniforms:this.uniforms,vertexShader:Fl.vertexShader,fragmentShader:Fl.fragmentShader}),this._fsQuad=new Es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bt.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===to?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bl=new D;function Pi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Bl.copy(e),Bl[i]=0,Bl.normalize();let c=.5*o/(o+a),h=1-Bl.angleTo(n)/l;return Math.sign(Bl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Iu=class n extends ln{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,y=new D,m=.5/o;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/f)){case 0:y.set(1,0,0),p[_+0]=Pi(y,c,"z","y",r,i),p[_+1]=1-Pi(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),p[_+0]=1-Pi(y,c,"z","y",r,i),p[_+1]=1-Pi(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),p[_+0]=1-Pi(y,c,"x","z",r,e),p[_+1]=Pi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),p[_+0]=1-Pi(y,c,"x","z",r,e),p[_+1]=1-Pi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),p[_+0]=1-Pi(y,c,"x","y",r,e),p[_+1]=1-Pi(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),p[_+0]=Pi(y,c,"x","y",r,e),p[_+1]=1-Pi(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function px(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Qt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=fx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][d]);let f=fx(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function fx(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Xn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new pn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let y=h.getComponent(d,f);a.setComponent(d+u,f,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Bw=new Float64Array(1),iR=new Int32Array(Bw.buffer);var zw={},Lu=1,Ht=()=>(Lu=Lu*16807%2147483647,Lu/2147483647),St=(n,e)=>n+Ht()*(e-n),Ii=(n,e=1)=>`rgba(${n>>16},${n>>8&255},${n&255},${e})`,Ks=(n,e)=>[16,8,0].reduce((t,i)=>t|Math.max(0,Math.min(255,(n>>i&255)*e))<<i,0);function jt(n,e,t,{color:i=!0}={}){let s=document.createElement("canvas");s.width=n,s.height=e,Lu=7,t(s.getContext("2d"),n,e);let r=new Xr(s);return r.wrapS=r.wrapT=hr,r.anisotropy=8,i&&(r.colorSpace=Zn),r}var Mr=(n,e,t,i,s,r=2)=>{for(let o=0;o<i;o++)n.fillStyle=Ht()<.5?`rgba(0,0,0,${s*Ht()})`:`rgba(255,255,255,${s*Ht()})`,n.fillRect(Ht()*e,Ht()*t,St(1,r),St(1,r))};function ap(n,e,t,i,s,r){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip(),n.fillStyle=Ii(r),n.fillRect(e,t,i,s);for(let o=0;o<s*.9;o++){let a=t+Ht()*s,l=St(-5,5);n.strokeStyle=Ii(Ks(r,St(.62,1.22)),St(.06,.3)),n.lineWidth=St(.5,2.4),n.beginPath(),n.moveTo(e,a),n.bezierCurveTo(e+i*.3,a+l,e+i*.7,a-l,e+i,a+St(-3,3)),n.stroke()}if(Ht()<.55){let o=e+St(.15,.85)*i,a=t+St(.3,.7)*s;for(let l=Math.min(s*.24,17);l>1;l-=2.2)n.strokeStyle=Ii(Ks(r,.5),.35),n.beginPath(),n.ellipse(o,a,l*1.8,l,.1,0,7),n.stroke()}n.restore()}var Hw={floor:()=>jt(1024,1024,(n,e,t)=>{let s=t/6;for(let r=0;r<6;r++){let o=St(.25,.75)*e;for(let[a,l]of[[0,o],[o,e-o]])ap(n,a,r*s,l,s,Ks(8806463,St(.78,1.12)));n.fillStyle="rgba(20,10,4,.75)",n.fillRect(0,r*s,e,3),n.fillRect(o,r*s,3,s),n.fillStyle="rgba(255,230,190,.12)",n.fillRect(0,r*s+3,e,2);for(let a of[o-12,o+14])for(let l of[.2,.8])n.fillStyle="rgba(25,15,8,.8)",n.beginPath(),n.arc(a,(r+l)*s,3,0,7),n.fill()}Mr(n,e,t,5e3,.08)}),lino:()=>jt(1024,1024,(n,e,t)=>{let s=e/4;for(let r=0;r<4;r++)for(let o=0;o<4;o++){let a=Ks((r+o)%2?3095103:14275264,St(.95,1.05));n.fillStyle=Ii(a),n.fillRect(o*s,r*s,s,s);for(let l=0;l<26;l++){n.strokeStyle=Ii(Ks(a,St(.8,1.25)),.22),n.lineWidth=St(1,5);let c=o*s+Ht()*s,h=r*s+Ht()*s;n.beginPath(),n.moveTo(c,h),n.lineTo(Math.min((o+1)*s,c+St(8,46)),Math.min((r+1)*s,h+St(2,16))),n.stroke()}n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=2,n.strokeRect(o*s,r*s,s,s)}Mr(n,e,t,5e3,.07)}),concrete:()=>jt(1024,1024,(n,e,t)=>{n.fillStyle="#85888a",n.fillRect(0,0,e,t);for(let i=0;i<420;i++){let s=Ht()*e,r=Ht()*t,o=St(20,150),a=Ks(8751242,St(.78,1.2)),l=n.createRadialGradient(s,r,0,s,r,o);l.addColorStop(0,Ii(a,.13)),l.addColorStop(1,Ii(a,0));for(let c of[-e,0,e])for(let h of[-t,0,t])n.setTransform(1,0,0,1,c,h),n.fillStyle=l,n.fillRect(s-o,r-o,o*2,o*2)}n.setTransform(1,0,0,1,0,0),Mr(n,e,t,22e3,.12,2),n.fillStyle="rgba(30,32,34,.55)",n.fillRect(0,0,e,4),n.fillRect(0,0,4,t)}),herringbone:()=>jt(1024,1024,(n,e)=>{for(let s=-8;s<16;s++)for(let r=-2;r<3;r++)for(let o of[!0,!1]){let a=s*128+r*512*2+(o?0:512),l=s*128+(o?0:-384);if(a>e||l>e||a+512<0||l+512<0)continue;let c=Math.abs(Math.sin((s%8+8)%8*12.9+(o?5:0))*43758.5)%1,h=Ks(11566412,.8+c*.34);n.save(),n.translate(a,l),o||(n.translate(128,0),n.rotate(Math.PI/2)),ap(n,0,0,512,128,h),n.strokeStyle="rgba(35,18,6,.65)",n.lineWidth=3,n.strokeRect(0,0,512,128),n.restore()}}),award:n=>jt(270,350,(e,t,i)=>{e.fillStyle="#f7f1df",e.fillRect(0,0,t,i),e.strokeStyle=n===4?"#b9851c":"#5c7f86",e.lineWidth=6,e.strokeRect(16,16,t-32,i-32),e.lineWidth=1.5,e.strokeRect(25,25,t-50,i-50);let s=["","KNOWN|ON THE|STREET","A|TRUSTED|SHOP","TALK|OF THE|TOWN","BEST|IN THE|CITY"][n].split("|");e.fillStyle="#26343a",e.textAlign="center",e.font="800 34px Georgia, serif",s.forEach((r,o)=>e.fillText(r,t/2,88+o*42)),e.fillStyle=n===4?"#d9a530":"#b5563c",e.beginPath();for(let r=0;r<24;r++){let o=r%2?34:41;e.lineTo(t/2+Math.cos(r*Math.PI/12)*o,264+Math.sin(r*Math.PI/12)*o)}e.fill(),e.fillStyle="#fff6e2",e.font="700 30px sans-serif",e.fillText("\u2605",t/2,275)}),rain:()=>jt(256,512,(n,e,t)=>{for(let i=0;i<130;i++){let s=Ht()*e,r=Ht()*t,o=St(26,90);n.strokeStyle=`rgba(215,230,240,${St(.1,.5)})`,n.lineWidth=St(.6,1.5);for(let a of[0,-t])n.beginPath(),n.moveTo(s,r+a),n.lineTo(s-o*.06,r+o+a),n.stroke()}}),wood:n=>jt(1024,512,(e,t,i)=>{for(let r=0;r<3;r++)ap(e,0,r*i/3,t,i/3,Ks(n,St(.9,1.08))),e.fillStyle="rgba(30,15,5,.35)",e.fillRect(0,r*i/3,t,1.5)}),plaster:n=>jt(512,512,(e,t,i)=>{e.fillStyle=Ii(n),e.fillRect(0,0,t,i);for(let s=0;s<240;s++){let r=Ht()*t,o=Ht()*i,a=St(16,80),l=e.createRadialGradient(r,o,0,r,o,a),c=Ks(n,St(.84,1.14));l.addColorStop(0,Ii(c,.16)),l.addColorStop(1,Ii(c,0));for(let h of[-t,0,t])for(let u of[-i,0,i])e.setTransform(1,0,0,1,h,u),e.fillStyle=l,e.fillRect(r-a,o-a,a*2,a*2)}e.setTransform(1,0,0,1,0,0),Mr(e,t,i,14e3,.1,2.5)}),metal:()=>jt(512,512,(n,e,t)=>{n.fillStyle="#e8e8e8",n.fillRect(0,0,e,t);for(let i=0;i<2600;i++)n.fillStyle=`rgba(${Ht()<.5?"0,0,0":"255,255,255"},${St(.02,.1)})`,n.fillRect(St(-100,e),Ht()*t,St(60,420),1)}),rubber:n=>jt(512,512,(e,t,i)=>{e.fillStyle=Ii(n),e.fillRect(0,0,t,i),Mr(e,t,i,16e3,.16),e.strokeStyle="rgba(235,245,250,.3)",e.lineWidth=1.6;for(let s=0;s<=4;s++)e.beginPath(),e.moveTo(s*t/4,0),e.lineTo(s*t/4,i),e.moveTo(0,s*i/4),e.lineTo(t,s*i/4),e.stroke()}),card:()=>jt(256,256,(n,e,t)=>{n.fillStyle="#b98e5b",n.fillRect(0,0,e,t);for(let i=0;i<t;i+=5)n.fillStyle=`rgba(80,50,20,${St(.04,.14)})`,n.fillRect(0,i,e,2);Mr(n,e,t,3e3,.12)}),board:n=>{let e=n==="moss"||n==="slate"?244:305,t=4,i={moss:2059061,slate:1513498,slatepro:2829355,flint:1316377,basalt:14672612,basaltpro:855569,veil:15724782,anvil:1184016}[n],s=i>8421504;return jt(244*t,e*t,r=>{r.scale(t,t),r.fillStyle=Ii(i),r.fillRect(0,0,244,e);let o=(a,l,c)=>{r.strokeStyle=a,r.lineWidth=l,r.beginPath(),c.forEach(([h,u],d)=>d?r.lineTo(h,u):r.moveTo(h,u)),r.stroke()};if(n==="slate")for(let a=0;a<15;a++){r.strokeStyle=`rgba(190,198,204,${.16+a%3*.09})`,r.lineWidth=.7,r.beginPath();for(let l=0;l<=244;l+=6)r.lineTo(l,130+a*9+Math.sin(l/26+a*.32)*(8+a)+Math.sin(l/11+a)*2);r.stroke()}if(n==="slatepro"){r.fillStyle="#a58d63";for(let a of[[[0,170],[70,170],[110,215],[40,244],[0,230]],[[150,250],[244,215],[244,270],[190,290]],[[60,270],[120,252],[150,305],[70,305]]])r.beginPath(),a.forEach(([l,c],h)=>h?r.lineTo(l,c):r.moveTo(l,c)),r.fill();r.fillStyle="rgba(0,0,0,.35)";for(let a=0;a<9;a++)r.fillRect(176+a*7,258,3,18)}if(n==="flint"&&(r.fillStyle="#4a5157",r.beginPath(),r.moveTo(120,305),r.lineTo(190,160),r.lineTo(214,160),r.lineTo(144,305),r.fill(),o("#27b7ac",2,[[150,305],[220,160]])),n==="basaltpro")for(let a=0;a<13;a++)o(`rgba(150,165,190,${.1+a%4*.05})`,1.1,[[212,208],[212+Math.cos(2+a*.17)*330,208+Math.sin(2+a*.17)*330]]);if(n==="basalt")for(let a=0;a<6;a++)o("rgba(120,130,138,.4)",.6,[[20+a*5,305],[20+a*5,240-a*5],[80+a*5,180-a*5]]);if(n!=="veil"){let a={moss:"rgba(120,190,110,.7)",anvil:"rgba(190,120,60,.75)"}[n]||(s?"rgba(170,178,184,.7)":"rgba(95,104,112,.5)");for(let l=0;l<(n==="moss"||n==="anvil"?150:90);l++){let c=Math.round(Ht()*48)*5,h=Math.round(Ht()*(e/5))*5,u=[[c,h]];for(let d=0;d<4;d++){let p=Math.floor(Ht()*8)*(Math.PI/4),f=St(4,24);c+=Math.cos(p)*f,h+=Math.sin(p)*f,u.push([c,h])}o(a,St(.35,.9),u),r.fillStyle="#c8b26a",r.beginPath(),r.arc(c,h,.8,0,7),r.fill()}for(let l=0;l<170;l++){let c=Ht()*240,h=Ht()*e,u=St(1.4,3.6),d=Ht()<.5;r.fillStyle=Ht()<.5?"#1b1f22":"#b59b6c",r.fillRect(c,h,d?1.4:u,d?u:1.4),r.fillStyle="#d9dddf",r.fillRect(c,h,d?1.4:.6,d?.6:1.4)}}r.strokeStyle=r.fillStyle=s?"rgba(40,48,54,.75)":"rgba(240,245,245,.8)",r.lineWidth=.5,r.font="600 4.4px monospace";for(let[a,l,c,h]of[[84,124,20,9],[168,262,30,8],[20,232,26,14]])r.strokeRect(a,l,c,h);for(let[a,l,c]of[["CPU_FAN",160,11],["DIMM",184,166],["PCIE_1",100,178],["M2_1",26,149],["CMOS",44,229]])r.fillText(a,l,c);n==="moss"&&(r.font="700 5px monospace",r.fillText("MADE FOR WORK  REV A02",120,236)),n==="flint"&&(r.fillStyle="#27b7ac",r.font="700 9px sans-serif",r.fillText("flint",60,262))})},fins:()=>jt(256,256,(n,e)=>{n.fillStyle="#14171a",n.fillRect(0,0,e,e);for(let t=0;t<8;t++){n.fillStyle="#3d444a",n.fillRect(0,t*32,e,5),n.strokeStyle="#6d777f",n.lineWidth=2,n.beginPath();for(let i=0;i<=e;i+=8)n.lineTo(i,t*32+(i/8%2?30:7));n.stroke()}}),rainbow:()=>jt(256,4,(n,e,t)=>{for(let i=0;i<e;i++)n.fillStyle=`hsl(${i/e*360},100%,55%)`,n.fillRect(i,0,1,t)}),comet:()=>jt(256,4,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"#060606"),i.addColorStop(.55,"#0c0c0c"),i.addColorStop(.95,"#fff"),i.addColorStop(1,"#060606"),n.fillStyle=i,n.fillRect(0,0,e,t)}),stars:()=>jt(256,4,(n,e,t)=>{for(let i=0;i<e;i+=8){let s=Math.round(Ht()**2*255);n.fillStyle=`rgb(${s},${s},${s})`,n.fillRect(i,0,8,t)}}),half:()=>jt(256,4,(n,e,t)=>{for(let i=0;i<e;i++)n.fillStyle=i<e/2?`hsl(${i/e*720},100%,55%)`:"#050505",n.fillRect(i,0,1,t)}),poster1:()=>jt(512,700,(n,e,t)=>{n.fillStyle="#e2683c",n.fillRect(0,0,e,t),n.fillStyle="#ffd98a",n.beginPath(),n.arc(e/2,300,170,0,7),n.fill(),n.fillStyle="#22303a",n.fillRect(150,210,212,250),n.fillStyle="#3f9bd8",n.beginPath(),n.arc(256,290,52,0,7),n.fill(),n.fillStyle="#22303a",n.beginPath(),n.arc(256,290,16,0,7),n.fill(),n.strokeStyle="#fff",n.lineWidth=9,n.beginPath(),n.moveTo(362,420),n.bezierCurveTo(480,400,400,560,512,540),n.stroke(),n.fillStyle="#fff6e2",n.textAlign="center",n.font="800 58px sans-serif",n.fillText("DUST NEVER",e/2,575),n.fillText("SLEEPS",e/2,640),n.font="700 26px sans-serif",n.fillText("CLEAN PC WEEK 1998",e/2,80),Mr(n,e,t,5e3,.1)}),poster2:()=>jt(512,700,(n,e,t)=>{n.fillStyle="#1e4258",n.fillRect(0,0,e,t),n.strokeStyle="rgba(220,240,250,.8)",n.lineWidth=3,n.strokeRect(90,120,332,420);for(let[i,s,r,o]of[[150,170,100,100],[310,160,20,160],[345,160,20,160],[120,400,240,24],[130,320,110,24]])n.strokeRect(i,s,r,o);n.beginPath(),n.arc(200,220,36,0,7),n.stroke(),n.fillStyle="rgba(220,240,250,.92)",n.textAlign="center",n.font="700 38px monospace",n.fillText("KNOW YOUR BOARD",e/2,80),n.font="22px monospace",n.fillText("FIG. 1: THE PATIENT",e/2,590),Mr(n,e,t,5e3,.08)}),screen:()=>jt(512,300,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#1d6f9b"),i.addColorStop(1,"#2d3f7c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#f4f7f9",n.fillRect(140,46,300,190),n.fillStyle="#d3dee4",n.fillRect(140,46,300,24);for(let s=0;s<5;s++)n.fillStyle=s?"#8fa3ae":"#ffc83d",n.fillRect(158,88+s*28,14,14),n.fillStyle="#60727c",n.fillRect(184,90+s*28,St(110,230),9);for(let s=0;s<4;s++)n.fillStyle=["#ffc83d","#e2683c","#7ff0d0","#fff"][s],n.fillRect(28,34+s*54,34,30);n.fillStyle="rgba(10,20,30,.7)",n.fillRect(0,t-26,e,26)}),clock:()=>jt(512,512,(n,e)=>{n.fillStyle="#f7f3e8",n.fillRect(0,0,e,e),n.translate(e/2,e/2),n.fillStyle="#20282d",n.textAlign="center",n.textBaseline="middle",n.font="700 54px sans-serif";for(let t=0;t<60;t++){let i=t*Math.PI/30;n.save(),n.rotate(i),n.fillRect(-(t%5?1.5:5),-232,t%5?3:10,t%5?12:26),n.restore(),t%5===0&&n.fillText(String(t/5||12),Math.sin(i)*172,-Math.cos(i)*172)}}),sign:()=>jt(1024,200,(n,e,t)=>{n.clearRect(0,0,e,t),n.textAlign="center",n.textBaseline="middle",n.font="800 148px system-ui, sans-serif",n.lineJoin="round",n.lineWidth=9,n.strokeStyle="#fff",n.strokeText("First Boot.",e/2,t/2+6)}),note:()=>jt(256,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#f5dc6a"),i.addColorStop(1,"#ffeb8c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#3a4660",n.lineWidth=5,n.lineCap="round";for(let s=60;s<220;s+=36){n.beginPath(),n.moveTo(26,s);for(let r=26;r<St(150,228);r+=9)n.lineTo(r,s+St(-6,6));n.stroke()}}),shadow:()=>jt(256,256,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,8,e/2,e/2,e/2);t.addColorStop(0,"rgba(0,0,0,.62)"),t.addColorStop(.6,"rgba(0,0,0,.3)"),t.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),town:()=>jt(1024,512,(n,e,t)=>{for(let[i,s,r,o]of[["rgba(70,92,112,.85)",90,210,16],["rgba(38,52,66,1)",50,140,13]])for(let a=0;a<o;a++){let l=e/o+8,c=St(s,r),h=a*e/o;n.fillStyle=i,n.fillRect(h,t-c,l,c),Ht()<.5&&(n.beginPath(),n.moveTo(h,t-c),n.lineTo(h+l/2,t-c-34),n.lineTo(h+l,t-c),n.fill())}}),townlights:()=>jt(1024,512,(n,e,t)=>{for(let i=0;i<150;i++)n.fillStyle=`rgba(255,${Math.round(St(190,225))},130,${St(.5,1)})`,n.fillRect(Math.round(Ht()*85)*12,t-12-Math.round(Ht()*9)*13,5,7)})};function mn(n,e){let t=`${n}:${e??""}`;return zw[t]??=Hw[n](e)}function mx(n,e,t,i,s){let r=n.attributes.uv,o=[[i,t],[i,t],[e,i],[e,i],[e,t],[e,t]],a=r.count/6;for(let l=0;l<r.count;l++){let[c,h]=o[Math.floor(l/a)];r.setXY(l,r.getX(l)*c/s,r.getY(l)*h/s)}}var Gw=`
  varying vec3 vSpot;
  float dots( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
  float cloud( vec3 x ) {
    vec3 i = floor( x ); vec3 f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( mix( dots( i ), dots( i + vec3( 1, 0, 0 ) ), f.x ), mix( dots( i + vec3( 0, 1, 0 ) ), dots( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
      mix( mix( dots( i + vec3( 0, 0, 1 ) ), dots( i + vec3( 1, 0, 1 ) ), f.x ), mix( dots( i + vec3( 0, 1, 1 ) ), dots( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z );
  }`,Vw=`
  float smear = cloud( vSpot * 2.7 ) * 0.62 + cloud( vSpot * 7.1 + 9.0 ) * 0.38;
  float grainSize = length( fwidth( vSpot ) ); // the fine marks would flicker from across the room, and turn to blocks right up close
  float closeUp = smoothstep( 0.005, 0.012, grainSize ) * ( 1.0 - smoothstep( 0.012, 0.05, grainSize ) );
  roughnessFactor = clamp( roughnessFactor + ( smear - 0.5 ) * mix( 0.34, 0.16, smoothstep( 0.2, 0.6, roughnessFactor ) ) + ( cloud( vSpot * vec3( 46.0, 46.0, 11.0 ) ) - 0.5 ) * 0.2 * closeUp, 0.04, 1.0 );`,Du=class extends Yt{onBeforeCompile(e){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSpot = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${Gw}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${Vw}`)}customProgramCacheKey(){return"surface"}},gx={wood:[1.5,(n,e)=>.8-n*.9+e*.16],floor:[2.4,(n,e)=>.84-n*.8+e*.22],herringbone:[2,(n,e)=>.76-n*.9+e*.26],plaster:[1.6,(n,e)=>.92+e*.08],concrete:[1,(n,e)=>.72+e*.4-n*.5],lino:[.9,(n,e)=>.74+e*.32],metal:[.5,(n,e)=>.76-n*2.2+e*.3],rubber:[1.1,(n,e)=>.88+e*.12],card:[1.4,()=>.95],board:[1.7,(n,e)=>.74-n*.8+e*.1],fins:[2.6,n=>.8-n*.4]},xx=.8,ku={};function yx(n,e){let t=n==="board"?`board:${e}`:n;if(t in ku)return ku[t];let i=mn(n,e).image;if(!gx[n]||typeof ImageData>"u"||!i?.width)return ku[t]={};let[s,r]=gx[n],o=Math.min(1,640/Math.max(i.width,i.height)),a=Math.round(i.width*o),l=Math.round(i.height*o),c=(M,x)=>{let S=document.createElement("canvas");S.width=M,S.height=x;let C=S.getContext("2d",{willReadFrequently:!0});C.imageSmoothingQuality="high",C.drawImage(i,0,0,M,x);let{data:E}=C.getImageData(0,0,M,x),k=new Float32Array(M*x);for(let O=0;O<k.length;O++)k[O]=(E[O*4]*.3+E[O*4+1]*.59+E[O*4+2]*.11)/255;return k},h=c(a,l),u=24,d=c(u,u),p=(M,x)=>{let S=M/a*u-.5,C=x/l*u-.5,E=Math.floor(S),k=Math.floor(C),O=S-E,I=C-k,B=(W,L)=>d[(L+u)%u*u+(W+u)%u];return(B(E,k)*(1-O)+B(E+1,k)*O)*(1-I)+(B(E,k+1)*(1-O)+B(E+1,k+1)*O)*I},f=11,y=()=>(f=f*16807%2147483647,f/2147483647),m=9,g=Array.from({length:m*m*2},y),_=(M,x)=>{let S=0;for(let[C,E,k]of[[4,0,.6],[9,m*m,.4]]){let O=M/a*C,I=x/l*C,B=Math.floor(O),W=Math.floor(I),L=O-B,N=I-W;L=L*L*(3-2*L),N=N*N*(3-2*N);let F=(V,q)=>g[E+q%C*m+V%C];S+=k*((F(B,W)*(1-L)+F(B+1,W)*L)*(1-N)+(F(B,W+1)*(1-L)+F(B+1,W+1)*L)*N)}return S*2-1},w=new ImageData(a,l),b=new ImageData(a,l);for(let M=0;M<l;M++)for(let x=0;x<a;x++){let S=M*a+x,C=(B,W)=>h[(W+l)%l*a+(B+a)%a],E=(C(x-1,M)-C(x+1,M))*s,k=(C(x,M+1)-C(x,M-1))*s,O=Math.hypot(E,k,1);w.data.set([E/O*127.5+127.5,k/O*127.5+127.5,127.5/O+127.5,255],S*4);let I=Math.max(0,Math.min(1,r(h[S]-p(x,M),_(x,M))))*255;b.data.set([I,I,I,255],S*4)}let v=M=>{let x=document.createElement("canvas");x.width=a,x.height=l,x.getContext("2d").putImageData(M,0,0);let S=new Xr(x);return S.wrapS=S.wrapT=hr,S.anisotropy=8,S};return ku[t]={normalMap:v(w),roughnessMap:v(b)}}var Ct=n=>n/90,Qi=-.95,$w=-2.44,Ww=1.96,As=(n,e)=>[$w+Ct(n),Ww-Ct(e)];function hn(n,{tex:e,tone:t,rough:i=.62,metal:s=0,bump:r=.6,tile:o,fit:a,round:l,keep:c,...h}={}){let u=e?mn(e,t):null,d=e?yx(e,t):{};return new Du({color:t===void 0?n:16777215,map:u,...d,normalScale:new be(r,r),roughness:d.roughnessMap?Math.min(1,i/xx):i,metalness:s,...h})}function ha(n,e,t){let{tex:i,tone:s,rough:r=.62,metal:o=0,bump:a=.6,tile:l,fit:c,round:h,keep:u,...d}=t;return!u&&!Object.keys(d).length&&Object.assign(n.userData,{finish:JSON.stringify([i,s,r,o,a]),color:s===void 0?e:16777215}),n.castShadow=n.receiveShadow=!0,n}function X(n,e,t,i,s,r=0,o=0,a=0,l={}){let c=Math.min(e,t,i),h=l.round??(c>.09?Math.min(c*.16,.06):0),u=h>.006?new Iu(e,t,i,1,h):new ln(e,t,i);l.tex&&!l.fit&&mx(u,e,t,i,l.tile||4);let d=ha(new Oe(u,hn(s,l)),s,l);return d.position.set(r,o,a),n.add(d),d}function st(n,e,t,i,s,r,o,a=24,l={}){let c=ha(new Oe(new vs(e,e,t,a),hn(i,l)),i,l);return c.rotation.x=Math.PI/2,c.position.set(s,r,o),n.add(c),c}function Fu(n,e,t,i,s,r,o,a={}){let l=ha(new Oe(new Nn(e,t,6,28),hn(i,a)),i,a);return l.position.set(s,r,o),n.add(l),l}function ei(n,e,t,i,s,r=!1){let o=new Oe(e,new en({color:2106923}));return o.position.set(t,i,s),o.name="lamp",o.userData.dots=r,n.add(o),o}var Js=(n,e,t)=>new ln(n,e,t),at={round:0},lp={};function Xw(n){if(lp[n])return lp[n];let[e,t,i,s,r]=JSON.parse(n),o=hn(16777215,{tex:e??void 0,tone:t??void 0,rough:i,metal:s,bump:r});return o.color.set(16777215),o.vertexColors=!0,o.userData.shared=!0,lp[n]=o}function Hl(n){n.updateMatrixWorld(!0);let e=n.matrixWorld.clone().invert(),t=new Map,i=[],s=o=>{for(let a of o.children)a.name==="rotor"?Hl(a):a.userData.go===void 0&&a.name!=="keep"&&(a.isMesh&&a.userData.finish&&(t.has(a.userData.finish)||t.set(a.userData.finish,[]),t.get(a.userData.finish).push(a),i.push(a)),s(a))};s(n);let r=new Ue;for(let[o,a]of t){let l=a.map(h=>{let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();u.applyMatrix4(e.clone().multiply(h.matrixWorld)),r.set(h.userData.color);let d=u.attributes.position.count,p=new Float32Array(d*3);for(let f=0;f<d;f++)r.toArray(p,f*3);return u.setAttribute("color",new pn(p,3)),u}),c=new Oe(px(l),Xw(o));c.castShadow=a.some(h=>h.castShadow),c.receiveShadow=!0,n.add(c);for(let h of l)h.dispose()}for(let o of i)o.removeFromParent(),o.geometry.dispose(),o.material.dispose();return n.name==="rotor"&&n.traverse(o=>{o.castShadow=!1}),n}var cp=new Map;function Nu(n,e){if(!cp.has(n)){let t=new tt;e(t),Hl(t),t.traverse(i=>{i.isMesh&&(i.geometry.userData.shared=!0,i.material.userData.shared=!0)}),cp.set(n,t)}return cp.get(n).clone()}var mi={metal:.85,rough:.36,tex:"metal",tile:1.6,bump:.15},Pt={metal:.6,rough:.42},cn={metal:.9,rough:.28},Cn={rough:.45},Rs={metal:.9,rough:.34};function Sr(n,e,t,i,s,{color:r=5858155,frame:o=2303787,blades:a=7,joined:l=!1,leds:c=0,square:h=!0,deep:u=.26}={}){let d=new tt;d.position.set(t,i,s);let p=e*1.075;if(h){for(let y of[-1,1])X(d,p*2,p*.09,u,o,0,y*p*.955,0,{...Cn,round:0}),X(d,p*.09,p*2,u,o,y*p*.955,0,0,{...Cn,round:0});for(let y of[0,1,2,3]){let m=X(d,p*.5,p*.16,u*.9,o,Math.cos(y*1.571+.785)*p*1.13,Math.sin(y*1.571+.785)*p*1.13,0,at);m.rotation.z=y*1.571+2.356}}Fu(d,e*.985,e*.05,o,0,0,u*.36,Cn),Fu(d,e*.985,e*.05,o,0,0,-u*.36,Cn);for(let y of[.5,2.6,4.7]){let m=X(d,e,.05,.03,o,Math.cos(y)*e*.5,Math.sin(y)*e*.5,-u*.4,at);m.rotation.z=y}c&&(ei(d,new Nn(e*.93,e*.045,6,48),0,0,u*.42),c>30&&ei(d,new Nn(e*.3,e*.03,6,32),0,0,u*.4));let f=new tt;f.name="rotor";for(let y=0;y<a;y++){let m=new ln(e*.66,e*(a>7?.32:.44),.02,3,1,1),g=m.attributes.position;for(let w=0;w<g.count;w++)g.setY(w,g.getY(w)-(g.getX(w)/e)**2*e*.3*Math.sign(g.getX(w)));m.computeVertexNormals(),m.translate(e*.56,0,0),m.applyMatrix4(new mt().makeRotationX(.55));let _=ha(new Oe(m,hn(r,{rough:.5})),r,{rough:.5});_.rotation.z=y*Math.PI*2/a,f.add(_)}return l&&Fu(f,e*.88,e*.035,r,0,0,0,{rough:.5}),st(f,e*.28,u*.55,r,0,0,.02,20,{rough:.5}),st(f,e*.17,.01,14278627,0,0,u*.3+.022,16,{rough:.8}),d.add(f),n.add(d),d}var oi={psu:{at:[-1.6,-2.1,0],size:[1.78,.96,1.67],screws:[[-.8,.39,.86],[.8,-.39,.86]]},board:{at:[-1.085,.265,Qi],size:[2.71,3.39,.06],screws:[[.475,1.625,.07],[1.285,1.625,.07],[-1.245,-.125,.07],[1.285,-.125,.07]]},cpu:{at:[-1.03,1,Qi+.09],size:[.5,.5,.1],screws:[]},cooler:{at:[-1.03,1,Qi+.15],size:[1.1,1.3,1],mid:[0,0,.5],screws:[[-.52,-.5,.06],[.52,.5,.06]]},ram1:{at:[-.29,1.01,Qi+.09],size:[.1,1.5,.46],mid:[0,0,.23],screws:[]},ram2:{at:[-.07,1.01,Qi+.09],size:[.1,1.5,.46],mid:[0,0,.23],screws:[]},ssd:{at:[-1.41,.14,Qi+.08],size:[.92,.27,.09],screws:[[.55,0,.04]]},gpu:{at:[-2.47,-.06,Qi+.13],size:[3,.55,1.45],mid:[1.5,-.22,.72],screws:[[.05,.15,.95]]},fan1:{at:[2.32,1.62,.05],size:[.28,1.33,1.33],screws:[[0,.6,.73]]},fan2:{at:[2.32,.2,.05],size:[.28,1.33,1.33],screws:[[0,-.6,.73]]},fan3:{at:[-1,2.44,.05],size:[1.33,.28,1.33],screws:[[.6,0,.73]]},sleeves:{at:[-.6,-2.05,.5],size:[.16,.5,.46],screws:[]},hub:{at:[1.35,-1.45,-1.02],size:[.75,.42,.16],screws:[]},strip1:{at:[0,2.5,.97],size:[4.5,.18,.18],screws:[]},strip2:{at:[2.44,-.05,.97],size:[.18,4.5,.18],screws:[]},strip3:{at:[.75,-2.5,.97],size:[3.4,.18,.18],screws:[]},panel:{at:[0,0,1.16],size:[5.1,5.3,.06],screws:[[2.42,2.4,.07],[2.42,-2.4,.07]]}},Ex=[[-1,1.9,.35],[.95,-.75,-.75],[-1.6,-1.5,.55],[1.2,1.4,-.85],[-.5,.12,.35],[1.5,-2.45,.35]],zu={240:3.08,280:3.5,360:4.41};function Hu(n,e){return e==="top"?{x:n===360?0:-.35,y:2.42,z:.06,turn:0}:{x:2.34,y:(n===360?.05:.85)*(e==="low"?-1:1),z:.06,turn:-Math.PI/2}}function Ax(n,e){let t=Hu(n,e),i=zu[n],s=n===280?1.55:1.33;return{x:t.x-(t.turn?.15:0),y:t.y-(t.turn?0:.15),z:t.z,size:t.turn?[.6,i,s]:[i,.6,s]}}function up(n,e){let t=Hu(n,e),i=zu[n]/2-.14;return[.28,-.28].map(s=>t.turn?new D(t.x-.18,t.y-i,s+.06):new D(t.x+i,t.y-.18,s+.06))}function Rx(n,e){let{at:t,screws:i}=oi[n],s=ee[e?.id],r=i.map(o=>o.map((a,l)=>a+t[l]));if(n==="cooler"&&s?.rad){let o=Hu(s.rad,e.at),a=zu[s.rad]/2-.32;for(let l of[-1,1])r.push(o.turn?[o.x,o.y+l*a,.8]:[o.x+l*a,o.y,.8]);if(s.loop)for(let l of[zl.blockIn,zl.blockOut,zl.tank])r.push([l.x,l.y,l.z+.16])}return r}var qe=(n,e,t)=>new D(n,e,t);function qw(n,e,t){let{at:i}=oi.board,s=new tt;s.position.set(-i[0],-i[1],-i[2]),n.add(s);let r=e.short?244:304.8,o=Qi+.03,a=(f,y,m,g,_,w,b,v=0)=>{let[M,x]=As((f+m)/2,(y+g)/2);return X(s,Ct(m-f),Ct(g-y),Ct(_),w,M,x,o+Ct(v+_/2),b)},l=(f,y,m,g,_,w)=>{let[b,v]=As(f,y);return st(s,Ct(m),Ct(g),_,b,v,o+Ct(g/2),14,w)};{let[f,y]=As(122,r/2);X(s,Ct(244),Ct(r),.05,16777215,f,y,Qi,{tex:"board",tone:t,fit:!0,rough:.5,metal:.08,bump:.7,round:0})}let c={moss:{slot:2843332,slot2:1842978,choke:13148211},slate:{slot:1382685,choke:7041656},slatepro:{slot:3815991,choke:7041656,sink:5066314},flint:{slot:1382685,choke:7041656,sink:5989226},basalt:{slot:15330542,choke:12107716,sink:13225939},basaltpro:{slot:1382685,choke:3817542,sink:1776930},veil:{slot:15330542,choke:12107716,sink:15132903},anvil:{slot:1382685,choke:9067056,sink:2367517}}[t],h=["basalt","veil"].includes(t)?{rough:.5,metal:.35}:Pt;for(let[f,y,m]of[[8,34,11976645],[40,66,11976645],[72,96,11976645],[104,126,11976645],[132,152,11976645]])a(-4,f,24,y,26,m,mi);for(let[f,y]of[[44,11740702],[52,2053576],[60,1382685]])a(-5,f,25,f+5,20,y,at,6);a(96,50,157,123,4,11450559,cn),a(103,60,150,113,5,t==="basalt"||t==="veil"?15790575:1777442,Cn),a(108,66,145,107,5.6,11112270,{metal:.8,rough:.45}),a(159,56,161,118,6,14015970,cn);for(let f=0;f<9;f++)a(80,46+f*8.6,87,53+f*8.6,7,c.choke,{rough:.55,metal:t==="moss"?.6:.2}),l(92,49.5+f*8.6,3,8,13620954,cn);for(let f=0;f<7;f++)a(92+f*9.4,37,100+f*9.4,44,7,c.choke,{rough:.55,metal:t==="moss"?.6:.2});for(let f=0;f<4;f++){let y=184+f*10,m=f%2?c.slot:c.slot2||c.slot;a(y-3.4,13,y+3.4,158,7,m,Cn),a(y-.8,20,y+.8,151,7.4,724238,at);for(let g of[12,154])a(y-3.2,g,y+3.2,g+6,12,t==="moss"?15328472:12963024,Cn);if(["basaltpro","anvil","slatepro"].includes(t))for(let g of[-3.6,3.3])a(y+g,16,y+g+.4,155,7.6,13226454,cn)}a(232,45,243,96,13,t==="moss"?15328472:c.slot,Cn);for(let f=0;f<12;f++)for(let y of[234.6,239])a(y,47+f*4.1,y+2.6,49.6+f*4.1,13.2,329223,at);for(let f of t==="moss"?[56]:[42,62])a(f,3,f+18,13,13,t==="moss"?15328472:c.slot,Cn);let u=[[182,89]];if(e.short?u.push([222,25]):u.push([243,89],[284,25]),u.forEach(([f,y],m)=>{!m&&!["moss","slate"].includes(t)&&a(41,f-5,43+y,f+5,9,13226454,cn),a(42,f-3.7,42+y,f+3.7,11,c.slot,Cn),a(44,f-.8,40+y,f+.8,11.3,329223,at),a(42+y,f-3,48+y,f+3,9,c.slot,Cn)}),l(53,208,10,5,14278627,cn),!e.short)for(let f=0;f<4;f++)l(20+f*5.4,285-f%2*5,2.6,9,t==="moss"?1777442:13212206,Cn);for(let f=0;f<9;f++){let y=40+f*21;a(y,r-9,y+14,r-4,8,f%4===3?2843332:1382685,at);for(let m=0;m<5;m++)a(y+1.2+m*2.6,r-7.4,y+2+m*2.6,r-6.6,11,14268506,at)}for(let f=0;f<3;f++)a(228,185+f*16,243,197+f*16,9,f?1382685:c.slot,Cn);for(let f=0;f<e.argb+e.rgb;f++)a(168+f*9,3,174+f*9,8,7,f<e.argb?15790575:1382685,at);let d=(f,y,m,g,_,w,b,v=h)=>{a(f,y,m,g,_,w,v);let M=g-y>m-f;for(let x=1;x<b;x++){let S=x/b;M?a(f-.2,y+(g-y)*S-.9,m+.2,y+(g-y)*S+.9,_+.4,724238,at):a(f+(m-f)*S-.9,y-.2,f+(m-f)*S+.9,g+.2,_+.4,724238,at)}},p=(f,y,m,g,_,w,b=h)=>a(f,y,m,g,_,w,b);if(t==="moss"&&d(188,196,216,224,14,10134699,6,mi),t==="slate"&&(d(50,46,74,130,22,4870487,9),d(186,192,220,226,10,2896182,5)),t==="slatepro"){d(46,40,77,136,28,c.sink,7),d(76,3,156,33,28,c.sink,7),a(47,14,78,42,27,10849635,{rough:.7}),p(180,170,226,244,9,c.sink),a(184,176,222,190,10,10849635,{rough:.7}),a(28,150,150,172,8,3815991,Pt);for(let[f,y]of[[50,20],[150,8],[184,238],[222,238],[32,154],[146,154]]){let m=l(f,y,2.6,y>100?11:30,13219983,cn);m.geometry.dispose(),m.geometry=new vs(Ct(2.8),Ct(2.8),Ct(y>100?11:30),6)}}if(t==="flint"){a(-3,2,46,154,30,2369580,Pt),d(48,18,76,142,26,c.sink,5),d(78,3,156,32,26,c.sink,4),p(182,170,226,244,8,c.sink),a(186,230,210,233,8.6,2602924,at),a(26,150,152,172,8,c.sink,Pt);{let f=a(8,60,34,63,31,2602924,at);f.rotation.z=.8}}if(t==="basalt"){a(-3,2,46,154,30,14672869,h),d(48,16,77,144,26,c.sink,3),d(78,2,158,33,26,c.sink,3),p(180,168,226,250,8,c.sink),a(24,149,162,173,8,c.sink,h),a(24,194,172,216,7,c.sink,h),a(4,20,14,138,31,16777215,{tex:"wood",tone:13215612,tile:1.5,rough:.7}),a(180,232,226,244,9,16777215,{tex:"wood",tone:13215612,tile:1.5,rough:.7});{let[f,y]=As(30,30);ei(s,Js(Ct(2),Ct(40),.02),f,y-.2,o+Ct(31))}}if(t==="basaltpro"){let f={metal:.75,rough:.16};a(-3,1,46,156,34,1316378,f),d(47,12,78,146,32,2764341,9),d(77,1,159,35,32,2764341,7),a(20,148,168,174,10,1316378,f),a(20,193,172,234,9,1316378,f),a(20,252,172,276,8,1316378,f),a(172,166,226,292,10,1316378,f);for(let[g,_]of[[70,.12],[90,.12]]){let[w]=As(62,0),[,b]=As(0,g),v=st(s,Ct(3),Ct(60),12089928,w,b,o+Ct(33),12,Rs);v.rotation.set(0,0,0),v.scale.y=_*8}let[y,m]=As(199,210);for(let g of[-.5,0,.5]){let _=ei(s,Js(.02,.42,.012),y+Math.sin(g)*.24,m+Math.cos(g)*.24,o+Ct(10.6));_.rotation.z=-g}ei(s,new vs(.05,.05,.012,20).rotateX(Math.PI/2),y,m,o+Ct(10.6));{let[g,_]=As(20,80);ei(s,Js(.025,1.1,.012),g,_,o+Ct(34.6))}a(226,104,240,114,7,329223,Cn);for(let g of[229,234])a(g,105.6,g+3,112.4,7.4,14168618,at)}if(t==="veil"){a(-3,0,95,48,26,c.sink,h),a(-3,48,77,146,26,c.sink,h),a(95,0,160,35,26,c.sink,h),a(14,126,178,176,9,c.sink,h),a(14,189,226,236,9,c.sink,h),a(14,250,226,291,9,c.sink,h),a(178,163,226,190,9,c.sink,h);for(let f of[40,110])a(f,212,f+46,213,9.4,12173507,at)}if(t==="anvil"){d(46,14,78,146,36,c.sink,14),d(78,1,158,35,36,c.sink,10),p(182,176,226,236,10,c.sink),a(24,149,152,173,9,c.sink,Pt);for(let f of[40,52]){let[y,m]=As(120,f-30);st(s,Ct(3.2),Ct(84),12089928,y,m,o+Ct(37),12,Rs).rotation.set(0,0,Math.PI/2)}a(206,2,230,11,8,329223,Cn);for(let f=0;f<4;f++)a(208+f*5.4,3.6,211+f*5.4,9.4,8.4,14837820,at);for(let f=0;f<4;f++)l(226,112+f*11,3.6,7,[11740702,10134699,10134699,13212206][f],Cn);{let[f,y]=As(204,206);ei(s,new Nn(.17,.015,6,32),f,y,o+Ct(10.6))}}}function _x(n,e,{white:t=!1,leds:i=0,color:s,at:r}){let o=Hu(e,r),a=oi.cooler.at,l=zu[e],c=e===280?1.55:1.33,h=t?15527661:1909029,u=new tt;u.position.set(o.x-a[0],o.y-a[1],o.z-a[2]),u.rotation.z=o.turn,n.add(u),X(u,l-.42,.26,c-.1,16777215,0,0,0,{tex:"fins",tone:0,tile:.7,rough:.6,metal:.4,round:0});for(let p of[-1,1])X(u,.21,.3,c,h,p*(l/2-.105),0,0,Pt),X(u,l,.3,.05,h,0,0,p*(c/2-.025),{...Pt,round:0});let d=e===280?2:e/120;for(let p=0;p<d;p++){let f=Sr(u,c*.465,(p-(d-1)/2)*c*1.005,-.29,0,{color:s??(t?14673126:3818057),frame:t?15922420:1909029,leds:i,blades:9});f.rotation.x=Math.PI/2}}var vx=(n,e,t)=>{let i=oi.cooler.at;return st(n,.1,.14,t,e.x-i[0],e.y-i[1],e.z-i[2],16,cn)},bx=(n,e,t,i,s,r,o,a=.05,l={metal:.85,rough:.4})=>{for(let c=i;c<=s;c+=a)X(n,e,t,.012,o,r,0,c,{...l,round:0})},hp=(n,e,t,i,s=12089928,r=Rs)=>{for(let o of e)for(let a of t)st(n,.036,i,s,o,a,i/2,10,r)},Ou=(n,e,t,i,s)=>{let r=Sr(n,i,e,0,t,s);return r.rotation.y=Math.PI/2,r},Yw={round(n,e){st(n,.2,e*.7,12089928,0,0,e*.35,24,Rs);for(let t=0;t<40;t++){let i=t*.157,s=X(n,.34,.012,e*.62,13818333,Math.cos(i)*.36,Math.sin(i)*.36,e*.36,{...Pt,round:0});s.rotation.z=i+.35}Sr(n,.44,0,0,e*.86,{square:!1,color:2303787,deep:.18});for(let t of[.785,2.356,3.927,5.498]){let i=X(n,.32,.09,.06,1777443,Math.cos(t)*.6,Math.sin(t)*.6,.16,Cn);i.rotation.z=t,st(n,.06,.22,15330542,Math.cos(t)*.72,Math.sin(t)*.72,.12,12,Cn)}},flat(n,e){X(n,.48,.48,.1,12089928,0,0,.05,Rs);for(let t of[-.2,0,.2])X(n,1.1,.07,.07,12089928,0,t,.15,Rs);for(let t=-.55;t<=.55;t+=.05)X(n,.012,1.02,e*.42,13818333,t,0,.2+e*.21,{...Pt,round:0});Sr(n,.48,0,0,e-.1,{color:3818057,deep:.18})},flower(n,e){st(n,.24,.12,12089928,0,0,.06,24,Rs);for(let t=0;t<44;t++){let i=t*Math.PI*2/44;X(n,.42,.012,e*.78,t%2?15043240:15906504,Math.cos(i)*.4,Math.sin(i)*.4,e*.5,{metal:.6,rough:.35,round:0}).rotation.set(0,0,i)}Fu(n,.44,.025,14278627,0,0,e*.92,cn),Sr(n,.36,0,0,e*.72,{square:!1,color:15527661,frame:14278627,deep:.16})},tower(n,e,t){let i=t.pair,s=i?15330540:13818333;X(n,.5,.5,.11,13226454,0,0,.055,cn),hp(n,[-.2,.02],[-.42,-.15,.15,.42],e-.02,i?15330540:12089928,i?Pt:Rs),bx(n,.6,1.36,.5,e-.07,-.1,s),X(n,.62,1.38,.03,i?16053748:2303787,-.1,0,e-.045,Pt);let r={color:i?10334372:5858155,frame:i?15922420:2303787,joined:i};Ou(n,.34,(e+.5)/2,.61,r),i&&Ou(n,-.55,(e+.5)/2,.61,r)},dual(n,e,t){let[i,s,r]=t.leds?[3159611,1316634,3818057]:t.level>4?[13818333,3104670,4161476]:[2896182,1777443,4870487];X(n,.52,.52,.11,13226454,0,0,.055,cn),hp(n,[-.88,-.62,-.06,.12],[-.5,-.18,.18,.5],e-.02,13226454,cn),X(n,1.1,.06,.05,13226454,-.38,.18,.14,cn),X(n,1.1,.06,.05,13226454,-.38,-.18,.14,cn);for(let o of[-.75,.03])bx(n,.48,1.44,.5,e-.07,o,i,.05,{metal:.8,rough:.42}),X(n,.5,1.46,.035,s,o,0,e-.045,Pt);if(Ou(n,-.36,(e+.5)/2,.62,{color:r}),Ou(n,.42,(e+.5)/2,.62,{color:r}),t.leds)for(let o of[-.75,.03])ei(n,Js(.03,1.1,.014),o,0,e-.02)},arch(n,e){X(n,.5,.5,.11,13226454,0,0,.055,cn);for(let t=0;t<6;t++){let i=-.45+t*.18,s=new qs([qe(.2,i*.5,.12),qe(-.45,i*.8,.14),qe(-.8,i,.4),qe(-.78,i,e-.55),qe(-.4,i,e-.33),qe(.5,i,e-.33)]),r=ha(new Oe(new fr(s,24,.036,8),hn(2896182,Pt)),2896182,Pt);n.add(r)}for(let t=-.62;t<=.55;t+=.05)X(n,.012,1.5,.3,3817542,t,0,e-.4,{...Pt,round:0});Sr(n,.62,-.03,0,e-.13,{color:4870487})},fanless(n,e){X(n,.56,.56,.12,2896182,0,0,.06,Pt),hp(n,[-.4,-.1,.2],[-.4,.4],e,1909029,Pt);for(let t=0;t<9;t++)X(n,1.36,1.62,.035,2303787,-.12,0,.42+t*((e-.46)/8),{metal:.5,rough:.55,round:.012})},aio(n,e,t,i){let s=t.white?15790833:1909029,r=oi.cooler.at,o=new tt;o.name="body",n.add(o),st(o,.46,.2,2896182,0,0,.1,24,Pt),st(o,.44,e-.2,s,0,0,.2+(e-.2)/2,6,{rough:.35,metal:.3}),st(o,.33,.03,t.white?14278627:790032,0,0,e+.01,6,{rough:.1,metal:.7}),ei(o,new Nn(.375,.022,6,6),0,0,e+.012),_x(n,t.rad,{white:t.white,at:i}),up(t.rad,i).forEach((l,c)=>{vx(n,l,s);let h=qe(.42,.13-c*.26,.3),u=qe(l.x-r[0],l.y-r[1],l.z-r[2]),d=i==="top"?[qe(.95,.12-c*.3,.75),qe(u.x-.1+c*.12,.55,1)]:[qe(.95,-.1-c*.28,.85),qe((u.x+.9)/2,(u.y-.6)/2-c*.12,1.25)],p=ha(new Oe(new fr(new qs([h,...d,u]),40,.062,10),hn(t.white?14935781:1382427,{rough:.9})),t.white?14935781:1382427,{rough:.9});n.add(p)})},loop(n,e,t,i){let s=oi.cooler.at,r=new tt;r.name="body",n.add(r),X(r,.78,.78,.12,2303787,0,0,.06,Pt),X(r,.72,.72,.06,14278627,0,0,.15,cn),X(r,.3,.42,.03,12089928,0,0,.19,Rs),X(r,.74,.74,.2,15398650,0,0,.29,{transparent:!0,opacity:.22,rough:.05}).castShadow=!1,ei(r,Js(.7,.02,.02),0,-.36,.2),_x(n,t.rad,{at:i});let o=new tt;o.position.set(Bu.x-s[0],Bu.y-s[1],Bu.z-s[2]),n.add(o),X(o,.86,.5,.86,2303787,0,-.85,0,Pt);{let a=st(o,.38,.06,14278627,0,-.57,0,28,cn);a.rotation.x=0;let l=st(o,.36,.12,2303787,0,.62,0,28,Pt);l.rotation.x=0}{let a=st(o,.32,1.12,15398650,0,.02,0,28,{transparent:!0,opacity:.2,rough:.05});a.rotation.x=0,a.castShadow=!1}{let a=ei(o,new Nn(.34,.018,6,32),0,-.53,0);a.rotation.x=Math.PI/2}for(let a of[...up(t.rad,i),zl.pump])vx(n,a,13226454)}},Bu={x:1.05,y:-1.72,z:.15},zl={blockIn:qe(-1.2,1,-.35),blockOut:qe(-.86,1,-.35),pump:qe(.75,-2.55,.62),tank:qe(1.05,-1,.15)};function jw(n,e){let t=Ct(e.length),i=Ct(e.high),s=Ct(e.thick),r=e.shell??2369580,o=e.color,a=!!e.shell,l={rough:.42,metal:.25};for(let u=0;u<Math.max(2,Math.round(s/.225));u++)X(n,.04,.2,i+.12,12831696,0,.02-u*.225,i/2-.02,mi);X(n,t-.05,.02,i-.14,1316891,t/2,0,i/2-.02,at),X(n,.95,.02,.12,13215050,1,0,-.04,{...cn,round:0});let c=(u,d,p,f=i+.012)=>ei(n,Js(u,.05,.016),d,p,f),h=(u,d,p)=>{let f=Sr(n,u,d,-s+.02,i/2,{square:!1,deep:.16,color:3818057,frame:r,...p});f.rotation.x=Math.PI/2};if(e.shape==="single"){X(n,t*.86,s*.62,i*.86,r,t*.48,-s*.52,i*.5,l),X(n,t*.3,.06,.012,o,t*.5,-s*.5,i*.935,at);for(let u=0;u<12;u++)X(n,.02,s*.3,i*.84,11450559,.25+u*(t*.062),-s*.16,i*.5,{...Pt,round:0});h(Math.min(.5,i*.38),t*.48)}if(e.shape==="dual"||e.shape==="triple"){let u=e.shape==="dual"?2:3;X(n,t,.03,i,a?14672868:3817542,t/2,.045,i/2,mi);for(let d=.2;d<t-.06;d+=.05)X(n,.012,s*.45,i*.95,11976645,d,-s*.28,i/2,{...Pt,round:0});X(n,t-.04,s*.5,i,r,t/2,-s*.68,i/2,l),X(n,t*.62,s*.2,.05,r,t*.42,-s*.32,i-.02,l),X(n,t*.5,.05,.02,o,t*.42,-s*.62,i+.005,at);for(let d=0;d<7;d++)X(n,.05,.034,i*.5,724238,t-.62+d*.075,.05,i/2,at);for(let d=0;d<u;d++)h(Math.min(.55,t/u*.46),t*(d+.5)/u,a?{color:9413526}:{});e.leds&&c(t*.3,t*.3,-s*.3)}if(e.shape==="blower"){X(n,t,s,i,1909029,t/2,-s/2+.03,i/2,l),X(n,t,.03,i,3817542,t/2,.045,i/2,mi);for(let u=0;u<6;u++)X(n,.02,s*.7,.02,o,.4+u*.12,-s*.45,i+.004,at);X(n,t*.38,s*.32,.02,12831696,t*.56,-s*.45,i+.005,mi),h(.38,t-.55)}if(e.shape==="slim"){X(n,t,.05,i,5989226,t/2,.03,i/2,mi);for(let u of[.06,i-.06])X(n,t,s,.1,11450559,t/2,-s/2+.03,u,mi);for(let u of[.1,t/2,t-.06])X(n,.1,s,i,11450559,u,-s/2+.03,i/2,mi);for(let u=.2;u<t-.1;u+=.045)X(n,.01,s*.72,i*.84,2896182,u,-s*.45,i/2,{...Pt,round:0});for(let u of[.27,.74])h(.55,t*u);c(t*.26,t*.5,-s*.4)}if(e.shape==="flagship"){X(n,t,.05,i,2896182,t/2,.055,i/2,Pt),X(n,t*.3,.054,i*.5,o,t*.62,.058,i*.5,{rough:.5});for(let u=.2;u<t-.05;u+=.05)X(n,.012,s*.55,i*.97,10134699,u,-s*.32,i/2,{...Pt,round:0});for(let u of[-.2,-.34])st(n,.04,t*.7,12089928,t*.55,u,i+0,10,Rs).rotation.set(0,0,Math.PI/2);X(n,t,s*.42,i+.04,1909029,t/2,-s*.78,i/2,l);for(let u of[.2,.75]){let d=X(n,.5,s*.32,.05,o,t*u,-s*.66,i+.02,l);d.rotation.z=.3}for(let u=0;u<3;u++)h(.55,t*(u+.5)/3);c(t*.82,t*.5,.02,i+.02),c(t*.5,t*.36,-s*.72,i+.045),X(n,.09,1.5-s,.09,3817542,t-.35,-s-(1.5-s)/2,i-.2,Pt),X(n,.3,.05,.3,3817542,t-.35,-s,i-.2,Pt)}e.shape==="water"&&(X(n,t,.04,i,2303787,t/2,.045,i/2,Pt),X(n,t-.1,.1,i-.1,14278627,t/2,-.08,i/2,cn),X(n,t-.14,.16,i-.14,15398650,t/2,-.21,i/2,{transparent:!0,opacity:.24,rough:.05}).castShadow=!1,X(n,.75,.3,.22,2303787,t*.52,-.12,i+.02,Pt)),e.watts>75&&X(n,.42,.14,.14,987668,t*.62+(e.water?.5:0),-.09,i-.02,Cn)}var Mx=[14201132,11740702,1777443,14250027,1777443,14201132],Sx={psu(n,e){let t={bare:10134699,black:2303787,white:15330540,best:1777443}[e.grade],i=e.grade==="bare"?mi:{rough:.55,metal:.4};X(n,1.78,.96,1.67,t,0,0,0,{...i,round:.03}),X(n,1.1,.52,.01,e.grade==="bare"?16052712:e.grade==="white"?9413526:3817542,-.05,0,.838,at),X(n,.62,.1,.01,e.grade==="best"?13212206:16054007,-.24,.12,.845,at);for(let s=0;s<3;s++)X(n,.5-s*.1,.035,.01,e.grade==="bare"?5727339:11976645,-.3,-.02-s*.08,.845,at);for(let[s,r]of[[-.8,-.4],[.8,.4]])st(n,.05,.02,13226454,s,r,.84,6,cn);if(e.grade==="best"||e.grade==="white")for(let s=0;s<3;s++)for(let r=0;r<3;r++)X(n,.02,.2,.38,724238,.89,.28-s*.28,.5-r*.48,at);else(e.grade==="bare"?Mx:Mx.map(()=>1382427)).forEach((s,r)=>{st(n,.028,.34,s,1.04,-.05+r%3*.06,.2+Math.floor(r/3)*.07,8).rotation.set(0,0,Math.PI/2)})},board:qw,cpu(n,e){X(n,.5,.5,.04,3107401,0,0,0,at),X(n,.42,.42,.06,14278626,0,0,.035,{...mi,round:.03});for(let t of[-1,1])X(n,.12,.05,.06,14278626,t*.17,0,.034,mi);X(n,.2,.05,.003,e.socket==="V2"?3104670:12079919,0,.09,.067,at);for(let t=0;t<3;t++)X(n,.24-t*.05,.016,.003,8029580,-.02,.02-t*.045,.067,at)},cooler(n,e,t,i){let s=new tt;n.add(s),Yw[e.shape](s,Ct(e.height)-(e.rad?0:.06),e,i||"top")},ram(n,e){let t=Ct(e.tall);if(X(n,.02,1.48,Math.min(t,.34),e.bare?e.color:1382427,0,0,Math.min(t,.34)/2,at),X(n,.024,1.4,.03,13215050,0,0,.015,{...cn,round:0}),e.bare){for(let s=0;s<8;s++)for(let r of[-1,1])X(n,.02,.13,.17,987668,r*.018,-.62+s*.177,.19,at);return}let i=e.leds?t-.1:t;X(n,.08,1.46,i-.06,e.color,0,0,.06+(i-.06)/2,{metal:.5,rough:.38,round:.012});for(let s of[-1,1])X(n,.086,.3,.1,e.tones[0]==="white"?13226454:5989226,0,s*.45,i*.55,{...Pt,round:0});if(e.leds){let s=ei(n,Js(1.4,.07,.1),0,0,t-.05);s.rotation.z=Math.PI/2}else if(e.tall<40)for(let s=0;s<5;s++)X(n,.082,.18,.03,e.color,0,-.56+s*.28,t+.01,{metal:.5,rough:.38,round:0})},ssd(n,e){if(X(n,.89,.245,.02,1316891,0,0,0,at),X(n,.04,.22,.024,13215050,-.43,0,0,{...cn,round:0}),e.sink){X(n,.85,.27,.05,3817542,0,0,.035,Pt);for(let t=0;t<5;t++)X(n,.83,.022,.05,5858155,0,-.1+t*.05,.075,{...Pt,round:0});return}for(let t of[-.25,.04])X(n,.22,.19,.02,987925,t,0,.02,at);X(n,.5,.16,.004,e.gb>=1e3?3108784:15328472,-.1,0,.032,at)},gpu:jw,fan(n,e,t,i){let s=Sr(n,.62,0,0,0,{color:e.color,frame:e.frame,blades:e.blades,joined:e.ring,leds:e.leds});i==="fan3"?s.rotation.x=Math.PI/2:i&&(s.rotation.y=-Math.PI/2)},strip(n,e,t,i){let s=new tt;n.add(s),i==="strip2"&&(s.rotation.z=Math.PI/2);let r=Math.min(Ct(e.length),i==="strip3"?3.3:4.5);if(X(s,r,.05,.12,e.id==="dots"?15328472:1382427,0,0,-.03,at),e.leds>12)ei(s,Js(r-.05,.075,.05),0,0,.05);else for(let o=0;o<e.leds;o++)ei(s,Js(.07,.07,.03),-r/2+r*(o+.5)/e.leds,0,.045,!0);X(s,.14,.09,.1,1382427,-r/2-.05,0,0,at)},hub(n){X(n,.75,.42,.14,1909029,0,0,0,Pt);for(let e=0;e<6;e++)X(n,.08,.09,.03,15790575,-.27+e*.108,.1,.075,at);X(n,.4,.04,.01,8384720,-.1,-.09,.072,at)},sleeve(n,e){X(n,.04,.12,.44,14278627,0,0,0,at);for(let t=0;t<7;t++)for(let i of[-.03,.03])st(n,.026,.16,e.color,0,i,-.18+t*.06,8,{rough:.9}).rotation.set(0,0,Math.PI/2)}},Cx=n=>({rough:.45,metal:n.look>1?.3:.05});function wx(n,e,t){let i=e.color,s=Cx(e),r=e.look===1?mi:{rough:.6,metal:.4},o=e.look===1?10134699:new Ue(i).multiplyScalar(.62).getHex();X(n,5.1,5.3,.06,o,0,0,-1.12,r);for(let[l,c]of[[.62,1.2],[.62,-.9]])X(n,.3,.75,.02,724238,l,c,-1.085,{rough:1,round:.01});for(let l of[-1,1])X(n,5.16,.1,2.3,i,0,l*2.67,0,s);X(n,.08,5.3,2.26,o,-2.55,0,0,r);for(let l=0;l<6;l++)X(n,.02,.06,.9,724238,-2.5,-.5-l*.16,.1,at);for(let l=0;l<9;l++)X(n,.02,.05,.9,724238,-2.5,1.9-l*.14,.35,at);for(let l=0;l<12;l++)X(n,.1,.02,1.1,724238,-2+l*.32,2.71,0,at);let a=(l,c,h,u,d,p,f,y=2.6)=>X(n,l,c,h,u,y,d,p,f);if(a(.1,5.3,2.3,e.front==="wood"?2367775:i,0,0,s),e.front==="office"){a(.06,.62,1.9,13221798,2.1,0,s,2.66),a(.02,.05,1.5,5722175,2.1,0,at,2.7),a(.06,.62,1.9,13221798,1.4,0,s,2.66);for(let l=0;l<7;l++)a(.03,.08,1.3,5722175,-.7-l*.18,0,at,2.66)}if(e.front==="panel"){a(.08,5,1.5,i,0,.1,s,2.69);for(let l of[-.85,1])for(let c=0;c<16;c++)a(.03,.16,.16,724238,-2.2+c*.29,l,at,2.655)}if(e.front==="mesh"){a(.05,5,2,new Ue(i).multiplyScalar(.55).getHex(),0,0,{rough:.7},2.66);for(let l=-2.35;l<=2.4;l+=.19)for(let c=-.85;c<=.9;c+=.19)a(.02,.11,.11,724238,l,c,at,2.685)}if(e.front==="padded")for(let l of[-1.7,0,1.7])a(.14,1.62,2.1,new Ue(i).multiplyScalar(.8).getHex(),l,0,{rough:1,round:.07},2.68);if(e.front==="wood"){a(.1,3.7,2.2,16777215,.7,0,{tex:"wood",tone:9067064,tile:3,rough:.5},2.68),a(.04,.05,2.2,13212206,-1.2,0,cn,2.68);for(let l=0;l<6;l++)a(.03,.06,1.8,724238,-1.45-l*.18,0,at,2.66)}if(e.front==="smoked"){X(n,.05,5,2.1,2765112,2.69,0,0,{transparent:!0,opacity:.82,rough:.06,metal:.4});for(let l of[-1.1,1.1])a(.12,5.2,.08,i,0,l,s,2.68)}for(let l of[-2,2])X(n,.6,.16,1.9,1843493,l,-2.79,0,{rough:.9});st(n,.09,.05,16054007,2.2,2.73,.6,18).rotation.x=0,t&&X(n,5.1,5.3,.06,i,0,0,1.13,s)}function Zw(n,e){X(n,4.72,4.95,.04,12575722,0,0,0,{transparent:!0,opacity:.1,rough:.05,depthWrite:!1}).castShadow=!1;let t=new Oe(new $n(4.72,4.95),new Yt({color:0,roughness:.04,metalness:0,envMapIntensity:1.1,transparent:!0,blending:Qr,depthWrite:!1}));t.position.z=.025,n.add(t);let i=Cx(e);for(let s of[2.56,-2.56])X(n,5.1,.18,.08,e.color,0,s,0,i);for(let s of[2.45,-2.45])X(n,.2,5.3,.08,e.color,s,0,0,i)}function Cs(n,e,t){let i=ee[e];return n==="case"?Nu(`case ${e}`,s=>wx(s,i)):n==="shelf"?Nu(`shelf ${e}`,s=>wx(s,i,!0)):n==="panel"?Nu(`panel ${e}`,s=>Zw(s,i)):Nu(`${e} ${t||""} ${i.type==="fan"||i.type==="strip"?n:""}`,s=>i.type==="cooler"?Sx.cooler(s,i,e,t):Sx[i.type](s,{...i,id:e},e,n))}function Gu(n,e){n.add(e==="panel"?Cs("panel","crate"):ee[e].type==="case"?Cs("shelf",e):Cs(null,e,ee[e].rad?"top":void 0))}var dp=n=>{let e=ee[n.parts.gpu?.id],[t,i,s]=oi.gpu.at;return e?qe(t+Ct(e.length)*.62+(e.water?.5:0),i-.09,s+Ct(e.high)):qe(0,0,0)},Kw=n=>ee[n.parts.cooler?.id];function Px(n,e){let t=dp(n),i=n.tidy;return e==="main"?i?[qe(.62,1.2,-1.05),qe(.52,1.2,-.75),qe(.2,1.18,-.72)]:[qe(-.55,-2,.3),qe(.95,-1.5,.45),qe(.95,.5,-.1),qe(.2,1.18,-.72)]:e==="cpu"?i?[qe(-1.75,2.4,-1.05),qe(-1.77,2.15,-.75),qe(-1.78,1.9,-.72)]:[qe(-.9,-1.6,.3),qe(-2.2,-1.2,-.3),qe(-2.38,1.4,-.35),qe(-1.78,1.9,-.7)]:e==="gpu"?i?[qe(.62,-.9,-1.05),qe(t.x+.35,-1.05,.2),qe(t.x+.05,-.65,t.z+.35),t]:[qe(-.55,-2.1,.55),qe(t.x+.6,-1.7,1),qe(t.x+.35,-.6,t.z+.5),t]:[n.parts.cooler?.at?qe(-.7,1.35,-.45):qe(-.6,1.5,0),qe(-.55,1.75,-.4),qe(-.66,1.86,-.72)]}var Tx=(n,e,t,i)=>qe(n.x+e,n.y+t,n.z+i);function Uu(n,e=.2){let t=new ol,i=n[0];for(let s=1;s<n.length;s++){if(s===n.length-1){t.add(new jr(i,n[s]));break}let r=n[s].clone().sub(n[s-1]).normalize(),o=n[s+1].clone().sub(n[s]).normalize(),a=Math.min(e,n[s].distanceTo(n[s-1])*.45,n[s].distanceTo(n[s+1])*.45),l=n[s].clone().addScaledVector(r,-a),c=n[s].clone().addScaledVector(o,a);t.add(new jr(i,l)),t.add(new Zr(l,n[s],c)),i=c}return t}function Ix(n,e){let{blockIn:t,blockOut:i,pump:s,tank:r}=zl,[o,a]=up(Kw(n).rad,n.parts.cooler.at),c=ee[n.parts.gpu?.id]?.water&&[Tx(dp(n),-.85,0,.14),Tx(dp(n),-.45,0,.14)],h=.92,u=n.parts.cooler.at!=="top",d=p=>u?[p,qe(p.x,p.y,h),qe(1.75,p.y,h),qe(1.75,o.y,h),qe(1.75,o.y,o.z),o]:[p,qe(p.x,p.y,h),qe(o.x,p.y,h),qe(o.x,o.y-.4,o.z),o];return Uu(e==="tube1"?[s,qe(s.x,s.y,h),qe(-1.95,s.y,h),qe(-1.95,1,h),qe(t.x,1,h),t]:e==="tube2"?c?[i,qe(i.x,1,h+.1),qe(c[0].x,1,h+.1),qe(c[0].x,c[0].y,h+.1),c[0]]:d(i):e==="tube4"?d(c[1]):u?[a,qe(1.5,a.y,a.z),qe(1.5,r.y+.35,r.z),qe(r.x,r.y+.35,r.z),r]:[a,qe(a.x,r.y+.35,a.z),qe(r.x,r.y+.35,r.z),r])}var Ps=Bu,Lx={clear:12902376,cyan:428212,red:11539476,violet:5183408,white:15330538,pink:14641816,murky:5592607};var Gl=16762941,kx={screw:0,cable:0,dust:0,paste:1,fill:1,drain:1,tie:1,slot:2,part:3},es=n=>n.traverse(e=>{e.geometry?.userData.shared||e.geometry?.dispose(),e.material?.userData.shared||e.material?.dispose()}),fp=(n,e)=>n&&e&&n.kind===e.kind&&n.slot===e.slot&&n.i===e.i;function Vl(n,{still:e=!1,lit:t=!1}={}){let i=new tt;n.add(i);let s=[],r=[],o=[],a={},l=[];function c(b,v,M,x,S,C,E){let k=new Oe(new ln(S,C,E));k.position.set(v,M,x),k.visible=!1,k.userData.target=b,i.add(k),s.push(k)}let h=new bs(16777215,0,5,1.6);h.position.set(.9,.7,.5),t&&n.add(h);function u(b,v=[],M="",x=null){if(es(i),i.clear(),s=[],r=[],o=[],a={},l=[],h.intensity=0,!b)return;let S=(j,ue,z)=>v.find(oe=>oe.kind===j&&oe.slot===ue&&(z===void 0||oe.i===z)),C=(j,ue)=>{j.material.userData.shared&&(j.material=j.material.clone(),j.material.userData={}),j.material.emissive.set(Gl),j.userData.strong=fp(ue,x),r.push(j)},E=(j,ue)=>j.traverse(z=>{z.material?.emissive&&C(z,ue)}),k=(j,ue)=>(oi[j]&&ue.position.set(...oi[j].at),ue.userData.slot=j,a[j]=ue,i.add(ue),ue),O=(j,ue,z,oe,ne,le,de)=>{let ve=X(i,ue,z,oe,Gl,ne,le,de,{transparent:!0,opacity:.35,depthWrite:!1});ve.castShadow=!1,C(ve,j),c(j,ne,le,de,Math.max(ue,.4),Math.max(z,.4),oe+.1)},I=(j,ue,z)=>Rx(j,z).forEach(([oe,ne,le],de)=>{let ve=ue[de],Ne=j==="cooler"&&de>=4,ge=new tt;if(ge.position.set(oe,ne,le+(ve?0:Ne?.07:.13)),Ne){st(ge,.13,.17,13226454,0,0,0,12,{metal:.9,rough:.25});for(let Ve=0;Ve<6;Ve++){let $e=X(ge,.02,.28,.1,5858155,0,0,0,{round:0});$e.rotation.z=Ve*Math.PI/6}}else{st(ge,.09,.06,14673384,0,0,0,14,{metal:.9,rough:.25});let Ve=X(ge,.12,.026,.02,2106923,0,0,.03);Ve.rotation.z=ve?.7:0,st(ge,.035,.16,11450559,0,0,-.08,8,{metal:.9,rough:.3})}ge.userData.screw=`${j}${de}`,i.add(ge);let Ge=S("screw",j,de);if(Ge){let Ve=new Oe(new Nn(.19,.03,8,28),new Yt({color:2759680,toneMapped:!1}));Ve.userData.bright=3.2,Ve.position.z=.06,ge.add(Ve),C(Ve,Ge),c(Ge,oe,ne,le+.1,.42,.42,.42)}Ne&&!ve&&b.coolant.level&&B(oe,ne-.1,le)}),B=(j,ue,z)=>{for(let ne=0;ne<4;ne++){let le=st(i,.035+ne*.006,.05,W(),j+ne%2*.02,ue-ne*.2-ne*ne*.03,z,10,{rough:.1});le.rotation.x=0}let oe=st(i,.34,.015,W(),j,-2.6,.5,20,{rough:.08});oe.rotation.x=0,oe.scale.x=1.5},W=()=>Lx[b.coolant.murky?"murky":b.coolant.color];for(let j of["case",...Object.keys(oi)]){let ue=b.parts[j],z=ee[ue?.id],oe=oi[j]||{at:[0,0,0],size:[5.1,5.3,2.26]},{at:ne,size:le,mid:de=[0,0,0]}=oe;if(j==="panel"?b.panel.on:ue){let ve=k(j,j==="panel"?Cs("panel",b.parts.case.id):Cs(j,ue.id,ue.at));j==="panel"?I("panel",b.panel.screws):j!=="case"&&I(j,ue.screws,ue);let Ne=S("part",j);if(Ne)if(E(ve,Ne),z?.rad&&z.type==="cooler")c(Ne,ne[0],ne[1],ne[2]+.35,1,1,.8);else{let ge=new Dn().setFromObject(ve),Ge=ge.getCenter(new D).sub(i.position),Ve=ge.getSize(new D);c(Ne,Ge.x,Ge.y,Ge.z,Math.max(Ve.x,.3),Math.max(Ve.y,.3),Ve.z)}}for(let ve of v){if(ve.kind!=="slot"||ve.slot!==j)continue;if(j==="cooler"&&/radiator (at the top|at the front)$/.exec(ve.label)){let ge=Ax(ve.rad,["top","front"][ve.i]);O(ve,...ge.size,ge.x,ge.y,ge.z)}else O(ve,...le,ne[0]+de[0],ne[1]+de[1],ne[2]+de[2])}}let[L,N,F]=oi.cpu.at;b.paste&&!b.parts.cooler&&st(i,.13,.03,14014678,L,N,F+.08,12,{rough:.4});let V=S("paste","cpu");V&&(C(X(i,.42,.42,.04,Gl,L,N,F+.09),V),c(V,L,N,F+.15,.8,.8,.4));let q=ee[b.parts.sleeves?.id],he=ee[b.parts.psu?.id]?.grade==="bare";for(let j of us(b)){let ue=S("cable",j);if(!b.cables[j]&&!ue)continue;let z=ai[j].tube,oe=z?Ix(b,j):new qs(Px(b,j)),ne=(ve,Ne,ge={},Ge=0,Ve=0)=>{let $e=new Oe(new fr(oe,z?90:40,ve,10),hn(Ne,ge));return $e.position.set(Ge,Ve,-Ge),$e.castShadow=$e.receiveShadow=!ge.transparent,i.add($e),$e};if(ue)ne(.06,Gl,{transparent:!0,opacity:.25});else if(z)b.coolant.level&&ne(["white","pink"].includes(b.coolant.color)?.085:.066,W(),{rough:.15,emissive:W(),emissiveIntensity:.08}),ne(.09,15398650,{transparent:!0,opacity:.22,rough:.04,depthWrite:!1});else if(j==="fan")ne(.025,1777700,{rough:.8});else if(q)for(let ve=0;ve<6;ve++){let Ne=ne(.024,q.color,{rough:.9},ve%3*.05-.05,Math.floor(ve/3)*.052-.026);q.lit&&(Ne.material.dispose(),Ne.material=new en,Ne.name="lamp",Ne.userData.slot="sleeves")}else he?[14201132,11740702,1777443,14250027].forEach((ve,Ne)=>ne(.026,ve,{rough:.7},Ne%2*.05-.025,Math.floor(Ne/2)*.05-.025)):ne(.065,1382427,{rough:.8});let le=oe.getPointAt(1);if(z&&!ue)continue;let de=X(i,j==="main"?.14:.2,j==="main"?.55:.14,.18,q?q.color:he?15328472:1382427,le.x,le.y,le.z);ue&&(C(de,ue),c(ue,le.x,le.y,le.z+.1,.6,.6,.6))}for(let j of v){let ue=(z,oe,ne,le,de,ve,Ne=.6)=>{C(X(i,le,de,ve,Gl,z,oe,ne),j),c(j,z,oe,ne,Math.max(le,Ne),Math.max(de,Ne),Math.max(ve,Ne))};if(j.kind==="cable"&&j.slot.startsWith("led-")){let z=j.slot.slice(4),[oe,ne,le]=oi[z].at;z==="strip2"?ue(oe-.14,ne-2.2,le,.2,.2,.2):z.startsWith("strip")?ue(oe-(z==="strip3"?1.6:2.15),ne+(z==="strip3"?.14:-.14),le,.2,.2,.2):ue(oe-.2,ne+(z==="fan3"?-.2:0),le+.6,.18,.18,.18)}j.kind==="tie"&&ue(.95,-.55,.25,.3,.1,.3,.8),j.kind==="fill"&&ue(Ps.x,Ps.y+.72,Ps.z,.3,.1,.3,.9),j.kind==="drain"&&ue(Ps.x,Ps.y-.75,Ps.z+.5,.2,.2,.12,.9)}if(b.tidy)for(let j of[.6])X(i,.2,.06,.2,724238,.54,j+.6,-.8,{round:.02});if(ee[b.parts.cooler?.id]?.loop&&b.coolant.level){let j=1.06*b.coolant.level/Us,ue=st(i,.29,j,W(),Ps.x,Ps.y-.5+j/2,Ps.z,24,{rough:.1,emissive:W(),emissiveIntensity:.07,transparent:b.coolant.color==="clear",opacity:.6});ue.rotation.x=0}b.dust.forEach((j,ue)=>{if(!j||!b.parts.case)return;let[z,oe,ne]=Ex[ue],le=new tt;le.position.set(z,oe,ne);let de=S("dust",null,ue);for(let[ve,Ne,ge]of[[0,0,.17],[.18,.05,.12],[-.16,.04,.13],[.04,.14,.1]]){let Ge=new Oe(new al(ge,1),hn(10129796,{rough:1,flatShading:!0}));Ge.scale.y=.75,Ge.castShadow=!0,Ge.position.set(ve,Ne,0),le.add(Ge),de&&(C(Ge,de),Ge.userData.dim=.35)}i.add(le),de&&c(de,z,oe,ne,.75,.6,.6)}),b.parts.board&&["cpu","dram","vga","boot"].forEach((j,ue)=>{let z=M===j||M==="all",oe=["ok","heat","trip","leak"].includes(M)||["cpu","dram","vga","boot"].indexOf(M)>ue,ne=z?16730942:oe?4444540:3752778;X(i,.09,.09,.06,ne,.19,.42-ue*.14,Qi+.1,z||oe?{emissive:ne,emissiveIntensity:1.6}:{})});for(let j of v)console.assert(s.some(ue=>fp(ue.userData.target,j)),`Nothing to click for: ${j.label}`);b.on&&i.traverse(j=>{j.name==="rotor"&&o.push(j)}),p(b)}let d=["rainbow","comet","starry"];function p(b){let{lit:v,over:M}=ls(b),{color:x,effect:S,fault:C}=b.glow,E=b.on&&x!=="Off",k=I=>{for(;I&&I.userData.slot===void 0;)I=I.parent;return I?.userData.slot},O=0;i.traverse(I=>{if(I.name!=="lamp")return;let B=k(I);if(I.material=I.material.userData.shared?I.material.clone():I.material,I.material.userData={},!E||!v.includes(B)){I.material.color.set(1053461);return}let W=ee[b.parts[B].id],L=C==="odd"&&B==="strip2"?"odd":C==="half"&&B.startsWith("strip")?"half":S;W.plug===12&&d.includes(L)&&(L=L==="rainbow"?"cycle":"static"),I.userData.dots&&L==="rainbow"&&(L="dots");let N={rainbow:"rainbow",comet:"comet",starry:"stars",half:"half"}[L];N&&(I.material.map=mn(N)),l.push({m:I.material,mode:L,nth:O++,weak:M&&B===v.filter(F=>b.cables[vi(F)]).at(-1)})}),f.set(sr[x]),y=b.on?g(b):0,l.length&&(h.color.copy(f),h.intensity=2.8)}let f=new Ue,y=0,m=new Ue,g=b=>Math.min(1,Math.max(0,(b.heat-40)/45)),_=b=>Math.min(4,Math.max(1.5,1.2/(.2126*b.r+.7152*b.g+.0722*b.b+.001)));function w(b){if(!l.length)return;let v=e?0:b/1e3;mn("rainbow").offset.x=-v/5,mn("half").offset.x=0,mn("comet").offset.x=-v/1.5,mn("stars").offset.x=Math.floor(v*1.2)*.13;for(let{m:M,mode:x,nth:S,weak:C}of l){let E=1;x==="rainbow"||x==="half"?m.set(16777215):x==="cycle"?m.setHSL(v/12%1,1,.55):x==="odd"?m.setHSL((v/2.3+.4)%1,1,.55):x==="dots"?m.setHSL((v/5+S/10)%1,1,.55):x==="heat"?m.setHSL(.36*(1-y),1,.5):(m.copy(f),x==="breathing"&&(E=e?1:.2+.8*(.5-.5*Math.cos(v*Math.PI/2)))),C&&(E*=e?.3:.15+.25*Math.abs(Math.sin(v*9)*Math.sin(v*2.3))),M.color.copy(m).multiplyScalar(_(m)*E),S===0&&(h.color.copy(x==="rainbow"?m.setHSL(v/5%1,.8,.6):m),h.intensity=2.8*E)}}return{group:i,set:u,shine:w,part:b=>a[b],screw:b=>i.children.find(v=>v.userData.screw===`${b.slot}${b.i}`),spot:b=>s.find(v=>fp(v.userData.target,b)),pick:b=>b.intersectObjects(s,!1).sort((v,M)=>kx[v.object.userData.target.kind]-kx[M.object.userData.target.kind]||v.distance-M.distance)[0]?.object.userData.target,pulse(b){for(let v of r)v.material.emissiveIntensity=v.userData.strong?.6:b*(v.userData.dim??v.userData.bright??1)},spin(b){for(let v of o)v.rotation.z+=b}}}var Jw="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Nx=`
  uniform sampler2D tDepth; uniform mat4 unproject; uniform vec2 size; varying vec2 vUv;
  vec3 place(vec2 at) { vec4 p = unproject * vec4(vec3(at, textureLod(tDepth, at, 0.0).x) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }`,Qw=`${Nx}
  uniform float zoom;
  const float REACH = 2.0; const int SPOTS = 14;
  vec3 facing(vec3 p) {
    vec2 s = 1.0 / size;
    vec3 a = place(vUv + vec2(s.x, 0.0)) - p; vec3 b = p - place(vUv - vec2(s.x, 0.0)); vec3 c = place(vUv + vec2(0.0, s.y)) - p; vec3 d = p - place(vUv - vec2(0.0, s.y));
    return normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d)); // the flatter side of an edge
  }
  void main() {
    if (texture2D(tDepth, vUv).x > 0.99999) { gl_FragColor = vec4(1.0); return; }
    vec3 p = place(vUv); vec3 n = facing(p);
    float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
    float wide = min(zoom * REACH / -p.z, size.y * 0.22); float blocked = 0.0;
    for (int i = 0; i < SPOTS; i++) {
      float k = (float(i) + 0.5) / float(SPOTS); float angle = turn + k * 31.4159;
      vec3 v = place(vUv + vec2(cos(angle), sin(angle)) * pow(k, 1.6) * wide / size) - p;
      float far = dot(v, v); float fade = max(0.0, 1.0 - far / (REACH * REACH));
      blocked += fade * fade * max(0.0, dot(v, n) - 0.0025 * -p.z) / (sqrt(far) + 0.015);
    }
    gl_FragColor = vec4(vec3(clamp(1.0 - blocked * 5.4 / float(SPOTS), 0.0, 1.0)), 1.0);
  }`,e2=`${Nx}
  uniform sampler2D tShade; uniform vec2 along;
  void main() {
    float z = place(vUv).z; float sum = 0.0; float weight = 0.0;
    for (int i = -3; i <= 3; i++) { vec2 at = vUv + along * float(i) / size; float w = exp(-float(i * i) * 0.13) * max(0.0, 1.0 - abs(place(at).z - z) / (0.02 * -z + 0.03)) + 0.0001; sum += texture2D(tShade, at).x * w; weight += w; }
    gl_FragColor = vec4(vec3(sum / weight), 1.0);
  }`,t2=`
  uniform sampler2D tColor; uniform sampler2D tShade; uniform float strength; varying vec2 vUv;
  void main() { vec4 c = texture2D(tColor, vUv); float glow = smoothstep(0.7, 1.3, max(c.r, max(c.g, c.b))); gl_FragColor = vec4(c.rgb * mix(1.0, texture2D(tShade, vUv).x, strength * (1.0 - glow)), c.a); }`,Vu=class extends Qn{constructor(e){super(),this.camera=e,this.size=new be(1,1);let t=(s,r={})=>new _n({vertexShader:Jw,fragmentShader:s,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Ki,uniforms:{tDepth:{value:null},unproject:{value:new mt},size:{value:this.size},...r}});this.look=t(Qw,{zoom:{value:1}}),this.smooth=t(e2,{tShade:{value:null},along:{value:new be}}),this.apply=t(t2,{tColor:{value:null},tShade:{value:null},strength:{value:1}});let i=()=>new an(1,1,{depthBuffer:!1});this.a=i(),this.b=i(),this.quad=new Es}set strength(e){this.apply.uniforms.strength.value=e}setSize(...e){let[t,i]=e.map(s=>Math.max(1,Math.ceil(s/2)));this.size.set(t,i),this.a.setSize(t,i),this.b.setSize(t,i)}render(e,t,i){let{camera:s,quad:r,look:o,smooth:a,apply:l,a:c,b:h}=this,u=(d,p)=>{r.material=d,e.setRenderTarget(p),r.render(e)};for(let d of[o,a])d.uniforms.tDepth.value=i.depthTexture,d.uniforms.unproject.value.copy(s.projectionMatrixInverse);o.uniforms.zoom.value=this.size.y/(2*Math.tan(s.fov*Math.PI/360)),u(o,c),a.uniforms.tShade.value=c.texture,a.uniforms.along.value.set(1,0),u(a,h),a.uniforms.tShade.value=h.texture,a.uniforms.along.value.set(0,1),u(a,c),l.uniforms.tColor.value=i.texture,l.uniforms.tShade.value=c.texture,u(l,this.renderToScreen?null:t)}},pp={sun:100,lamp:200},ns={sun:{near:1,far:90,wide:44,high:48},lamp:{near:2,far:24,angle:.72}},{sun:Is,lamp:ts}=ns,ti=n=>n.toFixed(5),n2=`
  float lightFacing = 1.0; // above 0 when the surface faces the light being looked at
  // Graphics drivers often work out both sides of a short "if", so work is skipped here by giving loops nothing to do.
  float softShadow( sampler2DShadow map, vec3 c, bool sun ) {
    float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
    float d = sun ? ${ti(Is.near)} + c.z * ${ti(Is.far-Is.near)} : ${ti(ts.near*ts.far)} / ( ${ti(ts.far)} - c.z * ${ti(ts.far-ts.near)} );
    vec2 unit = sun ? vec2( ${ti(1/Is.wide)}, ${ti(1/Is.high)} ) : vec2( ${ti(1/(2*Math.tan(ts.angle)))} / d );
    #define DEPTH_AT( x ) ( sun ? ( ( x ) - ${ti(Is.near)} ) / ${ti(Is.far-Is.near)} : ${ti(ts.far)} * ( ( x ) - ${ti(ts.near)} ) / ( ( x ) * ${ti(ts.far-ts.near)} ) )
    #define BLUR( a ) ( sun ? 0.034 * ( a ) : 0.42 * ( a ) / max( d - ( a ), 1.0 ) )
    float found = 0.0; float away = 0.0;
    vec4 steps = sun ? vec4( 0.15, 0.7, 2.8, 10.0 ) : vec4( 0.12, 0.5, 1.8, 5.0 ); vec4 gaps = vec4( steps.x, steps.yzw - steps.xyz );
    int levels = lightFacing > 0.0 ? 4 : 0;
    for ( int j = 0; j < levels; j ++ ) {
      int k = 3 - j;
      float a = min( steps[ k ], d - ${ti(Is.near)} - ${ti(ts.near-Is.near)} * float( ! sun ) );
      vec2 spread = vogelDiskSample( 1, 2, phi + float( k ) * 1.7 ) * BLUR( a * 1.7 ) * unit; float z = DEPTH_AT( d - a );
      found = max( found, 1.0 - 0.5 * ( textureLod( map, vec3( c.xy + spread, z ), 0.0 ) + textureLod( map, vec3( c.xy - spread, z ), 0.0 ) ) );
      away += gaps[ k ] * found;
    }
    float wide = max( found > 0.0 ? BLUR( away / found * 1.25 ) : 0.0, 0.02 );
    float z = DEPTH_AT( d - wide * 1.4 ); float light = 0.0;
    for ( int i = 0; i < levels; i ++ ) light += textureLod( map, vec3( c.xy + vogelDiskSample( i + 8, 12, phi ) * wide * unit, z ), 0.0 );
    bool plain = ( light > 3.99 && found == 0.0 ) || ( light < 0.01 && found > 0.99 ) || levels == 0; // clearly lit, clearly dark, or facing away
    int more = plain ? 0 : 8;
    for ( int i = 0; i < more; i ++ ) light += textureLod( map, vec3( c.xy + vogelDiskSample( i, 12, phi ) * wide * unit, z ), 0.0 );
    return plain ? light * 0.25 : light / 12.0;
  }
`,Dx=!1;function Ox(){if(Dx)return;let n=dt.shadowmap_pars_fragment,e="float getShadow( sampler2DShadow",t="if ( frustumTest ) {";if(!n.includes(e)||!n.includes(t)||!n.includes("vogelDiskSample")){console.warn("Shadows keep one softness: three.js has changed how it draws them.");return}Dx=!0,dt.lights_fragment_begin=dt.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\()/g,`lightFacing = directLight.visible ? dot( geometryNormal, directLight.direction ) : 0.0;
		$1`),dt.shadowmap_pars_fragment=n.replace(e,`${n2}
${e}`).replace(t,`if ( frustumTest && shadowRadius > 50.0 ) { shadow = softShadow( shadowMap, shadowCoord.xyz, shadowRadius < 150.0 ); } else ${t}`)}var yt=-6.2,oo={tex:"wood",tone:12158546,tile:5,rough:.6},wr={tex:"wood",tone:7031347,tile:5,rough:.7},i2={tex:"plaster",tile:7,rough:.95,bump:.8,round:0},Ls={rough:.55},mp=[[5,791588,3359846,0,.12],[6.5,6969976,16751206,.5,.35],[8,15976864,16765088,3,.75],[10,11130606,16773336,5,1],[14.5,9685996,16774370,5,1],[16.5,14274478,16766874,4.2,.92],[18,15764044,16748362,2.4,.7],[19,9063010,16738874,.5,.35],[20.5,1055280,3359846,0,.12],[24,659488,3359846,0,.1]];function Ux(n){let e=new tt;n.add(e);let t={y0:-1.6,y1:6.2,z0:1.8,z1:10.2};X(e,36,.2,21,16777215,0,9.5,5,{tex:"plaster",tone:14999248,tile:8,rough:1,round:0});let i=new tt;n.add(i);function s({paint:R,floor:xe,lamps:ke,owned:Ke}){es(i),i.clear();let ae=(T,Y,fe,se,ye,Se)=>X(i,T,Y,fe,16777215,se,ye,Se,{...i2,tone:Dt[R].tone}),{tex:ht,tile:Fe,rough:je}=Dt[xe];X(i,36,.2,21,16777215,0,yt-.1,5,{tex:ht,tile:Fe,rough:je,bump:xe==="boards"?1.4:.5,round:0}),ae(36,16,.3,0,1.6,-5.15),ae(.3,16,21,17.15,1.6,5),Ke.includes("annex")?(ae(7,16,.3,-14.5,1.6,15.15),ae(24,16,.3,6,1.6,15.15),ae(5,5.4,.3,-8.5,6.9,15.15),X(i,18.7,.2,9.9,16777215,-6,yt-.1,20.2,{tex:ht,tile:Fe,rough:je,bump:xe==="boards"?1.4:.5,round:0}),ae(.3,16,9.8,-15.2,1.6,20.1),ae(.3,16,9.8,3.2,1.6,20.1),ae(18.7,16,.3,-6,1.6,24.95),X(i,18.7,.2,9.8,16777215,-6,9.5,20.1,{tex:"plaster",tone:14999248,tile:8,rough:1,round:0})):ae(36,16,.3,0,1.6,15.15),ae(.3,t.y0-yt+.2,21,-17.15,(t.y0+yt)/2,5),ae(.3,9.6-t.y1,21,-17.15,(9.6+t.y1)/2,5),ae(.3,t.y1-t.y0,t.z0+5.5,-17.15,(t.y0+t.y1)/2,(t.z0-5.5)/2),ae(.3,t.y1-t.y0,15.5-t.z1,-17.15,(t.y0+t.y1)/2,(t.z1+15.5)/2),r=[];let P=(T,Y,fe)=>{let se=new Oe(T,new Yt({color:16777215,emissive:Dt[ke].tone}));se.position.set(Y,fe,5),i.add(se),r.push(se)};for(let T of[-9.5,9.5])if(ke==="panels"){X(i,7,.22,2.2,2764852,T,8.5,5,{metal:.6,rough:.4}),P(new ln(6.7,.06,1.9),T,8.37);for(let Y of[-3,3])st(i,.02,1,2106923,T+Y,9,5,6).rotation.x=0}else if(st(i,.03,1.4,2106923,T,8.8,5,8).rotation.x=0,ke==="globes")st(i,.3,.3,12159546,T,8.15,5,20,{metal:.9,rough:.3}).rotation.x=0,P(new Wn(.75,28,18),T,7.4);else{let Y=new Oe(new Yr(1.3,.9,32,1,!0),hn(3103317,{rough:.4,metal:.3,side:vn}));Y.position.set(T,7.9,5),i.add(Y),P(new Wn(.3,18,12),T,7.6)}Hl(i),o=Dt[ke].bright;for(let T of a)T.color.set(Dt[ke].tone)}let r=[],o=1,a=[],l=(t.y0+t.y1)/2,c=(t.z0+t.z1)/2;for(let R of[t.y0,t.y1])X(e,.55,.32,t.z1-t.z0+.6,15854816,-17,R,c,Ls);for(let R of[t.z0,c,t.z1])X(e,R===c?.2:.5,t.y1-t.y0,R===c?.18:.32,15854816,-17,l,R,Ls);X(e,.18,.16,t.z1-t.z0,15854816,-17,l+1,c,Ls),X(e,1.1,.14,t.z1-t.z0+1,15854816,-16.5,t.y0-.1,c,Ls),st(e,.42,.7,11884604,-16.4,t.y0+.32,3.1,20,{rough:.9}).rotation.x=0;for(let R=0;R<16;R++){let xe=R*2.4;X(e,.12,1+R%4*.22,.03,R%3?5012803:7051855,-16.4+Math.cos(xe)*.32,t.y0+1.1,3.1+Math.sin(xe)*.32,{rough:.8}).rotation.set(Math.sin(xe)*.55,xe,-Math.cos(xe)*.55)}let h=(R,xe,ke,Ke,ae,ht,Fe)=>{let je=new Oe(new $n(R,xe),ke);return je.position.set(Ke,ae,ht),je.rotation.y=Fe,e.add(je),je},u=h(260,90,new en({toneMapped:!1}),-40,6,c,Math.PI/2),d=h(70,22,new en({map:mn("town"),transparent:!0,toneMapped:!1}),-36,4,c,Math.PI/2),p=h(70,22,new en({map:mn("townlights"),transparent:!0,opacity:0,toneMapped:!1}),-35.8,4,c,Math.PI/2),f=h(30,26,new en({map:mn("rain").clone(),transparent:!0,toneMapped:!1,depthWrite:!1}),-21,3,c,Math.PI/2);f.material.map.repeat.set(3,1.4),f.visible=!1;for(let[R,xe,ke,Ke]of[[36,.12,0,-4.94],[36,.12,0,14.94],[.12,21,16.94,5],[.12,21,-16.94,5]])X(e,R,.6,xe,15722971,ke,yt+.3,Ke,Ls);let y=[],m=(R,xe,ke,Ke,ae=0,ht=e)=>{let Fe=new Oe(new $n(R,xe),new en({map:mn("shadow"),transparent:!0,depthWrite:!1,opacity:.75}));Fe.rotation.set(-Math.PI/2,0,ae),Fe.position.set(ke,yt+.02,Ke),ht.add(Fe),y.push(Fe.material)};m(13,8,0,.2),m(9,6,-11,-.5,.45),m(9,5,11,-2.4,-.35);let g=(R,xe,ke,Ke,ae=0)=>{let ht=new tt;return ht.position.set(xe,ke,Ke),ht.rotation.y=ae,ht.userData.go=R,e.add(ht),ht},_=g("bench",0,0,0);X(_,9.6,.35,4.8,16777215,0,-2.53,.2,oo),X(_,7,.06,3.6,16777215,0,-2.33,.3,{tex:"rubber",tone:2841202,tile:2,rough:.9,round:.02});for(let R of[-4.3,4.3])for(let xe of[-1.7,2.1])X(_,.45,3.5,.45,16777215,R,-4.45,xe,wr);X(_,8.4,.25,.2,16777215,0,-5.2,-1.7,wr);for(let R of[-4.3,4.3])X(_,.2,.25,3.6,16777215,R,-5.2,.2,wr);st(_,.28,.6,14837820,-4.1,-2.05,-1.1,22,{rough:.3}).rotation.x=0,X(_,1.3,.12,.8,9148319,4,-2.28,1.7,{metal:.7,rough:.4});for(let R=0;R<9;R++)st(_,.05,.06,15265264,3.6+R%4*.25,-2.19,1.5+R%3*.2,8,{metal:.9,rough:.3}).rotation.x=.3*R;X(e,7,3.4,.14,16777215,0,5.2,-4.9,{tex:"wood",tone:11041100,tile:5});for(let R=-3.2;R<=3.2;R+=.4)for(let xe=3.8;xe<=6.7;xe+=.4){let ke=st(e,.035,.02,3811352,R,xe,-4.825,6);ke.castShadow=!1}[[-2.6,14837820],[-1.9,16762941],[-1.2,4168664],[-.5,5012803]].forEach(([R,xe])=>{X(e,.26,.95,.26,xe,R,5.7,-4.65,{rough:.4}),st(e,.05,1.2,13620954,R,4.7,-4.65,10,{metal:.9,rough:.3}).rotation.x=0});for(let R of[-1,1]){let xe=X(e,.16,1.7,.14,R<0?12724269:11018792,.55+R*.17,5.1,-4.68,{rough:.5});xe.rotation.z=R*.16}let w=new Oe(new Nn(.55,.09,10,30),hn(2106923,{rough:.6}));w.position.set(1.9,5,-4.65),w.castShadow=!0,e.add(w);let b=g("computer",-11,0,-.5,.45);X(b,6.4,.3,3.4,16777215,0,-2.9,0,oo);for(let R of[-2.9,2.9])X(b,.35,3.2,3,16777215,R,-4.6,0,wr);X(b,3.8,2.35,.2,1843493,0,-.9,-.6,{rough:.35});let v=new Oe(new $n(3.5,2.05),new Yt({color:0,emissive:16777215,emissiveMap:mn("screen"),emissiveIntensity:.9,roughness:.25}));v.position.set(0,-.9,-.485),b.add(v),X(b,.4,.9,.3,1843493,0,-2.3,-.7,{rough:.4}),X(b,1.5,.08,.9,1843493,0,-2.71,-.7,{rough:.4}),X(b,2.6,.1,.8,14209990,0,-2.7,.8,{rough:.6});for(let R=0;R<4;R++)for(let xe=0;xe<13;xe++)X(b,.15,.05,.13,16052714,-1.14+xe*.19,-2.63,.53+R*.18,{rough:.5,round:.015});X(b,.36,.14,.55,16052714,1.8,-2.68,.8,{rough:.4,round:.06});let M=new tt;M.position.set(-6.9,yt,-2.6),M.rotation.y=-.6,e.add(M),X(M,2,.35,2,3493980,0,2.6,0,{rough:.95,round:.15}),X(M,1.8,2,.3,3493980,0,4,-.95,{rough:.95,round:.13}),st(M,.12,2,9148319,0,1.5,0,14,{metal:.8,rough:.3}).rotation.x=0;for(let R=0;R<5;R++){let xe=X(M,1.2,.14,.2,2106923,Math.cos(R*1.257)*.6,.45,Math.sin(R*1.257)*.6);xe.rotation.y=-R*1.257}let x=g("shelf",11,0,-2.4,-.35);for(let R of[-5.6,-2.2,1.2])X(x,6.4,.25,2.6,16777215,0,R,0,oo);for(let R of[-3.2,3.2])for(let xe of[-1.15,1.15])X(x,.28,8.4,.28,16777215,R,-2,xe,wr);X(x,6.4,.2,.1,16777215,0,2,-1.2,wr);let S=g("door",16.95,yt,7.5),C=new Oe(new $n(4.6,10.4),new en({toneMapped:!1}));C.rotation.y=-Math.PI/2,C.position.set(-.01,5.2,0),S.add(C);for(let R of[-2.55,2.55])X(S,.3,10.9,.5,15722971,-.02,5.45,R,Ls);X(S,.3,.5,5.6,15722971,-.02,10.75,0,Ls);let E=new tt;E.name="keep",E.position.set(-.1,0,-2.3),S.add(E),X(E,.16,10.4,4.6,16777215,0,5.2,2.3,{tex:"wood",tone:9060140,tile:6,rough:.5});for(let R of[2.1,4.1])X(E,.22,1.5,3.4,16777215,0,R,2.3,{tex:"wood",tone:7943460,tile:6,rough:.5});let k=X(E,.22,3,3,10470604,0,7.8,2.3,{rough:.25,emissive:10470604,emissiveIntensity:.4});st(E,.18,.3,14263600,-.2,4.9,4.1,18,{metal:.9,rough:.25}).rotation.set(0,0,Math.PI/2);let O=g("counter",9,0,11.6);X(O,1.7,3.6,4.6,16777215,0,yt+1.8,0,{tex:"wood",tone:8016438,tile:5,rough:.65});for(let R of[-1.5,0,1.5])X(O,.08,2.6,1.2,16777215,.86,yt+1.9,R,{tex:"wood",tone:9265731,tile:4,rough:.6});X(O,2,.18,5,16777215,0,yt+3.7,0,oo),X(O,1.3,.05,2.4,16777215,0,yt+3.81,1.15,{tex:"rubber",tone:3095360,tile:2,rough:.9,round:.02}),X(O,.7,.3,.9,2764595,-.35,yt+3.92,-1.7,{rough:.4});{let R=X(O,.08,.75,1,1843493,-.15,yt+4.4,-1.7,{rough:.3});R.rotation.z=-.35}st(O,.2,.06,2303787,.4,yt+3.82,-.65,24).rotation.x=0;{let R=new Oe(new Wn(.19,24,12,0,7,0,1.6),hn(14266442,{metal:.9,rough:.25}));R.position.set(.4,yt+3.87,-.65),R.castShadow=!0,O.add(R)}st(O,.035,.06,14266442,.4,yt+4.09,-.65,10,{metal:.9,rough:.25}).rotation.x=0,m(4.4,7.4,9,11.6),X(e,3.4,.08,4.6,4604474,14.6,yt+.04,7.5,{rough:1});let I=(R,xe,ke=3.4,Ke=4.65)=>{let ae=new tt;ae.name="keep",ae.position.set(xe,3,14.94),e.add(ae),X(ae,ke+.24,Ke+.24,.1,2106923,0,0,0);let ht=new Oe(new $n(ke,Ke),new Yt({map:mn(R),roughness:.9}));return ht.position.z=-.07,ht.rotation.y=Math.PI,ht.receiveShadow=!0,ae.add(ht),ae},B=I("poster1",-6.5);I("poster2",-1.4);for(let R=0;R<12;R++)X(e,.28,2.6,.5,15657178,4+R*.36,yt+1.7,14.6,{rough:.4,round:.1});for(let[R,xe,ke,Ke]of[[-14.6,.9,13.2,1.8],[-14.4,2.45,13.3,1.3],[-12.4,.7,13.5,1.4]])X(e,Ke*1.1,Ke,Ke,16777215,R,yt+xe,ke,{tex:"card",tile:2,rough:.95,round:.03}),X(e,.3,Ke+.01,Ke+.01,14203274,R,yt+xe,ke,{round:.03});let W=new tt;W.position.set(6.2,5.9,-4.9),e.add(W),st(W,1.25,.24,2106923,0,0,0,48,{rough:.35});let L=new Oe(new qr(1.1,48),new Yt({map:mn("clock"),roughness:.6}));L.position.z=.125,W.add(L);let N=(R,xe,ke,Ke)=>{let ae=new tt;return ae.name="keep",ae.position.z=Ke,X(ae,xe,R,.02,ke,0,R/2-.1,0),W.add(ae),ae},F=N(.68,.09,2106923,.15),V=N(.98,.06,2106923,.18);st(W,.07,.05,14837820,0,0,.2,14);let q=(R,xe,ke,Ke,ae,ht=0,Fe=0,je=.06)=>{let P=new Oe(new $n(.8,.8),new Yt({map:mn("note"),roughness:.9,side:vn}));return P.position.set(ke,Ke,ae),P.rotation.set(ht,Fe,je),P.userData.go=`note:${R}`,P.receiveShadow=!0,xe.add(P),P},he=[q("toolwall",e,2.85,6.2,-4.8),q("window",e,-16.9,.5,11.2,0,Math.PI/2),q("poster",B,-2.05,-1.7,-.09,0,Math.PI,-.1),q("door",e,16.96,yt+6.5,4.1,0,-Math.PI/2)];q("monitor",b,1.62,.1,-.47),q("desk",b,3.1,-4.3,.6,0,Math.PI/2,-.08),q("bench",_,-4.2,-2.33,1.4,-Math.PI/2,0,.3),q("shelf",x,-2.3,.72,1.32);let j=g("bench2",-1.2,0,12.8,Math.PI);X(j,6.4,.3,3.2,16777215,0,-2.6,0,oo);for(let R of[-2.9,2.9])for(let xe of[-1.3,1.3])X(j,.35,3.45,.35,16777215,R,-4.47,xe,wr);X(j,5.6,.2,2.6,16777215,0,-5.1,0,wr),X(j,4.6,.05,2.5,16777215,0,-2.43,0,{tex:"rubber",tone:5917242,tile:2,rough:.9,round:.02}),m(8.6,5,0,0,0,j);let ue=g("window",-15.3,0,6);X(ue,3,2.9,9.4,16777215,0,yt+1.45,0,{tex:"wood",tone:3093559,tile:5,rough:.6}),X(ue,3.3,.16,9.7,16777215,0,yt+2.98,0,oo);for(let R of[-2.4,2.4])st(ue,1.45,.12,1843493,0,yt+3.1,R,40,{rough:.35,metal:.4}).rotation.x=0;m(5.4,11,.3,0,0,ue),j.visible=ue.visible=!1;let z=g("annex",0,0,0);for(let R of[-11.1,-5.9])X(z,.3,10.6,.5,15854816,R,yt+5.2,15.15,Ls);X(z,5.5,.35,.5,15854816,-8.5,4.3,15.15,Ls),X(z,17.4,2.9,3,16777215,-6,yt+1.45,23,{tex:"wood",tone:3093559,tile:5,rough:.6}),X(z,17.7,.16,3.3,16777215,-6,yt+2.98,23,oo);let oe=[-12.6,-8.2,-3.8,.6];for(let R of oe)st(z,1.45,.12,1843493,R,yt+3.1,23,40,{rough:.35,metal:.4}).rotation.x=0;for(let[R,xe,ke,Ke]of[[18.1,.12,-6,24.75],[.12,9.6,-15,20],[.12,9.6,3,20]])X(z,R,.6,xe,15722971,ke,yt+.3,Ke,Ls);X(z,9,.05,3.6,16777215,-6,yt+.03,18.8,{tex:"rubber",tone:8007477,tile:3,rough:1,round:.02}),m(19,6,-6,22.6,0,z);let ne=new Oe(new $n(9.6,1.9),new en({map:mn("sign"),transparent:!0,toneMapped:!1}));ne.position.set(-6,3.9,24.76),ne.rotation.y=Math.PI,z.add(ne);let le=new en({color:16777215});for(let R of[-11,-6,-1]){let xe=new Oe(new ln(3.4,.08,.5),le);xe.position.set(R,9.34,20.6),z.add(xe)}z.visible=!1;let de=[1,2,3,4].map(R=>{let xe=new tt;xe.position.set(7.4+R*1.85,5.7,-4.95),e.add(xe),xe.name="keep",X(xe,1.55,1.95,.09,R===4?13212206:2762017,0,0,0,{rough:.4,metal:R===4?.7:0});let ke=new Oe(new $n(1.35,1.75),new Yt({map:mn("award",R),roughness:.8}));return ke.position.z=.055,xe.add(ke),xe.visible=!1,xe});for(let R of[_,b,x,S,E,O,j,ue,z,...de,e])Hl(R);let ve=new Zi(16774886,8020552,.9);n.add(ve);let Ne=new Ai(16777215,4);Ne.castShadow=!0,Object.assign(Ne.shadow.camera,{left:-ns.sun.wide/2,right:ns.sun.wide/2,top:ns.sun.high/2,bottom:-ns.sun.high/2,near:ns.sun.near,far:ns.sun.far}),Ne.shadow.normalBias=.05,Ne.shadow.bias=-4e-4,n.add(Ne,Ne.target),Ne.target.position.set(-3,-1,9);let ge=new ul(16769716,1,40,ns.lamp.angle,.55,1.6);ge.position.set(2.2,8,8.5),ge.target.position.set(0,-.8,0),ge.castShadow=!0,ge.shadow.normalBias=.03,ge.shadow.bias=-5e-4,Object.assign(ge.shadow.camera,{near:ns.lamp.near,far:ns.lamp.far}),n.add(ge,ge.target);for(let R of[-9.5,9.5]){let xe=new bs(16769200,1,34,1.7);xe.position.set(R,6.4,5),n.add(xe),a.push(xe)}let Ge=new bs(7321318,5,11,1.6);Ge.position.set(-10,-.6,1.6),n.add(Ge);let Ve=.4,$e=9,wt=1,Bt=!0,gn=1,Et=!1,kn=new Ue,tn=new Ue;function ct(){let R=Math.max(1,mp.findIndex(([te])=>te>=$e)),[xe,ke,Ke,ae,ht]=mp[R-1],[Fe,je,P,T,Y]=mp[R],fe=Math.min(1,Math.max(0,($e-xe)/(Fe-xe))),se=(te,re)=>te+(re-te)*fe,ye=se(ht,Y)*(Et?.72:1);u.material.color.copy(kn.set(ke)).lerp(tn.set(je),fe),Et&&u.material.color.lerp(tn.set(7898252).multiplyScalar(ye),.85),u.material.color.multiplyScalar(gn),C.material.color.copy(u.material.color),f.material.color.setScalar((.25+ye*.75)*gn),d.material.color.setScalar((.25+ye*.75)*gn),p.material.opacity=Math.max(0,1-ye*2.2),Ne.color.copy(kn.set(Ke)).lerp(tn.set(P),fe),Ne.intensity=se(ae,T)*Ve*(Et?.06:1);let Se=($e-13.5)/6;Ne.position.copy(Ne.target.position).add(new D(-34,Math.max(6,25-Math.abs(Se)*17),-Se*16)),ve.intensity=(.12+ye*.75+wt*.3*o)*Ve,n.environmentIntensity=(.05+ye*.2+wt*.12)*Ve,ge.intensity=175*wt*Ve,k.material.emissiveIntensity=.45*ye*Ve,v.material.emissiveIntensity=Bt?.36:0,le.color.setHex(16774368).multiplyScalar(.12+1.15*wt),ne.material.color.setHex(16761963).multiplyScalar(Bt?1.7:.12);for(let te of a)te.intensity=48*wt*o*Ve;for(let te of r)te.material.emissiveIntensity=.05+1.5*wt;Ge.intensity=Bt?(7+9*(1-wt))*Ve:0}let At="";function Pn(R){let xe=[R.paint,R.floor,R.lamps,...R.owned].join();return xe===At?!1:(At=xe,s(R),j.visible=R.owned.includes("bench2"),ue.visible=R.owned.includes("window"),z.visible=R.owned.includes("annex"),B.position.x=z.visible?2.6:-6.5,ct(),!0)}return Pn({paint:"teal",floor:"boards",lamps:"shades",owned:[]}),{bench:_,desk:b,shelf:x,door:S,bench2:j,plinth:ue,annex:z,stands:oe,dress:Pn,looks:i,get targets(){return[b,_,x,S,O,...he,...[j,ue,z].filter(R=>R.visible)]},counter:O,monitor:v,setRank(R){de.forEach((xe,ke)=>{xe.visible=ke<R})},swing(R,xe){let Ke=(R?1.75:0)-E.rotation.y;return Math.abs(Ke)<.002?!1:(E.rotation.y+=Ke*(1-Math.exp(-xe*6)),!0)},setRain(R){Et=f.visible=R,ct()},fall(R){Et&&(f.material.map.offset.y+=R)},setClock(R,xe=R){$e=R,F.rotation.z=-(xe/12)*Math.PI*2,V.rotation.z=-xe*Math.PI*2,ct()},setOutside(R){gn=R,ct()},setLamps(R,xe=!0){wt=R,Bt=xe,ct()},setShadows(R,xe){Ne.shadow.radius=xe?pp.sun:1,ge.shadow.radius=xe?pp.lamp:1;for(let ke of y)ke.opacity=xe?.5:.75;for(let ke of[Ne,ge])ke.shadow.mapSize.set(R,R),ke.shadow.map?.dispose(),ke.shadow.map=null}}}var bn=(n,e,t)=>new D(n,e,t),Wu=(n,e,t)=>n+(e-n)*t,Xu=[{at:bn(-.185,0,-.3),long:[.275,.175,.13],thick:[.053,.046,.043,.034],turn:.09},{at:bn(-.063,.012,-.33),long:[.305,.2,.14],thick:[.055,.047,.044,.035],turn:.02},{at:bn(.06,.004,-.315),long:[.285,.185,.135],thick:[.052,.045,.042,.033],turn:-.05},{at:bn(.17,-.014,-.265),long:[.22,.135,.115],thick:[.046,.039,.036,.029],turn:-.14},{at:bn(-.15,-.045,.06),long:[.2,.18,.14],thick:[.074,.057,.052,.037],turn:.72}],qu=[{parent:-1,at:bn(0,0,0),turn:0}];for(let n of Xu)n.long.forEach((e,t)=>qu.push({parent:t?qu.length-1:0,at:t?bn(0,0,-n.long[t-1]):n.at,turn:t?0:n.turn}));function Bx(){let n=qu.map(()=>new Xo);return qu.forEach(({parent:e,at:t,turn:i},s)=>{n[s].position.copy(t),n[s].rotation.set(0,i,0,"YXZ"),e>=0&&n[e].add(n[s])}),n[0].updateMatrixWorld(!0),n}function s2(){let n=Bx(),e=[],t=[],i=(s,r,o,a,l)=>[s.x,s.y,s.z,r.x,r.y,r.z,o,a,l];Xu.forEach((s,r)=>{let o=[0,1,2].map(l=>n[1+r*3+l].getWorldPosition(bn())),a=n[3+r*3].localToWorld(bn(0,0,-s.long[2]+s.thick[3]));t.push([...o,a].slice(0,3).map((l,c)=>i(l,[...o,a][c+1],s.thick[c],s.thick[c+1],1+r*3+c))),r<4&&e.push(i(bn(s.at.x*.55,0,.24),bn(s.at.x,s.at.y-.012,s.at.z),.088,s.thick[0]+.014,0))}),e.push(i(bn(-.05,-.05,.22),bn(-.15,-.05,.05),.1,.09,0),i(bn(.1,-.05,.2),bn(.15,-.045,-.12),.085,.07,0));for(let s of[-1,1])e.push(i(bn(s*.052,.005,.24),bn(s*.055,.005,.5),.086,.09,0),i(bn(s*.055,.005,.5),bn(s*.085,.005,1.5),.09,.155,0));return{palm:e,chains:t}}var gp=(n,e,t)=>{let i=Math.max(t-Math.abs(n-e),0)/t;return Math.min(n,e)-i*i*t/4};function xp(n,e,t,i){let s=n[3]-n[0],r=n[4]-n[1],o=n[5]-n[2],a=e-n[0],l=t-n[1],c=i-n[2],h=Math.min(1,Math.max(0,(a*s+l*r+c*o)/(s*s+r*r+o*o)));return Math.hypot(a-s*h,l-r*h,c-o*h)-Wu(n[6],n[7],h)}function r2(n,e,t,i){let s=[0,1,2].map(h=>Math.ceil((t[h]-e[h])/i)+1),r=(h,u,d)=>h+s[0]*(u+s[1]*d),o=new Float32Array(s[0]*s[1]*s[2]);for(let h=0;h<s[2];h++)for(let u=0;u<s[1];u++)for(let d=0;d<s[0];d++)o[r(d,u,h)]=n(e[0]+d*i,e[1]+u*i,e[2]+h*i);let a=new Int32Array(o.length).fill(-1),l=[],c=[];for(let h=0;h<s[2]-1;h++)for(let u=0;u<s[1]-1;u++)for(let d=0;d<s[0]-1;d++){let p=0,f=0,y=0,m=0;for(let g=0;g<3;g++)for(let _=0;_<2;_++)for(let w=0;w<2;w++){let b=[0,0,0];b[(g+1)%3]=_,b[(g+2)%3]=w;let v=[...b];v[g]=1;let M=o[r(d+b[0],u+b[1],h+b[2])],x=o[r(d+v[0],u+v[1],h+v[2])];M<0!=x<0&&(b[g]=M/(M-x),p+=b[0],f+=b[1],y+=b[2],m++)}m&&(a[r(d,u,h)]=l.length,l.push([e[0]+(d+p/m)*i,e[1]+(u+f/m)*i,e[2]+(h+y/m)*i]))}for(let h=1;h<s[2]-1;h++)for(let u=1;u<s[1]-1;u++)for(let d=1;d<s[0]-1;d++){let p=o[r(d,u,h)]<0,f=(y,m,g,_,w)=>{p!==y<0&&(p?c.push(m,g,_,m,_,w):c.push(m,_,g,m,w,_))};f(o[r(d+1,u,h)],a[r(d,u-1,h-1)],a[r(d,u,h-1)],a[r(d,u,h)],a[r(d,u-1,h)]),f(o[r(d,u+1,h)],a[r(d-1,u,h-1)],a[r(d-1,u,h)],a[r(d,u,h)],a[r(d,u,h-1)]),f(o[r(d,u,h+1)],a[r(d-1,u-1,h)],a[r(d,u-1,h)],a[r(d,u,h)],a[r(d-1,u,h)])}return{points:l,faces:c}}function o2(n=.02){let{palm:e,chains:t}=s2(),i=(m,g,_)=>{let w=9;for(let b of e)w=gp(w,xp(b,m,g,_),.09);return w},s=(m,g,_,w)=>{let b=9;for(let v of m)b=gp(b,xp(v,g,_,w),.02);return b},r=(m,g,_)=>{let w=i(m,g,_),b=w;if(_<.35)for(let[v,M]of t.entries())b=Math.min(b,gp(w,s(M,m,g,_),v===4?.08:.045));return b},{points:o,faces:a}=r2(r,[-.64,-.24,-1.06],[.32,.2,1.42],n),l=o.length,c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*3),d=new Uint16Array(l*4),p=new Float32Array(l*4),f=.004;o.forEach(([m,g,_],w)=>{let b=bn(r(m+f,g,_)-r(m-f,g,_),r(m,g+f,_)-r(m,g-f,_),r(m,g,_+f)-r(m,g,_-f)).normalize();c.set([m,g,_],w*3),h.set([b.x,b.y,b.z],w*3);let v=Math.max(0,i(m,g,_)),M=0,x=9;t.forEach((W,L)=>{let N=s(W,m,g,_);N<x&&(x=N,M=L)});let S=[1/(v+.012)**3,...t[M].map(W=>1/(Math.max(0,xp(W,m,g,_))+.012)**3)];_>.2&&S.fill(0,1);let C=S.reduce((W,L)=>W+L,0);d.set([0,1+M*3,2+M*3,3+M*3],w*4),p.set(S.map(W=>W/C),w*4);let E=Math.min(1,Math.max(0,r(m+b.x*.045,g+b.y*.045,_+b.z*.045)/.045)),k=0;t[M].forEach((W,L)=>{let N=Math.exp(-(((m-W[0])**2+(_-W[2])**2)/.0016));k=Math.max(k,N*(g>0?.8:.25)*(L?1:.8))});let[,,,O,,I]=t[M][2];k=Math.max(k,Math.exp(-(((m-O)**2+(_-I)**2)/.004))*.9);let B=Wu(.42,1,E);u.set([B,B*Wu(1,.84,k),B*Wu(1,.8,k)],w*3)});let y=new Qt;return y.setAttribute("position",new pn(c,3)),y.setAttribute("normal",new pn(h,3)),y.setAttribute("color",new pn(u,3)),y.setAttribute("skinIndex",new pn(d,4)),y.setAttribute("skinWeight",new pn(p,4)),y.setIndex(a),y}var $u={relaxed:{fingers:[[.18,.32,.2],[.26,.38,.24],[.34,.44,.28],[.42,.5,.3]],thumb:[.12,.05,.25]},open:{fingers:[[-.06,.12,.08],[-.02,.12,.08],[.02,.14,.08],[.06,.18,.1]],thumb:[-.1,-.2,.05]},grab:{fingers:[[.62,.75,.4],[.68,.8,.42],[.74,.85,.45],[.8,.9,.5]],thumb:[.55,.3,.45]},grip:{fingers:[[.85,1.15,.55],[1.12,1.35,.75],[1.2,1.42,.8],[1.28,1.45,.85]],thumb:[.62,.5,.6]},pinch:{fingers:[[.6,.82,.35],[.66,.9,.42],[1.05,1.25,.7],[1.15,1.35,.8]],thumb:[.42,.42,.3]},hold:{fingers:[[.34,.5,.3],[.38,.55,.32],[.42,.58,.34],[.48,.6,.36]],thumb:[.2,-.12,.3]}},Fx=null;function zx(n,e,t){Fx??=o2();let i=Bx(),s=new Ja(Fx,n);s.frustumCulled=!1,s.add(i[0]),s.bind(new Qa(i)),Xu.forEach((c,h)=>{let u=new Oe(new Wn(1,14,10),e),d=c.thick[3];u.scale.set(d*.72,d*.24,d*1.05),u.position.set(0,d*.93,-c.long[2]+d*.95),u.rotation.x=-.16,i[3+h*3].add(u)});let r=new tt;r.add(s),t&&(r.scale.x=-1);let o=$u.relaxed.fingers.flat().concat($u.relaxed.thumb),a=[...o],l=()=>{for(let c=0;c<4;c++)for(let h=0;h<3;h++)i[1+c*3+h].rotation.x=-o[c*3+h];i[13].rotation.set(-o[12]*.7,Xu[4].turn-o[13],0,"YXZ"),i[14].rotation.set(-o[12]*.5,-o[14]*.45,0,"YXZ"),i[15].rotation.set(-o[14]*.5,-o[14]*.55,0,"YXZ")};return l(),{group:r,mesh:s,pose(c){a=$u[c].fingers.flat().concat($u[c].thumb)},update(c,h=0){let u=1-Math.exp(-c*13);for(let d=0;d<o.length;d++)o[d]+=(a[d]+h*(d%3?.03:.015)-o[d])*u;l()}}}var Gx=50,Hx=Math.tan(Gx*Math.PI/360),ao={x:1.12,y:-.98,z:-3.15},ua=(n,e,t)=>new D(n,e,t);function Vx({box:n,disc:e,drawItem:t,still:i,reflections:s}){let r=new di;r.environment=s,r.environmentIntensity=.1;let o=new nn(Gx,1,.1,20);r.add(new Zi(16774109,9075304,.6));let a=new Ai(16773332,.95);a.position.set(-2.5,5,2.5),r.add(a);let l=new Yt({vertexColors:!0,roughness:.62}),c=new Yt({roughness:.32}),h=new Yt({roughness:.95,side:vn});function u(L){let N=L?.62:.36,F=110,V=4.6,q=40,he=[],j=[];for(let z=0;z<=F;z++)for(let oe=0;oe<=q;oe++){let ne=z/F,le=N+ne*(V-N),de=le-N,ve=oe/q*Math.PI*2,Ne=Math.exp(-((de/(L?.13:.08))**2))*(L?.06:.022)+(z?0:-.03),ge=Math.sin(le*21+Math.sin(ve*2+le*3)*1.6)*.011*Math.min(1,de*5)+Math.sin(ve*3+le*8)*.008,Ge=.185+Math.min(1.3,le-.36)*.09+Ne+ge;if(he.push(Math.cos(ve)*Ge*1.22,Math.sin(ve)*Ge+.005,le),z<F&&oe<q){let Ve=z*(q+1)+oe;j.push(Ve,Ve+1,Ve+q+1,Ve+1,Ve+q+2,Ve+q+1)}}let ue=new Qt;return ue.setAttribute("position",new gt(he,3)),ue.setIndex(j),ue.computeVertexNormals(),ue}let d=[];function p(L){let N=zx(l,c,L<0),F=new tt;F.add(N.group);let V=new Oe(u(!0),h);return N.group.add(V),d.push(V),F.position.set(L*ao.x,-2.4,ao.z),F.rotation.set(.42,L*.24,L*.36),r.add(F),{arm:F,hand:N,side:L,turn:F.rotation.clone(),act:null}}let f=p(1),y=p(-1),m="";function g({skin:L,sleeve:N,short:F}){let V=`${L} ${N} ${F}`;if(V!==m){if(!m.endsWith(` ${F}`))for(let q of d)q.geometry.dispose(),q.geometry=u(F);m=V,l.color.set(L),c.color.set(L).lerp(new Ue(15978432),.5),h.color.set(N)}}g({skin:13208931,sleeve:12079919,short:!0});let _={driver(L){let N=e(L,.085,.52,16762941,-.02,-.175,-.33,8,{rough:.4});N.name="spins",e(L,.055,.1,2764595,-.02,-.175,-.62,14,{rough:.5});let F=e(L,.028,.75,14015970,-.02,-.175,-1,6,{metal:.8,rough:.3});return F.name="spins",["grip",-.02,-.175,-1.4]},can(L){let N=(F,V,q,he,j)=>e(L,F,V,q,he,-.185,-.34,24,j).rotation.set(0,0,Math.PI/2);return N(.125,.72,4168664,.02,{rough:.3,metal:.3}),N(.127,.16,16052714,.08,{rough:.5}),N(.09,.1,15328472,-.39),e(L,.018,.5,14837820,-.4,-.185,-.64,8),["grip",-.4,-.185,-.9,-1.15]},plug(L){n(L,.2,.13,.22,2304044,-.13,-.2,-.66,{rough:.45,round:.02}),n(L,.17,.1,.1,15328472,-.13,-.2,-.8,{rough:.4,round:.01});for(let N=0;N<4;N++)e(L,.017,1.1,[14201132,1777700,11740702,1777700][N],-.19+N*.04,-.2,-.02,8,{rough:.7});return["pinch",-.13,-.2,-.86]},paste(L){return e(L,.06,.5,16053488,-.13,-.19,-.6,18,{rough:.35}),e(L,.062,.14,4168664,-.13,-.19,-.55,18,{rough:.5}),e(L,.02,.18,9148319,-.13,-.19,-.92,10),["pinch",-.13,-.19,-1.02]},bottle(L){let N=(V,q,he,j)=>e(L,V,q,he,j,-.185,-.34,22,{rough:.35}).rotation.set(0,0,Math.PI/2);N(.125,.62,16054007,.04),N(.05,.14,14837820,-.33);let F=e(L,.028,.42,14837820,-.52,-.185,-.46,10);return F.rotation.set(0,0,Math.PI/2),F.rotateX(.7),["grip",-.66,-.185,-.6,-1.15]},item(L,N){let F=new tt;t(F,N);let V=new Dn().setFromObject(F),q=V.getSize(ua(0,0,0)),he=1/Math.max(q.x,q.y,q.z);F.scale.setScalar(he),F.position.copy(V.getCenter(ua(0,0,0)).multiplyScalar(-he));let j=new tt;return j.position.set(-.08,.1+q.y*he/2,-.62),j.rotation.set(-.35,.3,0),j.add(F),L.add(j),["hold",-.08,.1+q.y*he/2,-.62]}},w=0,b=new tt,v=ua(0,0,-.75),M=null,x="relaxed",S=1;f.arm.add(b);function C(L,N){let F=`${L}:${N||""}`;if(F===M)return;M=F,b.traverse(z=>{z.geometry?.userData.shared||z.geometry?.dispose(),z.material?.userData.shared||z.material?.dispose()}),b.removeFromParent(),b=new tt,f.arm.add(b);let[V,q,he,j,ue=0]=L==="none"?["relaxed",0,0,-.75]:_[L](b,N);x=V,v=ua(q,he,j),w=ue,S=0,f.hand.pose(x)}C("none");let E={x:0,y:0},k=ua(-.1,-.12,-.78),O={turn:{who:f,time:.14,push:0},push:{who:f,time:.42,push:.34},twist:{who:f,time:.42,push:.22,twist:.5},spray:{who:f,time:.4,push:.05,shake:.05},grab:{who:y,time:.62,push:.12,pull:.5},press:{who:y,time:.34,push:.2}},I=ua(0,0,0);function B(L,N="press"){let F=O[N],{who:V}=F;V.act?.kind===N&&N==="turn"?(V.act.at=L,V.act.t=0):V.act={...F,kind:N,at:L,t:0}}function W(L,N,F){let V=(L===f?v.clone():k.clone().setX(-k.x)).applyEuler(L.arm.rotation),q=-(ao.z+V.z);I.set(N.at.x*Hx*F*q-V.x,N.at.y*Hx*q-V.y,ao.z)}return{scene:r,camera:o,setTool:C,setLook:g,reach:B,follow(L){E=L},update(L,{walking:N,stride:F,turning:V,low:q}){let{aspect:he}=o,j=Math.min(q?1.32:ao.x,he*.95),ue=q?-1.34:ao.y,z=i?0:N,oe=performance.now()/1e3;S=Math.min(1,S+L*4.5);for(let ne of[f,y]){let{side:le,arm:de,hand:ve,turn:Ne}=ne,{act:ge}=ne,Ge=0,Ve=9;if(ge){ge.t+=L;let $e=ge.t/ge.time;Ve=20,W(ne,ge,he);let wt=Math.max(0,Math.sin(Math.min(1,$e)*Math.PI));I.z-=ge.push*wt,ge.pull&&(ve.pose($e<.38?"open":"grab"),$e>.5&&(I.z+=ge.pull*($e-.5)*2,I.y-=($e-.5)*.5)),ge.kind==="press"&&ve.pose("open"),ge.twist&&!i&&(Ge=Math.sin($e*Math.PI*3)*ge.twist*wt),ge.shake&&!i&&(I.x+=Math.sin(ge.t*60)*ge.shake,I.y+=Math.cos(ge.t*47)*ge.shake),$e>=1&&(ne.act=null,ve.pose(ne===f?x:"relaxed"))}else{let $e=Math.sin(F)*le,wt=i?0:Math.sin(oe*1.3+le)*.008;I.set(le*j+E.x*.12+Math.sin(F)*.04*z,ue+E.y*.08+Math.abs(Math.sin(F+(le<0?Math.PI/2:0)))*.07*z+wt,ao.z+$e*.16*z),le>0&&(I.y-=Math.sin(S*Math.PI)*.55)}V&&le>0&&!i&&(Ge=Math.sin(oe*13)*.22),de.position.lerp(I,1-Math.exp(-L*Ve)),de.rotation.z+=(Ne.z+Ge+(le>0?w:0)-de.rotation.z)*(1-Math.exp(-L*16)),ve.update(L,i?0:Math.sin(oe*.9+le*2))}if(V&&!i)for(let ne of b.children)ne.name==="spins"&&(ne.rotation.y+=L*14)}}}var Qs=(n,e)=>n[Math.floor(e*n.length)%n.length];function a2(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822519)+3266489917>>>0,((e^e>>>13)>>>0)/2**32)}var lo=[15780006,14724226,13208931,10841157,8211504,5583647],l2=[1840916,3022872,5913122,9198126,13081173,9408397,10238754],yp=[4157327,11884092,5208658,13673020,8018572,13223094,3095365,11026262,6131594],c2=[2831424,3951196,4866616,2369322,6972504],h2={"Mrs Okafor":[4,3022872,8011642,"scarf","plain",!0],"Big Dave":[0,10238754,11022127,"short","hood",!1,1.2],"Professor Lindqvist":[0,9408397,4872764,"bun","jacket",!0],Pixelpanda:[1,14184360,2895670,"long","hood",!1],"Mr Tan":[1,1840916,13223094,"thin","plain",!0],"Aunt Marisol":[2,3022872,13656124,"curly","plain",!1],Vesper:[0,1118227,1907234,"long","jacket",!1,.88],"Coach Bruno":[3,1840916,3111498,"beanie","short",!1,1.15],"R.":[0,14276560,5982778,"thin","jacket",!0,1]},Tr=[[16.9,7.5],[14,7.6],[12.3,9],[11.75,11]].map(([n,e])=>new D(n,yt,e)),u2=new D(9,-.94,12.75),d2=.5;function f2(n){let e=n==="R.",t=a2(n),i=h2[n],[s,r,o,a]=[i?lo[i[0]]:Qs(lo,t()),i?.[1]??Qs(l2,t()),i?.[2]??Qs(yp,t()),Qs(c2,t())],l=i?.[4]??Qs(["jacket","hood","short","plain"],t()),c=e?4141865:Qs([3093562,4930092,3885631,5722186],t()),h=l==="jacket"?c:o,u=new tt,d=(E,k,O,I,B,W,L,N={})=>{let F=new Oe(new sl(k,O,8,20),hn(I,{rough:.85,...N}));return F.position.set(B,W,L),F.castShadow=F.receiveShadow=!0,E.add(F),F},p=(E,k,O,I,B,W,L=1,N=1,F=1,V={})=>{let q=new Oe(new Wn(k,24,18),hn(O,{rough:.75,...V}));return q.position.set(I,B,W),q.scale.set(L,N,F),q.castShadow=!0,E.add(q),q},f=(E,k,O,I)=>{let B=new tt;return B.position.set(k,O,I),E.add(B),B},y=e?.95:.93+t()*.12,m=i?.[6]??.9+t()*.25;u.scale.setScalar(y);let g=[-1,1].map(E=>{let k=f(u,E*.42*m,4.1,0);d(k,.4,1.3,a,0,-.95,0);let O=f(k,0,-1.95,0);return d(O,.33,1.3,a,0,-.85,0),X(O,.62,.42,1.15,t()<.5?2762018:14999766,0,-1.93,.2,{rough:.7,round:.18}),{hip:k,knee:O}}),_=f(u,0,4.1,0);if(d(_,.86,1.35,o,0,1.4,0).scale.set(m,1,.68),d(_,.8,.2,a,0,.2,0).scale.set(m*.98,.7,.7),l==="jacket"){let E=new Oe(new vs(.9,.96,2.35,30,1,!0,.34,Math.PI*2-.68),hn(c,{rough:.95,side:vn}));E.scale.set(m*1.03,1,.75),E.position.y=1.3,E.castShadow=!0,_.add(E),d(_,.5,.9,c,0,2.42,-.12).rotation.z=Math.PI/2}else l==="hood"&&(d(_,.45,.35,o,0,2.45,-.38).rotation.z=Math.PI/2);let w=[-1,1].map(E=>{let k=f(_,E*.98*m,2.35,0);d(k,.27,.95,h,0,-.55,0);let O=f(k,0,-1.25,0);return d(O,.21,.85,l==="short"?s:h,0,-.5,0),p(O,.25,s,0,-1.2,.03,.85,1.15,.7),{shoulder:k,elbow:O}}),b=f(_,0,2.95,0);st(b,.27,.6,s,0,0,.02,18,{rough:.75}).rotation.x=0;let v=f(b,0,.95,.06);p(v,.72,s,0,0,0,.94,1.12,.98),p(v,.42,s,0,-.45,.2,1.05,.8,1);for(let E of[-1,1])p(v,.16,s,E*.68,-.05,0,.5,1.1,.9),p(v,.115,16184300,E*.25,.06,.63,1,.9,.5,{rough:.3}),p(v,.07,2103055,E*.245,.055,.69,1,1,.5,{rough:.15});p(v,.13,s,0,-.14,.74,.85,1.1,1);let M=[-1,1].map(E=>X(v,.26,.055,.07,r,E*.26,.27,.665,{round:.02})),x=new Oe(new Nn(.17,.028,6,16,Math.PI*.8),hn(8139820,{rough:.6}));x.position.set(0,-.36,.67),x.rotation.z=Math.PI*1.1,v.add(x);let S=(E,k=1.75,O=.78)=>{let I=new Oe(new Wn(O,26,16,0,Math.PI*2,0,k),hn(r,{rough:.95,side:vn}));I.scale.set(.97,1.12,1.02),I.rotation.x=E,I.castShadow=!0,v.add(I)},C=i?.[3]??Qs(["short","bun","long","curly","beanie","short","scarf"],t());if(C==="short"&&(S(-.82),p(v,.4,r,.12,.74,.2,1.3,.5,.95)),C==="bun"&&(S(-.8),p(v,.34,r,0,.82,-.42)),C==="long"&&(S(-.82),d(v,.6,.95,r,0,-.45,-.32,{rough:.95}).scale.set(1.18,1,.62)),C==="curly")for(let E=0;E<26;E++){let k=E*2.4,O=.95-E/26*1.15,I=Math.sqrt(Math.max(.05,1-(O/1.02)**2))*.74,B=Math.sin(k)*I-.12;(B<.42||O>.5)&&p(v,.27,r,Math.cos(k)*I,O,B)}if(C==="beanie"){let E=Qs(yp,t()),k=new Oe(new Wn(.82,26,14,0,7,0,1.5),hn(E,{rough:1,side:vn}));k.scale.y=1.15,k.rotation.x=-.5,k.position.y=.05,v.add(k)}if(C==="scarf"){let E=Qs(yp,t()),k=new Oe(new Wn(.83,28,20,0,Math.PI*2,0,2.2),hn(E,{rough:.95,side:vn}));k.scale.set(1,1.12,1.02),k.rotation.x=-1.12,v.add(k),d(v,.52,.2,E,0,-.95,-.08,{rough:.95}).scale.set(1.15,1,.9)}if(C==="thin"){S(-1.12,1.6);for(let E of[-1,1])p(v,.2,r,E*.62,-.1,-.12,.5,1.4,1.2);p(v,.3,r,0,-.27,.62,1.05,.3,.5)}if(i?i[5]:t()<.3){for(let E of[-1,1]){let k=new Oe(new Nn(.19,.022,8,24),hn(2303786,{rough:.3,metal:.4}));k.position.set(E*.25,.05,.75),v.add(k),X(v,.02,.03,.7,2303786,E*.52,.09,.42).rotation.y=E*.28}X(v,.14,.025,.02,2303786,0,.07,.77)}return{g:u,legs:g,arms:w,body:_,head:v,mouth:x,brows:M}}function $x(n,{still:e,onDoor:t,onMove:i}){let s=new tt;s.userData.go="counter",n.add(s);let r=null,o=[],a=null,l=v=>{v.removeFromParent(),v.traverse(M=>{M.geometry?.userData.shared||M.geometry?.dispose(),M.material?.userData.shared||M.material?.dispose()})},c=v=>{let M=Cs("shelf",v);return M.scale.setScalar(d2),M},h=v=>{a=c(v),a.position.copy(u2),a.rotation.y=-Math.PI/2,s.add(a),i()},u=()=>{a&&(l(a),a=null,i())},d=(v,M)=>{v.load=c(M),v.load.position.set(0,1.35,1.35),v.body.add(v.load)};function p(v,M=!1){if(M){for(let x of[r,...o])x&&l(x.g);o.length=0,r=null,u()}r?.key!==v?.key&&(r&&(r.takes&&a&&(u(),r.load||d(r,r.box)),r.wait=r.takes||r.mood?.9:.2,o.push(r),r=null,u()),v&&(r=Object.assign(f2(v.name),{key:v.key,box:v.box,far:0,wait:o.length?2.4:.35,bringing:v.bringing,takes:!v.bringing,mood:"",t:0,talk:0,phase:0,in:!0}),r.g.visible=!1,s.add(r.g),v.bringing?d(r,v.box):h(v.box)))}let f=Tr.slice(1).map((v,M)=>v.distanceTo(Tr[M])),y=f.reduce((v,M)=>v+M,0);function m(v,M,x=!1){let S=Math.max(0,Math.min(v.far,y)),C=0;for(;C<f.length-1&&S>f[C];)S-=f[C],C++;if(x)return Tr[C].clone().lerp(Tr[C+1],S/f[C]);v.g.position.lerpVectors(Tr[C],Tr[C+1],S/f[C]);let E=Tr[C+1].clone().sub(Tr[C]).multiplyScalar(M?-1:1);return Math.atan2(E.x,E.z)}let g=(v,M,x)=>{let S=(M-v)%(Math.PI*2);return S>Math.PI&&(S-=Math.PI*2),S<-Math.PI&&(S+=Math.PI*2),v+S*x};function _(v,M,x,S){v.t+=M,v.phase+=M*6.2*x;let C=Math.sin(v.phase)*.55*x,E=1-Math.exp(-M*8);v.legs.forEach(({hip:I,knee:B},W)=>{let L=W?-C:C;I.rotation.x=-L,B.rotation.x=Math.max(0,Math.sin(v.phase+(W?0:Math.PI)+.9))*.75*x}),v.g.position.y=yt+Math.abs(Math.cos(v.phase))*.09*x;let k=v.mood==="happy"&&v.t<2.4;v.arms.forEach(({shoulder:I,elbow:B},W)=>{let L=W?1:-1,N=v.load?[-.85,-.75,L*-.1]:k?[-2.5+Math.sin(v.t*14)*.2,-.5,L*.35]:v.talk>0&&W?[-.6-Math.sin(v.t*3.1)*.25,-.9-Math.sin(v.t*4.3)*.25,.1]:v.mood==="cross"?[-.75,-1.75,L*-.75]:[(W?C:-C)*.8,-.12-.2*x,L*.07];I.rotation.x+=(N[0]-I.rotation.x)*E,B.rotation.x+=(N[1]-B.rotation.x)*E,I.rotation.z+=(N[2]-I.rotation.z)*E}),v.body.scale.y=1+(e?0:Math.sin(v.t*1.7)*.006),k&&!e&&(v.g.position.y+=Math.abs(Math.sin(v.t*7))*.28);let O=S&&!x?Math.max(-1,Math.min(1,g(0,Math.atan2(S.x-v.g.position.x,S.z-v.g.position.z)-v.g.rotation.y,1))):0;v.head.rotation.y+=(O+(v.mood==="cross"&&v.t<1.6?Math.sin(v.t*9)*.3:0)-v.head.rotation.y)*E,v.head.rotation.x=v.talk>0&&!e?Math.sin(v.t*5)*.05:0,v.mouth.scale.y=v.talk>0&&!e?.6+Math.abs(Math.sin(v.t*11))*1.3:v.mood?1.25:.55,v.mouth.rotation.z=v.mood==="cross"?Math.PI*.1:Math.PI*1.1,v.mouth.position.y=v.mood==="cross"?-.5:-.36,v.brows.forEach((I,B)=>{I.rotation.z=(B?1:-1)*(v.mood==="cross"?.4:v.mood==="happy"?-.15:0)}),v.talk=Math.max(0,v.talk-M)}let w=3.6;function b(v,M){let x=!1;for(let S of[...o,...r?[r]:[]]){let C=S!==r;if(S.wait>0){if(S.wait-=v,!C)continue;_(S,v,0,M);continue}let k=Math.abs((C?0:y)-S.far)>.01;if(S.g.visible=!0,k){let O=m({...S,far:S.far+(C?-1.2:1.2)},C,!0),I=Math.hypot(M.x-O.x,M.z-O.z)<2.4;S.held=I?(S.held||0)+v:0;let B=I&&S.held<5;B||(S.far=C?Math.max(0,S.far-w*v):Math.min(y,S.far+w*v)),S.g.rotation.y=g(S.g.rotation.y,m(S,C),Math.min(1,v*9)),_(S,v,B?0:1,null),i(),S.far<3.4&&(x=!0),C&&S.far===0&&(o.splice(o.indexOf(S),1),l(S.g))}else S.g.rotation.y=g(S.g.rotation.y,-Math.PI/2,Math.min(1,v*7)),S.in&&(S.in=!1,S.load&&(l(S.load),S.load=null,h(S.box))),_(S,v,0,M),(S.mood||S.talk)&&i()}t(x)}return{group:s,set:p,update:b,ready:()=>!!r&&!r.in,face:()=>r?new D(r.g.position.x,yt+8.05,r.g.position.z):null,talk(v){r&&(r.talk=v)},react(v){r&&(r.mood=v,r.t=0)},takesPc(v){r&&(r.takes=v)}}}function Wx(n,e){let t=new di;t.environment=e,t.environmentIntensity=.3,t.add(new Zi(16777215,12104874,.6));let i=new Ai(16774372,1.25);i.position.set(-3,5,6),t.add(i);let s=new Ai(14216447,.7);s.position.set(5,2,-2),t.add(s);let r=new nn(26,1,.1,200),o=Vl(t,{still:!0}),a=new Map;function l(p,f,y,m,g=0){let _=n.domElement,w=n.getPixelRatio(),b=Math.min(2,_.width/y,_.height/m),v=Math.floor(y*b),M=Math.floor(m*b),x=new Rt;n.getViewport(x);let S=new Ue;n.getClearColor(S);let C=n.getClearAlpha();n.setRenderTarget(null),n.setViewport(0,0,v/w,M/w),n.setScissor(0,0,v/w,M/w),n.setScissorTest(!0),n.setClearColor(g,1),n.clear(),n.render(p,f);let E=document.createElement("canvas");E.width=y,E.height=m;let k=E.getContext("2d");return k.imageSmoothingQuality="high",k.drawImage(_,0,_.height-M,v,M,0,0,y,m),n.setScissorTest(!1),n.setViewport(x),n.setClearColor(S,C),E.toDataURL("image/jpeg",.86)}function c(p,f,y){t.updateMatrixWorld(!0);let m=new Dn().setFromObject(p),g=m.getCenter(new D),_=m.getSize(new D);r.aspect=f/y,r.updateProjectionMatrix();let w=Math.tan(r.fov*Math.PI/360),b=Math.max((_.y*.6+_.z*.25)/w,(_.x*.58+_.z*.28)/w/r.aspect)+_.z*.5;r.position.copy(g).add(new D(-.42,.34,1).normalize().multiplyScalar(b*1.08)),r.lookAt(g)}let h=11122365;function u(p,f=220,y=165){if(!a.has(p)){let m=new tt;Gu(m,p),t.add(m),m.traverse(g=>{g.name==="lamp"&&(g.material=new en({color:5885951}))}),c(m,f,y),a.set(p,l(t,r,f,y,h)),t.remove(m),es(m)}return a.get(p)}function d(p,f,y=260,m=220){return a.has(p)||(o.set({...f,on:!1}),c(o.group,y,m),a.set(p,l(t,r,y,m,13616306)),o.set(null)),a.get(p)}return{photo:u,photoPc:d,snap:l}}var is=matchMedia("(prefers-reduced-motion: reduce)").matches;function Xx(n,{onAct:e,onMiss:t,onHover:i,onGo:s,onLook:r,onPause:o,onFrame:a,onSound:l}){Ox();let c=new sa({canvas:n,antialias:!0,powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1,c.toneMapping=to,c.toneMappingExposure=1.95,c.autoClear=!1;let h=new di,u=new nn(62,1,.1,160),d=new Tu(u,n);Object.assign(d,{enablePan:!1,minDistance:4.5,maxDistance:13.5,minAzimuthAngle:-1.1,maxAzimuthAngle:1.1,minPolarAngle:.7,maxPolarAngle:1.9,enableDamping:!0});let p=new ia(c).fromScene(new Eu).texture;h.environment=p;let f=Ux(h),y=2,m=new tt;f.shelf.add(m);let g=new tt;f.annex.add(g);let _=new tt;h.add(_);let w=new tt;f.bench2.add(w);let b=[...[-2.4,2.4].map(Z=>[f.plinth,0,Z,Math.PI/2-Math.sign(Z)*.3]),...f.stands.map(Z=>[f.annex,Z,23,Math.PI-(Z+6)*.045])].map(([Z,_e,Xe,pt],Be)=>{let It=Vl(Z,{still:is});return It.group.position.set(_e,yt+5.36,Xe),It.group.rotation.y=pt,It.group.scale.setScalar(.78),It.group.userData.go=`show:${Be}`,{v:It,pc:null}}),v=Vl(h,{still:is,lit:!0}),M=v.group;M.userData.go="bench",M.position.y=.52;let x=[];function S(...Z){v.set(...Z),y=2}function C(Z,_e){let Xe=v.part(Z);!Xe||is||(_e&&(M.remove(Xe),Xe.position.add(M.position),h.add(Xe),Xe.traverse(pt=>{pt.material?.userData.shared||pt.material?.emissive?.set(0)})),x.push({g:Xe,out:_e,from:Xe.position.clone(),t:0}))}function E(Z){let _e=new tt;return Z?_e.add(Cs("shelf",Z)):X(_e,4.4,4.6,2.6,16777215,0,-.45,0,{tex:"card",tile:2,rough:.95,round:.05}),_e}let k=!1,O=!1,I=null,B=$x(h,{still:is,onDoor(Z){k=Z},onMove(){y=Math.max(y,1)}});function W({pcs:Z,boxes:_e,spare:Xe=null,shown:pt=[],keepsake:Be=null,dark:It=!1}){if(y=2,es(w),w.clear(),w.userData.go=Xe?`job:${Xe.id}`:void 0,Xe&&(w.add(E(Xe.box)),w.scale.setScalar(.72),w.position.y=-.66),b.forEach((Lt,Zt)=>{let dn=pt[Zt]||null;(Lt.pc!==dn||Lt.dark!==It)&&(Lt.pc=dn,Lt.dark=It,Lt.v.set(dn&&{...dn,on:!It}))}),es(m),m.clear(),ne=_e>0,Z.forEach(({id:Lt,box:Zt},dn)=>{let ss=E(Zt);ss.userData.go=`job:${Lt}`,ss.scale.setScalar(.5),ss.position.set(dn%2?1.6:-1.6,[-.64,-4.04,2.76][Math.floor(dn/2)],0),m.add(ss)}),es(g),g.clear(),Be){let Lt=f.annex.visible,Zt=E(Be);Zt.scale.setScalar(.5),(Lt?g:m).add(Zt),Lt?(Zt.position.set(1.4,yt+4.42,17.3),Zt.rotation.y=-2.2,X(g,1.9,3,1.9,16777215,1.4,yt+1.5,17.3,{tex:"wood",tone:12158546,tile:5,rough:.6})):Zt.position.set(0,2.76,0)}es(_),_.clear();for(let Lt=0;Lt<Math.min(_e,6);Lt++){let Zt=5.9+Lt%2*1.5,dn=yt+.6+Math.floor(Lt/2)*1.15;X(_,1.4,1.1,1.3,16777215,Zt,dn,4,{tex:"card",tile:1.6,rough:.95,round:.03}),X(_,.25,1.12,1.32,14203274,Zt,dn,4,{round:.03})}}let L=yt+8.3,N=9,F={x:0,z:11,yaw:0,pitch:-.16},V={bench:{x:0,z:7.4,yaw:0,pitch:-.26},desk:{x:-8.4,z:4.9,yaw:.45,pitch:-.22}},q=[[-4.8,4.8,-2.2,2.6],[-14.6,-7.6,-3.6,2.4],[7.6,14.6,-5,.2],[8,10,9.1,14.1]],he=[5.2,8.2,3.3,4.7],j=[-4.4,2,11.2,14.6],ue=[-17,-13.6,1.1,10.9],z=1.1,oe=11,ne=!1,le=new Set,de={x:0,y:0},ve=0,Ne=0,ge=(Z,_e)=>Z>-15.8&&Z<15.6&&_e>-3.6&&_e<13.6||f.annex.visible&&(Z>-10.1&&Z<-6.9&&_e>13&&_e<17.5||Z>-13.9&&Z<1.9&&_e>16.5&&_e<20.4&&!(Z>-.7&&_e<19.4)),Ge=(Z,_e)=>!ge(Z,_e)||[...q,...ne?[he]:[],...f.bench2.visible?[j]:[],...f.plinth.visible?[ue]:[]].some(([Xe,pt,Be,It])=>Z>Xe-z&&Z<pt+z&&_e>Be-z&&_e<It+z),Ve=()=>new D(-Math.sin(F.yaw)*Math.cos(F.pitch),Math.sin(F.pitch),-Math.cos(F.yaw)*Math.cos(F.pitch)),$e=()=>new D(F.x,L+(is?0:Math.abs(Math.sin(ve))*.14*Ne),F.z);function wt(Z,_e){F.yaw-=Z,F.pitch=Math.max(-1.2,Math.min(1.1,F.pitch-_e))}function Bt(Z){let _e=(...Kl)=>Kl.some(Cr=>le.has(Cr))?1:0;wt((_e("ArrowRight")-_e("ArrowLeft"))*Z*2,0);let Xe=_e("KeyW","ArrowUp")-_e("KeyS","ArrowDown")-de.y,pt=_e("KeyD")-_e("KeyA")+de.x,Be=Math.hypot(Xe,pt);Be>1&&(Xe/=Be,pt/=Be);let It=(-Math.sin(F.yaw)*Xe+Math.cos(F.yaw)*pt)*N*Z,Lt=(-Math.cos(F.yaw)*Xe-Math.sin(F.yaw)*pt)*N*Z,{x:Zt,z:dn}=F,ss=Ge(Zt,dn);(ss||!Ge(Zt+It,dn))&&(F.x+=It),(ss||!Ge(F.x,dn+Lt))&&(F.z+=Lt);let fo=Math.hypot(F.x-Zt,F.z-dn)/(N*Z||1);Ne+=(Math.min(fo,1)-Ne)*Math.min(Z*10,1);let Zl=Math.floor(ve/Math.PI);ve+=Z*9*Ne,Math.floor(ve/Math.PI)!==Zl&&l("step")}let gn={bench:[[1.9,1.9,11.2],[0,.42,0]],desk:[[-8.6,.2,5],[-11,-.9,-.8]],door:[[13.4,2.1,9.6],[-5,-.6,.6]],title:[[7.8,2,11.2],[-2.2,.7,0]]},Et={w:3.5,h:2.05},kn=Math.tan(42*Math.PI/360),tn=()=>Math.max(Et.h/.8,Et.w/.94/u.aspect)/(2*kn),ct="room",At=null;function Pn(Z,_e){if(ct===Z&&!_e)return;ct=Z;let Xe,pt;Z==="room"?(ve=0,Ne=0,Xe=$e(),pt=Xe.clone().add(Ve().multiplyScalar(8))):(Object.assign(F,V[Z]||{x:10.4,z:6.4,yaw:1.05,pitch:-.12}),[Xe,pt]=gn[Z].map(Be=>new D(...Be)),Xe.sub(pt).multiplyScalar(Math.min(Math.max(1,1.05/u.aspect),1.8)).add(pt),Z==="desk"&&(f.monitor.getWorldPosition(pt),Xe.copy(f.monitor.getWorldDirection(new D)).multiplyScalar(tn()).add(pt))),le.clear(),d.enabled=!1,r(null),P=null,At={p0:u.position.clone(),t0:d.target.clone(),f0:u.fov,p:Xe,t:pt,f:Z==="room"?u.aspect<.8?76:62:Z==="door"||Z==="title"?55:42,k:_e||is?1:0}}function R(){let{clientWidth:Z,clientHeight:_e}=n.parentElement;c.setSize(Z,_e,!1),we.setPixelRatio(c.getPixelRatio()),we.setSize(Z,_e),u.aspect=Z/_e,ce.camera.aspect=Z/_e,ce.camera.updateProjectionMatrix(),Pn(ct,!0)}new ResizeObserver(R).observe(n.parentElement);let xe=new fl;function ke(Z,_e){let Xe=n.getBoundingClientRect();return{x:(Z-Xe.left)/Xe.width*2-1,y:1-(_e-Xe.top)/Xe.height*2}}let Ke=Z=>xe.setFromCamera(new be(...Object.values(ke(Z.clientX,Z.clientY))),u),ae=(Z,_e)=>{for(;Z&&Z.userData[_e]===void 0;)Z=Z.parent;return Z?.userData[_e]};function ht(Z){return Ke(Z),v.pick(xe)}function Fe(Z){return Ke(Z),ae(xe.intersectObject(M,!0).find(_e=>_e.object.visible)?.object,"slot")}function je(Z,_e=oe){xe.setFromCamera(new be(Z.x,Z.y),u);let Xe=xe.intersectObjects([...f.targets,f.looks,B.group,M],!0).find(pt=>pt.object.visible);return Xe&&Xe.distance<_e?ae(Xe.object,"go"):null}let P=null;function T(){ct==="room"&&!At&&P&&(ce.reach({x:0,y:-.1},"press"),s(P))}let Y=()=>document.pointerLockElement===n;function fe(Z){Promise.resolve(n.requestPointerLock?.()).catch(Z||(()=>{}))}let se=!1;function ye(){Y()&&(se=!0,document.exitPointerLock())}document.addEventListener("pointerlockchange",()=>{if(Y()){te()&&ye();return}!se&&!te()&&o(),se=!1});let Se=1,te=()=>ct!=="room"||document.querySelector("dialog[open]");addEventListener("keydown",Z=>{te()||Z.ctrlKey||Z.metaKey||Z.altKey||!/^(Key[WASD]|Arrow\w+)$/.test(Z.code)||(Z.preventDefault(),le.add(Z.code))}),addEventListener("keyup",Z=>le.delete(Z.code)),addEventListener("blur",()=>le.clear());let re=["screw","fill"],pe=null,Ce=null;function U(Z,_e,Xe){pe={target:Z,x:_e,y:Xe,k:0}}function ie(){pe=null,i(null)}n.addEventListener("pointerdown",Z=>{if(Ce={x:Z.clientX,y:Z.clientY,lastX:Z.clientX,lastY:Z.clientY},ct==="room"&&!Y()&&n.setPointerCapture(Z.pointerId),ct!=="bench")return;let _e=ht(Z);re.includes(_e?.kind)&&(d.enabled=!1,Ce=null,U(_e,Z.clientX,Z.clientY))}),addEventListener("pointerup",Z=>{if(pe&&ie(),At||(d.enabled=ct==="bench"),!Ce||Z.target!==n){Ce=null;return}let _e=Math.hypot(Z.clientX-Ce.x,Z.clientY-Ce.y);if(Ce=null,_e>7)return;if(ct==="room"){if(Z.pointerType==="touch"){let pt=ke(Z.clientX,Z.clientY),Be=je(pt)||je(pt,1/0)&&"far";Be&&s(Be)}else Y()?T():fe(T);return}if(ct!=="bench")return;let Xe=ht(Z);if(Xe&&!re.includes(Xe.kind))e(Xe);else if(!Xe){let pt=Fe(Z);pt&&t(pt)}}),addEventListener("pointercancel",()=>{Ce=null,pe&&ie(),At||(d.enabled=ct==="bench")}),n.addEventListener("pointermove",Z=>{if(ct==="room"){Y()?wt(Z.movementX*.0024*Se,Z.movementY*.0024*Se):Ce&&(wt((Ce.lastX-Z.clientX)*.005,(Ce.lastY-Z.clientY)*.005),Ce.lastX=Z.clientX,Ce.lastY=Z.clientY),n.style.cursor="";return}if(ct!=="bench"||(ce.follow(ke(Z.clientX,Z.clientY)),pe||Z.buttons||Z.pointerType==="touch"))return;let _e=ht(Z),Xe=_e?null:Fe(Z);n.style.cursor=_e?"pointer":"grab",i(_e||Xe?{target:_e,slot:Xe,x:Z.clientX,y:Z.clientY}:null)}),n.addEventListener("pointerleave",()=>{pe||i(null)});let ce=Vx({box:X,disc:st,still:is,drawItem:Gu,reflections:p}),Me=!1,we=new Cu(c,new an(1,1,{type:Tn,samples:4,depthTexture:new ji(1,1)})),Te=new Ul(ce.scene,ce.camera);Te.clear=!1,Te.clearDepth=!0;let nt=new ca(new be(256,256),.4,.5,1.05),me=new Vu(u);for(let Z of[new Ul(h,u),me,Te,nt,new Pu])we.addPass(Z);let ut=0,We=.6,Re=performance.now();c.setAnimationLoop(Z=>{let _e=Math.min((Z-Re)/1e3,.1);if(Re=Z,a(_e),pe){pe.k+=_e/We,pe.click=(pe.click||0)+_e,pe.click>.055&&pe.target.kind==="screw"&&(pe.click=0,l("ratchet")),i({target:pe.target,x:pe.x,y:pe.y,progress:Math.min(pe.k,1)});let Be=v.screw(pe.target);if(Be&&!is&&(Be.rotation.z+=_e*14),ce.reach(ke(pe.x,pe.y),pe.target.kind==="fill"?"push":"turn"),pe.k>=1){let It=pe.target;pe=null,i(null),e(It)}}let Xe=is?.2:.15+.1*Math.sin(Z/220);if(v.pulse(Xe),!is){v.spin(_e*16),f.fall(_e*2.4);for(let Be of b)Be.pc&&(Be.v.spin(_e*12),Be.v.shine(Z))}x.length&&(y=2);for(let Be of[...x]){Be.t=Math.min(Be.t+_e/.28,1);let It=Be.out?Be.t**2:(1-Be.t)**2;Be.g.position.set(Be.from.x,Be.from.y+It*.6,Be.from.z+It*4),Be.t===1&&(x.splice(x.indexOf(Be),1),Be.out&&(h.remove(Be.g),es(Be.g)))}if(At){At.k=Math.min(At.k+_e/.7,1);let Be=At.k*At.k*(3-2*At.k);u.position.lerpVectors(At.p0,At.p,Be),d.target.lerpVectors(At.t0,At.t,Be),u.fov=At.f0+(At.f-At.f0)*Be,u.updateProjectionMatrix(),u.lookAt(d.target),At.k===1&&(At=null,d.enabled=ct==="bench")}else if(ct==="bench")d.update();else if(ct==="title"&&!is){let[Be]=gn.title;u.position.set(Be[0]+Math.sin(Z/9e3)*3.2,Be[1]+Math.sin(Z/13e3)*.5,Be[2]),u.lookAt(d.target)}else if(ct==="room"){if(te()&&le.clear(),I){let Be=I.clone().sub(u.position),It=1-Math.exp(-_e*7),Lt=Math.atan2(-Be.x,-Be.z)-F.yaw,Zt=Math.atan2(Be.y-.9,Math.hypot(Be.x,Be.z))-F.pitch,dn=Math.atan2(Math.sin(Lt),Math.cos(Lt));wt(-dn*It,-Zt*It),Math.abs(dn)+Math.abs(Zt)<.01&&(I=null)}if(Bt(_e),u.position.copy($e()),d.target.copy(u.position).add(Ve().multiplyScalar(8)),u.lookAt(d.target),ut-=_e,ut<=0){ut=.08;let Be=[0,-.3,-.6,-.9].reduce((It,Lt)=>It||je({x:0,y:Lt}),null);Be!==P&&(P=Be,r(P))}}B.update(_e,u.position),f.swing(k,_e)&&(y=Math.max(y,1)),B.ready()!==O&&(O=B.ready(),ct==="room"&&r(P)),v.shine(Z),w.visible=ct!=="bench",y>0&&(c.shadowMap.needsUpdate=!0,y--);let pt=ct==="room"||ct==="bench";if(pt&&ce.update(_e,{walking:ct==="room"?Ne:0,stride:ve,turning:!!pe,low:ct==="bench"}),Me){me.strength=ct==="bench"?.55:1,Te.enabled=pt,we.render();return}c.clear(),c.render(h,u),pt&&(c.clearDepth(),c.render(ce.scene,ce.camera))});let ft=Wx(c,p),sn=null;return R(),{setPc:S,setRoom:W,setView:Pn,slide:C,startHold:U,stopHold:ie,use:T,lock:fe,unlock:ye,setClock(Z,_e){f.setClock(Z,_e),y=1},setLamps(Z,_e){f.setLamps(Z,_e)},setRain(Z){f.setRain(Z)},setGuest:B.set,guestReady:B.ready,guestTakes:B.takesPc,guestTalk:B.talk,guestReact:B.react,faceGuest(){I=B.face()},setRank(Z){f.setRank(Z)},dress(Z){sn=Z,f.dress(Z)&&(y=2)},glass(){let Z=n.clientHeight/(2*tn()*kn);return{w:Et.w*Z,h:Et.h*Z}},photo:ft.photo,photoPc:ft.photoPc,picture(){let Z=c.getPixelRatio(),_e=Math.min(3,Math.max(Z,1920/n.clientWidth)),Xe=Be=>{c.setPixelRatio(Be),we.setPixelRatio(Be)};Xe(_e),c.shadowMap.needsUpdate=!0,v.shine(performance.now()),Me?(Te.enabled=!1,me.strength=.8,we.render()):(c.clear(),c.render(h,u));let pt=n.toDataURL("image/jpeg",.93);return Xe(Z),pt},photoRoom(Z,_e,Xe,pt){let Be=sn;f.dress(Z);let It=new nn(58,_e/Xe,.1,160);pt?(It.position.set(-8.9,2.6,11.4),It.lookAt(-6.2,-.9,23)):(It.position.set(12.6,3.4,10.6),It.lookAt(-5,-1.4,1.5));let Lt=B.group.visible;B.group.visible=!1;let Zt=ft.snap(h,It,_e,Xe);return B.group.visible=Lt,Be&&f.dress(Be),Zt},nearness:()=>ct==="bench"?1:Math.min(1,4/Math.max(4,u.position.length()-4)),setMouseSpeed(Z){Se=Z},setQuality(Z){Me=Z,f.setOutside(Z?.42:1),c.setPixelRatio(Z?Math.min(devicePixelRatio,2):.8),f.setShadows(Z?2048:1024,Z),y=2,R()},setTool:ce.setTool,setStick(Z,_e){de={x:Z,y:_e}},reach(Z,_e){ce.reach(ke(Z.x,Z.y),_e)},setHands:ce.setLook,setHoldTime(Z){We=Z},where(Z){let _e=v.spot(Z);if(!_e)return null;let Xe=_e.getWorldPosition(new D).project(u),pt=n.getBoundingClientRect();return{x:pt.left+(Xe.x+1)/2*pt.width,y:pt.top+(1-Xe.y)/2*pt.height}}}}function qx(n){let e=null,t,i,s,r,o,a,l,c,h,u=()=>e.currentTime,d=(L,N,F=.4)=>L.setTargetAtTime(N,u(),F),p=(L,N=0)=>{let F=e.createGain();return F.gain.value=N,F.connect(L),F},f=(L,N,F,V=.7)=>{let q=e.createBiquadFilter();return q.type=N,q.frequency.value=F,q.Q.value=V,q.connect(L),q};function y(L,N){let F=e.createBufferSource();return F.buffer=o,F.loop=N,F.connect(L),F}function m(){if(e){e.state==="suspended"&&!document.hidden&&e.resume();return}try{e=new AudioContext}catch{return}o=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let L=o.getChannelData(0);for(let V=0;V<L.length;V++)L[V]=Math.random()*2-1;let N=e.createDynamicsCompressor();N.threshold.value=-10,N.ratio.value=12,N.attack.value=.002,N.connect(e.destination),t=p(N),i=p(t,1),s=p(t,1),r=p(t),l=p(s),a=f(l,"bandpass",500,.6),y(a,!0).start();let F=f(p(l,.22),"lowpass",420);c=[1,2.01].map(V=>{let q=e.createOscillator();return q.type="sawtooth",q.frequency.value=80*V,q.connect(F),q.start(),[q,V]}),h=p(s),y(f(f(h,"highpass",700),"lowpass",4200),!0).start(0,1),g(),setInterval(W,400)}function g(){e&&(d(t.gain,n.sound?n.volume**1.5:0,.05),d(r.gain,n.music?.5:0,.3))}document.addEventListener("visibilitychange",()=>{document.hidden?e?.suspend():e?.resume()});let _=()=>e&&n.sound;function w(L,N,{type:F="sine",at:V=0,loud:q=.1,to:he=L,rise:j=.003,out:ue=i}={}){if(!_())return;let z=u()+V,oe=z+N/1e3,ne=e.createOscillator(),le=p(ue);ne.type=F,ne.frequency.setValueAtTime(L,z),ne.frequency.exponentialRampToValueAtTime(he,oe),le.gain.setValueAtTime(1e-4,z),le.gain.exponentialRampToValueAtTime(q,z+j),le.gain.exponentialRampToValueAtTime(1e-4,oe),ne.connect(le),ne.start(z),ne.stop(oe),ne.onended=()=>le.disconnect()}function b(L,N,{type:F="bandpass",at:V=0,loud:q=.2,to:he=L,q:j=1,rise:ue=.002}={}){if(!_())return;let z=u()+V,oe=z+N/1e3,ne=p(i),le=f(ne,F,L,j);le.frequency.setValueAtTime(L,z),le.frequency.exponentialRampToValueAtTime(he,oe),ne.gain.setValueAtTime(1e-4,z),ne.gain.exponentialRampToValueAtTime(q*3,z+ue),ne.gain.exponentialRampToValueAtTime(1e-4,oe);let de=y(le,!1);de.start(z,Math.random()*1),de.stop(oe),de.onended=()=>ne.disconnect()}let v=(L,N,F)=>[[1,1100,1],[2.76,620,.5],[5.4,260,.3]].forEach(([V,q,he])=>w(L*V,q,{at:N,loud:F*he})),M=(L,N,F)=>{for(let V=0;V<L;V++){let q=N+Math.random()*(F-N);w(q,70+Math.random()*60,{at:V*.09+Math.random()*.05,loud:.09,to:q*1.7,rise:.012})}},x={boards:[170,900],lino:[240,1500],concrete:[260,2400],oak:[210,1300]},S={chat(L="",N=40){let F=7;for(let he of L)F=(F*31+he.charCodeAt(0))%997;let V=115+F%12*13,q=Math.min(16,3+Math.round(N/14));for(let he=0;he<q;he++){let j=V*(.88+Math.random()*.34);w(j,95,{type:"triangle",at:he*.115+Math.random()*.02,loud:.06,to:j*(he===q-1?.8:.94+Math.random()*.14),rise:.015})}},ratchet(){b(3400+Math.random()*500,24,{loud:.16,q:2})},screw(){b(1700,45,{loud:.24,q:2}),w(190,70,{loud:.14,to:110})},part(){b(2600,70,{loud:.09,to:1500}),b(340,130,{type:"lowpass",at:.05,loud:.5})},slot(){b(420,110,{type:"lowpass",loud:.55}),b(2300,28,{at:.09,loud:.3,q:3}),w(240,60,{at:.09,loud:.1,to:150})},cable(){b(1500,22,{loud:.22,q:3}),b(2700,20,{at:.07,loud:.26,q:4})},dust(){b(3600,420,{type:"highpass",loud:.07,rise:.05})},tie(){for(let L=0;L<8;L++)b(1900+L*190,13,{at:L*.026,loud:.15,q:5})},fill(){M(6,170,330)},drain(){M(9,110,240),b(700,700,{loud:.05,rise:.1,to:350})},gurgle(){M(14,90,210)},paste(){b(650,220,{type:"lowpass",loud:.28,rise:.06,to:260})},page(){b(1500,190,{loud:.13,to:4200,rise:.05})},good(){[523,659,784].forEach((L,N)=>w(L,420,{at:N*.1,loud:.075,type:"triangle"}))},bad(){w(196,300,{loud:.12,type:"triangle"}),w(147,520,{at:.17,loud:.12,type:"triangle"})},cash(){b(2200,40,{loud:.25,q:2}),b(500,90,{type:"lowpass",at:.05,loud:.4}),v(1870,.13,.07),v(2350,.2,.05)},bell(){v(1240,0,.09),v(1240,.17,.055),v(1310,.33,.03)},knock(){for(let L of[0,.17,.34])b(260,90,{type:"lowpass",at:L,loud:.9}),w(150,80,{at:L,loud:.16,to:90})},tap(){b(2400,14,{loud:.12,q:2})},click(){b(1300,24,{loud:.4,q:2}),w(140,50,{loud:.12,to:90})},beep(L=0){w(880+L*70,70,{type:"square",loud:.05})},step(L){let[N,F]=x[L]||x.boards,V=.85+Math.random()*.3;b(N*V,95,{type:"lowpass",loud:.42}),b(F*V,22,{loud:.05,q:1.5})},hammer(){for(let L of[0,.22,.44])b(900,45,{at:L,loud:.35,q:1.5}),w(260,90,{at:L,loud:.12,to:180})}};function C(L,N=1){if(!e)return;let F=L?Math.min(1,Math.max(0,(L-24)/20)):0;d(l.gain,L?(.012+.2*F*F)*N:0,L?.7:.35),d(a.frequency,380+900*F,.7);for(let[V,q]of c)d(V.frequency,(L?62+95*F:30)*q,.8)}function E(L){e&&d(h.gain,L?.045:0,1.2)}let k=[{name:"Slow afternoon",about:"For tightening screws to.",art:["#e2683c","#ffc83d"],bar:4.2,often:.3,chords:[[50,57,60,64,65],[43,55,59,62,64],[48,55,59,62,64],[45,55,60,64,67]],scale:[72,74,76,79,81,84]},{name:"Night shift",about:"One lamp on. Everyone else asleep.",art:["#1d2b4a","#7a6be0"],bar:5.6,often:.2,chords:[[45,52,57,60,64],[41,53,57,60,64],[48,55,60,64,67],[43,50,55,59,62]],scale:[69,72,74,76,79]},{name:"Saturday rush",about:"Three jobs due and the kettle on.",art:["#1f5f63","#7ff0d0"],bar:2.6,often:.45,chords:[[48,55,60,64],[45,52,60,64],[41,53,57,60],[43,55,59,62]],scale:[72,74,76,79,81,84,86]}],O=0,I=0,B=L=>440*2**((L-69)/12);function W(){if(!_()||!n.music||e.state!=="running"){O=0;return}if(O<u()&&(O=u()+.2),O>u()+1)return;let L=O-u(),{chords:N,scale:F,bar:V,often:q}=k[n.station%k.length];if(N[I%4].forEach((he,j)=>{for(let ue of[.998,1.002])w(B(he)*ue,V*1150,{type:j?"triangle":"sine",at:L+j*.05,loud:j?.017:.05,rise:.5,out:r})}),I%8>1)for(let he=0;he<8;he++)Math.random()<q&&w(B(F[Math.floor(Math.random()*F.length)]),1300,{at:L+he*V/8,loud:.028,rise:.012,out:r});O+=V,I++}return{stations:k,start:m,apply:g,play:S,fans:C,rain:E,get on(){return!!e}}}var gi=(n,e,t,i)=>`<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="g-${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${n}"/><stop offset="1" stop-color="${e}"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="11" fill="url(#g-${i})"/>${t}</svg>`,Li='fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"',Un={mail:gi("#5aa9e6","#2f6fb0",'<rect x="10" y="14" width="28" height="20" rx="3" fill="#fff"/><path d="M11 16l13 10 13-10" fill="none" stroke="#2f6fb0" stroke-width="2.6"/>',"mail"),web:gi("#3bb3a4","#1f5f63",`<circle cx="24" cy="24" r="12" ${Li}/><path d="M12 24h24M24 12c-8 7-8 17 0 24c8-7 8-17 0-24" ${Li} stroke-width="2.2"/>`,"web"),parts:gi("#f2a03d","#d0702a",'<path d="M12 19l12-6 12 6v12l-12 6-12-6z" fill="#fff2dc"/><path d="M12 19l12 6 12-6M24 25v12" fill="none" stroke="#c26526" stroke-width="2.4"/>',"parts"),loft:gi("#b98a5e","#7a5236",`<path d="M10 24L24 12l14 12" ${Li}/><path d="M14 23v13h20V23" fill="#fff2dc"/><rect x="20" y="27" width="8" height="9" fill="#7a5236"/>`,"loft"),stock:gi("#8fa3ae","#566872",`<path d="M11 15h26M11 24h26M11 33h26" ${Li}/><path d="M14 10h6v4h-6zM24 18h9v5h-9zM13 27h8v5h-8z" fill="#ffc83d"/>`,"stock"),plan:gi("#e2705a","#b0432f",`<path d="M11 12h26v24H11zM11 24h12M29 24h8M23 12v7M23 29v7" ${Li} stroke-width="2.6"/>`,"plan"),bank:gi("#f29bb7","#d05f86",`<ellipse cx="23" cy="25" rx="11" ry="8.5" fill="#fff"/><path d="M16 31v5M29 31v5" ${Li}/><circle cx="33" cy="24" r="4" fill="#fff"/><path d="M20 19h6" stroke="#d05f86" stroke-width="2.4" stroke-linecap="round"/><circle cx="29" cy="22.500" r="1.300" fill="#7a2f4c"/>`,"bank"),hum:gi("#7a6be0","#4a3aa8",`<path d="M19 33V15l14-3v17" ${Li}/><circle cx="15.500" cy="33" r="4" fill="#fff"/><circle cx="29.500" cy="29.500" r="4" fill="#fff"/>`,"hum"),school:gi("#5c9e58","#33683a",`<path d="M8 20l16-7 16 7-16 7z" fill="#fff"/><path d="M15 25v7c5 4 13 4 18 0v-7M38 21v9" ${Li} stroke-width="2.4"/>`,"school"),news:gi("#4a555c","#22292d",'<rect x="11" y="12" width="26" height="24" rx="2" fill="#f4efe2"/><path d="M14 17h20" stroke="#22292d" stroke-width="3"/><path d="M14 23h9M14 27h9M14 31h9M27 23h7v8h-7z" stroke="#6b757b" stroke-width="1.800" fill="none"/>',"news"),sieve:gi("#4fb0c9","#23708a",`<path d="M10 17h28c0 10-6 17-14 17s-14-7-14-17z" fill="#fff"/><path d="M36 15l5-4" ${Li}/><g fill="#23708a"><circle cx="18" cy="22" r="1.700"/><circle cx="24" cy="22" r="1.700"/><circle cx="30" cy="22" r="1.700"/><circle cx="21" cy="27" r="1.700"/><circle cx="27" cy="27" r="1.700"/></g>`,"sieve"),mark:gi("#e24f7a","#7a1f5c",`<path d="M11 33a13 13 0 1 1 26 0" ${Li}/><path d="M24 33l7-11" stroke="#ffc83d" stroke-width="3.400" stroke-linecap="round"/><circle cx="24" cy="33" r="3" fill="#fff"/>`,"mark"),system:gi("#7e8c94","#444f56",`<rect x="14" y="14" width="20" height="20" rx="3" ${Li}/><rect x="20" y="20" width="8" height="8" fill="#ffc83d"/><path d="M19 9v5M29 9v5M19 34v5M29 34v5M9 19h5M9 29h5M34 19h5M34 29h5" ${Li} stroke-width="2.200"/>`,"system"),folder:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 13a3 3 0 0 1 3-3h11l4 5h17a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#e0a52e"/><path d="M5 20h38v17a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#ffc957"/></svg>',flame:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6c2 8 9 11 9 19a9 9 0 0 1-18 0c0-5 3-7 4-11 2 2 3 4 3 6 2-3 3-8 2-14z" fill="#ffc83d"/><path d="M24 22c1 4 4 5 4 8a4 4 0 0 1-8 0c0-3 3-4 4-8z" fill="#fff6dc"/><rect x="12" y="36" width="24" height="6" rx="3" fill="#e9e4d8"/></svg>'};var Ar={mail:{name:"Mail",w:860,h:500},web:{name:"Lookabout",w:930,h:545},stock:{name:"Storeroom",w:720,h:450},plan:{name:"Room planner",w:830,h:505},bank:{name:"Piggybank",w:560,h:490},hum:{name:"Hum",w:330,h:390}},er={home:{name:"New tab",url:"lookabout://start"},parts:{name:"Parts & Parcel",url:"parts-and-parcel.shop"},loft:{name:"Loft Finds",url:"loft-finds.town"},school:{name:"Elbow Grease Academy",short:"Academy",url:"elbowgrease.academy"},news:{name:"The Corner Lamp",short:"Corner Lamp",url:"cornerlamp.news"}},Kx=["mail","web","parts","loft","stock","plan","bank","hum","school","news"],Ln=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),p2=n=>[...n].reduce((e,t)=>(e*31+t.charCodeAt(0))%360,7),_p=n=>`<i class="face" style="--h:${p2(n)}">${Ln(n.replace(/^(Mrs?|Big|Aunt|Coach|Professor|Royal|The) /,"")[0])}</i>`,Yx=n=>`<span class="star" aria-label="${n} of 5 stars">${"\u2605".repeat(n)}<s>${"\u2605".repeat(5-n)}</s></span>`,Er=(n,e="")=>`<img src="${n}" alt="${Ln(e)}" draggable="false">`,$l=(n,e)=>{let t=n.state.day-e;return t<=0?"Today":t===1?"Yesterday":`Day ${e}`},m2={inbox:"Inbox",jobs:"Jobs",paid:"Receipts",junk:"Junk"};function Jx({state:n}){return[...n.inbox.map(t=>({id:t.id,day:t.arrived,from:t.name,subject:t.subject,text:t.text,kind:"job",read:t.read,job:t})),...n.mails].sort((t,i)=>i.day-t.day||i.id-t.id)}var jx=(n,e)=>e==="inbox"?n.kind!=="junk":e==="jobs"?n.kind==="job":e==="paid"?n.kind==="receipt"||n.kind==="bank":n.kind==="junk",Qx=n=>Jx(n).filter(e=>!e.read&&e.kind!=="junk").length;function g2(n){let{ui:e,state:t}=n,i=Jx(n),s=i.filter(l=>jx(l,e.folder)),r=i.find(l=>l.id===e.mailAt),o=t.jobs.length>=Bs(t),a=()=>{let l=r.job;return`<header>${_p(r.from)}<div><h3>${Ln(r.subject)}${l?.rush?' <span class="tag">Rush</span>':""}</h3><small>From <b>${Ln(r.from)}</b> to you, ${$l(n,r.day).toLowerCase()}</small></div></header>
      <div class="body"><p>${Ln(r.text)}</p>${l?`<div class="card"><b>${n.payText(l)}</b><span>${l.rush?`${n.money(l.rush.extra)} more if it is ready by ${Gi(l.rush.by)} today.`:`You would have ${n.many(Sa(t,l),"day")}.`}</span></div>`:""}</div>
      <footer>${l?o?'<p class="bad">Every place in the shop is taken. Finish something first.</p>':`<button class="main" data-act="accept" data-id="${l.id}" data-key="accept-${l.id}">\u21A9 Reply: \u201CBring it in\u201D</button>`:`<button data-act="bin" data-id="${r.id}" data-key="bin-${r.id}">Delete</button>`}</footer>`};return`<div class="mail ${r?"reading":""}"><nav aria-label="Folders">${Object.entries(m2).map(([l,c])=>{let h=i.filter(u=>jx(u,l)&&!u.read).length;return`<button data-act="folder" data-id="${l}" data-key="folder-${l}" aria-pressed="${e.folder===l}">${c}${h?`<b>${h}</b>`:""}</button>`}).join("")}<small>${t.jobs.length} of ${Bs(t)} places in the shop are taken.</small></nav>
    <ul class="list" data-scroll="mail">${s.map(l=>`<li><button data-act="mail" data-id="${l.id}" data-key="mail-${l.id}" class="${l.read?"":"new"}" aria-pressed="${l===r}">${_p(l.from)}<span><b>${Ln(l.from)}</b><i>${$l(n,l.day)}</i></span><strong>${Ln(l.subject)}</strong><small>${l.job?`${n.money(l.job.pay)}${l.job.rush?", rush":""} \xB7 `:""}${Ln(l.text.slice(0,60))}</small></button></li>`).join("")||'<li class="none">Nothing here.</li>'}</ul>
    <article data-scroll="letter">${r?`<button class="all" data-act="mail" data-id="" data-key="mail-up">\u2039 All mail</button>${a()}`:`<div class="empty">${Un.mail}<p>Choose a message to read it.</p></div>`}</article></div>`}function x2(n){let{ui:e}=n,t=er[e.site],i={home:y2,parts:_2,loft:v2,school:M2,news:w2}[e.site](n),s=e.site==="parts"?e.shop.at?`/item/${e.shop.at}`:e.shop.page==="basket"?"/basket":`/${e.type}`:"";return`<div class="web"><div class="bar"><button data-act="back" data-key="back" aria-label="Back" ${e.past.length?"":"disabled"}>\u2039</button><button data-act="site" data-id="home" data-key="site-home" aria-label="Start page">\u2302</button><div class="url"><span aria-hidden="true">${e.site==="loft"?"\u26A0":"\u{1F512}"}</span>${t.url}<i>${s}</i></div></div>
    <div class="marks">${Object.entries(er).slice(1).map(([r,o])=>`<button data-act="site" data-id="${r}" data-key="site-${r}" aria-pressed="${e.site===r}">${Un[r]}${Ln(o.name)}</button>`).join("")}</div>
    <div class="page ${e.site}" data-scroll="${e.site}${s}">${i}</div></div>`}var y2=()=>`<div class="start"><h2>Lookabout</h2><p>Where to?</p><div>${Object.entries(er).slice(1).map(([n,e])=>`<button data-act="site" data-id="${n}" data-key="tile-${n}">${Un[n]}<b>${Ln(e.name)}</b></button>`).join("")}</div></div>`;function _2(n){let{state:e,ui:t,pc:i}=n,{shop:s}=t,r=zt(e),o=t.basket.reduce((y,m)=>y+fc(e,m),0),a=`<div class="shoptop"><b class="logo">Parts <em>&amp;</em> Parcel</b><input type="search" data-act="find" data-key="find" placeholder="Search parts" aria-label="Search parts" value="${Ln(s.find)}"><button data-act="basket" data-key="basket" class="${t.basket.length?"main":""}">Basket (${t.basket.length}) ${t.basket.length?n.money(o):""}</button></div>`,l=y=>n.money(fc(e,y)),c=(y,m)=>ee[y].level>r?`<span class="soft">Trade only: level ${ee[y].level}</span>`:`<button class="${m?"main":""}" data-act="add" data-id="${y}" data-key="add-${y}" aria-label="Add ${ee[y].name} to the basket, ${l(y)}">${m?"Add to basket":"Add"}</button>`,h=y=>i&&!_d(i,y)?'<span class="no">Does not fit the PC on your bench</span>':i?'<span class="yes">Fits the PC on your bench</span>':"";if(s.page==="basket"){let y=[...new Set(t.basket)];return`${a}<div class="basket"><h2>Your basket</h2>${y.map(m=>`<div class="row">${Er(n.photo(m))}<div><b>${ee[m].name}</b><small>${Oi(ee[m])}</small></div><span>${t.basket.filter(g=>g===m).length} \xD7 ${l(m)}</span><button data-act="drop" data-id="${m}" data-key="drop-${m}" aria-label="Remove one ${ee[m].name}">Remove</button></div>`).join("")||"<p>Nothing in here yet. Cardboard is standing by.</p>"}
      ${y.length?`<h3>Delivery</h3><div class="deliver">${Object.entries(ic).map(([m,g])=>`<button class="${m==="slow"?"main":""}" data-act="buy" data-id="${m}" data-key="buy-${m}"><b>${g.name}</b><small>${wa(e,m)?`${n.money(wa(e,m))} delivery`:"Free delivery"}</small>Pay ${n.money(o+wa(e,m))}</button>`).join("")}</div>`:""}
      ${e.orders.length?`<p class="soft">On its way for tomorrow: ${e.orders.map(m=>ee[m].name).join(", ")}.</p>`:""}</div>`}if(s.at){let y=ee[s.at],m=Object.keys(ee).filter(g=>ee[g].type===y.type&&g!==s.at&&ee[g].level<=r).sort((g,_)=>Math.abs(ee[g].price-y.price)-Math.abs(ee[_].price-y.price)).slice(0,4);return`${a}<div class="product"><button class="link" data-act="product" data-id="" data-key="product-back">\u2039 ${os[y.type]}</button><div class="hero">${Er(n.photo(s.at),y.name)}<div><h2>${y.name}</h2><p class="price">${l(s.at)}</p>${h(s.at)}<ul>${Oi(y).split(/, (?![^(]*\))|\. /).filter(Boolean).map(g=>`<li>${g[0].toUpperCase()}${g.slice(1)}</li>`).join("")}</ul>${c(s.at,!0)}</div></div>
      ${m.length?`<h3>Others like it</h3><div class="grid">${m.map(g=>u(g)).join("")}</div>`:""}</div>`}function u(y){let m=ee[y];return`<div class="item ${m.level>r?"locked":""}"><button class="see" data-act="product" data-id="${y}" data-key="see-${y}">${Er(n.photo(y))}<b>${m.name}</b><small>${Oi(m)}</small></button><div><span class="price">${l(y)}</span>${c(y)}</div></div>`}let d=s.find.trim().toLowerCase(),p=t.fitsOnly&&i,f=Object.keys(ee).filter(y=>{let m=ee[y];return(d?`${m.name} ${os[m.type]} ${Oi(m)}`.toLowerCase().includes(d):m.type===t.type)&&(!p||_d(i,y))}).sort((y,m)=>(ee[y].price-ee[m].price)*(s.sort==="high"?-1:1));return`${a}<div class="shop"><nav aria-label="Departments">${Object.entries(os).map(([y,m])=>`<button data-act="type" data-id="${y}" data-key="type-${y}" aria-pressed="${!d&&t.type===y}">${m}</button>`).join("")}</nav>
    <div><div class="tools"><b>${d?`\u201C${Ln(s.find)}\u201D`:os[t.type]}</b><small>${n.many(f.length,"item")}</small>${i?`<label><input type="checkbox" data-act="fits" data-key="fits" ${t.fitsOnly?"checked":""}> Fits the PC on my bench</label>`:""}<label>Sort <select data-act="sort" data-key="sort"><option value="low" ${s.sort==="low"?"selected":""}>Cheapest first</option><option value="high" ${s.sort==="high"?"selected":""}>Dearest first</option></select></label></div>
    <div class="grid">${f.map(u).join("")||`<p>Nothing here ${p?"fits that PC":"matches"}.${p&&t.type==="strip"?" There is nowhere on the board to plug a light in.":""}</p>`}</div></div></div>`}function v2(n){let{state:e}=n,t=e.jobs.length>=Bs(e),i=`<div class="lofttop"><b>loft finds</b><span>One person's junk is another person's junk.</span></div>`;return zt(e)<2?`${i}<div class="empty"><p>Sellers only answer shops with a bit of a name.</p><p class="soft">Come back at level 2.</p></div>`:`${i}${e.market.map(s=>{let r=Br(e,s.pc),o=[s.pc.parts.cpu,s.pc.parts.gpu].map(a=>ee[a.id].name);return`<article class="ad">${Er(n.photoPc(`pc${s.id}`,s.pc),"Photo of the PC")}<div><h3>PC, ${o[0]}, ${o[1]}</h3><p class="who">${_p(s.seller)}<b>${Ln(s.seller)}</b><small>listed ${$l(n,s.arrived).toLowerCase()}</small></p><p class="says">\u201C${Ln(s.note)}\u201D</p>
    <ul><li>${zi(s.pc)} GB memory</li><li>${ee[s.pc.parts.ssd.id].name}</li><li>${ee[s.pc.parts.case.id].name} case</li></ul>${$t(e,"eye")?`<p class="yes">${n.wrongText(hc(s.pc))}</p>`:""}</div>
    <aside><span class="price">${n.money(s.price)}</span><small>Working ones go for about ${n.money(r)}.</small><button class="main" data-act="used" data-id="${s.id}" data-key="used-${s.id}" ${t||e.cash<s.price?"disabled":""}>Buy now</button>${t?'<small class="bad">No room in the shop.</small>':e.cash<s.price?'<small class="bad">Not enough money.</small>':"<small>No returns. No promises.</small>"}</aside></article>`}).join("")||'<div class="empty"><p>Nothing in the loft today.</p></div>'}`}function b2(){let n={},e=[],t=[],i=0,s=(r,o)=>{let a=Object.keys(rn).filter(c=>rn[c].needs===r),l=i;a.length?a.forEach(c=>s(c,o+1)):i++,n[r]={x:o,y:a.length?a.reduce((c,h)=>c+n[h].y,0)/a.length:l},a.forEach(c=>e.push([r,c]))};for(let r of Object.keys(hd))t.push([r,i]),i+=.55,Object.keys(rn).filter(o=>rn[o].branch===r&&!rn[o].needs).forEach(o=>s(o,0)),i+=.25;return{at:n,lines:e,heads:t,rows:i}}function M2(n){let{state:e,ui:t}=n,{at:i,lines:s,heads:r,rows:o}=b2(),a=158,l=66,c=Aa(e),h=dc(e),u=y=>[i[y].x*a+12,i[y].y*l+8],d=t.node&&rn[t.node]?t.node:null,p=rn[d],f=d&&!$t(e,d)?mc(e,d):"";return`<div class="acad"><div class="schooltop"><b>Elbow Grease <em>Academy</em></b><span><b>${n.many(c,"skill point")}</b> to spend. ${h?"Each level brings one.":"Every 1,000 experience brings another."}</span></div>
    <div class="map" data-scroll="map"><div style="width:${4*a+8}px;height:${o*l+6}px"><svg width="${4*a}" height="${o*l}" aria-hidden="true">${s.map(([y,m])=>{let[g,_]=u(y),[w,b]=u(m);return`<path d="M${g+134} ${_+24}C${g+150} ${_+24} ${w-16} ${b+24} ${w} ${b+24}" class="${$t(e,y)?"lit":""}"/>`}).join("")}</svg>
    ${r.map(([y,m])=>`<h3 style="top:${m*l+8}px">${hd[y]}</h3>`).join("")}
    ${Object.keys(rn).map(y=>{let[m,g]=u(y),_=$t(e,y),w=!_&&mc(e,y);return`<button class="${_?"has":w?"shut":"can"}" style="left:${m}px;top:${g}px" data-act="node" data-id="${y}" data-key="node-${y}" aria-pressed="${y===d}"><b>${rn[y].name}</b><small>${_?rn[y].price?"\u2713 Owned":"\u2713 Learned":rn[y].price?n.money(rn[y].price):"1 point"}</small></button>`}).join("")}</div></div>
    <aside>${d?`<h3>${p.name}</h3><p>${p.text}</p>${$t(e,d)?`<p class="good">\u2713 ${p.price?"Owned":"Learned"}</p>`:`<button class="main" data-act="upgrade" data-id="${d}" data-key="upgrade-${d}" ${f?"disabled":""}>${p.price?`Buy for ${n.money(p.price)}`:"Learn for 1 point"}</button>${f?`<p class="soft">${f}</p>`:""}`}`:'<p class="soft">Pick a course to see what it teaches. Tools cost money, and skills cost points.</p>'}</aside></div>`}var S2=[["Old repair shop opens its doors again","A light was seen on at the back. Nobody knows who is in there, but the kettle has been heard."],["\u201CThey fixed it,\u201D says local person","Word is getting round about the little shop with the red door. Some people have even been back twice."],["The shop you can trust with your PC","Readers have written in, and for once it was not about the bins."],["Everybody is talking about the shop with the red door","The queue on Saturday reached the bakery. The bakery is delighted."],["Best in the city, and it is on our street","We asked who the best was. Nobody even stopped to think."]];function w2(n){let{state:e}=n,t=ds(e),i=as[t+1],s=jn[e.event?.id],[r,o]=s?[s.title,s.text]:S2[t],a=e.finale===yi.length?"A former owner was seen leaving the shop with the red door on Tuesday. He was smiling. Witnesses are certain.":e.finale?`A retired repairer has ordered three PCs for a children's workroom. ${e.finale} of 3 are done, we hear.`:i?"SEEN: older gentleman, round glasses, looking in at the window of his old shop. He only ever comes back for the best.":zt(e)<ec?"SEEN: older gentleman, round glasses, outside the shop again. \u201CNearly,\u201D he told us. We do not know what he meant.":"SEEN: older gentleman, round glasses, carrying three empty boxes.",l=e.ratings,c=l.length?l.reduce((d,p)=>d+p,0)/l.length:0,h=l.length-e.reviews.length,u=Object.entries(Fi).sort((d,p)=>e.goals.includes(p[0])-e.goals.includes(d[0]));return`<div class="paper"><header><h1>The Corner Lamp</h1><p>Day ${e.day} \xB7 Tomorrow: ${Ia(e,e.day+1)?"rain, bring a coat":"dry, more or less"} \xB7 Free, and worth it</p></header>
    <section class="lead"><div><h2>${r}</h2><p>${o}</p></div><div class="rank"><small>Our readers call it</small><b>${as[t].name}</b>${i?`<progress max="${i.at-as[t].at}" value="${e.rep-as[t].at}" aria-label="Reputation"></progress><small>${i.at-e.rep} more good words until \u201C${i.name}\u201D</small>`:"<small>There is nowhere higher to go.</small>"}</div></section>
    <div class="cols"><section><h3>Reader reviews</h3>${l.length?`<p class="avg"><b>${c.toFixed(1)}</b>${Yx(Math.round(c))}<small>${n.many(l.length,"review")}</small></p>`:""}${[...e.reviews].reverse().slice(0,12).map(d=>`<blockquote>${Yx(d.stars)}<p>${Ln(d.text)}</p><footer>${Ln(d.name)}, ${$l(n,d.day).toLowerCase()}</footer></blockquote>`).join("")}${h>0?`<p class="soft">And ${n.many(h,"older review")} with stars but no words.</p>`:l.length?"":"<p>Nobody has written in yet.</p>"}</section>
    <section><h3>The Lamp Awards</h3><p class="soft">${e.goals.length} of ${u.length} won</p><div class="badges">${u.map(([d,p])=>{let f=e.goals.includes(d),y=Math.min(p.now(e),p.of);return`<div class="badge ${f?"won":""}"><i style="--p:${f?1:y/p.of}">${f?"\u2605":""}</i><b>${p.name}</b><small>${p.text}</small><small>${f?"Won":`${y} of ${p.of} \xB7 ${n.money(p.cash)}`}</small></div>`}).join("")}</div>
    <h3>Small ads</h3><p class="small">${a}</p></section></div></div>`}function T2({state:n}){let e=$t(n,"tester"),t=new Map;return n.items.forEach((i,s)=>{let r=[i.id,i.used?1:0,i.used&&e?i.broken?1:0:""].join("-");t.has(r)||t.set(r,{key:r,item:i,n:s,count:0}),t.get(r).count++}),[...t.values()].sort((i,s)=>Object.keys(os).indexOf(ee[i.item.id].type)-Object.keys(os).indexOf(ee[s.item.id].type))}function E2(n){let{state:e,ui:t}=n,i=T2(n),s=[...new Set(i.map(a=>ee[a.item.id].type))],r=i.filter(a=>!s.includes(t.kind)||ee[a.item.id].type===t.kind),o=i.find(a=>a.key===t.shelfAt);return`<div class="stock"><nav aria-label="Shelves"><button data-act="kind" data-id="" data-key="kind-" aria-pressed="${!s.includes(t.kind)}">Everything</button>${s.map(a=>`<button data-act="kind" data-id="${a}" data-key="kind-${a}" aria-pressed="${t.kind===a}">${os[a]}</button>`).join("")}</nav>
    <div class="racks" data-scroll="racks">${r.map(a=>`<button data-act="shelfat" data-id="${a.key}" data-key="shelf-${a.key}" aria-pressed="${a===o}">${Er(n.photo(a.item.id))}${a.count>1?`<em>\xD7${a.count}</em>`:""}<b>${ee[a.item.id].name}</b><small class="${n.condition(a.item).includes("faulty")?"bad":""}">${n.condition(a.item)}</small></button>`).join("")||'<div class="empty"><p>The shelves are bare.</p></div>'}
    ${e.orders.length?`<div class="van"><b>On the van for tomorrow</b><small>${e.orders.map(a=>ee[a].name).join(", ")}</small></div>`:""}</div>
    ${o?`<aside>${Er(n.photo(o.item.id),ee[o.item.id].name)}<h3>${ee[o.item.id].name}</h3><p>${n.condition(o.item)}. ${Oi(ee[o.item.id])}</p><button data-act="sell" data-id="${o.n}" data-key="sell-${o.key}">Sell one for ${n.money(Ed(e,o.item))}</button></aside>`:""}</div>`}var ey=(n,e)=>`<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M42 14L18 26 ${e?"8 48 24 56 32 44 32 92 88 92 88 44 96 56 112 48":"6 88 22 92 32 50 32 92 88 92 88 50 98 92 114 88"} 102 26 78 14C72 24 48 24 42 14z" fill="${n}" stroke="#0003" stroke-width="2"/><path d="M60 22v68" stroke="#0003" stroke-width="2"/></svg>`,Yu=n=>`#${n.toString(16).padStart(6,"0")}`,A2={boards:"repeating-linear-gradient(0deg,#7d5a3b 0 11px,#5d4029 11px 12px)",lino:"conic-gradient(#2f3a3f 25%,#d9d2c0 0 50%,#2f3a3f 0 75%,#d9d2c0 0) 0 0/24px 24px",concrete:"linear-gradient(135deg,#8d9092,#787b7d)",oak:"repeating-linear-gradient(45deg,#b07d4c 0 8px,#8f6238 8px 9px,#c18d5a 9px 17px,#8f6238 17px 18px)"};function R2(n){let e=Dt[n];return e.kind==="paint"?`<i style="background:${Yu(e.tone)}"></i>`:e.kind==="floor"?`<i style="background:${A2[n]}"></i>`:e.kind==="lamps"?`<i style="background:radial-gradient(circle at 50% 60%,#fff,${Yu(e.tone)} 45%,#38424a 47%)"></i>`:e.kind==="sleeves"?`<i>${ey(Yu(e.tone),e.short)}</i>`:`<i class="wood">${n==="window"?"\u25A3":"\u2293"}</i>`}function C2(n){let{state:e,ui:t}=n,i=Dt[t.planAt]?t.planAt:null,s=Dt[i],r=gc(e),o=i&&Hn(e,i),a=i?Ld(e,i):"",l=i&&(e.fit[s.kind]===i||o&&s.kind==="extra"),c=!i||s.kind==="sleeves"?e.fit:s.kind==="extra"?{...e.fit,owned:[...new Set([...e.fit.owned,i])]}:{...e.fit,[s.kind]:i},h=u=>e.fit[Dt[u].kind]===u||Dt[u].kind==="extra"&&Hn(e,u);return`<div class="plan"><nav data-scroll="plan" aria-label="Things to choose">${[["extra","Furniture"],...Object.entries(ga)].map(([u,d])=>`<h3>${d}</h3><div>${Object.keys(Dt).filter(p=>Dt[p].kind===u).map(p=>`<button data-act="planat" data-id="${p}" data-key="plan-${p}" aria-pressed="${p===i}" class="${h(p)?"up":""}">${R2(p)}<small>${Dt[p].name}</small></button>`).join("")}</div>`).join("")}</nav>
    <section><div class="view">${s?.kind==="sleeves"?ey(Yu(s.tone),s.short):Er(n.photoRoom(c,i==="annex"),"Your shop with this choice")}<span>${i&&!l?"Preview":"Your shop now"}</span></div>
    ${i?`<div class="about"><div><h3>${s.name}</h3><p>${[s.text,s.appeal&&!e.free?`Appeal ${s.appeal}.`:s.price?"Just for you.":"Came with the shop."].filter(Boolean).join(" ")}</p></div>${l?`<b class="good">\u2713 ${s.kind==="extra"?"Yours":"In use"}</b>`:`<div><button class="main" data-act="fit" data-id="${i}" data-key="fit-${i}" ${a?"disabled":""}>${o?"Use this":`Buy: ${n.money(s.price)}`}</button>${a?`<small>${a}</small>`:""}</div>`}</div>`:'<p class="soft">Choose something to see how it would look.</p>'}
    ${e.free?"":`<p class="appeal"><b>Appeal ${r}</b> ${r?`New customers pay ${V0(e)}% more for your work.`:"A smarter shop brings customers who pay more."}</p>`}
    ${Hn(e,"window")?`<h3>${Hn(e,"annex")?"In the window and next door":"In the window"} (${e.display.length} of ${Ca(e)})</h3>${e.display.map((u,d)=>`<div class="shown">${Er(n.photoPc(`show${u.pc.shot??u.subject}${u.paid}`,u.pc))}<div><b>${Ln(u.subject)}</b><small>${n.showText(u)}</small></div><button data-act="unshow" data-id="${d}" data-key="unshow-${d}">${e.free?"Take it back":`Sell for ${n.money(Br(e,u.pc))}`}</button></div>`).join("")||`<p class="soft">Empty. Finish a ${e.free?"":"used "}PC, then put it in the window.</p>`}`:""}</section></div>`}var Zx={jobs:["Jobs","\u{1F527}"],parts:["Parts","\u{1F4E6}"],used:["Used PCs","\u{1F5A5}"],shop:["Shop and tools","\u{1FA91}"],rent:["Rent and power","\u{1F3E0}"],goals:["Awards","\u2605"]};function P2(n){let{state:e}=n,t=e.ledger.filter(o=>e.day-o.day<7),i=o=>o.reduce((a,l)=>a+l.amount,0),s=[...new Set(e.ledger.map(o=>o.day))].reverse().slice(0,14),r=ba-e.day%ba;return`<div class="bank" data-scroll="bank"><header><small>Shop account</small><b class="${e.cash<0?"minus":""}">${n.money(e.cash)}</b><small>You can go ${n.money(-nc)} below zero. Rent of ${n.money(Td(e))} is due in ${n.many(r,"day")}.</small></header>
    <section><h3>Last seven days</h3>${Object.entries(Zx).map(([o,[a,l]])=>{let c=t.filter(h=>h.kind===o);return c.length?`<div class="sum"><i>${l}</i><span>${a}</span><b class="${i(c)<0?"":"plus"}">${i(c)<0?"":"+"}${n.money(i(c))}</b></div>`:""}).join("")||'<p class="soft">No payments yet.</p>'}${t.length?`<div class="sum total"><i></i><span>Altogether</span><b class="${i(t)<0?"":"plus"}">${i(t)<0?"":"+"}${n.money(i(t))}</b></div>`:""}</section>
    <section><h3>Statement</h3>${s.map(o=>`<h4>${$l(n,o)}</h4>${e.ledger.filter(a=>a.day===o).reverse().map(a=>`<div class="sum"><i>${Zx[a.kind]?.[1]||"\u2022"}</i><span>${Ln(a.text)}</span><b class="${a.amount>0?"plus":""}">${a.amount>0?"+":""}${n.money(a.amount)}</b></div>`).join("")}`).join("")||'<p class="soft">Your statement starts with your next payment.</p>'}</section></div>`}function I2(n){let{prefs:e,stations:t}=n,i=e.station%t.length,s=e.music&&e.sound;return`<div class="hum ${s?"on":""}"><div class="cover" style="--a:${t[i].art[0]};--b:${t[i].art[1]}">${"<i></i>".repeat(9)}</div><h3>${t[i].name}</h3><p class="soft">${t[i].about}</p>
    <div class="keys"><button data-act="station" data-id="-1" data-key="st-prev" aria-label="Previous">\u23EE</button><button class="main" data-act="tune" data-key="tune" aria-label="${s?"Pause":"Play"}">${s?"\u275A\u275A":"\u25B6"}</button><button data-act="station" data-id="1" data-key="st-next" aria-label="Next">\u23ED</button></div>
    <label>Volume <input type="range" data-act="volume" data-key="volume" min="0" max="1" step="0.05" value="${e.volume}"></label></div>`}var ty={mail:g2,web:x2,stock:E2,plan:C2,bank:P2,hum:I2};var ny=()=>({win:[],top:0,folder:"inbox",mailAt:null,site:"home",past:[],shop:{find:"",sort:"low",at:"",page:""},node:"",planAt:"",shelfAt:"",kind:""}),L2=n=>er[n]?"web":n,ki={w:1e3,h:560,small:!1},iy=(n,e,t)=>{ki={w:n,h:e-44,small:t}},vp=n=>n.win.filter(e=>!e.min).sort((e,t)=>t.z-e.z)[0];function ju(n,e){let t=L2(e);er[e]&&bp(n,e);let i=n.win.find(s=>s.app===t);if(!i){let s=n.win.length,r=Ar[t];i={app:t,x:Math.max(8,Math.min(118+s*26,ki.w-r.w-8)),y:Math.max(6,Math.min(12+s*22,ki.h-r.h-6))},n.win.push(i)}i.min=!1,i.z=++n.top}function bp(n,e){(n.site!==e||n.shop.at||n.shop.page)&&(n.past=[...n.past,{site:n.site,at:n.shop.at,page:n.shop.page}].slice(-20)),n.site=e,Object.assign(n.shop,{at:"",page:"",find:""})}function sy(n){let e=n.past.pop();e&&(n.site=e.site,Object.assign(n.shop,{at:e.at,page:e.page}))}var Mp=(n,e)=>{n.win=n.win.filter(t=>t.app!==e)};function ry(n,e){let t=n.win.find(i=>i.app===e);if(!t)return ju(n,e);vp(n)===t?t.min=!0:(t.min=!1,t.z=++n.top)}function oy(n){let e=vp(n);return e&&Mp(n,e.app),!!e}var ay=n=>{let e=n.win.some(t=>!t.min);for(let t of n.win)t.min=e};function ly(n){let{ui:e,state:t}=n,i=vp(e),s=Qx(n),r=a=>!t.free||["plan","hum"].includes(a),o=a=>a.app==="web"?`${er[e.site].name} - Lookabout`:Ar[a.app].name;return`<div class="os ${ki.small?"small":""}"><div class="icons">${Kx.filter(r).map(a=>`<button data-act="app" data-id="${a}" data-key="app-${a}">${Un[a]}<span>${er[a]?.short||(Ar[a]||er[a]).name}</span>${a==="mail"&&s?`<em>${s}</em>`:""}</button>`).join("")}</div>
    ${e.win.filter(a=>!a.min).map(a=>{let l=Ar[a.app],c=Math.min(l.w,ki.w-12),h=Math.min(l.h,ki.h-10);return`<section class="win ${a===i?"front":""}" data-win="${a.app}" aria-label="${o(a)}" style="z-index:${a.z};${ki.small?"":`left:${Math.min(a.x,ki.w-80)}px;top:${Math.min(a.y,ki.h-40)}px;width:${c}px;height:${h}px`}">
      <header data-drag="${a.app}"><span>${Un[a.app]}${o(a)}</span><button data-act="win-min" data-id="${a.app}" data-key="min-${a.app}" aria-label="Minimise ${l.name}">\u2013</button><button data-act="win-close" data-id="${a.app}" data-key="close-${a.app}" aria-label="Close ${l.name}">\u2715</button></header><div class="inner">${ty[a.app](n)}</div></section>`}).join("")}
    <footer class="task"><button data-act="all-away" data-key="all-away" aria-label="Show the desktop">${Un.flame}</button>${Object.keys(Ar).filter(r).map(a=>{let l=e.win.find(c=>c.app===a);return`<button data-act="task" data-id="${a}" data-key="task-${a}" class="${l?"open":""}" aria-pressed="${l===i&&!!l}" aria-label="${Ar[a].name}" title="${Ar[a].name}">${Un[a]}${a==="mail"&&s?`<em>${s}</em>`:""}</button>`}).join("")}
    <span class="gap"></span>${t.free?"":`<b>${n.money(t.cash)}</b>`}<b class="osclock"></b><button class="stand" data-act="away" data-key="stand">Stand up <kbd>E</kbd></button></footer></div>`}function cy(n,e){let t=null;n.addEventListener("pointerdown",i=>{let s=i.target.closest(".win");if(!s)return;let r=e(),o=r.win.find(a=>a.app===s.dataset.win);if(o){if(o.z!==r.top){o.z=++r.top,s.style.zIndex=o.z;for(let a of n.querySelectorAll(".win"))a.classList.toggle("front",a===s);for(let a of n.querySelectorAll(".task [data-act=task]"))a.setAttribute("aria-pressed",a.dataset.id===o.app)}ki.small||!i.target.closest("[data-drag]")||i.target.closest("button")||(t={w:o,win:s,dx:i.clientX-o.x,dy:i.clientY-o.y},s.setPointerCapture?.(i.pointerId),i.preventDefault())}}),n.addEventListener("pointermove",i=>{if(!t)return;let{w:s,win:r}=t;s.x=Math.max(60-r.offsetWidth,Math.min(ki.w-60,i.clientX-t.dx)),s.y=Math.max(0,Math.min(ki.h-34,i.clientY-t.dy)),r.style.left=`${s.x}px`,r.style.top=`${s.y}px`});for(let i of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(i,()=>{t=null})}var co=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function k2(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return()=>(e=Math.imul(e^e>>>15,2246822519)+3266489917>>>0,((e^e>>>13)>>>0)/2**32)}var hy=[["#2f6fb0","#8fd3f4"],["#33683a","#bfe3a0"],["#4a3aa8","#e79ac8"],["#23708a","#ffe0a3"],["#7a5236","#f1d9b5"],["#3b4a57","#9fb4c0"],["#a83f56","#ffc9a3"],["#1d2b4a","#6f7fd0"]];function D2(n){if(!n.before||!Object.keys(n.before).length)return{wall:["#1f5f63","#ffc83d"],files:n.type==="flip"?["backup","backup of backup","stuff"]:[]};if(dd[n.name])return dd[n.name];let e=k2(n.name),t=[...Kp].map(i=>[e(),i]).sort((i,s)=>i[0]-s[0]).slice(0,3+Math.floor(e()*7)).map(([,i])=>i);return{wall:hy[Math.floor(e()*hy.length)],files:t}}var Sp={sieve:"Sieve",mark:"FrameMark",system:"About this PC"},Zu=()=>({open:!1,shows:"dark",app:"",ads:[],picks:[],stage:"idle",note:""});function wp({job:n,cl:e,seconds:t,busy:i}){let{pc:s}=n,r=l=>ee[s.parts[l]?.id]?.name;if(e.shows==="dark")return"";if(e.shows==="nosignal")return'<div class="nosignal"><b>No signal</b><span>Check the cable. It is never the cable.</span></div>';if(e.shows==="post")return`<div class="post"><b>${co(r("board")||"")}</b><p>Processor . . . . ${co(r("cpu")||"none")}</p><p>Memory . . . . . . ${s.parts.ram1||s.parts.ram2?`${zi(s)} GB`:"none"}</p><p>Storage . . . . . ${i?"looking":co(r("ssd")||"none")}</p><p class="blink">_</p></div>`;if(e.shows==="nodisk")return'<div class="post"><b>No boot device found.</b><p>Insert something to start from, and press any key.</p><p class="blink">_</p></div>';if(e.shows==="logo")return`<div class="splash">${Un.flame}<b>Tealight</b><i></i></div>`;let{wall:o,files:a}=D2(n);return`<div class="cdesk" style="--a:${o[0]};--b:${o[1]}"><div class="cicons">${Object.entries(Sp).map(([l,c])=>`<button data-act="run" data-id="${l}" data-key="run-${l}" ${i?"disabled":""}>${Un[l]}<span>${c}</span></button>`).join("")}${a.map((l,c)=>`<button class="file" data-act="snoop" data-id="${c}" data-key="file-${c}">${Un.folder}<span>${co(l)}</span></button>`).join("")}</div>
    ${e.app?`<section class="cwin ${e.app}"><header><span>${Un[e.app]}${Sp[e.app]}</span><button data-act="run" data-id="" data-key="run-close" aria-label="Close ${Sp[e.app]}" ${i?"disabled":""}>\u2715</button></header>${{sieve:N2,mark:U2,system:F2}[e.app]({job:n,cl:e,seconds:t})}</section>`:""}
    ${e.ads.map((l,c)=>`<section class="ad${l%Ui.length} advert" style="left:${90+c*197%460}px;top:${50+c*113%250}px"><button class="shut" data-act="ad" data-id="${c}" data-key="ad-${c}" aria-label="Close this advert">\u2715</button><b>${Ui[l%Ui.length][0]}</b><p>${Ui[l%Ui.length][1]}</p><button data-act="bait" data-key="bait-${c}">${Ui[l%Ui.length][2]}</button></section>`).join("")}
    <footer class="cbar"><span>${Un.flame}Tealight</span><span>${n.type==="flip"?"Somebody":co(n.name)}</span></footer></div>`}function N2({job:n,cl:e,seconds:t}){let{pc:i}=n;return e.stage==="run"?`<div class="cbody mid"><p>Shaking out every folder\u2026</p><div class="load" style="--t:${t}s"></div></div>`:e.stage==="found"&&i.found?`<div class="cbody"><p><b>${i.found.length} things look odd.</b> Sieve cannot tell what is junk and what is somebody's homework. Tick what should go.</p>
    <table><thead><tr><th></th><th>Name</th><th>Where</th><th>Last opened</th></tr></thead><tbody>${i.found.map((s,r)=>`<tr class="${e.picks.includes(r)?"on":""}"><td><input type="checkbox" data-act="pick" data-id="${r}" data-key="pick-${r}" aria-label="Remove ${co(s.name)}" ${e.picks.includes(r)?"checked":""}></td><td>${co(s.name)}</td><td>${s.where}</td><td>${s.opened}</td></tr>`).join("")}</tbody></table>
    <div class="cfoot"><span>${e.note}</span><button class="main" data-act="sweep" data-key="sweep" ${e.picks.length?"":"disabled"}>Remove ${e.picks.length||""}</button></div></div>`:`<div class="cbody mid">${Un.sieve}<p>${e.note||"Looks for anything that should not be here."}</p><button class="main" data-act="scan" data-key="scan">${e.stage==="done"?"Scan again":"Scan this PC"}</button></div>`}var O2=[["Office PC, long lunch",1500],["A good gaming PC",3600],["Tournament rig",6500]];function U2({job:n,cl:e}){let{pc:t}=n;if(e.stage==="run")return'<div class="cbody film"><canvas class="fm" width="640" height="360"></canvas><button data-act="skip" data-key="skip">Skip \u25B8</button></div>';if(!t.score)return`<div class="cbody mid">${Un.mark}<p>A short flight through a city that does not exist. The faster the PC, the smoother the flight.</p><button class="main" data-act="mark" data-key="mark">Start the test</button></div>`;let i=n.goals.score,s=[...O2,["This PC",t.score],...i?[["What was asked for",i]]:[]].sort((o,a)=>o[1]-a[1]),r=s.at(-1)[1];return`<div class="cbody result"><small>FrameMark score</small><b>${t.score.toLocaleString("en-US")}</b><p>About ${Ku(t.score)} frames a second.</p>${s.map(([o,a])=>`<div class="race ${o==="This PC"?"me":""}"><span>${o}</span><i style="--w:${a/r*100}%"></i><em>${a.toLocaleString("en-US")}</em></div>`).join("")}<button data-act="mark" data-key="mark">Run it again</button></div>`}var Ku=n=>Math.round(n/60);function F2({job:n}){let{pc:e}=n,t=[["Processor","cpu"],["Graphics","gpu"],["Motherboard","board"],["Storage","ssd"],["Cooler","cooler"],["Power supply","psu"]],i=Mi(e),s=Bi(e);return`<div class="cbody"><dl>${t.map(([r,o])=>`<dt>${r}</dt><dd>${ee[e.parts[o].id].name}</dd>`).join("")}<dt>Memory</dt><dd>${zi(e)} GB</dd></dl><div class="gauges"><div><small>Processor, working hard</small><b class="${i>85?"bad":""}">${i} \xB0C</b><meter min="24" max="105" high="85" value="${i}"></meter></div><div><small>Noise, working hard</small><b>${s} dB</b><meter min="15" max="50" high="40" value="${s}"></meter></div></div></div>`}function uy(n){let e=new sa({antialias:!0,preserveDrawingBuffer:!0});e.setSize(640,360,!1);let t=new di;t.background=new Ue(1182250),t.fog=new Za(2757190,18,95);let i=new nn(66,16/9,.1,140);t.add(new Zi(9076223,2101290,1.1));let s=new Ai(16748378,2.4);s.position.set(-4,5,-20),t.add(s);let r=5,o=()=>(r=r*16807%2147483647,r/2147483647),a=Math.min(520,120+n*5),l=new ur(new ln(1,1,1),new Yt({roughness:.4,metalness:.4}),a),c=new ur(new ln(1,1,1),new en,a),h=new mt,u=new Ue;for(let v=0;v<a;v++){let x=(o()<.5?-1:1)*(4+o()**1.6*34),S=-o()*190,C=3+o()**2*20,E=1.6+o()*2.6;l.setMatrixAt(v,h.makeScale(E,C,E).setPosition(x,C/2,S)),l.setColorAt(v,u.setHSL(.68+o()*.14,.4,.2+o()*.12)),c.setMatrixAt(v,h.makeScale(E*1.02,.12,E*1.02).setPosition(x,C*(.3+o()*.65),S)),c.setColorAt(v,u.setHSL([.5,.92,.12][Math.floor(o()*3)],1,.6))}t.add(l,c);let d=new pl(200,80,16732067,5910410);d.position.z=-90,t.add(d);let p=new Oe(new qr(16,48),new en({color:16753756,fog:!1}));t.add(p);let f=new tt,y=new Oe(new Yr(.32,1.7,4),new Yt({color:15330800,roughness:.3,metalness:.6,flatShading:!0}));y.rotation.x=-Math.PI/2;let m=new Oe(new ln(2,.05,.5),y.material);m.position.z=.35;let g=new Oe(new Wn(.17,12,8),new en({color:5890303}));g.position.z=.9,f.add(y,m,g),t.add(f);let _=-1,w=0,b=Math.min(60,n/2.4);return{canvas:e.domElement,draw(v){if(v<w&&_>=0)return!1;w=v+1/b*(b<25?.6+Math.random()*.9:1),_=v;let M=-v*21,x=Math.sin(v*.9);return i.position.set(x*1.6,3.4+Math.sin(v*.6)*.9,M+6),i.lookAt(x*.8,3,M-14),i.rotation.z=-Math.cos(v*.9)*.1,f.position.set(x*2.3,2.9+Math.sin(v*1.3)*.5,M),f.rotation.z=-Math.cos(v*.9)*.5,p.position.set(0,9,M-118),e.render(t,i),!0},dispose(){for(let v of[l,c,p,y,m,g,d])v.geometry.dispose(),v.material.dispose();e.dispose(),e.forceContextLoss()}}}var dy=["case","psu","board","cpu","cooler","ram","ssd","gpu"],Tp=(n,e)=>fn.some(t=>qt[t].type===e&&n.parts[t]),fy=n=>dy.find(e=>!Tp(n,e))||"fan",py=n=>n.replace(/[<>"`&\\/:*?|]/g,"").slice(0,24);function B2(n){return Object.keys(zn).map(e=>({name:zn[e].name,score:Fs(n,{theme:e}).total})).sort((e,t)=>t.score-e.score)[0]}function my({state:n,job:e,money:t,tick:i,shut:s}){let{pc:r}=e,o=Hi(r).ok,a=(u,d)=>`<dt>${u}</dt><dd>${d}</dd>`,c=[...dy.map(u=>[{case:"Case",psu:"Power supply",board:"Motherboard",cpu:"Processor",cooler:"Cooler",ram:"Memory",ssd:"Storage",gpu:"Graphics card"}[u],Tp(r,u)]),["Thermal paste",r.paste],["Everything plugged in",!!r.parts.board&&lc(r)],["Every screw tight",!!r.parts.case&&!vd(r)]].filter(([,u])=>!u),h=o&&B2(r);return`<div class="clip" aria-hidden="true"></div>${n.jobs.length>1?`<div class="chips">${n.jobs.map(u=>`<button data-act="bench" data-id="${u.id}" data-key="bench-${u.id}" aria-pressed="${u===e}">${u.name}</button>`).join("")}</div>`:""}
    <details ${s?"":"open"}><summary><small>Free build, ${n.jobs.length} of ${Ea} PCs</small>${e.name}</summary>
    <label class="name">Name <input type="text" data-act="name" data-key="name" maxlength="24" value="${e.name}"></label>
    <dl class="facts">${a("Parts",t(xo(r)))}${o?`${a("FrameMark",cs(r).toLocaleString("en-US"))}${a("Working hard",`${Mi(r)} \xB0C, ${Bi(r)} dB`)}${a("Style",`${h.score} of 100, ${h.name}`)}`:""}</dl>
    ${c.length?`<p class="soft">Still to do</p><ul class="check">${c.map(([u])=>`<li><i aria-hidden="true"></i>${u}</li>`).join("")}</ul>`:`<ul class="check"><li class="ok"><i aria-hidden="true">${i}</i>${o?"Built, and it works":"Built. Press the power button and see"}</li></ul>`}
    <div class="row"><button class="main" data-act="photo" data-key="photo">Take a photo</button><button data-act="new-pc" data-key="new-pc" ${n.jobs.length>=Ea?"disabled":""}>New PC</button><button data-act="surprise" data-key="surprise" ${n.jobs.length>=Ea&&Object.keys(r.parts).length?"disabled":""}>Surprise me</button>
    ${Pa(n)?`<button data-act="show" data-key="show" ${Fr(e).some(u=>u.must&&!u.ok)?"disabled":""}>Put it in the window</button>`:""}<button data-act="scrap" data-key="scrap">Take it apart</button></div></details>`}function gy({pc:n,type:e,held:t,photo:i}){let s=fn.filter(o=>qt[o].type===e),r=Object.keys(ee).filter(o=>ee[o].type===e).map(o=>{let a=s.map(l=>wi(n,o,l));return{id:o,why:a.every(Boolean)?a.at(-1):""}}).sort((o,a)=>!!o.why-!!a.why||ee[o.id].price-ee[a.id].price);return`<label class="dept">Parts <select data-act="dept" data-key="dept">${Object.entries(os).map(([o,a])=>`<option value="${o}" ${o===e?"selected":""}>${a}${Tp(n,o)?" \u2713":""}</option>`).join("")}</select></label>
    ${r.map(({id:o,why:a})=>`<button class="item pictured" data-act="take" data-id="${o}" data-key="take-${o}" aria-pressed="${t?.id===o}" ${a?'aria-disabled="true"':""}><img src="${i(o)}" alt="" draggable="false"><span><b>${ee[o].name}</b><small>${a||Oi(ee[o])}</small></span></button>`).join("")}`}var Ye=n=>document.getElementById(n),da="pc-workshop",Qu="pc-workshop-free",id="pc-workshop-settings",Vt=n=>`${n<0?"\u2212":""}$${Math.abs(n).toLocaleString("en-US")}`,ho=n=>new Promise(e=>setTimeout(e,n)),z2=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n),ni=(n,e)=>`${n} ${e}${n===1?"":"s"}`,My={remove:"Remove",install:"Install",cable:"Cables",clean:"Clean"},Ip=matchMedia("(pointer: fine)").matches,sd=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},Rr=(n,e)=>{try{return localStorage.setItem(n,typeof e=="string"?e:JSON.stringify(e)),!0}catch{return!1}},Gt={sound:!0,music:!0,volume:.7,mouse:1,high:!0,skin:2,station:0,...sd(id)},fa=null,$=null;function Yl(){fa=sd(da),$=null;try{$=pc(fa)}catch{}}Yl();var Sy=!1;try{let n=localStorage.getItem(da);Sy=!!n&&!$&&Rr(`${da}-damaged`,n)}catch{}var wy=()=>({...ny(),cl:Zu(),view:"title",mode:"remove",held:null,light:"",screen:"",busy:"",type:"gpu",fitsOnly:!0,basket:[],focus:null,guest:null,cheers:[],warned:new Set,jobShut:innerWidth<900}),G=wy(),Ty="This browser is not letting the game save. Your shop will be gone when you close it.",xy=!1,Lp="pc-workshop-open",Ey=Math.random().toString(36).slice(2),rd=()=>Rr(Lp,Ey),od=()=>{try{return[Ey,null].includes(localStorage.getItem(Lp))}catch{return!0}};function ad(){Yl(),pa(),Mn("<h2>Your shop is open in another window</h2><p>It carries on there. To play here instead, press Continue.</p>")}addEventListener("storage",n=>{n.key===Lp&&Di()&&!od()&&ad(),n.key===da&&G.view==="title"&&(Yl(),By())});function tr(){if(!$)return!0;if(!od())return ad(),!1;let n=Rr($.free?Qu:da,$);return!n&&!xy&&(xy=!0,Mt(Ty)),n}var Di=()=>["room","bench","computer"].includes(G.view),_t=()=>($&&G.view!=="title"?$.jobs.find(n=>n.id===$.bench):null)||null,ed=()=>_t()&&!G.busy?y0(_t().pc,G.mode,G.held):[],Ay=ii(go(1,Math.random,!1),{case:"gust",psu:"brick1000",board:"basaltpro",cpu:"volt7",cooler:"drift360",ram1:"flux32",ram2:"flux32",ssd:"dash4000",gpu:"tiger90",fan1:"aurora",fan2:"aurora",fan3:null,sleeves:"sleeveb",strip1:"silk",strip2:null,strip3:"silk"});Object.assign(Ay,{on:!0,tidy:!0,dust:[],panel:{on:!0,screws:[!0,!0]},glow:{color:"Cyan",effect:"breathing",fault:""}});var Ns=qx(Gt),lt=Ns.play;for(let n of["pointerdown","keydown"])addEventListener(n,()=>{let e=!Ns.on;Ns.start(),e&&td()},!0);function td(){let n=Di()&&_t()?.pc;Ns.fans(n?.on?Bi(n)-(G.busy==="mark"?0:3):0,Ie.nearness()),Ns.rain(Di()&&Ia($))}var Ie=Xx(Ye("view"),{onAct:Py,onMiss(n){let e=_t()&&_0(_t().pc,G.mode,n);e&&Mt(e)},onHover:kp,onLook(n){Ye("prompt").innerHTML=n&&$?`<kbd>E</kbd> ${H2(n)}`:"",Ye("cross").classList.toggle("on",!!n)},onGo(n){let e=Cy(n);e==="far"?Mt("Too far away."):e==="computer"?Mo($)?Mt("The screen is black. So is everything else."):Ds("computer"):e==="door"?$.free?(tr(),pa()):Hy():e==="counter"?G.guest&&Ie.guestReady()?K2():Mt(G.guest?"Give them a second.":"Nobody here at the moment."):e.startsWith("note:")?G2(e.slice(5)):e.startsWith("job:")?(ks(Number(e.slice(4))),lt.part(),Mt(`${nd(_t())} is on the bench.`),Pe()):e.startsWith("show:")?j2(Number(e.slice(5))):e==="window"||e==="annex"?Mt($.display.length>=Ca($)?"Every stand is taken.":"A PC of your own would look good here."):e==="bench"&&_t()?Ds("bench"):Mt("Nothing here yet.")},onPause:cd,onFrame:sT,onSound:n=>lt[n]($?.fit.floor)}),nd=n=>n.type==="free"?n.name:n.type==="flip"?`The ${n.subject}`:`${n.name}'s PC`;function Ry(){let n=$.jobs.filter(e=>e.id!==$.bench);return{spare:Hn($,"bench2")?n.shift():null,rest:n}}function Cy(n){let{spare:e,rest:t}=Ry(),i=n==="shelf"?t[0]:n==="bench2"&&e;return i?`job:${i.id}`:n}function H2(n){let e=Cy(n);if(e.startsWith("note:"))return"Read the note";if(e.startsWith("job:")){let t=$.jobs.find(i=>i.id===Number(e.slice(4)));return t?`Put ${nd(t).replace("The ","the ")} on the bench`:""}return e.startsWith("show:")?`Look at the ${$.display[e.slice(5)]?.subject}`:e==="counter"&&G.guest&&Ie.guestReady()?G.guest.pickup?`Give ${G.guest.pickup.name} the PC`:`Talk to ${G.guest.caller.job.name}`:{counter:"Counter",bench2:"Second bench",window:"Display window",annex:"Showroom",computer:"Use the computer",door:$.free?"Leave":"Close up and go home",shelf:"Empty shelf",bench:_t()?`Work on ${nd(_t()).replace("The ","the ")}`:"Workbench"}[e]}function Py(n){let{pc:e}=_t(),{held:t}=G,i=Ie.where(n);i&&Ie.reach(i,{part:"grab",slot:"push",paste:"push",cable:"twist",tie:"grab",dust:"spray",drain:"grab",fill:"push",screw:"turn"}[n.kind]),n.kind==="part"&&Ie.slide(n.slot,!0);let s=v0($,e,n,t);lt[n.kind](),uo(),n.kind==="slot"&&(G.held=null,t.id&&!ee[t.id].rad&&(G.held=$.items.find(r=>r.id===t.id&&r.used===t.used&&fn.some(o=>!wi(e,r.id,o)))||null)),(n.kind==="paste"||n.kind==="fill"&&!uc(e))&&(G.held=null),$.free?($.items=[],n.kind==="slot"&&(G.dept="",t.id&&!ee[t.id].rad&&fn.some(r=>!wi(e,t.id,r))&&(G.held={...t},G.dept=ee[t.id].type))):s&&Ap(`${ee[s.id].name} is in your stock.`),Pe(),n.kind==="slot"&&Ie.slide(n.slot,!1),G.focus=null}function yy(n){if(n==="panel")return"Side panel";let e=_t().pc.parts[n],t=$t($,"tester")&&n!=="case"?e.broken?". Tester: faulty":". Tester: works":"";return`${ee[e.id].name}${n==="case"?"":`, ${Oi(ee[e.id])}`}${t}`}function kp(n){let e=Ye("tip");e.hidden=!n,n&&(Ye("tiptext").textContent=n.target?.kind==="part"&&n.target.slot!=="panel"?`${n.target.label}. ${yy(n.target.slot)}`:n.target?n.target.label:yy(n.slot),Ye("ring").style.setProperty("--k",n.progress??0),Ye("ring").hidden=n.progress===void 0,e.style.left=`${Math.min(n.x+16,innerWidth-240)}px`,e.style.top=`${Math.min(n.y+16,innerHeight-90)}px`)}Ye("view").addEventListener("keydown",n=>{if(G.view!=="bench")return;let e=ed();if(["ArrowRight","ArrowDown","ArrowLeft","ArrowUp"].includes(n.key)){if(n.preventDefault(),!e.length)return Ap("Nothing to do in this mode.");let t=e.findIndex(i=>i.label===G.focus?.label&&i.i===G.focus?.i&&i.slot===G.focus?.slot);G.focus=e[(t+(n.key==="ArrowRight"||n.key==="ArrowDown"?1:-1)+e.length+(t<0&&n.key.match(/Left|Up/)?1:0))%e.length],Iy(),Ap(G.focus.label)}else if((n.key==="Enter"||n.key===" ")&&!n.repeat&&G.focus){n.preventDefault();let t=Ie.where(G.focus);if(!t)return;["screw","fill"].includes(G.focus.kind)?Ie.startHold(G.focus,t.x,t.y):Py(G.focus)}});Ye("view").addEventListener("keyup",n=>{(n.key==="Enter"||n.key===" ")&&Ie.stopHold()});function Iy(){if(G.view==="title"||!$){$&&(Ie.dress($.fit),Ie.setRank(ds($))),Ie.setPc(Ay,[],"ok"),Ie.setRoom({pcs:[],boxes:0}),td();return}let n=_t();n?.pc.on&&(n.pc.heat=Mi(n.pc)),Ie.setPc(n?.pc,G.view==="bench"?ed():[],G.light,G.focus),zp(),Ie.setHoldTime($t($,"quick")?.2:.55);let{spare:e,rest:t}=Ry(),i=r=>({id:r.id,box:r.pc.parts.case?.id});Ie.dress($.fit),Ie.setRank(ds($)),Ie.setRoom({keepsake:$.keepsake,dark:Mo($),pcs:t.map(i),spare:e&&i(e),boxes:$.orders.length,shown:$.display.map(r=>(r.pc.heat=50,r.pc))}),td();let{held:s}=G;G.view!=="bench"?Ie.setTool("none"):s==="paste"?Ie.setTool("paste"):s?.coolant?Ie.setTool("bottle"):s?Ie.setTool("item",s.id||"panel"):Ie.setTool({cable:"plug",clean:"can"}[G.mode]||"driver")}var _y;function Mt(n){Ye("toast").textContent=n,Ye("toast").hidden=!1,clearTimeout(_y),_y=setTimeout(()=>{Ye("toast").hidden=!0},4200)}var Ap=n=>{Ye("live").textContent=n};function Mn(n,e=[["ok","OK"]],t=""){Ie.unlock();let i=Ye("dialog");return i.open&&i.close(""),i.className=t,i.innerHTML=`${n}<form method="dialog">${e.map(([s,r],o)=>`<button value="${s}" class="${o?"":"main"}" ${o?"":"autofocus"}>${r}</button>`).join("")}</form>`,i.returnValue="",i.showModal(),new Promise(s=>{i.addEventListener("close",()=>{G.view==="room"&&Ip&&Ie.lock(),s(i.returnValue)},{once:!0})})}function G2(n){let e=!$.notes.includes(n);e&&($.notes.push(n),tr()),lt.page(),Mn(`<p>${xi[n].text}</p>${e?`<small>Copied into your notebook. ${Object.keys(xi).filter(t=>$.notes.includes(t)).length} of ${Object.keys(xi).length} found.</small>`:""}`,[["ok","Put it back"]],"sticky")}function Dp(){let n=i=>`<article><h3>${i.title}</h3><p>${i.text}</p></article>`,e=Object.keys(xi).filter(i=>$.notes.includes(i)).map(i=>n(xi[i])),t=Object.keys(ir).filter(i=>$.notes.includes(`fault:${i}`)).map(i=>n(ir[i]));return lt.page(),Mn(`<h2>Notebook</h2>${t.length?`<h3 class="soft">Faults you have met</h3>${t.join("")}`:""}<h3 class="soft">The old owner's notes (${e.length} of ${Object.keys(xi).length})</h3>${e.join("")||"<p>Empty. He used to stick them everywhere.</p>"}`,[["ok","Close"]],"book")}function Ly(){if(Ye("top").hidden=!Di(),Ye("away").hidden=G.view!=="bench"||G.cl.open,Ye("walk").hidden=G.view!=="room",Ye("top").hidden)return;if($.free){Ye("top").innerHTML='<b>Free build</b><span>Every part is yours, and nobody is waiting.</span><span class="end"></span><button data-act="book" data-key="book">Notebook (N)</button><button data-act="pause" data-key="pause">Menu</button>';return}let n=zt($),e=dc($),t=$.ratings.length?($.ratings.reduce((i,s)=>i+s,0)/$.ratings.length).toFixed(1):"\u2013";Ye("top").innerHTML=`<span id="time"></span><span>Day <b>${$.day}</b></span>${$.event?`<span class="event">${Mo($)?`No power until about ${Gi(Math.ceil($.event.to/15)*15)}`:jn[$.event.id].name}</span>`:""}${$.school?`<span>School PCs <b>${$.school.done} of ${_i.pcs}</b></span>`:""}<span class="${$.cash<0?"low":""}">Cash <b>${Vt($.cash)}</b></span>
    <span>Level <b>${n}</b> ${e?`<progress max="${e}" value="${$.xp}" aria-label="${$.xp} of ${e} experience"></progress>`:""}</span><span>Rating <b>${t}${t==="\u2013"?"":" \u2605"}</b></span>
    ${G.guest?`<span class="end">At the counter <b>${(G.guest.pickup||G.guest.caller.job).name}</b></span>`:""}<span class="${G.guest?"":"end"}">Email <b>${$.inbox.length}</b></span><button data-act="book" data-key="book">Notebook (N)</button><button data-act="pause" data-key="pause">Menu</button>`,Np()}function Np(){let n=!$.relaxed&&$.time>=Ur-60;for(let e of document.querySelectorAll(".osclock"))e.textContent=$.relaxed?"":Gi($.time);Ye("time")&&(Ye("time").innerHTML=$.relaxed?"Relaxed":`<b class="${n?"late":""}">${Gi($.time)}</b>`)}function ky(n){if(n.type==="flip")return"No deadline.";if(n.rush)return vo($,n)?`Rush missed (${Gi(n.rush.by)}).`:`Rush: today by ${Gi(n.rush.by)}, for ${Vt(n.rush.extra)} extra.`;let e=_o($,n),t=xd+e;return e>1?`Due in ${e} days.`:e===1?"Due tomorrow.":e===0?"Due today.":`${ni(-e,"day")} late. ${t>1?`They will take it back in ${t} days.`:"They will take it back in the morning."}`}var Op=n=>n.type==="flip"?`You paid ${Vt(n.paid)}. Working, it would sell for ${Vt(Br($,n.pc))}.`:n.vague?`Pays ${Vt(n.pay)} plus the cost of any faulty part.`:`Pays ${Vt(n.pay)}${n.deposit?`, ${Vt(n.deposit)} of it up front for parts`:""}.`,vy='<svg viewBox="0 0 30 26"><path d="M4 14c3 2 5 5 7 9C15 13 20 7 28 2"/></svg>';function V2(){let n=_t();if(Ye("job").hidden=G.view!=="bench"||!n,Ye("job").hidden)return;if(n.type==="free"){Ye("job").innerHTML=my({state:$,job:n,money:Vt,tick:vy,shut:G.jobShut});return}let e=Fr(n),t=n.type==="flip";Ye("job").innerHTML=`<div class="clip" aria-hidden="true"></div>${$.jobs.length>1?`<div class="chips">${$.jobs.map(i=>`<button data-act="bench" data-id="${i.id}" data-key="bench-${i.id}" aria-pressed="${i===n}">${i.name}</button>`).join("")}</div>`:""}
    <details ${G.jobShut?"":"open"}><summary><small>Repair ticket ${n.id}</small>${n.subject}</summary>
    <p class="soft">${t?"":`From ${n.name}. `}<span class="${!t&&_o($,n)<0||vo($,n)?"bad":""}">${ky(n)}</span> ${Op(n)}</p><p>${n.text}</p>
    ${n.goals.style?$2(n):""}<ul class="check">${e.map(i=>`<li class="${i.ok?"ok":""}"><i aria-hidden="true">${i.ok?vy:""}</i>${i.text}<span class="sr">${i.ok?" (done)":" (not done)"}</span></li>`).join("")}</ul>
    <div class="row"><button class="main" data-act="finish" data-key="finish" ${e.some(i=>i.must&&!i.ok)?"disabled":""}>${t?"Sell it":n.inPerson?"It is ready":"Send it back"}</button><button data-act="giveup" data-key="giveup">${t?"Break for parts":"Give up"}</button>${t&&Pa($)?`<button data-act="show" data-key="show" ${e.some(i=>i.must&&!i.ok)?"disabled":""}>Put it in the window</button>`:""}</div></details>`}function $2(n){let e=Fs(n.pc,n.goals.style),t=zn[n.goals.style.theme],i=(s,r,o)=>`<div><span>${s}</span><meter min="0" max="${o}" value="${r}">${r} of ${o}</meter><b>${r}</b></div>`;return`<div class="style"><b>${t.name}: ${e.total} of 100</b>${i("Colours",e.colours,40)}${i("Lights",e.lights,25)}${i("Tidiness",e.tidy,20)}${i("Finish",e.finish,15)}</div>`}var Dy=n=>n?`You notice ${ni(n,"thing")} wrong.`:"Nothing seems broken or unplugged.",Ny=n=>n.used?$t($,"tester")?n.broken?"Used, faulty":"Used, works":"Used, untested":"New";function W2(n){if(n.panel.on)return'<p class="soft">The side panel is on.</p>';let e=(r,o,a,l,c)=>`<button class="item" data-act="hold" data-id="${r}" data-key="hold-${r}" aria-pressed="${l}" ${c?'aria-disabled="true"':""}><b>${o}</b><small>${c||a}</small></button>`,t="";if(n.parts.case&&(t+=e("panel","Side panel","Leaning on the bench",G.held==="panel","")),n.parts.cpu&&!n.parts.cooler&&!n.paste&&(t+=e("paste","Grey tube","Thermal paste",G.held==="paste","")),uc(n))for(let[r,o]of Object.entries(u0))t+=e(`coolant-${r}`,`${o} coolant`,`Squeeze ${n.coolant.level} of ${Us}`,G.held?.coolant===r,"");if($.free)return t+gy({pc:n,type:G.dept||fy(n),held:G.held,photo:Ie.photo});let i=r=>fn.filter(o=>qt[o].type===ee[r.id].type).map(o=>wi(n,r.id,o)),s=$.items.map((r,o)=>({i:r,n:o,why:i(r).every(Boolean)?i(r).at(-1):""})).sort((r,o)=>!!r.why-!!o.why);return t+=s.map(({i:r,n:o,why:a})=>e(o,ee[r.id].name,`${Ny(r)}. ${Oi(ee[r.id])}`,G.held===r,a)).join(""),t+($.items.length?"":'<p class="soft">No parts in stock.</p>')}function X2(){let n=_t();if(Ye("panel").hidden=G.view!=="bench"||!n,Ye("panel").hidden)return;let{pc:e}=n,t=ed().length,i=e.panel.on&&G.mode!=="remove"?"The side panel is on.":{remove:t?"Hold to turn a screw. Click to lift a part.":"Nothing will come off.",cable:t?ed()[0].kind==="tie"?"All plugged in, and all over the place.":"Something is unplugged.":"Every cable is plugged in and tied back.",clean:t?"Click the dust.":"No dust left. Lovely."}[G.mode];Ye("panel").innerHTML=`<div class="modes" role="group" aria-label="What to do with the PC">${Object.entries(My).map(([s,r],o)=>`<button data-act="mode" data-id="${s}" data-key="mode-${s}" aria-pressed="${G.mode===s}">${r} <kbd>${o+1}</kbd></button>`).join("")}</div>
    <div class="tray">${G.mode==="install"?W2(e):`<p class="soft">${i}</p>`}</div>
    <div class="test"><div class="screen"><div class="pcs" inert>${wp(Oy()).replace(/ data-(act|key)="[^"]*"/g,"")}</div>${G.cl.shows==="dark"?"<span>Test screen</span>":'<button data-act="sit" data-key="sit" aria-label="Look closer at its screen"></button>'}</div>
    <p class="heard" role="status">${G.busy==="boot"?"\u2026":G.screen||(e.on?`Under load: ${Mi(e)} \xB0C, ${Bi(e)} dB.`:"Switched off.")}</p>
    <div class="row"><button class="power" data-act="power" data-key="power" ${G.busy||!e.parts.board?"disabled":""}>${e.on?"Turn off":"Power"}</button>
    ${e.on?`<button class="main" data-act="sit" data-key="use" ${G.busy?"disabled":""}>Use this PC</button>`:""}</div>${e.on?q2(e):""}</div>`}function q2(n){let e=ls(n);if(!e.lit.length&&!kr(n).length)return"";let{color:t,effect:i,fault:s}=n.glow;return`<fieldset class="lights"><legend>Lights</legend><div class="swatches">${Object.entries(sr).map(([r,o])=>`<button data-act="colour" data-id="${r}" data-key="colour-${r}" aria-pressed="${t===r}" title="${r}" aria-label="${r}" style="--c:${o}">${r==="Off"?"\u2715":""}</button>`).join("")}</div>
    <p>${t}</p><label>Effect <select data-act="effect" data-key="effect">${Object.entries(i0).map(([r,o])=>`<option value="${r}" ${i===r?"selected":""}>${o}</option>`).join("")}</select></label>
    <small>${e.leds} of ${e.budget} lights on the 5 V plugs${e.over?". That is too many: the last one flickers":""}${e.dark?`. ${ni(e.dark,"light")} not plugged in`:""}</small>
    <div class="row"><button data-act="sync" data-key="sync">Sync all</button><button data-act="count" data-key="count">Count lights</button></div></fieldset>`}var Oy=()=>({job:_t(),cl:G.cl,busy:!!G.busy,seconds:Hp()});function Y2(){let n=Ye("client");if(n.hidden=G.view!=="bench"||!G.cl.open||!_t(),!n.hidden){let{clientWidth:e,clientHeight:t}=Ye("work");n.style.setProperty("--w",`${Math.min(e-28,(t-92)*1.6,1120)}px`),n.innerHTML=`<div class="frame"><div class="pcs">${wp(Oy())}</div></div><button data-act="leave" data-key="leave">Back to the bench <kbd>E</kbd></button>`}for(let e of document.querySelectorAll(".pcs"))e.style.setProperty("--k",e.parentElement.clientWidth/960)}var Up=n=>["People walk straight past it.","People slow down to look.","People stop and point.","There are nose prints on the glass."][Ra(n.pc)];async function j2(n){let e=$.display[n];if(!e)return;let t=s=>ee[e.pc.parts[s].id].name;await Mn(`<h2>${e.subject}</h2><p>${t("cpu")}, ${t("gpu")}, ${zi(e.pc)} GB.</p><p>${Up(e)} ${$.free?"":`<span class="soft">Appeal ${Ra(e.pc)}.</span>`}</p>`,[["","Leave it there"],["yes",$.free?"Take it back":`Sell for ${Vt(Br($,e.pc))}`]])&&($.free?Uy(n):Fy(n))}function Uy(n){let e=A0($,n);if(e)return Mt(e);lt.part(),ks($.bench),Pe(),Mt(`${_t().name} is on the bench.`)}function Fy(n){let e=X0($,n);Pe(),Gp(e)}function Z2(){let n=ds($);for(let t of N0($))G.cheers.push(`Goal reached: ${Fi[t].name}. ${Vt(Fi[t].cash)} richer.`);let e=ds($);e>(G.rank??n)&&G.cheers.push(`Your shop is now \u201C${as[e].name}\u201D. There is a new frame on the wall.`),G.rank=e}function ld(){let{came:n,left:e,wrote:t,caller:i,pickup:s}=O0($);t&&(Ie.guestTakes(!0),Mt(`${t} could not wait any longer, and will send you an email.`)),e&&(Ie.guestTakes(!0),Ie.guestReact("cross"),Mt(`${e} got tired of waiting and left.`)),n&&(lt.bell(),Mt(i?`${i.job.name} comes in, carrying a PC.`:`${s.name} is here for the PC.`)),G.guest=i?{caller:i}:s?{pickup:s}:null;let r=i?.job||s;Ie.setGuest(r?{key:i?`in${r.id}`:`out${r.name}${r.at}`,name:r.name,box:i?r.pc.parts.case.id:r.box,bringing:!!i}:null),(n||e||t)&&Ly()}async function K2(){Ie.faceGuest();let{caller:n,pickup:e}=G.guest;if(e)return J2(e);let t=n.job,i=$.jobs.length>=Bs($);Ie.guestTalk(Math.min(6,t.text.length/22)),lt.chat(t.name,t.text.length);let s=await Mn(`<h2>${t.name}${t.rush?' <span class="tag">Rush</span>':""}</h2><p class="speech">\u201C${t.text}\u201D</p><p><b>${Op(t)}</b> ${t.rush?`${Vt(t.rush.extra)} more if it is ready by ${Gi(t.rush.by)} today.`:`You would have ${ni(Sa($,t),"day")}.`}</p>${i?'<p class="bad">There is no room for another PC. Finish one first.</p>':""}`,i?[["","Ask them to wait"],...t.finale||t.rush?[]:[["note","Ask them to email"]],["no","Turn them away"]]:[["yes","Take the job"],["","Ask them to wait"],["no","Turn them away"]],"talk");if(s==="yes"){let r=U0($);if(r)return Mt(r);lt.slot(),Mt(`${t.name} leaves the PC with you.`)}else s==="note"?(Cd($),Ie.guestTakes(!0),lt.page(),Mt(`${t.name} will send you an email about it.`)):s==="no"&&(F0($),Ie.guestTakes(!0));s&&(ld(),Pe())}async function J2(n){let e=Pd($,n),t=e.stars>=4?"happy":"cross",i=e.finale===yi.length?"":e.words;Pe(),e.finale===yi.length&&(await Q2(),Ie.guestTakes(!1)),Ie.guestReact(e.finale===yi.length?"happy":t),Ie.guestTalk(2.2),i&&lt.chat(e.name,i.length),await Gp(e,i,"talk"),ld(),Pe()}async function Q2(){for(let[e,t]of pd.entries())await Mn(e?`<p>${t}</p>`:`<p class="soft">${t}</p>`,[["ok",e<pd.length-1?"\u2026":"Thank you"]],"letter");let{tally:n}=$;await Mn(`<h1>First Boot</h1><p>It took you ${ni($.day,"day")}.</p><p>${ni(n.served,"PC")} sent home, ${n.counter} of them over the counter.</p><p>${ni(n.flips,"wreck")} brought back to life. ${ni($.goals.length,"goal")} reached.</p><p class="sign">The shop stays open for as long as you like.</p>`,[["ok","Carry on"]],"credits")}var Wl=new Map;function eT(n,e){let t=JSON.stringify([n,$.day,!!e]);return Wl.has(t)||(Wl.size>30&&Wl.clear(),Wl.set(t,Ie.photoRoom(n,520,260,e))),Wl.get(t)}var tT=()=>({state:$,ui:G,prefs:Gt,pc:_t()?.pc,money:Vt,many:ni,payText:Op,condition:Ny,wrongText:Dy,showText:Up,photo:Ie.photo,photoPc:Ie.photoPc,photoRoom:eT,stations:Ns.stations});function nT(){let n=Ye("computer");if(n.hidden=G.view!=="computer",n.hidden)return;let e=Ie.glass(),t=e.w<880||e.h<500,{clientWidth:i,clientHeight:s}=Ye("stage"),r=t?i:e.w,o=t?s:e.h;n.className=t?"small":"",n.style.width=`${r}px`,n.style.height=`${o}px`,iy(r,o,t);let a=new Map([...n.querySelectorAll("[data-scroll]")].map(l=>[l.dataset.scroll,[l.scrollTop,l.scrollLeft]]));n.innerHTML=ly(tT());for(let l of n.querySelectorAll("[data-scroll]"))a.has(l.dataset.scroll)&&([l.scrollTop,l.scrollLeft]=a.get(l.dataset.scroll));Np()}function By(){Ye("title").hidden=G.view!=="title",Ye("go-on").hidden=!$,$&&(Ye("go-on").textContent=`Continue: day ${$.day}, ${Vt($.cash)}`)}function Pe(){let n=document.activeElement,e=n?.dataset?.key,t=["search","text"].includes(n?.type)?n.selectionStart:null,i=G.view!=="title"&&_t()?.pc;i&&!G.busy&&i.on!==(G.cl.shows==="desk")&&(i.on||G.cl.shows==="desk")&&(G.cl={...Zu(),open:G.cl.open&&i.on,shows:i.on?"desk":"dark"}),By(),Ly(),V2(),X2(),Y2(),nT();let s=e&&(document.querySelector(`#client:not([hidden]) [data-key="${e}"], #computer:not([hidden]) [data-key="${e}"]`)||document.querySelector(`[data-key="${e}"]`));s&&(s.focus({preventScroll:!0}),t!==null&&s.setSelectionRange(t,t)),Di()&&!$.free&&Z2(),Iy(),Di()&&tr()}var Ep=0,by=0,Rp=-1,iT=()=>Di()&&!Ye("dialog").open&&!document.hidden;function sT(n){if(!$||!Di()||((by+=n)>.25&&(by=0,td()),!iT())||(G.cheers.length&&Ye("toast").hidden&&(lt.good(),Mt(G.cheers.shift())),$.time+=n*f0,Ep+=n,Ep>5&&(Ep=0,tr(),!Di())))return;let e=Math.floor($.time);if(e===Rp)return;if(Rp=e,rT(),ld(),$.relaxed){let s=new Date;Ie.setClock(11.5,s.getHours()+s.getMinutes()/60);return}Ie.setClock($.time/60),Np();let t=(s,r)=>{G.warned.has(s)||(G.warned.add(s),lt.bell(),Mt(r))};$.time>=Ur-60&&t("hour","One hour until closing."),$.time>=Ur-15&&t("soon","Fifteen minutes until closing.");let i=G.guest?.caller;i&&i.until-$.time<=20&&!i.job.finale&&t(`wait${i.job.id}`,`${i.job.name} is looking at the door.`);for(let s of $.jobs)s.rush&&!vo($,s)&&s.rush.by-$.time<=30&&t(`rush${s.id}`,`${s.name} needs that PC by ${Gi(s.rush.by)}.`);$.time>=Ur&&!G.busy&&Hy()}function rT(){let n=Mo($);if(!(n===!!G.out||G.busy)){if(G.out=n,Ie.setLamps(n?0:1,!n),lt.click(),n){for(let e of $.jobs)e.pc.on=!1;uo(),G.view==="computer"&&Ds("room"),Mt("Everything goes dark and quiet. The power is off.")}else lt.good(),Mt("The lights come back on.");Pe()}}var Fp=!1,zy=n=>{G.view==="night"&&(n.preventDefault(),Fp=!0)};addEventListener("keydown",zy);addEventListener("pointerdown",zy);async function Ju(n,e=()=>{}){let t=performance.now();for(let i=0;i<1;)i=Fp?1:Math.min((performance.now()-t)/1e3/n,1),e(i),i<1&&await ho(16)}async function Hy(){if(!od())return ad();let n=$.relaxed?16.5:$.time/60,e=$.day,t=!$.relaxed&&$.time>=Ur,i=J0($);Ie.setGuest(null,!0),G.guest=null,tr(),Fp=!1,uo(),Object.assign(G,{view:"night",held:null,focus:null,warned:new Set}),Ie.unlock(),kp(null),Ye("toast").hidden=!0,Ie.setView("door"),Pe(),await Ju(1.1),lt.click(),Ie.setLamps(0),await Ju(.5),await Ju(3,r=>Ie.setClock(n+(21.5-n)*r)),await Ju(.6);let s=$.jobs.filter(r=>r.type!=="flip"&&_o($,r)<=0);Ye("night").innerHTML=`<div><p class="soft">${t?"Closing time":"You lock up"}</p><h2>Day ${e}</h2><p class="big ${i.earned<0?"low":""}">${i.earned<0?"":"+"}${Vt(i.earned)} <small>in the till</small></p>
    <ul><li>${ni(i.done,"PC")} finished</li>${i.handed.map(r=>`<li>${r.name} collected a PC at the door: ${Vt(r.due)}, ${r.stars} \u2605</li>`).join("")}${i.level?`<li>You reached level ${i.level}</li>`:""}${i.puddles?'<li class="low">There is a puddle on the shelf. A loop has run dry.</li>':""}${i.collected.map(r=>`<li class="low">${r.name} got tired of waiting and took the PC back${r.cost>0?`: ${Vt(-r.cost)}`:""}</li>`).join("")}${i.bill?`<li>Rent and power: ${Vt(-i.bill)}</li>`:""}<li>${ni(i.mail,"new email")} for the morning</li>${i.delivered?`<li>${ni(i.delivered,"part")} on the doorstep</li>`:""}${s.map(r=>`<li class="low">${nd(r)}: ${ky(r).replace(/^./,o=>o.toLowerCase())}</li>`).join("")}</ul>
    <button class="main" id="morning">Open up on day ${$.day}</button></div>`,Ye("night").classList.add("on"),Ye("morning").focus({preventScroll:!0}),Ye("morning").onclick=async()=>{Ye("morning").onclick=null,Ye("fade").classList.add("on"),await ho(450),Ye("night").classList.remove("on"),jl(),$.event&&G.cheers.unshift(jn[$.event.id].say),await ho(80),Ye("fade").classList.remove("on"),lt.bell()}}function jl(){Rp=-1,Ie.setLamps(1),Ie.setClock($.relaxed?11.5:$.time/60),Ie.setRain(Ia($)),G.view="room",G.sat=!1,Ie.setGuest(null,!0),ld(),Ie.setView("room",!0),Pe(),Ip&&Ie.lock()}function pa(){G=wy(),$?.free&&Yl(),Ie.unlock(),Ie.setGuest(null,!0),Ie.setLamps(.1),Ie.setRain(!1),Ie.setClock(20.2),Ie.setView("title",!0),Pe()}async function Gy(){let n=await Mn(`<h2>New shop</h2>${$?`<p class="bad">This replaces your shop on day ${$.day}.</p>`:""}<p><b>Normal:</b> the shop is open from 9:00 to 18:00, about eight minutes. Rush jobs pay extra.</p><p><b>Relaxed:</b> no clock. You go home when you feel like it.</p>`,[["normal","Normal"],["relaxed","Relaxed"],...$?[["file","Save the old one to a file first"]]:[],["","Back"]]);if(n){if(n==="file")return Bp(),Gy();rd(),$=Ta(Math.random,n==="relaxed"),fa=$,Ie.setView("door",!0),jl(),Mn(`<p>The shop is yours now. The kettle works. The rest you will have to find out.</p><p>I left notes. I never was much good at explaining.</p><p class="sign">R.</p>
    <table class="controls"><tr><td><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></td><td>Walk</td></tr><tr><td>Mouse</td><td>Look</td></tr><tr><td><kbd>E</kbd> or click</td><td>Use, and step away again</td></tr><tr><td><kbd>N</kbd></td><td>Notebook</td></tr><tr><td><kbd>Esc</kbd></td><td>Pause</td></tr></table>`,[["ok","Go in"]],"letter")}}function oT(){rd();let n=sd(Qu),e=null;try{e=n?.free?pc(n):null}catch{}n&&!e&&Rr(`${Qu}-damaged`,n),$=e||E0(),Ie.setView("door",!0),jl(),ks($.bench),Ds("bench")}async function aT(){let n=_t();G.held=null,G.focus=null,Ie.setPc(n.pc,[],n.pc.on?"ok":"");let e=Ie.picture();if(lt.click(),Pe(),await Mn(`<img src="${e}" alt="Your PC on the bench"><p class="soft">${n.pc.on?"Turn the view by dragging, then take another if you like.":"Tip: the lights only show when the PC is on."}</p>`,[["save","Save the picture"],["","Back"]],"photo")==="save"){let i=document.createElement("a");i.href=e,i.download=`First Boot, ${n.name||"my PC"}.jpg`,i.click(),Mt("Your picture is on its way to your downloads.")}}function Bp(){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([C0($)],{type:"application/json"})),n.download=$.free?"First Boot, free build.json":`First Boot, day ${$.day}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e4),Mt("Your shop is on its way to your downloads.")}async function Vy(n){let e=P0(await n.text().catch(()=>""));if(!e)return Mn("<h2>That file will not open</h2><p>It is not a First Boot shop, or it has been damaged or changed. Your own shop has not been touched.</p>");let t=e.free?sd(Qu):$,i=await Mn(e.free?`<h2>Open this free build?</h2><p>${ni(e.jobs.length+e.display.length,"PC")}. Your shop stays as it is.</p>${t?'<p class="bad">It replaces the free build you have now.</p>':""}`:`<h2>Open this shop?</h2><p>Day ${e.day}, ${Vt(e.cash)}, level ${zt(e)}.</p>${$?`<p class="bad">It replaces your shop on day ${$.day}.</p>`:""}`,[["yes","Open it"],...$&&!e.free?[["file","Save mine to a file first"]]:[],["","Back"]]);if(i==="file")return Bp(),Vy(n);if(!i)return;rd();let s=$;fa=$=e;try{Ie.setView("door",!0),jl()}catch{$=s,s&&!e.free&&Rr(da,s),pa(),Mn("<h2>That file will not open</h2><p>Your own shop has not been touched.</p>")}}Ye("file").addEventListener("change",n=>{let[e]=n.target.files;n.target.value="",e&&Vy(e)});function lT(){if(Yl(),!$)return pa();rd();let n=fa?.v===1;fa=$,Ie.setView("door",!0),jl(),n&&Mn("<h2>The shop has been refitted</h2><p>Your cash, level, tools and stock came with you. The PCs you were working on went back to their owners.</p>")}function $y(){return Mn(`<h2>Settings</h2><label class="tick"><input type="checkbox" data-act="sound" ${Gt.sound?"checked":""}> Sound</label>
    <label class="tick"><input type="checkbox" data-act="music" ${Gt.music?"checked":""}> Music</label>
    <label class="tick">Volume <input type="range" data-act="volume" min="0" max="1" step="0.05" value="${Gt.volume}"></label>
    <label class="tick"><input type="checkbox" data-act="high" ${Gt.high?"checked":""}> High quality graphics</label>
    <label class="tick"><input type="checkbox" data-act="full" ${document.fullscreenElement?"checked":""}> Full screen</label>
    <div class="tick">Your hands <div class="swatches">${lo.map((n,e)=>`<button data-act="skin" data-id="${e}" aria-pressed="${Gt.skin===e}" aria-label="Skin tone ${e+1} of ${lo.length}" style="--c:#${n.toString(16)}"></button>`).join("")}</div></div>
    <label class="tick">Mouse speed <input type="range" data-act="mouse" min="0.3" max="2.5" step="0.1" value="${Gt.mouse}"></label>`,[["ok","Done"]])}async function cd(){if(!Di()||Ye("dialog").open)return;if(!od())return ad();let n=await Mn(`<h2>Paused</h2><p class="soft">${$.relaxed?"":"The clock has stopped. "}${tr()?"Your shop is saved.</p>":`</p><p class="bad">${Ty}</p>`}`,[["","Carry on"],["book","Notebook"],["set","Settings"],["file","Save to a file"],["quit","Quit to title"]],"stack");n==="book"&&await Dp(),n==="set"&&await $y(),n==="file"&&Bp(),n==="quit"?(tr(),pa()):n&&cd()}function Xl(){Ns.apply(),Rr(id,Gt)}function zp(){let n=Dt[$?.fit.sleeves||"rolled"];Ie.setHands({skin:lo[Gt.skin]??lo[2],sleeve:n.tone,short:!!n.short})}function Cp(){zp(),Ie.setQuality(Gt.high),Ie.setMouseSpeed(Gt.mouse),Ns.apply(),Rr(id,Gt)}function Ds(n){G.view=n,G.cl.open=!1,n==="computer"&&!G.sat&&(G.sat=!0,ju(G,$.free?"plan":"mail")),Ie.setView(n==="computer"?"desk":n),n!=="room"?Ie.unlock():Ip&&Ie.lock(),kp(null),Pe()}function uo(){Object.assign(G,{light:"",screen:"",cl:Zu()})}function ks(n){$.bench=n,uo(),Object.assign(G,{mode:$.free&&!_t()?.pc.panel.on?"install":"remove",dept:"",held:null,focus:null})}async function cT(){let{pc:n}=_t();if(n.on){lt.click(),n.on=!1,uo(),Pe();return}if(Mo($))return lt.click(),Mt("Click. Nothing. There is no electricity.");let e=Hi(n),{open:t}=G.cl;uo(),Object.assign(G,{busy:"boot",held:null}),G.cl.open=t;let i=async(r,o)=>{G.cl.shows=r,Pe(),await ho(o)};lt.click();let s=e.light!=="none";if(s){let r=["cpu","dram","vga","boot"];for(let o of r){if(G.light=o,o==="boot"&&(G.cl.shows="post"),Pe(),await ho(o==="boot"?700:330),e.light===o||e.light==="all"){s=!1;break}lt.beep(r.indexOf(o))}}else Pe(),await ho(700);s&&(G.light="ok",await i("logo",900),e.ok||await i("desk",900)),b0(n),Object.assign(G,{busy:"",light:e.light,screen:e.text+(!e.ok&&$t($,"ear")?`<br>${Dy(hc(n))}`:"")}),G.cl.shows=e.ok?"desk":e.light==="boot"?"nodisk":["cpu","dram","vga","all"].includes(e.light)?"nosignal":"dark",e.ok&&n.virus&&(G.cl.ads=[0,1,2].map(r=>($.bench+r*2)%Ui.length)),G.cl.shows==="dark"&&(G.cl.open=!1),lt[e.ok?"good":/gurgl/.test(e.text)?"gurgle":"bad"](),!e.ok&&!$.notes.includes(`fault:${e.light}`)&&($.notes.push(`fault:${e.light}`),Mt("A new page in your notebook.")),Pe()}var Hp=()=>$t($,"prep")?1:2;async function hT(){let{pc:n}=_t(),{cl:e}=G;Object.assign(e,{app:"sieve",stage:"run",note:"",picks:[]}),G.busy="scan",Pe(),await ho(Hp()*1e3),G.busy="";let t=k0(n);Object.assign(e,t.length?{stage:"found"}:{stage:"done",note:"Nothing odd in here. This PC is clean."}),lt[t.length?"page":"good"](),tr(),Pe()}function uT(){let{cl:n}=G,{gone:e,lost:t,left:i}=D0(_t(),n.picks),s=t.length?` ${t.join(" and ")} went too. That was not junk.`:"";n.picks=[],i?n.note=`Removed ${e}.${s} Something is still busy in here.`:Object.assign(n,{stage:"done",ads:[],note:`Removed ${e}. This PC is clean.${s}`}),lt[t.length?"bad":i?"cable":"good"](),Pe()}async function dT(){let{pc:n}=_t(),{cl:e}=G,t=cs(n);Object.assign(e,{app:"mark",stage:"run",skip:!1}),G.busy="mark",Pe();let i=null;try{i=uy(Ku(t))}catch{}let s=performance.now(),r=Hp()*2.5;for(let o=0;i&&o<r&&!e.skip;o=(performance.now()-s)/1e3){if(i.draw(o))for(let a of document.querySelectorAll("canvas.fm")){let l=a.getContext("2d");l.drawImage(i.canvas,0,0,a.width,a.height),l.font="700 22px system-ui, sans-serif",l.fillStyle="#fff",l.fillText(`${Math.max(1,Math.round(Ku(t)*(.93+Math.random()*.14)))} fps`,16,32)}await new Promise(a=>{setTimeout(a,100),requestAnimationFrame(a)})}i?.dispose(),n.score=t,G.busy="",e.stage="done",lt.good(),Pe()}function fT(){let n=Z0($,_t());n&&(ks($.bench),$.jobs.length?Pe():Ds("room"),n.waiting?(lt.good(),Mt(`You ring ${n.name}, who is on the way to collect it.`)):Gp(n))}function Gp(n,e="",t=""){lt.cash();let i=n.level?[...Object.values(ee),...Object.values(rn),...Object.values(Dt)].filter(r=>r.level===n.level).map(r=>r.name):[],s=[`${n.name==="R."?"He pays":"Paid"} ${Vt(n.pay)}`,n.refund&&`${Vt(n.refund)} for the faulty parts`,n.extra&&`${Vt(n.extra)} for the rush`,n.praise&&`${Vt(n.praise)} because it looks ${n.style>=90?"incredible":"great"}`,n.bonus&&`a ${Vt(n.bonus)} bonus for all five`,n.tip&&`a tip of ${Vt(n.tip)}`].filter(Boolean).join(", plus ");return Mn(`${e?`<p class="speech">\u201C${e}\u201D</p>`:""}${n.type==="flip"?`<h2>Sold for ${Vt(n.pay)}</h2><p>That is ${n.profit<0?`${Vt(-n.profit)} less`:`${Vt(n.profit)} more`} than you paid, before parts.</p>`:`<h2>${n.stars===5?`${n.name} is delighted`:n.stars===4?`${n.name} says thanks`:`${n.name} is not impressed`}</h2><p class="stars" aria-label="${n.stars} out of 5 stars">${z2(n.stars)}</p><p>${s}.${n.missed?" The rush was missed.":""}${n.lost?` ${n.lost===1?"One of their files is":"Some of their files are"} missing.`:""}${n.late?` It was ${ni(n.late,"day")} late.`:""}</p>`}
    <p>You earned ${n.xp} experience.</p>${n.level?`<h3>Level ${n.level}</h3><p>${i.length?`Now available: ${i.join(", ")}.`:"Harder jobs are on their way."}</p><p>You have ${ni(Aa($),"skill point")} to spend at the computer.</p>`:""}`,[["ok","Next"]],t)}var Pp={skin(n){Gt.skin=Number(n);for(let e of document.querySelectorAll("[data-act=skin]"))e.setAttribute("aria-pressed",e.dataset.id===n);zp(),Rr(id,Gt)},book:Dp,pause:cd,away:()=>Ds("room"),"go-on":lT,"new-shop":Gy,"free-build":oT,photo:aT,take(n){let{pc:e}=_t(),t=fn.filter(i=>qt[i].type===ee[n].type).map(i=>wi(e,n,i));if(t.every(Boolean))return Mt(t.at(-1));G.dept=ee[n].type,G.held=G.held?.id===n?null:{id:n,broken:!1,used:!1},G.focus=null,Pe()},"new-pc"(){let n=bo($);if(n)return Mt(n);lt.part(),ks($.bench),Pe()},surprise(){let n=_t(),e=R0();Object.keys(n.pc.parts).length?bo($,e):n.pc=e,lt.slot(),ks($.bench),Pe()},async scrap(){let n=_t();Object.keys(n.pc.parts).length&&!await Mn(`<h2>Take ${n.name} apart?</h2><p>Every part goes back in the drawer. This cannot be undone.</p>`,[["yes","Take it apart"],["","Keep it"]])||(Ad($,n),lt.part(),ks($.bench),Pe())},settings:$y,"open-file":()=>Ye("file").click(),app(n){ju(G,n),Pe()},task(n){ry(G,n),Pe()},"all-away":()=>{ay(G),Pe()},"win-close":n=>{Mp(G,n),Pe()},"win-min":n=>{G.win.find(e=>e.app===n).min=!0,Pe()},folder(n){G.folder=n,G.mailAt=null,Pe()},mail(n){G.mailAt=Number(n)||null;let e=[...$.inbox,...$.mails].find(t=>t.id===G.mailAt);e&&(e.read=!0),Pe()},bin(n){$.mails=$.mails.filter(e=>e.id!==Number(n)),G.mailAt=null,Pe()},site(n){bp(G,n),Pe()},back(){sy(G),Pe()},product(n){G.past.push({site:"parts",at:G.shop.at,page:G.shop.page}),Object.assign(G.shop,{at:n,page:""}),Pe()},basket(){G.past.push({site:"parts",at:G.shop.at,page:G.shop.page}),Object.assign(G.shop,{at:"",page:"basket"}),Pe()},node(n){G.node=n,Pe()},planat(n){G.planAt=n,Pe()},shelfat(n){G.shelfAt=G.shelfAt===n?"":n,Pe()},kind(n){G.kind=n,Pe()},tune(){Gt.music=!(Gt.music&&Gt.sound),Gt.music&&(Gt.sound=!0),Xl(),Pe()},station(n){Gt.station=(Gt.station+Number(n)+Ns.stations.length)%Ns.stations.length,Gt.music=Gt.sound=!0,Xl(),Pe()},sit(){G.cl.open=!0,Pe()},leave(){G.cl.open=!1,Pe()},run(n){Object.assign(G.cl,{app:n,stage:n==="sieve"&&_t().pc.found?"found":"idle",note:""}),Pe()},ad(n){G.cl.ads.splice(n,1),Pe()},bait(){G.cl.ads.length<7&&G.cl.ads.push(Math.floor(Math.random()*Ui.length)),lt.bad(),Pe()},snoop:()=>Mt("Best not. It is not your folder."),sweep:uT,skip(){G.cl.skip=!0},mode(n){G.mode=n,G.held=null,G.focus=null,_t().pc.on&&(_t().pc.on=!1,uo()),Pe()},hold(n){if(n.startsWith("coolant-")){let i=n.slice(8);return G.held=G.held?.coolant===i?null:{coolant:i},G.focus=null,Pe()}let e=n==="panel"||n==="paste"?n:$.items[n],{pc:t}=_t();if(e.id){let i=fn.filter(s=>qt[s].type===ee[e.id].type).map(s=>wi(t,e.id,s));if(i.every(Boolean))return Mt(i.at(-1))}G.held=G.held===e?null:e,G.focus=null,Pe()},bench:n=>{ks(Number(n)),Pe()},colour(n){_t().pc.glow.color=n,lt.cable(),Pe()},sync(){let{glow:n}=_t().pc;n.fault==="odd"?(n.fault="",lt.good()):lt.cable(),Pe()},count(){let{glow:n}=_t().pc;n.fault==="half"?(n.fault="",lt.good()):lt.cable(),Pe()},power:cT,scan:hT,mark:dT,finish:fT,async giveup(){let n=_t(),e=n.type==="flip",t=kd(n);await Mn(e?"<h2>Break it for parts?</h2><p>Every part goes into your stock, working or not.</p>":`<h2>Send it back unfinished?</h2><p>${n.name} gives you one star${n.deposit?` and gets the ${Vt(n.deposit)} deposit back`:""}.</p>${t?`<p class="bad">Parts are missing from the PC. You will be charged ${Vt(t)} for them.</p>`:""}`,[["yes",e?"Break it up":"Give up"],["","Keep working"]])&&(Dd($,n),ks($.bench),$.jobs.length?Pe():Ds("room"))},accept(n){let e=Id($,Number(n));if(e)return Mt(e);lt.knock(),Mt("Someone knocks, and leaves a PC."),Pe()},used(n){let e=Y0($,Number(n));if(e)return Mt(e);lt.knock(),Mt("It is yours now. For better or worse."),Pe()},type:n=>{G.type=n,Object.assign(G.shop,{find:"",at:"",page:""}),Pe()},add:n=>{G.basket.push(n),lt.cable(),Pe()},drop:n=>{G.basket.splice(G.basket.indexOf(n),1),Pe()},buy(n){let e=B0($,G.basket,n);if(e)return Mt(e);G.basket=[],lt[n==="fast"?"bell":"cable"](),Mt(n==="fast"?"A courier drops the parts in your stock.":"Ordered for tomorrow."),Pe()},sell(n){let e=$.items[n];G.held===e&&(G.held=null),z0($,e),lt.cable(),Pe()},fit(n){let e=!Hn($,n),t=$0($,n);if(t)return Mt(t);lt[e?"hammer":"click"](),Pe()},show(){let n=_t();W0($,n)&&(lt.good(),ks($.bench),Mt(Up($.display.at(-1))),$.jobs.length?Pe():Ds("room"))},unshow:n=>$.free?Uy(Number(n)):Fy(Number(n)),upgrade(n){let e=H0($,n);if(e)return Mt(e);lt.good(),Pe()}};document.addEventListener("click",n=>{let e=n.target.closest("button[data-act]");!e||G.busy&&!["skip","sit","leave"].includes(e.dataset.act)||(e.closest("#computer, #client")&&lt.tap(),Pp[e.dataset.act](e.dataset.id))});var ql=!1;addEventListener("pointerdown",()=>{ql=!0},!0);addEventListener("keydown",()=>{ql=!1},!0);document.addEventListener("input",n=>{let{act:e}=n.target.dataset,t=n.target.checked;if(e==="effect"&&(_t().pc.glow.effect=n.target.value,ql&&n.target.blur(),Pe()),e==="find"&&(Object.assign(G.shop,{find:n.target.value,at:"",page:""}),Pe()),e==="sort"&&(G.shop.sort=n.target.value,ql&&n.target.blur(),Pe()),e==="dept"&&(G.dept=n.target.value,G.held=null,ql&&n.target.blur(),Pe()),e==="name"&&(_t().name=py(n.target.value),Pe()),e==="pick"){let i=Number(n.target.dataset.id);G.cl.picks=t?[...G.cl.picks,i]:G.cl.picks.filter(s=>s!==i),Pe()}e==="fits"&&(G.fitsOnly=t,Pe()),e==="sound"&&(Gt.sound=t,Xl()),e==="music"&&(Gt.music=t,Xl()),e==="volume"&&(Gt.volume=Number(n.target.value),Xl()),e==="high"&&(Gt.high=t,Cp()),e==="mouse"&&(Gt.mouse=Number(n.target.value),Cp()),e==="full"&&(t?document.documentElement.requestFullscreen():document.exitFullscreen()).catch(()=>{n.target.checked=!t})});addEventListener("keydown",n=>{if(!(n.repeat||G.busy||!Di()||Ye("dialog").open||n.ctrlKey||n.metaKey||n.altKey)&&!(n.target.closest?.("select, input[type=search], input[type=text]")&&n.key!=="Escape")){if(G.view==="bench"&&G.cl.open&&(n.code==="KeyE"||n.key==="Escape"))return Pp.leave();n.code==="KeyE"&&(G.view==="room"?Ie.use():Ds("room")),n.code==="KeyN"&&Dp(),n.key==="Escape"&&(G.view==="room"?cd():G.view==="computer"&&oy(G)?Pe():Ds("room")),G.view==="bench"&&!G.cl.open&&/^Digit[1-4]$/.test(n.code)&&_t()&&Pp.mode(Object.keys(My)[n.code.at(-1)-1])}});function Wy(n){let e=Ye("stick").getBoundingClientRect(),t=(n.clientX-e.left)/e.width*2-1,i=(n.clientY-e.top)/e.height*2-1,s=Math.max(1,Math.hypot(t,i));t/=s,i/=s,Ye("stick").style.setProperty("--x",t),Ye("stick").style.setProperty("--y",i),Ie.setStick(t,i)}function pT(){Ye("stick").style.setProperty("--x",0),Ye("stick").style.setProperty("--y",0),Ie.setStick(0,0)}Ye("stick").addEventListener("pointerdown",n=>{Ye("stick").setPointerCapture(n.pointerId),Wy(n)});Ye("stick").addEventListener("pointermove",n=>{n.buttons&&Wy(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Ye("stick").addEventListener(n,pT);Ye("job").addEventListener("toggle",n=>{G.jobShut=!n.target.open},!0);addEventListener("pagehide",()=>{Di()&&tr()});cy(Ye("computer"),()=>G);addEventListener("resize",()=>{$&&["computer","bench"].includes(G.view)&&Pe()});Cp();pa();Sy&&Mn("<h2>Your shop could not be opened</h2><p>The save is damaged. A copy has been kept in this browser, and you can start a new shop.</p>");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
